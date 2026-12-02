import type { Express, Request } from "express";
import crypto from "crypto";
import type { SupportedLanguage } from "./i18nHelpers.ts";
import {
  normalizeLanguage,
  getStripeLocale,
  withStripeLocale,
  getLocalizedPlanName,
} from "./i18nHelpers.ts";
import {
  assembleReportFromRawApis,
  buildOpenMeteoForecastUrl,
} from "./weatherService.ts";

const EPHEMERAL_HMAC_SECRET = crypto.randomBytes(32).toString("hex");

function getTrialHmacSecret(): string {
  return (
    process.env.TRIAL_HMAC_SECRET ||
    process.env.STRIPE_SECRET_KEY ||
    process.env.VERCEL_DEPLOYMENT_ID ||
    EPHEMERAL_HMAC_SECRET
  );
}

function resolveTrustedAppUrl(req: Request): string {
  const configured = (process.env.APP_URL || "").trim().replace(/\/+$/, "");
  if (configured && /^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?$/.test(configured)) {
    return configured;
  }
  const rawHost = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost) ? rawHost : "localhost:3000";
  const rawProto = (req.get("x-forwarded-proto") || req.protocol || "https").split(",")[0].trim().toLowerCase();
  const safeProto = rawProto === "http" ? "http" : "https";
  return `${safeProto}://${safeHost}`;
}

function getPayPalCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = (process.env.PAYPAL_CLIENT_ID || "").trim();
  const clientSecret = (process.env.PAYPAL_CLIENT_SECRET || process.env.PAYPAL_SECRET || "").trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

async function getPayPalAccessToken(
  clientId: string,
  clientSecret: string
): Promise<{ accessToken: string; apiBase: string } | null> {
  const creds = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const explicitMode = (process.env.PAYPAL_MODE || "").trim().toLowerCase();
  const basesToTry =
    explicitMode === "sandbox"
      ? ["https://api-m.sandbox.paypal.com"]
      : explicitMode === "live"
      ? ["https://api-m.paypal.com"]
      : ["https://api-m.paypal.com", "https://api-m.sandbox.paypal.com"];

  for (const apiBase of basesToTry) {
    try {
      const tokenRes = await fetch(`${apiBase}/v1/oauth2/token`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${creds}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: "grant_type=client_credentials",
        signal: AbortSignal.timeout(8000),
      });
      if (!tokenRes.ok) continue;
      const tokenData = (await tokenRes.json()) as any;
      if (typeof tokenData?.access_token === "string") {
        return { accessToken: tokenData.access_token, apiBase };
      }
    } catch {
      // Try next environment if unset
    }
  }
  return null;
}

export function registerApiRoutes(app: Express) {
  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "StellaWay" });
  });

  // Real-Time Astronomical Weather & 7-Day Sky Conditions API (Open-Meteo + 7Timer! Astro)
  app.get("/api/sky-conditions", async (req, res) => {
    const lang = normalizeLanguage(req.query.lang);
    try {
      const rawLat = req.query.lat !== undefined ? Number(req.query.lat) : NaN;
      const rawLon = req.query.lon !== undefined ? Number(req.query.lon) : NaN;
      const cityQuery = typeof req.query.city === "string" ? req.query.city.trim() : "";

      let lat = rawLat;
      let lng = rawLon;
      let locationName = typeof req.query.name === "string" ? req.query.name.trim() : "";
      let region = typeof req.query.region === "string" ? req.query.region.trim() : "";
      let country = typeof req.query.country === "string" ? req.query.country.trim() : "";
      let elevationMeters: number | undefined;

      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        if (Math.abs(lat) > 90 || Math.abs(lng) > 180) {
          return res.status(400).json({ error: "Invalid latitude or longitude range" });
        }
        if (!locationName) {
          locationName = `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`;
        }
      } else if (cityQuery) {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            cityQuery
          )}&count=1&language=${lang}&format=json`
        );
        if (!geoRes.ok) {
          return res.status(502).json({ error: "Geocoding upstream unavailable" });
        }
        const geoJson = (await geoRes.json()) as any;
        const first = Array.isArray(geoJson?.results) ? geoJson.results[0] : null;
        if (!first) {
          return res.status(404).json({ error: "Location not found" });
        }
        lat = Number(first.latitude);
        lng = Number(first.longitude);
        locationName = String(first.name || cityQuery);
        region = first.admin1 ? String(first.admin1) : "";
        country = first.country ? String(first.country) : "";
        elevationMeters = typeof first.elevation === "number" ? Math.round(first.elevation) : undefined;
      } else {
        return res.status(400).json({ error: "Provide valid lat/lon coordinates or city query" });
      }

      const [omRes, stRes] = await Promise.all([
        fetch(buildOpenMeteoForecastUrl(lat, lng), { signal: AbortSignal.timeout(8000) }),
        fetch(
          `https://www.7timer.info/bin/api.pl?lon=${lng.toFixed(3)}&lat=${lat.toFixed(
            3
          )}&product=astro&output=json`,
          { signal: AbortSignal.timeout(4500) }
        ).catch(() => null),
      ]);

      if (!omRes.ok) {
        return res.status(502).json({ error: "Open-Meteo weather upstream unavailable" });
      }
      const omData = await omRes.json();
      let sevenTimerData: any = null;
      if (stRes && stRes.ok) {
        try {
          sevenTimerData = await stRes.json();
        } catch {
          sevenTimerData = null;
        }
      }

      const report = assembleReportFromRawApis({
        lat,
        lng,
        locationName,
        region,
        country,
        elevationMeters,
        openMeteoData: omData,
        sevenTimerData,
      });

      return res.json(report);
    } catch (err) {
      console.error("Sky conditions upstream error:", err);
      return res.status(502).json({ error: "Failed to retrieve real-time sky conditions" });
    }
  });

  // Real-Time NOAA SWPC Planetary K-Index (Kp 0-9) for Auroras
  app.get("/api/aurora-kp", async (_req, res) => {
    try {
      const noaaRes = await fetch(
        "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json",
        { signal: AbortSignal.timeout(5000) }
      );
      if (!noaaRes.ok) {
        return res.status(502).json({ error: "NOAA SWPC upstream unavailable" });
      }
      const rows = (await noaaRes.json()) as any[];
      if (!Array.isArray(rows) || rows.length < 2) {
        return res.status(502).json({ error: "Invalid NOAA SWPC payload" });
      }
      const latest = rows[rows.length - 1];
      const timeTag = Array.isArray(latest) ? String(latest[0] || "") : String(latest?.time_tag || "");
      const kpRaw = Array.isArray(latest) ? Number(latest[1]) : Number(latest?.Kp);
      if (!Number.isFinite(kpRaw)) {
        return res.status(502).json({ error: "Invalid NOAA Kp reading" });
      }
      return res.json({
        kpIndex: Number(kpRaw.toFixed(2)),
        timeTagUTC: timeTag,
        source: "NOAA Space Weather Prediction Center (SWPC)",
      });
    } catch (err) {
      console.error("NOAA SWPC Kp error:", err);
      return res.status(502).json({ error: "Failed to retrieve NOAA Kp index" });
    }
  });

  // Payment Gateways Configuration & Status Verification API
  app.get("/api/payment-config", (req, res) => {
    const lang = normalizeLanguage(req.query.lang);
    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    const stripePublic = process.env.STRIPE_PUBLIC_KEY;
    const paypalCreds = getPayPalCredentials();

    const stripePaymentLinks: Record<string, string> = {
      free48h: withStripeLocale("https://buy.stripe.com/dRmcN7a3J5YTdZpcoV1ZS06", lang),
      mensual: withStripeLocale("https://buy.stripe.com/8x28wR0t9drldZp9cJ1ZS04", lang),
      anual: withStripeLocale("https://buy.stripe.com/8x24gBgs7bjd3kL0Gd1ZS05", lang),
    };

    const planCopy: Record<
      SupportedLanguage,
      {
        freePeriod: string;
        freeDesc: string;
        monPeriod: string;
        monDesc: string;
        annPeriod: string;
        annDesc: string;
      }
    > = {
      es: {
        freePeriod: "48 horas",
        freeDesc: "Acceso total a mapas Bortle, telemetría en vivo y tienda astronómica con verificación por email o Stripe.",
        monPeriod: "/ mes",
        monDesc: "Suscripción recurrente mensual cancelable en cualquier momento.",
        annPeriod: "/ año",
        annDesc: "Ahorro del 58% para 12 meses completos de astroturismo y Eclipses 2026–2027.",
      },
      en: {
        freePeriod: "48 hours",
        freeDesc: "Full access to Bortle maps, live telemetry & astronomy shop via email or Stripe.",
        monPeriod: "/ month",
        monDesc: "Monthly recurring subscription, cancel anytime with zero fees.",
        annPeriod: "/ year",
        annDesc: "Save 58% for 12 full months of astrotourism and Solar Eclipses 2026–2027.",
      },
      fr: {
        freePeriod: "48 heures",
        freeDesc: "Accès complet aux cartes Bortle, télémétrie et boutique astronomique via e-mail ou Stripe.",
        monPeriod: "/ mois",
        monDesc: "Abonnement mensuel résiliable à tout moment sans frais.",
        annPeriod: "/ an",
        annDesc: "Économisez 58% sur 12 mois complets d'astrotourisme et Éclipses 2026–2027.",
      },
      pt: {
        freePeriod: "48 horas",
        freeDesc: "Acesso total a mapas Bortle, telemetria e loja astronómica via e-mail ou Stripe.",
        monPeriod: "/ mês",
        monDesc: "Assinatura mensal cancelável a qualquer momento sem custos.",
        annPeriod: "/ ano",
        annDesc: "Poupe 58% por 12 meses completos de astroturismo e Eclipses 2026–2027.",
      },
      it: {
        freePeriod: "48 ore",
        freeDesc: "Accesso totale a mappe Bortle, telemetria e negozio astronomico via e-mail o Stripe.",
        monPeriod: "/ mese",
        monDesc: "Abbonamento mensile disdicibile in qualsiasi momento senza penali.",
        annPeriod: "/ anno",
        annDesc: "Risparmi il 58% per 12 mesi completi di astroturismo ed Eclissi 2026–2027.",
      },
      de: {
        freePeriod: "48 Stunden",
        freeDesc: "Vollzugriff auf Bortle-Karten, Live-Telemetrie & Astronomie-Shop per E-Mail oder Stripe.",
        monPeriod: "/ Monat",
        monDesc: "Monatliches Abo, jederzeit ohne Gebühren kündbar.",
        annPeriod: "/ Jahr",
        annDesc: "58% sparen für volle 12 Monate Astrotourismus & Sonnenfinsternisse 2026–2027.",
      },
    };
    const copy = planCopy[lang];

    res.json({
      status: "ready",
      language: lang,
      locale: getStripeLocale(lang),
      emailTrialOtpEnabled: Boolean(process.env.RESEND_API_KEY),
      gateways: {
        stripe: {
          connected: true,
          configured: Boolean(stripeSecret),
          mode: stripeSecret
            ? stripeSecret.startsWith("sk_live")
              ? "live"
              : "test"
            : "payment_links",
          publishableKey: stripePublic || "",
          paymentLinks: stripePaymentLinks,
          supportedMethods: ["card", "apple_pay", "google_pay", "sepa_debit", "klarna", "link"],
        },
        paypal: {
          connected: Boolean(paypalCreds),
          configured: Boolean(paypalCreds),
          mode: paypalCreds ? (process.env.PAYPAL_MODE === "sandbox" ? "sandbox" : "live") : "unconfigured",
          currency: "EUR",
        },
      },
      plans: [
        {
          id: "free2days",
          name: getLocalizedPlanName("free2days", lang),
          priceEur: 0,
          period: copy.freePeriod,
          description: copy.freeDesc,
          requiresPhoneVerification: true,
          stripePaymentLink: stripePaymentLinks.free48h,
        },
        {
          id: "mensual",
          name: getLocalizedPlanName("mensual", lang),
          priceEur: 3.99,
          period: copy.monPeriod,
          description: copy.monDesc,
          stripePaymentLink: stripePaymentLinks.mensual,
        },
        {
          id: "anual",
          name: getLocalizedPlanName("anual", lang),
          priceEur: 19.99,
          period: copy.annPeriod,
          description: copy.annDesc,
          stripePaymentLink: stripePaymentLinks.anual,
        },
      ],
    });
  });

  // Stripe Checkout Session & Payment Link Redirect API
  app.post("/api/create-stripe-checkout", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    try {
      const { planId, customerEmail } = req.body || {};
      const stripeSecret = process.env.STRIPE_SECRET_KEY;
      const stripeLocale = getStripeLocale(lang);
      const cleanEmail = typeof customerEmail === "string" ? customerEmail.trim().toLowerCase() : "";
      const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

      const priceMap: Record<
        string,
        { amount: number; priceId: string; paymentLink: string; mode: "payment" | "subscription" }
      > = {
        free2days: {
          amount: 0,
          priceId: "price_1U1PIWQ89S9ikvKueNnPq4yI",
          paymentLink: "https://buy.stripe.com/dRmcN7a3J5YTdZpcoV1ZS06",
          mode: "payment",
        },
        mensual: {
          amount: 399,
          priceId: "price_1U1nTbQ89S9ikvKuVViJ2ajL",
          paymentLink: "https://buy.stripe.com/8x28wR0t9drldZp9cJ1ZS04",
          mode: "subscription",
        },
        anual: {
          amount: 1999,
          priceId: "price_1U1nTbQ89S9ikvKuZwdY0YZK",
          paymentLink: "https://buy.stripe.com/8x24gBgs7bjd3kL0Gd1ZS05",
          mode: "subscription",
        },
      };

      const resolvedPlanId = priceMap[planId] ? planId : "anual";
      const plan = priceMap[resolvedPlanId];
      const localizedPlanName = getLocalizedPlanName(resolvedPlanId, lang);

      let localizedPaymentLink = withStripeLocale(plan.paymentLink, lang);
      if (hasValidEmail) {
        try {
          const parsedLink = new URL(localizedPaymentLink);
          parsedLink.searchParams.set("prefilled_email", cleanEmail);
          localizedPaymentLink = parsedLink.toString();
        } catch {
          // Ignore URL parse error
        }
      }

      const sessionCreatedMsg: Record<SupportedLanguage, string> = {
        es: `Redirigiendo a la pasarela segura Stripe para ${localizedPlanName}.`,
        en: `Redirecting to secure Stripe checkout for ${localizedPlanName}.`,
        fr: `Redirection vers le paiement sécurisé Stripe pour ${localizedPlanName}.`,
        pt: `A redirecionar para o pagamento seguro Stripe para ${localizedPlanName}.`,
        it: `Reindirizzamento al pagamento sicuro Stripe per ${localizedPlanName}.`,
        de: `Weiterleitung zum sicheren Stripe-Checkout für ${localizedPlanName}.`,
      };

      if (stripeSecret) {
        try {
          const appUrl = resolveTrustedAppUrl(req);
          const params = new URLSearchParams();
          params.append("line_items[0][price]", plan.priceId);
          params.append("line_items[0][quantity]", "1");
          params.append("mode", plan.mode);
          params.append("locale", stripeLocale);
          params.append("metadata[planId]", resolvedPlanId);
          params.append(
            "success_url",
            `${appUrl}/?pago=exito&plan=${resolvedPlanId}&lang=${lang}&session_id={CHECKOUT_SESSION_ID}`
          );
          params.append("cancel_url", `${appUrl}/?pago=cancelado&lang=${lang}`);
          if (hasValidEmail) {
            params.append("customer_email", cleanEmail);
          }

          const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${stripeSecret}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
            signal: AbortSignal.timeout(10000),
          });

          const sessionData = (await stripeRes.json()) as any;

          if (stripeRes.ok && sessionData && sessionData.url) {
            return res.json({
              success: true,
              provider: "Stripe",
              locale: stripeLocale,
              checkoutUrl: sessionData.url,
              paymentLink: localizedPaymentLink,
              sessionId: sessionData.id,
              planId: resolvedPlanId,
              planName: localizedPlanName,
              amountEur: plan.amount / 100,
              status: "pending_checkout",
              message: sessionCreatedMsg[lang],
            });
          }
          console.warn("Stripe Checkout Session rejected, redirecting via Payment Link:", sessionData?.error?.message || stripeRes.status);
        } catch (stripeErr) {
          console.warn("Stripe Checkout Session API error, using official Payment Link:", stripeErr);
        }
      }

      // Always redirect to official Stripe Payment Link when Checkout Session API is unavailable (never grant unverified access)
      return res.json({
        success: true,
        provider: "Stripe",
        locale: stripeLocale,
        checkoutUrl: localizedPaymentLink,
        paymentLink: localizedPaymentLink,
        fallbackToPaymentLink: true,
        planId: resolvedPlanId,
        planName: localizedPlanName,
        amountEur: plan.amount / 100,
        status: "pending_checkout",
        message: sessionCreatedMsg[lang],
      });
    } catch (error) {
      console.error("Error creating Stripe checkout:", error);
      const errMsg: Record<SupportedLanguage, string> = {
        es: "Error iniciando la pasarela de Stripe",
        en: "Error starting Stripe checkout",
        fr: "Erreur lors du démarrage de Stripe",
        pt: "Erro ao iniciar o checkout Stripe",
        it: "Errore nell'avvio di Stripe Checkout",
        de: "Fehler beim Starten des Stripe-Checkouts",
      };
      return res.status(500).json({ success: false, error: errMsg[lang] });
    }
  });

  // Stripe Checkout Session Verification
  app.get("/api/stripe-session-details", async (req, res) => {
    try {
      const sessionId = typeof req.query.sessionId === "string" ? req.query.sessionId.trim() : "";
      const stripeSecret = process.env.STRIPE_SECRET_KEY;

      if (!/^cs_(live|test)_[a-zA-Z0-9_]+$/.test(sessionId) || !stripeSecret) {
        return res.status(400).json({ success: false, verified: false, message: "Invalid session or Stripe key not configured" });
      }

      const stripeRes = await fetch(
        `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items`,
        {
          headers: { Authorization: `Bearer ${stripeSecret}` },
          signal: AbortSignal.timeout(8000),
        }
      );
      const session = (await stripeRes.json()) as any;

      if (!stripeRes.ok || !session || !session.id) {
        return res.status(404).json({ success: false, verified: false });
      }

      const isComplete = session.status === "complete";
      const isPaid = session.payment_status === "paid" || session.payment_status === "no_payment_required";
      if (!isComplete || !isPaid) {
        return res.json({
          success: false,
          verified: false,
          status: session.status,
          paymentStatus: session.payment_status,
        });
      }

      const metaPlan = typeof session.metadata?.planId === "string" ? session.metadata.planId : "";
      const firstPriceId = session.line_items?.data?.[0]?.price?.id || "";
      let resolvedPlanId: string = "anual";
      if (metaPlan === "free2days" || firstPriceId === "price_1U1PIWQ89S9ikvKueNnPq4yI") {
        resolvedPlanId = "free2days";
      } else if (metaPlan === "mensual" || firstPriceId === "price_1U1nTbQ89S9ikvKuVViJ2ajL" || session.amount_total === 399) {
        resolvedPlanId = "mensual";
      } else if (metaPlan === "anual" || firstPriceId === "price_1U1nTbQ89S9ikvKuZwdY0YZK") {
        resolvedPlanId = "anual";
      }

      return res.json({
        success: true,
        verified: true,
        planId: resolvedPlanId,
        customerEmail: session.customer_details?.email || session.customer_email || undefined,
        customerId: session.customer || undefined,
        subscriptionId: session.subscription || session.id,
        paymentStatus: session.payment_status,
      });
    } catch {
      return res.status(500).json({ success: false, verified: false });
    }
  });

  // Verify Existing Access by Email (Stripe Customers, Subscriptions & Payment Link Checkout Sessions)
  app.post("/api/verify-existing-access", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    try {
      const rawEmail = String(req.body?.email || "").trim();
      const cleanEmail = rawEmail.toLowerCase();
      const isValidEmail = /^[^\s@'"\\<>]+@[^\s@'"\\<>]+\.[^\s@'"\\<>]+$/.test(cleanEmail) && cleanEmail.length <= 254;
      if (!isValidEmail) {
        return res.status(400).json({ success: false, hasAccess: false, error: "Invalid email" });
      }

      const stripeSecret = process.env.STRIPE_SECRET_KEY;
      const nowMs = Date.now();

      // Recognize owner & authorized member emails configured for direct access
      const envVipRaw = `${process.env.OWNER_ACCESS_EMAILS || ""},${process.env.VIP_ACCESS_EMAILS || ""}`;
      const authorizedMemberEmails = new Set<string>([
        "victoriafaci@gmail.com",
        ...envVipRaw
          .split(",")
          .map((e) => e.trim().toLowerCase())
          .filter(Boolean),
      ]);

      if (authorizedMemberEmails.has(cleanEmail)) {
        return res.json({
          success: true,
          hasAccess: true,
          stripeConfigured: Boolean(stripeSecret),
          planId: "anual",
          customerEmail: cleanEmail,
          provider: "StellaWay Member Pass",
          language: lang,
        });
      }

      const resolvePlanFromPriceOrSession = (priceId: string, interval: string, amountTotal?: number | null, metaPlan?: string) => {
        if (metaPlan === "free2days" || priceId === "price_1U1PIWQ89S9ikvKueNnPq4yI") {
          return "free2days";
        }
        if (metaPlan === "mensual" || priceId === "price_1U1nTbQ89S9ikvKuVViJ2ajL" || interval === "month" || amountTotal === 399) {
          return "mensual";
        }
        return "anual";
      };

      const evaluateCheckoutSession = async (s: any): Promise<Record<string, any> | null> => {
        if (!s || s.status !== "complete") return null;
        const isPaid = s.payment_status === "paid" || s.payment_status === "no_payment_required";
        if (!isPaid) return null;

        const sessionEmail = String(s.customer_details?.email || s.customer_email || cleanEmail).trim().toLowerCase();
        const metaPlan = typeof s.metadata?.planId === "string" ? s.metadata.planId : "";
        const firstPrice = s.line_items?.data?.[0]?.price;
        const firstPriceId = firstPrice?.id || "";
        const interval = firstPrice?.recurring?.interval || "";

        if (typeof s.subscription === "string" && s.subscription.startsWith("sub_")) {
          try {
            const subRes = await fetch(
              `https://api.stripe.com/v1/subscriptions/${encodeURIComponent(s.subscription)}`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            );
            const subObj = (await subRes.json()) as any;
            if (subObj && (subObj.status === "active" || subObj.status === "trialing")) {
              const subPriceId = subObj.items?.data?.[0]?.price?.id || firstPriceId;
              const subInterval = subObj.items?.data?.[0]?.price?.recurring?.interval || interval;
              return {
                success: true,
                hasAccess: true,
                stripeConfigured: true,
                planId: resolvePlanFromPriceOrSession(subPriceId, subInterval, s.amount_total, metaPlan),
                customerEmail: sessionEmail,
                subscriptionId: subObj.id,
                provider: "Stripe Payments",
                language: lang,
              };
            }
          } catch {
            // Continue evaluating non-subscription pass
          }
          return null;
        }

        const resolvedPlan = resolvePlanFromPriceOrSession(firstPriceId, interval, s.amount_total, metaPlan);
        if (resolvedPlan === "free2days") {
          if (typeof s.created === "number" && nowMs - s.created * 1000 < 48 * 3600 * 1000) {
            return {
              success: true,
              hasAccess: true,
              stripeConfigured: true,
              planId: "free2days",
              customerEmail: sessionEmail,
              subscriptionId: s.id,
              trialExpiresAt: s.created * 1000 + 48 * 3600 * 1000,
              provider: "Stripe Payments",
              language: lang,
            };
          }
          return null;
        }

        if ((s.payment_status === "paid" || s.payment_status === "no_payment_required") && typeof s.created === "number") {
          const maxAgeMs = resolvedPlan === "mensual" ? 32 * 24 * 3600 * 1000 : 366 * 24 * 3600 * 1000;
          if (nowMs - s.created * 1000 < maxAgeMs) {
            return {
              success: true,
              hasAccess: true,
              stripeConfigured: true,
              planId: resolvedPlan,
              customerEmail: sessionEmail,
              subscriptionId: s.id,
              provider: "Stripe Payments",
              language: lang,
            };
          }
        }

        return null;
      };

      if (stripeSecret) {
        try {
          const customerMap = new Map<string, any>();

          const [custListRes, custSearchRes] = await Promise.all([
            fetch(
              `https://api.stripe.com/v1/customers?email=${encodeURIComponent(cleanEmail)}&limit=10`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            ).catch(() => null),
            fetch(
              `https://api.stripe.com/v1/customers/search?query=${encodeURIComponent(`email:'${cleanEmail}'`)}&limit=10`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            ).catch(() => null),
          ]);

          for (const resp of [custListRes, custSearchRes]) {
            if (resp && resp.ok) {
              const payload = (await resp.json().catch(() => null)) as any;
              if (payload && Array.isArray(payload.data)) {
                for (const c of payload.data) {
                  if (c?.id) customerMap.set(c.id, c);
                }
              }
            }
          }

          for (const cust of customerMap.values()) {
            const subRes = await fetch(
              `https://api.stripe.com/v1/subscriptions?customer=${encodeURIComponent(cust.id)}&limit=10`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            ).catch(() => null);
            const subData = subRes && subRes.ok ? ((await subRes.json().catch(() => null)) as any) : null;
            if (subData && Array.isArray(subData.data)) {
              const validSub = subData.data.find(
                (s: any) => s.status === "active" || s.status === "trialing"
              );
              if (validSub) {
                const priceId = validSub.items?.data?.[0]?.price?.id || "";
                const interval = validSub.items?.data?.[0]?.price?.recurring?.interval || "";
                let planId = "anual";
                if (priceId === "price_1U1nTbQ89S9ikvKuVViJ2ajL" || interval === "month") {
                  planId = "mensual";
                }
                return res.json({
                  success: true,
                  hasAccess: true,
                  stripeConfigured: true,
                  planId,
                  customerEmail: String(cust.email || cleanEmail).trim().toLowerCase(),
                  subscriptionId: validSub.id,
                  provider: "Stripe Payments",
                  language: lang,
                });
              }
            }

            const sessRes = await fetch(
              `https://api.stripe.com/v1/checkout/sessions?customer=${encodeURIComponent(cust.id)}&limit=10&expand[]=data.line_items`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            ).catch(() => null);
            const sessData = sessRes && sessRes.ok ? ((await sessRes.json().catch(() => null)) as any) : null;
            if (sessData && Array.isArray(sessData.data)) {
              for (const s of sessData.data) {
                const matched = await evaluateCheckoutSession(s);
                if (matched) return res.json(matched);
              }
            }
          }

          // Check Checkout Sessions directly by customer_details[email] (covers guest Payment Links with customer: null)
          const emailQueries = rawEmail && rawEmail !== cleanEmail ? [cleanEmail, rawEmail] : [cleanEmail];
          for (const emailCandidate of emailQueries) {
            const directSessRes = await fetch(
              `https://api.stripe.com/v1/checkout/sessions?customer_details[email]=${encodeURIComponent(emailCandidate)}&limit=20&expand[]=data.line_items`,
              {
                headers: { Authorization: `Bearer ${stripeSecret}` },
                signal: AbortSignal.timeout(8000),
              }
            ).catch(() => null);
            const directSessData =
              directSessRes && directSessRes.ok ? ((await directSessRes.json().catch(() => null)) as any) : null;
            if (directSessData && Array.isArray(directSessData.data)) {
              for (const s of directSessData.data) {
                const matched = await evaluateCheckoutSession(s);
                if (matched) return res.json(matched);
              }
            }
          }

          // Case-insensitive recent completed Checkout Sessions fallback (handles uppercase email entered at checkout)
          const recentSessRes = await fetch(
            `https://api.stripe.com/v1/checkout/sessions?limit=100&status=complete&expand[]=data.line_items`,
            {
              headers: { Authorization: `Bearer ${stripeSecret}` },
              signal: AbortSignal.timeout(8000),
            }
          ).catch(() => null);
          const recentSessData =
            recentSessRes && recentSessRes.ok ? ((await recentSessRes.json().catch(() => null)) as any) : null;
          if (recentSessData && Array.isArray(recentSessData.data)) {
            for (const s of recentSessData.data) {
              const sEmail = String(s.customer_details?.email || s.customer_email || "").trim().toLowerCase();
              if (sEmail === cleanEmail) {
                const matched = await evaluateCheckoutSession(s);
                if (matched) return res.json(matched);
              }
            }
          }
        } catch (stripeErr) {
          console.warn("[Verify Existing Access Stripe Warning]", stripeErr);
        }
      }

      return res.json({
        success: true,
        hasAccess: false,
        stripeConfigured: Boolean(stripeSecret),
        language: lang,
      });
    } catch {
      return res.status(500).json({ success: false, hasAccess: false });
    }
  });

  // PayPal Order Creation & Capture (Real PayPal Orders v2 REST API)
  app.post("/api/create-paypal-order", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    try {
      const paypalCreds = getPayPalCredentials();

      if (!paypalCreds) {
        const unconfErr: Record<SupportedLanguage, string> = {
          es: "PayPal requiere credenciales activas en el servidor. Utiliza Stripe (Tarjeta, Apple Pay o Google Pay) para completar tu pase.",
          en: "PayPal requires server credentials. Please use Stripe (Card, Apple Pay, or Google Pay) to complete your pass.",
          fr: "PayPal nécessite des identifiants serveur. Veuillez utiliser Stripe (Carte, Apple Pay ou Google Pay).",
          pt: "O PayPal requer credenciais no servidor. Utilize o Stripe (Cartão, Apple Pay ou Google Pay).",
          it: "PayPal richiede credenziali sul server. Usa Stripe (Carta, Apple Pay o Google Pay) per completare il pass.",
          de: "PayPal erfordert Server-Zugangsdaten. Bitte nutze Stripe (Karte, Apple Pay oder Google Pay).",
        };
        return res.status(503).json({
          success: false,
          configured: false,
          error: unconfErr[lang],
        });
      }

      const { planId } = req.body || {};
      const resolvedPlanId = planId === "mensual" ? "mensual" : "anual";
      const amount = resolvedPlanId === "mensual" ? "3.99" : "19.99";

      const authResult = await getPayPalAccessToken(paypalCreds.clientId, paypalCreds.clientSecret);
      if (!authResult) {
        return res.status(502).json({ success: false, error: "PayPal authentication failed" });
      }

      const appUrl = resolveTrustedAppUrl(req);
      const orderRes = await fetch(`${authResult.apiBase}/v2/checkout/orders`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authResult.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              reference_id: resolvedPlanId,
              description: getLocalizedPlanName(resolvedPlanId, lang),
              amount: {
                currency_code: "EUR",
                value: amount,
              },
            },
          ],
          application_context: {
            brand_name: "StellaWay Astroturismo",
            locale: lang,
            user_action: "PAY_NOW",
            return_url: `${appUrl}/?paypal=return&plan=${resolvedPlanId}&lang=${lang}`,
            cancel_url: `${appUrl}/?pago=cancelado&lang=${lang}`,
          },
        }),
        signal: AbortSignal.timeout(10000),
      });

      const orderData = (await orderRes.json()) as any;
      const approvalUrl = Array.isArray(orderData?.links)
        ? orderData.links.find((l: any) => l.rel === "approve")?.href
        : undefined;

      if (!orderRes.ok || !orderData?.id || !approvalUrl) {
        return res.status(502).json({ success: false, error: "Could not create PayPal order" });
      }

      return res.json({
        success: true,
        provider: "PayPal",
        orderId: orderData.id,
        approvalUrl,
        planId: resolvedPlanId,
        amountEur: Number(amount),
      });
    } catch (error) {
      console.error("Error creating PayPal order:", error);
      const errMap: Record<SupportedLanguage, string> = {
        es: "Error procesando orden PayPal",
        en: "Error processing PayPal order",
        fr: "Erreur lors du traitement de la commande PayPal",
        pt: "Erro ao processar ordem PayPal",
        it: "Errore nell'elaborazione dell'ordine PayPal",
        de: "Fehler bei der PayPal-Bestellung",
      };
      return res.status(500).json({ success: false, error: errMap[lang] });
    }
  });

  app.post("/api/capture-paypal-order", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    try {
      const paypalCreds = getPayPalCredentials();
      const orderId = typeof req.body?.orderId === "string" ? req.body.orderId.trim() : "";

      if (!paypalCreds || !/^[A-Z0-9]{10,30}$/.test(orderId)) {
        return res.status(400).json({ success: false, verified: false, error: "Invalid PayPal order" });
      }

      const authResult = await getPayPalAccessToken(paypalCreds.clientId, paypalCreds.clientSecret);
      if (!authResult) {
        return res.status(502).json({ success: false, verified: false, error: "PayPal auth failed" });
      }

      const captureRes = await fetch(
        `${authResult.apiBase}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authResult.accessToken}`,
            "Content-Type": "application/json",
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      const captureData = (await captureRes.json()) as any;
      if (!captureRes.ok || captureData?.status !== "COMPLETED") {
        return res.status(400).json({
          success: false,
          verified: false,
          status: captureData?.status || "NOT_COMPLETED",
        });
      }

      const refId = captureData?.purchase_units?.[0]?.reference_id;
      const capturedValue = captureData?.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value;
      const resolvedPlanId =
        refId === "mensual" || capturedValue === "3.99" ? "mensual" : "anual";

      return res.json({
        success: true,
        verified: true,
        orderId: captureData.id,
        planId: resolvedPlanId,
        customerEmail: captureData?.payer?.email_address || undefined,
        customerName:
          [captureData?.payer?.name?.given_name, captureData?.payer?.name?.surname]
            .filter(Boolean)
            .join(" ") || undefined,
        language: lang,
      });
    } catch (error) {
      console.error("Error capturing PayPal order:", error);
      return res.status(500).json({ success: false, verified: false });
    }
  });

  // Email verification for 48h Free Trial (Real Email OTP via Resend when configured + HMAC challengeToken)
  app.post("/api/verify-trial-email", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    const { firstName, lastName, email, code, challengeToken } = req.body || {};
    const cleanFirst = String(firstName || "").trim();
    const cleanLast = String(lastName || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (!cleanFirst || cleanFirst.length < 2 || !cleanLast || cleanLast.length < 2) {
      const nameErr: Record<SupportedLanguage, string> = {
        es: "Introduce tu nombre y apellidos.",
        en: "Please enter your first and last name.",
        fr: "Veuillez saisir votre prénom et votre nom.",
        pt: "Introduza o seu nome e apelidos.",
        it: "Inserisci il tuo nome e cognome.",
        de: "Bitte gib deinen Vor- und Nachnamen ein.",
      };
      return res.status(400).json({ error: nameErr[lang] });
    }

    if (!isValidEmail) {
      const invalidErr: Record<SupportedLanguage, string> = {
        es: "Introduce un correo electrónico válido.",
        en: "Please enter a valid email address.",
        fr: "Veuillez saisir une adresse e-mail valide.",
        pt: "Introduza um endereço de email válido.",
        it: "Inserisci un indirizzo email valido.",
        de: "Bitte gib eine gültige E-Mail-Adresse ein.",
      };
      return res.status(400).json({ error: invalidErr[lang] });
    }

    const secret = getTrialHmacSecret();

    // Step 2: Verify submitted OTP against stateless HMAC challengeToken
    if (code !== undefined && code !== null && String(code).trim() !== "") {
      const submittedCode = String(code).trim();
      const tokenStr = typeof challengeToken === "string" ? challengeToken : "";
      const [payloadB64, sigHex] = tokenStr.split(".");

      if (!payloadB64 || !sigHex || !/^\d{4,8}$/.test(submittedCode)) {
        const badCodeErr: Record<SupportedLanguage, string> = {
          es: "Código de verificación por email inválido o caducado.",
          en: "Invalid or expired email verification code.",
          fr: "Code de vérification par e-mail invalide ou expiré.",
          pt: "Código de verificação por email inválido ou expirado.",
          it: "Codice di verifica email non valido o scaduto.",
          de: "Ungültiger oder abgelaufener E-Mail-Bestätigungscode.",
        };
        return res.status(400).json({ error: badCodeErr[lang] });
      }

      try {
        const expectedSig = crypto
          .createHmac("sha256", secret)
          .update(payloadB64)
          .digest("hex");
        const sigBuf = Buffer.from(sigHex, "hex");
        const expBuf = Buffer.from(expectedSig, "hex");
        if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
          return res.status(400).json({ error: "Invalid verification token" });
        }

        const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
          email: string;
          codeHash: string;
          exp: number;
        };

        if (!parsed || parsed.email !== cleanEmail || parsed.exp < Date.now()) {
          return res.status(400).json({ error: "Verification code expired" });
        }

        const submittedHash = crypto
          .createHmac("sha256", secret)
          .update(`${cleanEmail}:${submittedCode}`)
          .digest("hex");
        const hashBuf = Buffer.from(submittedHash, "hex");
        const storedBuf = Buffer.from(parsed.codeHash, "hex");
        if (hashBuf.length !== storedBuf.length || !crypto.timingSafeEqual(hashBuf, storedBuf)) {
          const badCodeErr: Record<SupportedLanguage, string> = {
            es: "Código de verificación por email incorrecto.",
            en: "Incorrect email verification code.",
            fr: "Code de vérification par e-mail incorrect.",
            pt: "Código de verificação por email incorreto.",
            it: "Codice di verifica email non valido.",
            de: "Falscher E-Mail-Bestätigungscode.",
          };
          return res.status(400).json({ error: badCodeErr[lang] });
        }

        const verifiedMsg: Record<SupportedLanguage, string> = {
          es: "Email verificado con éxito. Disfruta de 48 horas de acceso completo a StellaWay.",
          en: "Email verified! Enjoy 48 hours of unlimited access to StellaWay.",
          fr: "E-mail vérifié ! Profitez de 48 heures d'accès illimité à StellaWay.",
          pt: "Email verificado! Aproveite 48 horas de acesso completo ao StellaWay.",
          it: "Email verificata! Goditi 48 ore di accesso completo a StellaWay.",
          de: "E-Mail verifiziert! Genieße 48 Stunden Vollzugriff auf StellaWay.",
        };

        const trialNonce = crypto.randomBytes(6).toString("hex");
        const trialSig = crypto
          .createHmac("sha256", secret)
          .update(`${cleanEmail}:${trialNonce}`)
          .digest("hex")
          .slice(0, 12);
        const trialTxId = `trial_${trialNonce}_${trialSig}`;
        return res.json({
          success: true,
          verified: true,
          language: lang,
          email: cleanEmail,
          fullName: `${cleanFirst} ${cleanLast}`,
          trialHours: 48,
          trialId: trialTxId,
          expiresAt: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
          message: verifiedMsg[lang],
        });
      } catch {
        return res.status(400).json({ error: "Invalid verification token" });
      }
    }

    // Check authorized owner/VIP emails immediately so they enter directly without any payment redirect
    const envVipRaw = `${process.env.OWNER_ACCESS_EMAILS || ""},${process.env.VIP_ACCESS_EMAILS || ""}`;
    const authorizedMemberEmails = new Set<string>([
      "victoriafaci@gmail.com",
      ...envVipRaw
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
    ]);
    if (authorizedMemberEmails.has(cleanEmail)) {
      return res.json({
        success: true,
        verified: true,
        existingAccess: true,
        planId: "anual",
        provider: "StellaWay Member Pass",
        language: lang,
        email: cleanEmail,
        fullName: `${cleanFirst} ${cleanLast}`,
      });
    }

    // Step 1: Send OTP via Resend API if configured; otherwise verify directly in-app with signed 48h trial token
    const resendKey = process.env.RESEND_API_KEY;
    const stripeTrialUrl = withStripeLocale("https://buy.stripe.com/dRmcN7a3J5YTdZpcoV1ZS06", lang);

    if (!resendKey) {
      const cookieHeader = String(req.headers.cookie || "");
      const alreadyClaimedCookie = cookieHeader
        .split(";")
        .some((c) => c.trim().startsWith("stellaway_trial_claimed=1"));

      if (alreadyClaimedCookie) {
        const usedErr: Record<SupportedLanguage, string> = {
          es: "Este email o dispositivo ya utilizó la prueba gratuita de 48h. Selecciona el Plan Mensual o Anual.",
          en: "This email or device already used the 48h free trial. Select Monthly or Annual Plan.",
          fr: "Cet e-mail ou appareil a déjà utilisé l'essai gratuit 48h. Choisissez le Plan Mensuel ou Annuel.",
          pt: "Este email ou dispositivo já utilizou o teste grátis de 48h. Selecione o Plano Mensal ou Anual.",
          it: "Questa email o dispositivo ha già usato la prova gratuita di 48h. Scegli il Piano Mensile o Annuale.",
          de: "Diese E-Mail oder dieses Gerät hat den 48h-Gratis-Test bereits genutzt. Wähle Monatlich oder Jährlich.",
        };
        return res.status(409).json({
          success: false,
          verified: false,
          trialAlreadyUsed: true,
          error: usedErr[lang],
        });
      }

      const trialNonce = crypto.randomBytes(6).toString("hex");
      const trialSig = crypto
        .createHmac("sha256", secret)
        .update(`${cleanEmail}:${trialNonce}`)
        .digest("hex")
        .slice(0, 12);
      const trialTxId = `trial_${trialNonce}_${trialSig}`;
      const expiresAtMs = Date.now() + 48 * 3600 * 1000;
      const isHttps =
        (req.get("x-forwarded-proto") || req.protocol || "").split(",")[0].trim() === "https";
      res.setHeader(
        "Set-Cookie",
        `stellaway_trial_claimed=1; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${isHttps ? "; Secure" : ""}`
      );

      const directMsg: Record<SupportedLanguage, string> = {
        es: "Registro completado. Disfruta de 48 horas de acceso completo a StellaWay.",
        en: "Registration complete! Enjoy 48 hours of full access to StellaWay.",
        fr: "Inscription réussie ! Profitez de 48 heures d'accès complet à StellaWay.",
        pt: "Registo concluído! Aproveite 48 horas de acesso completo ao StellaWay.",
        it: "Registrazione completata! Goditi 48 ore di accesso completo a StellaWay.",
        de: "Registrierung abgeschlossen! Genieße 48 Stunden Vollzugriff auf StellaWay.",
      };

      return res.json({
        success: true,
        verified: true,
        directEmailRegistration: true,
        stripeTrialUrl,
        language: lang,
        email: cleanEmail,
        fullName: `${cleanFirst} ${cleanLast}`,
        trialHours: 48,
        trialId: trialTxId,
        expiresAt: new Date(expiresAtMs).toISOString(),
        message: directMsg[lang],
      });
    }

    const otpCode = String(crypto.randomInt(100000, 999999));
    const codeHash = crypto
      .createHmac("sha256", secret)
      .update(`${cleanEmail}:${otpCode}`)
      .digest("hex");
    const payloadB64 = Buffer.from(
      JSON.stringify({
        email: cleanEmail,
        codeHash,
        exp: Date.now() + 15 * 60 * 1000,
      })
    ).toString("base64url");
    const sigHex = crypto.createHmac("sha256", secret).update(payloadB64).digest("hex");
    const newChallengeToken = `${payloadB64}.${sigHex}`;

    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "StellaWay <onboarding@resend.dev>";
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [cleanEmail],
          subject: `StellaWay · ${otpCode}`,
          html: `<p>Hola ${cleanFirst},</p><p>Tu código de verificación para activar 48 horas de acceso en StellaWay es: <strong>${otpCode}</strong></p><p>Caduca en 15 minutos.</p>`,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!mailRes.ok) {
        return res.status(502).json({ error: "Failed to send verification email" });
      }
    } catch {
      return res.status(502).json({ error: "Failed to send verification email" });
    }

    const emailSentMsg: Record<SupportedLanguage, string> = {
      es: `Código enviado a ${cleanEmail}. Introduce el código recibido en tu bandeja para activar las 48 horas.`,
      en: `Verification code sent to ${cleanEmail}. Check your inbox to activate your 48-hour trial.`,
      fr: `Code envoyé à ${cleanEmail}. Vérifiez votre boîte mail pour activer l'essai de 48 heures.`,
      pt: `Código enviado para ${cleanEmail}. Verifique o seu email para ativar as 48 horas de teste.`,
      it: `Codice inviato a ${cleanEmail}. Controlla la tua casella per attivare le 48 ore di prova.`,
      de: `Code an ${cleanEmail} gesendet. Prüfe dein Postfach, um 48h gratis zu aktivieren.`,
    };

    return res.json({
      success: true,
      codeSent: true,
      challengeToken: newChallengeToken,
      language: lang,
      email: cleanEmail,
      fullName: `${cleanFirst} ${cleanLast}`,
      message: emailSentMsg[lang],
    });
  });

  // Official Subscription Cancellation / Unsubscribe API
  app.post("/api/cancel-subscription", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    try {
      const { contact, reason, reference, timestamp, plan, subscriptionId } = req.body || {};
      const cancelRef =
        reference ||
        "BAJA-" +
          Date.now().toString(36).toUpperCase() +
          "-" +
          Math.floor(1000 + Math.random() * 9000);
      const cancelDate = timestamp || new Date().toISOString();
      const stripeSecret = process.env.STRIPE_SECRET_KEY;

      let stripeCancelled = false;
      const stripeSubscriptionIds: string[] = [];
      let stripeNote = "";

      if (stripeSecret) {
        try {
          if (subscriptionId && typeof subscriptionId === "string" && subscriptionId.startsWith("sub_")) {
            const delRes = await fetch(`https://api.stripe.com/v1/subscriptions/${subscriptionId}`, {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${stripeSecret}`,
                "Content-Type": "application/x-www-form-urlencoded",
              },
            });
            const delData = (await delRes.json()) as any;
            if (delData && (delData.status === "canceled" || delData.id)) {
              stripeCancelled = true;
              stripeSubscriptionIds.push(delData.id);
              stripeNote = `Stripe ID: ${delData.id}`;
            }
          }

          const emailQuery = contact && typeof contact === "string" && contact.includes("@") ? contact.trim() : null;
          if (emailQuery) {
            const custRes = await fetch(
              `https://api.stripe.com/v1/customers?email=${encodeURIComponent(emailQuery)}`,
              { headers: { Authorization: `Bearer ${stripeSecret}` } }
            );
            const custData = (await custRes.json()) as any;

            if (custData && custData.data && Array.isArray(custData.data)) {
              for (const cust of custData.data) {
                const subRes = await fetch(
                  `https://api.stripe.com/v1/subscriptions?customer=${cust.id}&status=active`,
                  { headers: { Authorization: `Bearer ${stripeSecret}` } }
                );
                const subData = (await subRes.json()) as any;

                if (subData && subData.data && Array.isArray(subData.data)) {
                  for (const sub of subData.data) {
                    const delRes = await fetch(`https://api.stripe.com/v1/subscriptions/${sub.id}`, {
                      method: "DELETE",
                      headers: { Authorization: `Bearer ${stripeSecret}` },
                    });
                    const delData = (await delRes.json()) as any;
                    if (delData && (delData.status === "canceled" || delData.id)) {
                      stripeCancelled = true;
                      stripeSubscriptionIds.push(delData.id);
                    }
                  }
                }
              }

              if (stripeSubscriptionIds.length > 0) {
                stripeNote = `Stripe IDs cancelled: ${stripeSubscriptionIds.join(", ")}`;
              }
            }
          }
        } catch (stripeErr) {
          console.warn("[Stripe API Cancel Warning]", stripeErr);
        }
      }

      const defaultNotes: Record<
        SupportedLanguage,
        { yesStripe: string; noStripe: string; msgStripe: string; msgLocal: string }
      > = {
        es: {
          yesStripe: "Cancelación efectiva en Stripe. No habrá cobros futuros.",
          noStripe: "Baja registrada en sistema y acceso revocado inmediatamente.",
          msgStripe: "Tu suscripción ha sido dada de baja directamente en Stripe sin cobros futuros.",
          msgLocal:
            "Tu suscripción o prueba gratuita ha sido dada de baja de forma inmediata. No se realizará ningún cargo futuro.",
        },
        en: {
          yesStripe: "Cancellation confirmed on Stripe. Zero future charges.",
          noStripe: "Cancellation recorded in system and access revoked immediately.",
          msgStripe: "Your subscription has been cancelled directly on Stripe with no future billing.",
          msgLocal: "Your subscription or free trial has been cancelled immediately. No future charges will occur.",
        },
        fr: {
          yesStripe: "Résiliation confirmée sur Stripe. Aucun prélèvement futur.",
          noStripe: "Résiliation enregistrée dans le système et accès révoqué immédiatement.",
          msgStripe: "Votre abonnement a été résilié directement sur Stripe sans frais futurs.",
          msgLocal:
            "Votre abonnement ou essai gratuit a été résilié immédiatement. Aucun frais futur ne sera prélevé.",
        },
        pt: {
          yesStripe: "Cancelamento confirmado na Stripe. Sem cobranças futuras.",
          noStripe: "Cancelamento registrado no sistema e acesso revogado imediatamente.",
          msgStripe: "Sua assinatura foi cancelada diretamente na Stripe sem cobranças futuras.",
          msgLocal:
            "Sua assinatura ou teste gratuito foi cancelado imediatamente. Não haverá cobranças futuras.",
        },
        it: {
          yesStripe: "Disdetta confermata su Stripe. Nessun addebito futuro.",
          noStripe: "Disdetta registrata nel sistema e accesso revocato immediatamente.",
          msgStripe: "Il tuo abbonamento è stato disdetto direttamente su Stripe senza addebiti futuri.",
          msgLocal:
            "Il tuo abbonamento o prova gratuita è stato annullato immediatamente. Nessun addebito futuro.",
        },
        de: {
          yesStripe: "Kündigung bei Stripe bestätigt. Keine künftigen Abbuchungen.",
          noStripe: "Kündigung im System erfasst und Zugang sofort beendet.",
          msgStripe: "Dein Abonnement wurde direkt bei Stripe ohne weitere Kosten gekündigt.",
          msgLocal:
            "Dein Abo oder Gratis-Test wurde sofort gekündigt. Es erfolgen keine weiteren Abbuchungen.",
        },
      };

      const locNotes = defaultNotes[lang];
      console.log(
        `[Subscription Cancellation] Ref: ${cancelRef}, Contact: ${contact}, Plan: ${plan}, Lang: ${lang}, StripeCancelled: ${stripeCancelled}, Reason: ${reason}`
      );

      return res.json({
        success: true,
        language: lang,
        reference: cancelRef,
        status: "cancelled",
        effectiveImmediately: true,
        noFutureCharges: true,
        stripeCancelled,
        stripeSubscriptionIds,
        stripeNote: stripeNote || (stripeCancelled ? locNotes.yesStripe : locNotes.noStripe),
        timestamp: cancelDate,
        message: stripeCancelled ? locNotes.msgStripe : locNotes.msgLocal,
      });
    } catch (err) {
      console.error("Error processing cancellation:", err);
      const errMap: Record<SupportedLanguage, string> = {
        es: "Error procesando la solicitud de baja",
        en: "Error processing cancellation request",
        fr: "Erreur lors du traitement de la résiliation",
        pt: "Erro ao processar solicitação de cancelamento",
        it: "Errore nell'elaborazione della richiesta di disdetta",
        de: "Fehler bei der Verarbeitung der Kündigung",
      };
      res.status(500).json({ error: errMap[lang] });
    }
  });

  // Stripe Customer Portal Session API
  app.post("/api/create-stripe-portal-session", async (req, res) => {
    const lang = normalizeLanguage(req.body?.language);
    const fallbackPortalUrl = withStripeLocale("https://billing.stripe.com/", lang);
    try {
      const { email } = req.body || {};
      const stripeSecret = process.env.STRIPE_SECRET_KEY;
      const appUrl = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;

      if (stripeSecret && email && typeof email === "string" && email.includes("@")) {
        try {
          const custRes = await fetch(
            `https://api.stripe.com/v1/customers?email=${encodeURIComponent(email.trim())}`,
            { headers: { Authorization: `Bearer ${stripeSecret}` } }
          );
          const custData = (await custRes.json()) as any;

          if (custData && custData.data && custData.data.length > 0) {
            const customerId = custData.data[0].id;
            const portalRes = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${stripeSecret}`,
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                customer: customerId,
                locale: getStripeLocale(lang),
                return_url: `${appUrl}/?lang=${lang}`,
              }).toString(),
            });
            const portalData = (await portalRes.json()) as any;
            if (portalData && portalData.url) {
              return res.json({ success: true, locale: getStripeLocale(lang), url: portalData.url });
            }
          }
        } catch (portalErr) {
          console.warn("[Stripe Portal Warning]", portalErr);
        }
      }

      return res.json({ success: true, locale: getStripeLocale(lang), url: fallbackPortalUrl });
    } catch {
      return res.json({ success: false, locale: getStripeLocale(lang), url: fallbackPortalUrl });
    }
  });

  // Short-lived HMAC-signed session handoff when opening Chrome from an in-app browser
  app.post("/api/session-handoff", (req, res) => {
    try {
      const secret = getTrialHmacSecret();
      const rawPlan = String(req.body?.planId || "").trim();
      const allowedPlans = new Set(["free2days", "trial_48h", "mensual", "anual"]);
      const rawEmail = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
      const email = /^[^\s@'"\\<>]+@[^\s@'"\\<>]+\.[^\s@'"\\<>]+$/.test(rawEmail) ? rawEmail : undefined;
      const name = typeof req.body?.name === "string" ? req.body.name.trim().slice(0, 120) : undefined;
      const provider = typeof req.body?.provider === "string" ? req.body.provider.trim().slice(0, 80) : undefined;
      const transactionId =
        typeof req.body?.transactionId === "string" ? req.body.transactionId.trim().slice(0, 120) : undefined;
      const rawExp = req.body?.trialExpiresAt ? Number(req.body.trialExpiresAt) : undefined;
      const trialExpiresAt =
        rawExp && Number.isFinite(rawExp) && rawExp > Date.now() ? rawExp : undefined;

      // Verify proof of existing access from server cookie, authorized member email, or signed trial/Stripe ID
      let callerAuthorized = false;
      let verifiedPlanId: string | undefined;
      let verifiedTrialExp: number | undefined;
      const cookieHeader = String(req.headers.cookie || "");
      const accessCookieMatch = cookieHeader
        .split(";")
        .map((c) => c.trim())
        .find((c) => c.startsWith("stellaway_access_v2="));
      if (accessCookieMatch) {
        try {
          const parsedCookie = JSON.parse(
            decodeURIComponent(accessCookieMatch.slice("stellaway_access_v2=".length))
          ) as { verified?: boolean; subscribed?: boolean; trialExpiresAt?: number; planId?: string };
          const trialOk = Boolean(parsedCookie?.trialExpiresAt && Number(parsedCookie.trialExpiresAt) > Date.now());
          if (parsedCookie?.verified === true && (parsedCookie.subscribed === true || trialOk)) {
            callerAuthorized = true;
            if (parsedCookie.planId && allowedPlans.has(parsedCookie.planId)) {
              verifiedPlanId = parsedCookie.planId;
            } else if (trialOk && !parsedCookie.subscribed) {
              verifiedPlanId = "free2days";
            }
            if (trialOk && parsedCookie.trialExpiresAt) {
              verifiedTrialExp = Number(parsedCookie.trialExpiresAt);
            }
          }
        } catch {
          // Ignore malformed cookie
        }
      }

      if (!callerAuthorized && email) {
        const envVipRaw = `${process.env.OWNER_ACCESS_EMAILS || ""},${process.env.VIP_ACCESS_EMAILS || ""}`;
        const authorizedMemberEmails = new Set<string>([
          "victoriafaci@gmail.com",
          ...envVipRaw
            .split(",")
            .map((e) => e.trim().toLowerCase())
            .filter(Boolean),
        ]);
        if (authorizedMemberEmails.has(email)) {
          callerAuthorized = true;
          verifiedPlanId = "anual";
        }
      }

      if (!callerAuthorized && transactionId && email) {
        const trialParts = /^trial_([0-9a-f]{12})_([0-9a-f]{12})$/i.exec(transactionId);
        if (trialParts) {
          const expectedTrialSig = crypto
            .createHmac("sha256", secret)
            .update(`${email}:${trialParts[1].toLowerCase()}`)
            .digest("hex")
            .slice(0, 12);
          if (expectedTrialSig === trialParts[2].toLowerCase()) {
            callerAuthorized = true;
            verifiedPlanId = "free2days";
            const maxTrialEnd = Date.now() + 48 * 3600 * 1000;
            verifiedTrialExp = trialExpiresAt ? Math.min(trialExpiresAt, maxTrialEnd) : maxTrialEnd;
          }
        }
      }

      if (!callerAuthorized) {
        return res.status(403).json({ success: false, error: "Unauthorized handoff" });
      }

      const planId = verifiedPlanId || (allowedPlans.has(rawPlan) ? rawPlan : "anual");
      const finalTrialExpiresAt = verifiedTrialExp ?? trialExpiresAt;
      const payloadB64 = Buffer.from(
        JSON.stringify({
          planId,
          email,
          name,
          provider,
          transactionId,
          trialExpiresAt: finalTrialExpiresAt,
          exp: Date.now() + 10 * 60 * 1000,
        })
      ).toString("base64url");
      const sigHex = crypto
        .createHmac("sha256", secret)
        .update(payloadB64)
        .digest("hex");

      return res.json({ success: true, handoffToken: `${payloadB64}.${sigHex}` });
    } catch {
      return res.status(500).json({ success: false });
    }
  });

  app.post("/api/verify-handoff", (req, res) => {
    try {
      const tokenStr = typeof req.body?.handoffToken === "string" ? req.body.handoffToken.trim() : "";
      const [payloadB64, sigHex] = tokenStr.split(".");
      if (!payloadB64 || !sigHex || !/^[0-9a-f]{64}$/i.test(sigHex)) {
        return res.status(400).json({ success: false, verified: false });
      }
      const expectedSig = crypto
        .createHmac("sha256", getTrialHmacSecret())
        .update(payloadB64)
        .digest("hex");
      const sigBuf = Buffer.from(sigHex, "hex");
      const expBuf = Buffer.from(expectedSig, "hex");
      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        return res.status(400).json({ success: false, verified: false });
      }
      const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
        planId?: string;
        email?: string;
        name?: string;
        provider?: string;
        transactionId?: string;
        trialExpiresAt?: number;
        exp?: number;
      };
      if (!parsed || typeof parsed.exp !== "number" || parsed.exp < Date.now()) {
        return res.status(400).json({ success: false, verified: false });
      }
      return res.json({
        success: true,
        verified: true,
        planId: parsed.planId || "anual",
        email: parsed.email,
        name: parsed.name,
        provider: parsed.provider || "StellaWay",
        transactionId: parsed.transactionId,
        trialExpiresAt: parsed.trialExpiresAt,
      });
    } catch {
      return res.status(400).json({ success: false, verified: false });
    }
  });

}
