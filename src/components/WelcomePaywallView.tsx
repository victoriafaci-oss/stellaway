import React, { useState, useEffect } from 'react';
import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { StellaLogo } from './StellaLogo';
import { SubscriptionCancellationModal } from './SubscriptionCancellationModal';
import { withStripeLocale, getLocalizedPlanName } from '../lib/i18nHelpers';
import {
  hasAppAccess,
  isAiStudioEnvironment,
  isV2OpenMode,
  markPendingStripeCheckout,
  persistAppAccess,
} from '../lib/previewAccess';
import { isEmbeddedInAppBrowser } from '../lib/firebase';
import heroNebulaImg from '../assets/images/v2_hero_nebula_sky_1795505139848.jpg';

interface WelcomePaywallViewProps {
  onEnterApp: () => void;
  onNavigateTab?: (tab: ActiveTab) => void;
  nightVision?: boolean;
  selectedPlanDefault?: 'free2days' | 'mensual' | 'anual';
  onTriggerInstall?: () => void;
}

function safeStorageGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage access errors
  }
}

export const WelcomePaywallView: React.FC<WelcomePaywallViewProps> = ({
  onEnterApp,
  onNavigateTab,
  nightVision,
  selectedPlanDefault = 'anual',
  onTriggerInstall,
}) => {
  const { t, language } = useLanguage();
  const { user, signIn, saveUserProfileData, authErrorCode, clearAuthError } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'free2days' | 'mensual' | 'anual'>(selectedPlanDefault);
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
  const [restoreEmail, setRestoreEmail] = useState('');
  const [restoreStatusMsg, setRestoreStatusMsg] = useState('');
  const [restoreErrorMsg, setRestoreErrorMsg] = useState('');
  const [isRestoringAccess, setIsRestoringAccess] = useState(false);

  useEffect(() => {
    if (selectedPlanDefault) {
      setSelectedPlan(selectedPlanDefault);
    }
  }, [selectedPlanDefault]);

  // Email + Name verification state for 48h Free Trial (no phone required)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [trialEmail, setTrialEmail] = useState('');
  const [emailCode, setEmailCode] = useState('');
  const [trialChallengeToken, setTrialChallengeToken] = useState('');
  const [emailTrialOtpEnabled, setEmailTrialOtpEnabled] = useState(false);
  const [emailStep, setEmailStep] = useState<'form' | 'code' | 'verified'>('form');
  const [trialError, setTrialError] = useState('');
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);
  const [activeTrialEmail, setActiveTrialEmail] = useState<string | null>(null);

  // Payment gateways status & payment state (Stripe & PayPal)
  const [gatewaysStatus, setGatewaysStatus] = useState<{
    stripe: { connected: boolean; mode: string; paymentLinks?: Record<string, string> };
    paypal: { connected: boolean; mode: string };
  }>({
    stripe: {
      connected: true,
      mode: 'payment_links',
      paymentLinks: {
        free48h: 'https://buy.stripe.com/dRmcN7a3J5YTdZpcoV1ZS06',
        mensual: 'https://buy.stripe.com/8x28wR0t9drldZp9cJ1ZS04',
        anual: 'https://buy.stripe.com/8x24gBgs7bjd3kL0Gd1ZS05',
      },
    },
    paypal: { connected: false, mode: 'unconfigured' },
  });

  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [paymentNotice, setPaymentNotice] = useState('');
  const [paymentSuccessData, setPaymentSuccessData] = useState<{
    provider: string;
    transactionId: string;
    amount: string;
    planId: 'free2days' | 'mensual' | 'anual';
  } | null>(null);

  // Billing prefill fields for hosted Stripe Checkout
  const [billingEmail, setBillingEmail] = useState(() => safeStorageGet('stellaway_user_email') || '');
  const [cardHolder, setCardHolder] = useState('');

  // Check saved subscription, trial, or preview status
  const v2Mode = isV2OpenMode();
  const [v2PreviewState, setV2PreviewState] = useState<'post_register' | 'paywall'>('post_register');
  const hasAccess = hasAppAccess() || Boolean(paymentSuccessData);
  const showUnlockedVisual = v2Mode ? v2PreviewState === 'post_register' : hasAccess;

  const getGoogleErrorMessage = (code?: string | null): string => {
    const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
    switch (code) {
      case 'auth/unauthorized-domain':
        return `${t(
          'welcomeRestoreGoogleUnauthorizedDomain',
          'Este dominio aún no está autorizado en Firebase Auth. Añádelo en Firebase Console → Authentication → Settings → Authorized domains:'
        )} ${currentHost}`;
      case 'auth/popup-blocked':
        return t(
          'welcomeRestoreGooglePopupBlocked',
          'Tu navegador bloqueó la ventana de Google. Permite las ventanas emergentes o abre StellaWay en Safari / Chrome.'
        );
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return t(
          'welcomeRestoreGooglePopupClosed',
          'Se cerró la ventana de acceso de Google antes de completar el inicio de sesión. Inténtalo de nuevo.'
        );
      case 'stellaway/embedded-browser':
        return t(
          'welcomeRestoreGoogleEmbeddedBrowser',
          'Estás dentro del navegador interno de una app (WhatsApp/Instagram). Pulsa en los 3 puntos o Compartir y selecciona «Abrir en Safari / Chrome» para entrar con Google.'
        );
      case 'auth/network-request-failed':
        return t(
          'welcomeRestoreGoogleNetworkErr',
          'Error de red al conectar con Google. Comprueba tu conexión e inténtalo de nuevo.'
        );
      default:
        return t('welcomeRestoreGoogleErr', 'No se pudo iniciar sesión con Google. Inténtalo de nuevo.');
    }
  };

  useEffect(() => {
    if (authErrorCode) {
      setRestoreErrorMsg(getGoogleErrorMessage(authErrorCode));
    }
  }, [authErrorCode]);

  // Check saved trial on mount & listen for payment notices
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const savedTrialContact =
      safeStorageGet('stellaway_trial_email') || safeStorageGet('stellaway_trial_phone');
    const trialExpires = safeStorageGet('stellaway_trial_expires');
    if (savedTrialContact && trialExpires && Number(trialExpires) > Date.now()) {
      setActiveTrialEmail(savedTrialContact);
      setEmailStep('verified');
    }

    const handlePaymentNotice = (e: Event) => {
      const noticeType = (e as CustomEvent<{ type?: string }>).detail?.type;
      if (noticeType === 'cancelled') {
        setPaymentNotice(
          t('welcomePaymentCancelledNotice', 'El pago fue cancelado. Puedes intentarlo de nuevo cuando quieras seleccionando un plan abajo.')
        );
      } else if (noticeType === 'verification_failed') {
        setPaymentNotice(
          t('welcomePaymentVerifyFailedNotice', 'No pudimos confirmar automáticamente el pago. Si ya completaste el pago, introduce tu email en «Recuperar Acceso».')
        );
      } else if (noticeType === 'needs_email_verification') {
        setPaymentNotice(
          t('welcomePaymentEmailCheckNotice', 'Para completar la activación de tu pase Stripe, introduce arriba el mismo correo con el que pagaste y pulsa «Recuperar Acceso».')
        );
      }
    };

    window.addEventListener('stellaway-payment-notice', handlePaymentNotice);
    return () => {
      window.removeEventListener('stellaway-payment-notice', handlePaymentNotice);
    };
  }, [t]);

  useEffect(() => {
    fetch(`/api/payment-config?lang=${encodeURIComponent(language)}`)
      .then((res) => res.json())
      .then((data) => {
        setEmailTrialOtpEnabled(Boolean(data?.emailTrialOtpEnabled));
        if (data?.gateways) {
          setGatewaysStatus({
            stripe: {
              connected: Boolean(data.gateways.stripe?.connected),
              mode: data.gateways.stripe?.mode || 'payment_links',
              paymentLinks: data.gateways.stripe?.paymentLinks,
            },
            paypal: {
              connected: Boolean(data.gateways.paypal?.connected),
              mode: data.gateways.paypal?.mode || 'unconfigured',
            },
          });
        }
      })
      .catch(() => {
        setEmailTrialOtpEnabled(false);
      });
  }, [language]);

  const handleNavigate = (tab: ActiveTab) => {
    if (!hasAccess) {
      const targetElement = document.getElementById('planes-pago');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      setTrialError(t('welcomeErrProtected', 'Acceso protegido: selecciona 48h gratis o una suscripción para entrar.'));
      return;
    }

    if (onNavigateTab) {
      onNavigateTab(tab);
    } else {
      onEnterApp();
    }
  };

  // Handle Name + Email submission for 48-hour free trial
  const handleSendEmailCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrialError('');
    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanEmail = trialEmail.trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (cleanFirst.length < 2 || cleanLast.length < 2) {
      setTrialError(t('welcomeErrInvalidName', 'Por favor introduce tu nombre y apellidos.'));
      return;
    }

    if (!isValidEmail) {
      setTrialError(t('welcomeErrInvalidPhone', 'Por favor introduce un correo electrónico válido.'));
      return;
    }

    let usedEmails: string[] = [];
    try {
      const parsed = JSON.parse(safeStorageGet('stellaway_used_trial_emails') || '[]');
      if (Array.isArray(parsed)) usedEmails = parsed;
    } catch {
      usedEmails = [];
    }
    const deviceUsed = safeStorageGet('stellaway_device_trial_used');

    setIsVerifyingEmail(true);
    try {
      safeStorageSet('stellaway_user_email', cleanEmail);
      safeStorageSet('stellaway_pending_checkout_email', cleanEmail);

      // Before enforcing local device trial limit, verify if this email already holds active access
      try {
        const accessRes = await fetch('/api/verify-existing-access', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, language }),
        });
        if (accessRes.ok) {
          const accessData = await accessRes.json();
          if (accessData?.hasAccess) {
            const resolvedPlanId = accessData.planId || 'anual';
            persistAppAccess({
              planId: resolvedPlanId,
              email: accessData.customerEmail || cleanEmail,
              name: `${cleanFirst} ${cleanLast}`.trim(),
              trialExpiresAt: accessData.trialExpiresAt,
              provider: accessData.provider || 'Stripe Payments',
              transactionId: accessData.subscriptionId,
            });
            if (user) {
              saveUserProfileData({
                subscriptionPlan: resolvedPlanId,
                accessActive: true,
                trialEmail: accessData.customerEmail || cleanEmail,
                ...(accessData.trialExpiresAt ? { trialExpiresAt: accessData.trialExpiresAt } : {}),
                paymentProvider: accessData.provider || 'Stripe Payments',
              }).catch(() => {});
            }
            onEnterApp();
            return;
          }
        }
      } catch {
        // Proceed with standard 48h registration flow
      }

      if (usedEmails.includes(cleanEmail) || deviceUsed === 'true') {
        setTrialError(t('welcomeErrPhoneUsed', 'Este email o dispositivo ya utilizó la prueba gratuita de 48h. Selecciona el Plan Mensual o Anual.'));
        return;
      }

      const res = await fetch('/api/verify-trial-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: cleanFirst, lastName: cleanLast, email: cleanEmail, language }),
      });
      const data = await res.json();

      if (res.ok && data?.verified === true) {
        const resolvedPlanId = data.planId || 'free2days';
        const isTrial = resolvedPlanId === 'free2days' || resolvedPlanId === 'trial_48h';
        const trialExpiresAt = isTrial
          ? data.expiresAt
            ? new Date(data.expiresAt).getTime()
            : Date.now() + 48 * 3600 * 1000
          : undefined;
        persistAppAccess({
          planId: resolvedPlanId,
          email: data.email || cleanEmail,
          name: `${cleanFirst} ${cleanLast}`.trim(),
          trialExpiresAt,
          provider: data.provider || 'StellaWay 48h Trial',
          transactionId: data.trialId,
        });

        if (user) {
          saveUserProfileData({
            subscriptionPlan: resolvedPlanId,
            accessActive: true,
            trialEmail: data.email || cleanEmail,
            ...(trialExpiresAt ? { trialExpiresAt } : {}),
            paymentProvider: data.provider || 'StellaWay 48h Trial',
          }).catch(() => {});
        }

        setActiveTrialEmail(data.email || cleanEmail);
        setEmailStep('verified');
        onEnterApp();
        if (onTriggerInstall) {
          onTriggerInstall();
        } else {
          window.dispatchEvent(new CustomEvent('open-install-modal'));
        }
        return;
      }

      if (res.ok && data?.codeSent && data?.challengeToken) {
        setTrialChallengeToken(data.challengeToken);
        setEmailStep('code');
      } else {
        setTrialError(
          data?.error ||
            t('welcomeErrSendEmail', 'No se pudo completar el registro. Prueba de nuevo o activa las 48h gratis con Stripe.')
        );
      }
    } catch {
      setTrialError(
        t('welcomeErrSendEmail', 'No se pudo conectar para enviar el código. Puedes activar las 48h gratis directamente con Stripe.')
      );
    } finally {
      setIsVerifyingEmail(false);
    }
  };

  // Handle Email verification code confirmation
  const handleVerifyEmailCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrialError('');
    const cleanCode = emailCode.trim();
    if (cleanCode.length < 4 || !trialChallengeToken) {
      setTrialError(t('welcomeErrCodeLength', 'Introduce el código de verificación enviado a tu correo electrónico.'));
      return;
    }

    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanEmail = trialEmail.trim().toLowerCase();
    setIsVerifyingEmail(true);

    try {
      const res = await fetch('/api/verify-trial-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: cleanFirst,
          lastName: cleanLast,
          email: cleanEmail,
          code: cleanCode,
          challengeToken: trialChallengeToken,
          language,
        }),
      });
      const data = await res.json();

      if (res.ok && data?.verified === true) {
        const trialExpiresAt = data.expiresAt ? new Date(data.expiresAt).getTime() : Date.now() + 48 * 3600 * 1000;
        persistAppAccess({
          planId: 'free2days',
          email: cleanEmail,
          name: `${cleanFirst} ${cleanLast}`.trim(),
          trialExpiresAt,
          provider: 'StellaWay 48h Trial',
          transactionId: data.trialId,
        });

        if (user) {
          saveUserProfileData({
            subscriptionPlan: 'free2days',
            accessActive: true,
            trialEmail: cleanEmail,
            trialExpiresAt,
            paymentProvider: 'StellaWay 48h Trial',
          }).catch(() => {});
        }

        setActiveTrialEmail(cleanEmail);
        setEmailStep('verified');
        onEnterApp();
        if (onTriggerInstall) {
          onTriggerInstall();
        } else {
          window.dispatchEvent(new CustomEvent('open-install-modal'));
        }
      } else {
        setTrialError(
          data?.error ||
            t('welcomeErrInvalidCode', 'Código de verificación incorrecto o caducado. Comprueba tu bandeja de entrada.')
        );
      }
    } catch {
      setTrialError(
        t('welcomeErrVerifyNetwork', 'Error de conexión al verificar el código. Inténtalo de nuevo.')
      );
    } finally {
      setIsVerifyingEmail(false);
    }
  };

  // Direct Stripe Payment Links (StellaWay Official)
  const STRIPE_DIRECT_PAYMENT_LINKS: Record<string, string> = {
    free2days: 'https://buy.stripe.com/dRmcN7a3J5YTdZpcoV1ZS06',
    mensual: 'https://buy.stripe.com/8x28wR0t9drldZp9cJ1ZS04',
    anual: 'https://buy.stripe.com/8x24gBgs7bjd3kL0Gd1ZS05',
  };

  const getDirectStripeUrl = (planKey: string) => {
    const raw =
      gatewaysStatus.stripe.paymentLinks?.[planKey === 'free2days' ? 'free48h' : planKey] ||
      STRIPE_DIRECT_PAYMENT_LINKS[planKey] ||
      STRIPE_DIRECT_PAYMENT_LINKS.anual;
    const localized = withStripeLocale(raw, language);
    const cleanEmail = billingEmail.trim().toLowerCase();
    if (cleanEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      try {
        const parsed = new URL(localized);
        parsed.searchParams.set('prefilled_email', cleanEmail);
        return parsed.toString();
      } catch {
        return localized;
      }
    }
    return localized;
  };

  // Handle Stripe Payment (Always redirects to real Stripe Checkout / Payment Link)
  const handleStripePayment = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setPaymentError('');
    setIsProcessingPayment(true);

    try {
      const cleanEmail = billingEmail.trim().toLowerCase();
      if (cleanEmail) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
          setPaymentError(t('welcomeErrInvalidPhone', 'Por favor introduce un correo electrónico válido.'));
          setIsProcessingPayment(false);
          return;
        }
        safeStorageSet('stellaway_user_email', cleanEmail);
        safeStorageSet('stellaway_pending_checkout_email', cleanEmail);
      }

      markPendingStripeCheckout(selectedPlan, 'checkout');

      const res = await fetch('/api/create-stripe-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan,
          customerName: cardHolder.trim() || undefined,
          customerEmail: cleanEmail || undefined,
          language,
        }),
      });

      const data = await res.json();

      if (res.ok && data?.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      window.location.href = getDirectStripeUrl(selectedPlan);
    } catch (err) {
      console.error('Error in Stripe payment flow:', err);
      markPendingStripeCheckout(selectedPlan, 'checkout');
      window.location.href = getDirectStripeUrl(selectedPlan);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // Handle PayPal Payment (Redirects to real PayPal approval URL when configured)
  const handlePayPalPayment = async () => {
    setPaymentError('');
    if (!gatewaysStatus.paypal.connected) {
      setPaymentError(
        t(
          'welcomePaypalUnavailableErr',
          'PayPal no está activado en el servidor en este momento. Utiliza Stripe (Tarjeta, Apple Pay o Google Pay) para completar tu suscripción.'
        )
      );
      return;
    }

    setIsProcessingPayment(true);
    try {
      const cleanEmail = billingEmail.trim().toLowerCase();
      if (cleanEmail) {
        safeStorageSet('stellaway_user_email', cleanEmail);
        safeStorageSet('stellaway_pending_checkout_email', cleanEmail);
      }

      const res = await fetch('/api/create-paypal-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan,
          customerEmail: cleanEmail || undefined,
          language,
        }),
      });

      const data = await res.json();
      if (res.ok && data?.approvalUrl) {
        window.location.href = data.approvalUrl;
        return;
      }

      setPaymentError(
        data?.error ||
          t('welcomePaypalOrderErr', 'No se pudo iniciar PayPal Express. Prueba con Stripe.')
      );
    } catch (err) {
      console.error('Error in PayPal payment flow:', err);
      setPaymentError(
        t('welcomePaypalOrderErr', 'No se pudo conectar con PayPal Express. Prueba con Stripe.')
      );
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleRestoreByEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setRestoreErrorMsg('');
    setRestoreStatusMsg('');
    const cleanEmail = restoreEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setRestoreErrorMsg(t('welcomeErrInvalidPhone', 'Por favor introduce un correo electrónico válido.'));
      return;
    }

    setIsRestoringAccess(true);
    try {
      safeStorageSet('stellaway_user_email', cleanEmail);

      // Check if an active non-expired local trial matches this email
      const savedTrialEmail = safeStorageGet('stellaway_trial_email')?.toLowerCase();
      const savedTrialExpires = Number(safeStorageGet('stellaway_trial_expires') || '0');
      if (savedTrialEmail === cleanEmail && savedTrialExpires > Date.now()) {
        persistAppAccess({
          planId: 'free2days',
          email: cleanEmail,
          trialExpiresAt: savedTrialExpires,
          provider: 'StellaWay 48h Trial',
        });
        onEnterApp();
        return;
      }

      const res = await fetch('/api/verify-existing-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, language }),
      });
      const data = await res.json();
      if (res.ok && data?.hasAccess) {
        const resolvedPlanId = data.planId || 'anual';
        persistAppAccess({
          planId: resolvedPlanId,
          email: data.customerEmail || cleanEmail,
          trialExpiresAt: data.trialExpiresAt,
          provider: data.provider || 'Stripe Payments',
          transactionId: data.subscriptionId,
        });
        if (user) {
          saveUserProfileData({
            subscriptionPlan: resolvedPlanId,
            accessActive: true,
            trialEmail: data.customerEmail || cleanEmail,
            ...(data.trialExpiresAt ? { trialExpiresAt: data.trialExpiresAt } : {}),
            paymentProvider: data.provider || 'Stripe Payments',
          }).catch(() => {});
        }
        onEnterApp();
        return;
      }

      if (data?.stripeConfigured === false) {
        setRestoreErrorMsg(
          t(
            'welcomeRestoreStripeUnconfigured',
            'La verificación automática por email requiere configurar STRIPE_SECRET_KEY en las variables de entorno del servidor (Vercel). Si vinculaste tu cuenta antes, prueba «Entrar con Google».'
          )
        );
        return;
      }

      setRestoreErrorMsg(
        t(
          'welcomeRestoreNotFound',
          'No encontramos una suscripción activa para ese email. Si usaste Google, pulsa «Entrar con Google», o activa tu pase abajo.'
        )
      );
    } catch {
      setRestoreErrorMsg(
        t(
          'welcomeRestoreNetworkErr',
          'No se pudo comprobar tu suscripción en este momento. Inténtalo de nuevo o entra con Google.'
        )
      );
    } finally {
      setIsRestoringAccess(false);
    }
  };

  const handleRestoreWithGoogle = async () => {
    setRestoreErrorMsg('');
    setRestoreStatusMsg('');
    clearAuthError();
    setIsRestoringAccess(true);
    try {
      const result = await signIn();
      if (result?.redirected) {
        setRestoreStatusMsg(
          t('welcomeRestoreGoogleRedirecting', 'Redirigiendo a Google para iniciar sesión...')
        );
        return;
      }

      if (result?.recoveredAccess || hasAppAccess()) {
        onEnterApp();
        return;
      }

      const signedEmail = result?.user?.email || '';
      if (signedEmail && !restoreEmail) {
        setRestoreEmail(signedEmail);
      }

      setRestoreErrorMsg(
        `${t(
          'welcomeRestoreGoogleConnectedNoPass',
          'Cuenta Google conectada, pero no encontramos un pase activo asociado a ese email. Si pagaste con otro correo, introdúcelo abajo en «Recuperar Acceso».'
        )}${signedEmail ? ` (${signedEmail})` : ''}`
      );
    } catch (err: any) {
      setRestoreErrorMsg(getGoogleErrorMessage(err?.code));
    } finally {
      setIsRestoringAccess(false);
    }
  };

  const handleSelectPlan = (plan: 'free2days' | 'mensual' | 'anual') => {
    setSelectedPlan(plan);
    setTrialError('');
    setTimeout(() => {
      const checkoutEl = document.getElementById('checkout-action-section');
      if (checkoutEl) {
        checkoutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <div
      id="welcome-top"
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-20 space-y-8 animate-fadeIn text-slate-100"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* V2 STUDIO ONLY: Switcher to inspect both Post-Registration Confirmation & Pre-Registration Plans */}
      {v2Mode && (
        <div className="rounded-2xl p-4 bg-emerald-950/50 border border-emerald-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-300">
              <span className="material-symbols-outlined text-base">visibility</span>
              <span>V2 Abierta · Vista Página Intermedia (Post-Registro / Planes)</span>
            </div>
            <p className="text-[11px] text-slate-200">
              Alterna para revisar cómo ven esta página tras registrarse o antes de elegir plan, sin pasar por la pasarela.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setV2PreviewState('post_register')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                v2PreviewState === 'post_register'
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                  : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
              }`}
            >
              Post-Registro (Activa)
            </button>
            <button
              type="button"
              onClick={() => setV2PreviewState('paywall')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                v2PreviewState === 'paywall'
                  ? 'bg-amber-300 text-slate-950 border-amber-200'
                  : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
              }`}
            >
              Planes & Pasarela
            </button>
            <button
              type="button"
              onClick={onEnterApp}
              className="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-sky-400 hover:bg-sky-300 text-slate-950 cursor-pointer transition-colors flex items-center gap-1"
            >
              <span>Entrar al Interior</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      )}

      {/* V2 POST-REGISTRATION CONFIRMATION PREVIEW CARD (Exact screen users see right after registering/paying) */}
      {v2Mode && v2PreviewState === 'post_register' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-emerald-950/45 border border-emerald-400/50 space-y-5 text-center shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-emerald-400 text-slate-950 mx-auto flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl font-bold">check</span>
          </div>
          <div>
            <span className="inline-block text-[11px] font-bold text-emerald-300 uppercase tracking-wider mb-1">
              Vista Post-Registro / Post-Pago
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {t('welcomeSuccessTitle', '¡Suscripción Activada con Éxito!')}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1">
              {t('welcomeProcessedBy', 'Procesado por')} <strong>Stripe Payments / StellaWay</strong> ·{' '}
              {t('welcomeStatusActiveValue', 'Activo · Acceso Total')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (onTriggerInstall) {
                  onTriggerInstall();
                } else {
                  window.dispatchEvent(new CustomEvent('open-install-modal'));
                }
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">install_mobile</span>
              <span>{t('welcomeInstallIconPhoneBtn', 'Poner Icono en Pantalla de mi Teléfono')}</span>
            </button>

            <button
              type="button"
              onClick={onEnterApp}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>{t('welcomeEnterDashboard', 'Entrar al Dashboard de Astroturismo')}</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-amber-400/15 border border-amber-300/40 text-amber-100 text-xs font-semibold leading-relaxed max-w-md mx-auto flex items-start gap-2 text-left">
            <span className="material-symbols-outlined text-amber-300 text-base shrink-0 mt-0.5">phone_iphone</span>
            <span>
              {t(
                'installIosBannerNotice',
                '¿Tienes iPhone? En Apple se añade desde Safari: toca Compartir (□↑) → «Añadir a la pantalla de inicio» → «Añadir».'
              )}
            </span>
          </div>
        </div>
      )}

      {/* 1. HERO BRANDING & WELCOME BANNER */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-10 border border-white/15 bg-[#0B0F1A] shadow-2xl">
        {/* High-contrast Milky Way backdrop with measured dark scrim */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={heroNebulaImg}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(6,8,15,0.92) 0%, rgba(11,15,26,0.78) 55%, rgba(6,8,15,0.94) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block text-xs font-semibold text-amber-300 tracking-wide">
              {t('welcomePlatformBadge', 'Plataforma Oficial de Astroturismo & Observación Estelar')}
            </span>

            <h1
              id="welcome-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]"
            >
              {t('welcomeTitle', 'Bienvenido a')}{' '}
              <span
                className="italic font-semibold text-[#FFD700]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('welcomeSubtitle', 'StellaWay Astroturismo')}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t(
                'welcomeDesc',
                'Descubre los mejores cielos oscuros de España, telemetría atmosférica en tiempo real, mapas satelitales de contaminación lumínica (Bortle 1 a 9) y la cobertura más avanzada para el Gran Eclipse Total Solar 2027.'
              )}
            </p>

            {/* MODULES ACCESS STRIP */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold text-slate-300">
                  {t('welcomeModulesTitle', 'Módulos y Funciones Incluidas')}
                </span>
                {showUnlockedVisual ? (
                  <span className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    <span>{t('welcomeStatusActive', '✓ Acceso Activo Desbloqueado')}</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-amber-300 font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">lock</span>
                    <span>{t('welcomeModulesLock', 'Requiere Registro o Pase Activo')}</span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleNavigate('events')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border cursor-pointer ${
                    showUnlockedVisual
                      ? 'bg-white/10 hover:bg-white/20 border-white/25 text-white'
                      : 'bg-[#06080F]/70 border-white/15 text-slate-300 hover:border-amber-300/50 hover:text-white'
                  }`}
                  title={showUnlockedVisual ? t('events', 'Eventos Estelares') : t('welcomeModulesLock', 'Requiere Registro o Pase Activo')}
                >
                  <span className="material-symbols-outlined text-sm text-amber-300">flare</span>
                  <span>{t('events', 'Eventos Estelares')}</span>
                  {!showUnlockedVisual && <span className="material-symbols-outlined text-[13px] text-amber-300/80 ml-0.5">lock</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate('shop')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border cursor-pointer ${
                    showUnlockedVisual
                      ? 'bg-white/10 hover:bg-white/20 border-white/25 text-white'
                      : 'bg-[#06080F]/70 border-white/15 text-slate-300 hover:border-amber-300/50 hover:text-white'
                  }`}
                  title={showUnlockedVisual ? t('shopMenuTitle', 'Tienda Astronómica') : t('welcomeModulesLock', 'Requiere Registro o Pase Activo')}
                >
                  <span className="material-symbols-outlined text-sm text-amber-300">storefront</span>
                  <span>{t('shopMenuTitle', 'Tienda Astronómica')}</span>
                  {!showUnlockedVisual && <span className="material-symbols-outlined text-[13px] text-amber-300/80 ml-0.5">lock</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate('weather')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border cursor-pointer ${
                    showUnlockedVisual
                      ? 'bg-white/10 hover:bg-white/20 border-white/25 text-white'
                      : 'bg-[#06080F]/70 border-white/15 text-slate-300 hover:border-amber-300/50 hover:text-white'
                  }`}
                  title={showUnlockedVisual ? t('weather', 'Previsión del tiempo') : t('welcomeModulesLock', 'Requiere Registro o Pase Activo')}
                >
                  <span className="material-symbols-outlined text-sm text-sky-300">cloud_sync</span>
                  <span>{t('weather', 'Previsión del tiempo')}</span>
                  {!showUnlockedVisual && <span className="material-symbols-outlined text-[13px] text-amber-300/80 ml-0.5">lock</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate('dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border cursor-pointer ${
                    showUnlockedVisual
                      ? 'bg-white/10 hover:bg-white/20 border-white/25 text-white'
                      : 'bg-[#06080F]/70 border-white/15 text-slate-300 hover:border-amber-300/50 hover:text-white'
                  }`}
                  title={showUnlockedVisual ? t('dashboard', 'Dashboard Eclipse 2027') : t('welcomeModulesLock', 'Requiere Registro o Pase Activo')}
                >
                  <span className="material-symbols-outlined text-sm text-amber-300">eclipse</span>
                  <span>{t('dashboard', 'Dashboard Eclipse 2027')}</span>
                  {!showUnlockedVisual && <span className="material-symbols-outlined text-[13px] text-amber-300/80 ml-0.5">lock</span>}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Action */}
          <div className="shrink-0 flex flex-col items-stretch sm:items-end gap-3 w-full lg:w-auto">
            {showUnlockedVisual ? (
              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    if (onTriggerInstall) {
                      onTriggerInstall();
                    } else {
                      window.dispatchEvent(new CustomEvent('open-install-modal'));
                    }
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs tracking-tight flex items-center justify-center gap-2.5 shadow-lg cursor-pointer transition-colors"
                  title={t('welcomeInstallStarTitle', 'Poner icono con estrella y círculo en la pantalla de inicio')}
                >
                  <div className="w-5 h-5 shrink-0">
                    <svg viewBox="0 0 100 90" className="w-full h-full" fill="none">
                      <path
                        d="M 44 16 L 52 34 L 72 35 L 56.5 48 L 62 69 L 44 57.5 L 26 69 L 31.5 48 L 16 35 L 36 34 Z"
                        fill="#0f172a"
                      />
                      <path
                        d="M 12 66 C 9 53, 21 35, 45 28 C 64 22, 80 27, 84 38 C 88 49, 79 66, 55 73 C 34 79, 16 75, 12 66"
                        stroke="#0f172a"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="73" cy="15.5" r="3" fill="#0f172a" />
                    </svg>
                  </div>
                  <span>{t('welcomeInstallMobileBtn', 'Instalar en Móvil')}</span>
                </button>

                <button
                  type="button"
                  onClick={onEnterApp}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>{t('welcomeBtnEnterApp', 'Acceder')}</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    if (onTriggerInstall) {
                      onTriggerInstall();
                    } else {
                      window.dispatchEvent(new CustomEvent('open-install-modal'));
                    }
                  }}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-300/40 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                  title={t('welcomeInstallStarTitle', 'Poner icono con estrella y círculo en la pantalla de inicio')}
                >
                  <span className="material-symbols-outlined text-base">install_mobile</span>
                  <span>{t('welcomeInstallMobileBtn', 'Instalar en Móvil')}</span>
                </button>
                <a
                  href="#planes-pago"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(252,211,77,0.28)] cursor-pointer transition-colors text-center whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-lg">lock_open</span>
                  <span>{t('welcomeBtnUnlock', 'Desbloquear Acceso Completo')}</span>
                </a>
              </div>
            )}
            <span className="text-xs text-slate-300 font-medium">
              {showUnlockedVisual
                ? t('welcomeStatusActive', '✓ Acceso Activo Desbloqueado')
                : t('welcomeStatusLocked', 'Requiere activar 48h Gratis o Suscripción')}
            </span>
            <div className="px-3 py-2 rounded-xl bg-amber-400/15 border border-amber-300/40 text-amber-100 text-[11px] font-semibold text-left max-w-xs leading-snug flex items-start gap-2">
              <span className="material-symbols-outlined text-amber-300 text-sm shrink-0 mt-0.5">phone_iphone</span>
              <span>
                {t('installIosShortNotice', 'iPhone: abre en Safari → pulsa Compartir → «Añadir a la pantalla de inicio»')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ALREADY REGISTERED / DIRECT ACCESS RECOVERY (for fresh installs or iOS/Android PWA switches) */}
      {!showUnlockedVisual && (
        <div className="rounded-2xl p-5 sm:p-6 bg-[#0B1222] border border-sky-400/35 shadow-xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                <span className="material-symbols-outlined text-sm">login</span>
                {t('welcomeAlreadyRegBadge', '¿Ya estabas registrado o reinstalaste la app?')}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {t('welcomeAlreadyRegTitle', 'Recupera tu acceso directo en un paso')}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                {t(
                  'welcomeAlreadyRegDesc',
                  'Si ya activaste tu suscripción o conectaste tu cuenta de Google en otro navegador o antes de instalar la app en tu teléfono, inicia sesión aquí para entrar directamente.'
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRestoreWithGoogle}
              disabled={isRestoringAccess}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span>{t('welcomeRestoreGoogleBtn', 'Entrar con Google')}</span>
            </button>
          </div>

          <form onSubmit={handleRestoreByEmail} className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-white/10">
            <input
              type="email"
              value={restoreEmail}
              onChange={(e) => {
                setRestoreEmail(e.target.value);
                setRestoreErrorMsg('');
                setRestoreStatusMsg('');
              }}
              placeholder={t('welcomeRestoreEmailPlaceholder', 'Introduce el email de tu suscripción Stripe...')}
              className="flex-1 bg-[#06080F] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-xs sm:text-sm font-medium placeholder-slate-500 focus:border-sky-400 outline-none"
            />
            <button
              type="submit"
              disabled={isRestoringAccess}
              className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              <span>{isRestoringAccess ? t('welcomeVerifying', 'Verificando...') : t('welcomeRestoreEmailBtn', 'Recuperar Acceso')}</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </form>

          {restoreStatusMsg && (
            <p className="text-xs text-emerald-300 font-medium">{restoreStatusMsg}</p>
          )}
          {restoreErrorMsg && (
            <div className="space-y-2">
              <p className="text-xs text-amber-300 font-medium">{restoreErrorMsg}</p>
              {typeof window !== 'undefined' &&
                isEmbeddedInAppBrowser() &&
                !/iPhone|iPad|iPod/i.test(window.navigator.userAgent || '') && (
                  <button
                    type="button"
                    onClick={() => {
                      const host = window.location.host;
                      const scheme = window.location.protocol === 'https:' ? 'https' : 'http';
                      window.location.href = `intent://${host}/#Intent;scheme=${scheme};package=com.android.chrome;end`;
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/50 text-sky-100 text-xs font-bold cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">open_in_browser</span>
                    <span>{t('welcomeOpenChromeBtn', 'Abrir directo en Chrome')}</span>
                  </button>
                )}
            </div>
          )}
        </div>
      )}

      {paymentNotice && !showUnlockedVisual && (
        <div className="rounded-xl p-4 bg-amber-950/60 border border-amber-400/50 text-amber-100 text-xs sm:text-sm font-medium flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="material-symbols-outlined text-amber-300 text-lg shrink-0 mt-0.5">info</span>
            <span>{paymentNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setPaymentNotice('')}
            className="text-amber-300 hover:text-white cursor-pointer shrink-0"
            aria-label="Cerrar aviso"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      )}

      {/* 2. PAYMENT GATEWAYS VERIFICATION STATUS BAR (Stripe & PayPal) */}
      <div className="rounded-xl p-4 sm:px-6 bg-[#0B0F1A] border border-white/15 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 text-amber-300 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-lg">verified_user</span>
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white">
              {t('welcomeGatewaysTitle', 'Pasarelas de Pago Oficiales Conectadas')}
            </h4>
            <p className="text-xs text-slate-400">
              {t('welcomeGatewaysDesc', 'Transacciones seguras con encriptación SSL de 256 bits y protección contra fraude.')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#06080F] border border-white/15 text-slate-200">
            <span>Stripe</span>
            <span className="text-[10px] text-emerald-300 font-mono">
              {t('welcomeGatewaysConnected', 'CONECTADO')}
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#06080F] border border-white/15 text-slate-200">
            <span>PayPal</span>
            <span className={`text-[10px] font-mono ${gatewaysStatus.paypal.connected ? 'text-emerald-300' : 'text-amber-300'}`}>
              {gatewaysStatus.paypal.connected
                ? t('welcomeGatewaysConnected', 'CONECTADO')
                : t('welcomeGatewaysUnconfigured', 'SOLO STRIPE')}
            </span>
          </div>
        </div>
      </div>

      {/* 3. SUBSCRIPTION PLANS & CHECKOUT CONTAINER */}
      <div id="planes-pago" className="space-y-6 pt-2 scroll-mt-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-amber-300">
            {t('welcomePlansKicker', 'Suscripción y prueba de acceso')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight [text-wrap:balance]">
            {t('welcomePlansTitle', 'Elige tu Plan de Acceso StellaWay')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t('welcomePlansDesc', 'Selecciona la opción que prefieras: activa tu prueba de 48 horas gratis mediante verificación por email o suscríbete a los planes Pro mediante Stripe o PayPal.')}
          </p>
        </div>

        {/* The 3 Subscription Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Plan 1: 48 Horas Gratis */}
          <div
            onClick={() => handleSelectPlan('free2days')}
            className={`rounded-2xl p-6 sm:p-7 border transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedPlan === 'free2days'
                ? 'bg-[#0D1220] border-sky-400/80 shadow-[0_20px_45px_-18px_rgba(56,189,248,0.3)]'
                : 'bg-[#0B0F1A] border-white/15 hover:border-white/30'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-sky-300">
                  {t('welcomePlanFreeBadge', 'Prueba Gratuita')}
                </span>
                {selectedPlan === 'free2days' && (
                  <span className="text-emerald-300 font-semibold">
                    {t('welcomeChosen', '✓ Elegido')}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {t('welcomePlanFreeTitle', '48 Horas Gratis')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {t('welcomePlanFreeDesc', 'Acceso total e ilimitado a todas las herramientas de la app durante 2 días completos.')}
                </p>
              </div>

              <div className="pt-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-white font-mono tabular-nums">0 €</span>
                  <span className="text-xs text-slate-400">{t('welcomePlanFreeUnit', '/ 48 horas')}</span>
                </div>
                <p className="text-xs text-amber-300/90 font-medium mt-1.5">
                  {t('welcomePlanFreeNote', 'Requiere nombre, apellidos y verificación por email (1 uso por cuenta).')}
                </p>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-sky-300">check</span>
                  <span>{t('welcomePlanFreeF1', 'Telemetría y seeing en directo')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-sky-300">check</span>
                  <span>{t('welcomePlanFreeF2', 'Mapas satelitales Bortle 1 a 9')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-sky-300">check</span>
                  <span>{t('welcomePlanFreeF3', 'Tienda de material astronómico y guía Eclipse 2027')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPlan('free2days');
                }}
                className={`w-full py-3 rounded-xl text-xs font-bold text-center border transition-colors cursor-pointer ${
                  selectedPlan === 'free2days'
                    ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 border-sky-300'
                    : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                {activeTrialEmail ? t('welcomePlanFreeBtnActive', '✓ Prueba Ya Activa') : t('welcomePlanFreeBtn', 'Seleccionar 48h Gratis')}
              </button>
            </div>
          </div>

          {/* Plan 2: Cuota Mensual */}
          <div
            onClick={() => handleSelectPlan('mensual')}
            className={`rounded-2xl p-6 sm:p-7 border transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedPlan === 'mensual'
                ? 'bg-[#0D1220] border-white/70 shadow-[0_20px_45px_-18px_rgba(255,255,255,0.2)]'
                : 'bg-[#0B0F1A] border-white/15 hover:border-white/30'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-300">
                  {t('welcomePlanMonthlyBadge', 'Plan Mensual')}
                </span>
                {selectedPlan === 'mensual' && (
                  <span className="text-emerald-300 font-semibold">
                    {t('welcomeChosen', '✓ Elegido')}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {t('welcomePlanMonthlyTitle', 'Starlight Pro')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {t('welcomePlanMonthlyDesc', 'Suscripción mensual flexible. Sin compromiso de permanencia, cancelable en 1 clic.')}
                </p>
              </div>

              <div className="pt-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-white font-mono tabular-nums">3,99 €</span>
                  <span className="text-xs text-slate-400">{t('welcomePlanMonthlyUnit', '/ mes')}</span>
                </div>
                <p className="text-xs text-emerald-300 font-medium mt-1.5">
                  {t('welcomePlanMonthlyNote', 'Pago seguro con Tarjeta, Stripe o PayPal.')}
                </p>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-300">check</span>
                  <span>{t('welcomePlanMonthlyF1', 'Acceso continuo sin límites')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-300">check</span>
                  <span>{t('welcomePlanMonthlyF2', 'Alertas meteorológicas y auroras')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-300">check</span>
                  <span>{t('welcomePlanMonthlyF3', 'Exportación de diarios de campo')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPlan('mensual');
                }}
                className={`w-full py-3 rounded-xl text-xs font-bold text-center border transition-colors cursor-pointer ${
                  selectedPlan === 'mensual'
                    ? 'bg-white hover:bg-slate-100 text-slate-950 border-white'
                    : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                {t('welcomePlanMonthlyBtn', 'Seleccionar Plan Mensual (3,99 €)')}
              </button>
            </div>
          </div>

          {/* Plan 3: Cuota Anual (Destacado) */}
          <div
            onClick={() => handleSelectPlan('anual')}
            className={`rounded-2xl p-6 sm:p-7 border transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedPlan === 'anual'
                ? 'bg-[#11131E] border-amber-300/85 shadow-[0_24px_50px_-18px_rgba(252,211,77,0.28)]'
                : 'bg-[#0B0F1A] border-amber-400/35 hover:border-amber-300/65'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-amber-300">
                  {t('welcomePlanAnnualBadge', 'Pase Anual Completo')}
                </span>
                <span className="text-amber-200 font-semibold">
                  {selectedPlan === 'anual'
                    ? t('welcomeChosen', '✓ Elegido')
                    : t('welcomePlanAnnualRibbon', 'Ahorra un 58%')}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {t('welcomePlanAnnualTitle', 'Starlight Pass Anual')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {t('welcomePlanAnnualDesc', '12 meses de cobertura total. Especial para disfrutar del Gran Eclipse Total Solar 2027 y lluvias estelares.')}
                </p>
              </div>

              <div className="pt-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-[#FFD700] font-mono tabular-nums">19,99 €</span>
                  <span className="text-xs text-amber-200/80">{t('welcomePlanAnnualUnit', '/ año')}</span>
                </div>
                <p className="text-xs text-slate-300 font-medium mt-1.5">
                  {t('welcomePlanAnnualNote', 'Equivale a solo 1,66 € / mes.')}
                </p>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-200 pt-3 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-amber-300">check</span>
                  <span>{t('welcomePlanAnnualF1', 'Pase VIP Gran Eclipse Total Solar 2027')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-amber-300">check</span>
                  <span>{t('welcomePlanAnnualF2', 'Sincronización ilimitada con Google Calendar')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-amber-300">check</span>
                  <span>{t('welcomePlanAnnualF3', 'Soporte prioritario y acceso a novedades')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPlan('anual');
                }}
                className={`w-full py-3 rounded-xl text-xs font-extrabold text-center border transition-colors cursor-pointer ${
                  selectedPlan === 'anual'
                    ? 'bg-amber-300 hover:bg-amber-200 text-slate-950 border-amber-300'
                    : 'bg-amber-300/15 hover:bg-amber-300/25 text-amber-200 border-amber-300/40'
                }`}
              >
                {t('welcomePlanAnnualBtn', 'Seleccionar Plan Anual (19,99 €)')}
              </button>
            </div>
          </div>
        </div>

        {/* 4. DYNAMIC CHECKOUT & VERIFICATION PANEL */}
        <div
          id="checkout-action-section"
          className="rounded-2xl p-6 sm:p-8 bg-[#0B0F1A] border border-white/15 shadow-2xl scroll-mt-6"
        >
          {/* SECTION A: WHEN 48H FREE TRIAL IS SELECTED -> EMAIL + NAME VERIFICATION */}
          {selectedPlan === 'free2days' && (
            <div className="space-y-5 max-w-xl mx-auto">
              <div className="text-center space-y-1.5">
                <div className="w-11 h-11 rounded-xl bg-sky-400/15 border border-sky-400/35 text-sky-300 mx-auto flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">mail</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {t('welcomePhoneTitle', 'Verificación por Email para 48 Horas Gratis')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t('welcomePhoneDesc', 'Introduce tu nombre, apellidos y correo electrónico para recibir tu código de activación por email. Se permite 1 prueba gratuita por email y dispositivo.')}
                </p>
              </div>

              {emailStep === 'verified' || activeTrialEmail ? (
                <div className="p-5 sm:p-6 rounded-2xl bg-emerald-950/40 border border-emerald-400/40 space-y-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-emerald-300">
                    <span className="material-symbols-outlined text-2xl">verified</span>
                    <span className="text-base font-bold">{t('welcomeTrialActive', '¡Prueba Gratuita de 48 Horas Activa!')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200">
                    {t('welcomeTrialNumVerified', 'Email verificado:')} <strong className="text-white">{activeTrialEmail || trialEmail}</strong>{t('welcomeTrialAccessNotice', '. Tienes acceso completo e ilimitado a todas las funciones de StellaWay.')}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (onTriggerInstall) {
                          onTriggerInstall();
                        } else {
                          window.dispatchEvent(new CustomEvent('open-install-modal'));
                        }
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer mx-auto"
                    >
                      <div className="w-5 h-5 shrink-0">
                        <svg viewBox="0 0 100 90" className="w-full h-full" fill="none">
                          <path
                            d="M 44 16 L 52 34 L 72 35 L 56.5 48 L 62 69 L 44 57.5 L 26 69 L 31.5 48 L 16 35 L 36 34 Z"
                            fill="#0f172a"
                          />
                          <path
                            d="M 12 66 C 9 53, 21 35, 45 28 C 64 22, 80 27, 84 38 C 88 49, 79 66, 55 73 C 34 79, 16 75, 12 66"
                            stroke="#0f172a"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <circle cx="73" cy="15.5" r="3" fill="#0f172a" />
                        </svg>
                      </div>
                      <span>{t('welcomeInstallIconPhoneBtn', 'Instalar Icono en Pantalla de mi Teléfono')}</span>
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-400/15 border border-amber-300/40 text-amber-100 text-xs font-semibold leading-relaxed max-w-md mx-auto flex items-start gap-2 text-left">
                    <span className="material-symbols-outlined text-amber-300 text-base shrink-0 mt-0.5">phone_iphone</span>
                    <span>
                      {t(
                        'installIosBannerNotice',
                        '¿Tienes iPhone? En Apple se añade desde Safari: toca Compartir (□↑) → «Añadir a la pantalla de inicio» → «Añadir».'
                      )}
                    </span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={onEnterApp}
                      className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs cursor-pointer transition-colors border border-white/20"
                    >
                      {t('welcomeEnterDashboard', 'Entrar al Dashboard de Astroturismo')} →
                    </button>
                  </div>
                </div>
              ) : emailStep === 'form' ? (
                <form onSubmit={handleSendEmailCode} className="space-y-4 bg-[#06080F] p-5 sm:p-6 rounded-2xl border border-white/15">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t('welcomeFirstNameLabel', 'Nombre')}
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          setTrialError('');
                        }}
                        placeholder={t('welcomeFirstNamePlaceholder', 'Tu nombre')}
                        className="w-full bg-[#0D111C] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-sm font-medium placeholder-slate-500 focus:border-amber-300 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {t('welcomeLastNameLabel', 'Apellidos')}
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          setTrialError('');
                        }}
                        placeholder={t('welcomeLastNamePlaceholder', 'Tus apellidos')}
                        className="w-full bg-[#0D111C] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-sm font-medium placeholder-slate-500 focus:border-amber-300 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t('welcomePhoneLabel', 'Correo Electrónico')}
                    </label>
                    <input
                      type="email"
                      required
                      value={trialEmail}
                      onChange={(e) => {
                        setTrialEmail(e.target.value);
                        setTrialError('');
                      }}
                      placeholder={t('welcomePhonePlaceholder', 'tu@email.com')}
                      className="w-full bg-[#0D111C] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-sm font-medium placeholder-slate-500 focus:border-amber-300 outline-none"
                    />
                  </div>

                  {trialError && (
                    <div className="p-3 bg-red-950/60 border border-red-500/45 rounded-xl text-xs text-red-200 font-medium leading-relaxed">
                      {trialError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isVerifyingEmail}
                    className="w-full py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                  >
                    {isVerifyingEmail ? (
                      <>
                        <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>{t('welcomeSendingSms', 'Preparando verificación...')}</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-base">
                          {emailTrialOtpEnabled ? 'mark_email_read' : 'verified'}
                        </span>
                        <span>
                          {emailTrialOtpEnabled
                            ? t('welcomeSendSmsBtn', 'Enviar Código de Activación por Email')
                            : t('welcomeActivateTrialBtn', 'Activar 48 Horas Gratis')}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyEmailCode} className="space-y-4 bg-[#06080F] p-5 sm:p-6 rounded-2xl border border-white/15 animate-fadeIn">
                  <div className="text-center space-y-1">
                    <p className="text-xs text-emerald-300 font-semibold">
                      {t('welcomeSmsSentTo', '✓ Código de verificación enviado a')} {trialEmail}
                    </p>
                    <p className="text-xs text-slate-300">
                      {t('welcomeSmsPrompt', 'Introduce el código enviado a tu email para activar tus 48 horas:')}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 text-center">
                      {t('welcomeSmsCodeLabel', 'Código de verificación por email')}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={emailCode}
                      onChange={(e) => {
                        setEmailCode(e.target.value);
                        setTrialError('');
                      }}
                      placeholder="••••••"
                      className="w-full max-w-xs mx-auto block text-center tracking-[0.5em] bg-[#0D111C] border border-sky-400/50 rounded-xl px-4 py-3 text-white text-xl font-mono font-bold focus:border-amber-300 outline-none"
                    />
                  </div>

                  {trialError && (
                    <div className="p-3 bg-red-950/60 border border-red-500/45 rounded-xl text-xs text-red-200 font-medium leading-relaxed">
                      {trialError}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEmailStep('form');
                        setEmailCode('');
                        setTrialChallengeToken('');
                        setTrialError('');
                      }}
                      className="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      {t('welcomeChangeNumber', 'Cambiar Email')}
                    </button>
                    <button
                      type="submit"
                      disabled={isVerifyingEmail}
                      className="flex-1 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isVerifyingEmail ? t('welcomeVerifying', 'Verificando...') : t('welcomeActivateTrialBtn', 'Activar 48 Horas Gratis')}
                    </button>
                  </div>
                </form>
              )}

              {/* Direct Stripe Registration for 48h Free Trial */}
              <div className="pt-3 border-t border-white/10 flex flex-col items-center gap-2 text-center">
                <span className="text-xs text-slate-400">
                  {t('welcomePreferDirectStripe', '¿Prefieres activar las 48h directamente a través de Stripe (0,00 €)?')}
                </span>
                <a
                  href={getDirectStripeUrl('free2days')}
                  target={isAiStudioEnvironment() ? '_blank' : undefined}
                  rel={isAiStudioEnvironment() ? 'noopener noreferrer' : undefined}
                  onClick={() => markPendingStripeCheckout('free2days', 'checkout')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#635BFF] hover:bg-[#5349DF] text-white text-xs font-bold transition-colors"
                >
                  <span className="material-symbols-outlined text-base">verified</span>
                  <span>{t('welcomeDirectStripeTrialBtn', 'Activar 48h Gratis en Stripe (0,00 €)')}</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>

              {/* Direct Cancellation / Unsubscribe for 48h Free Trial */}
              <div className="pt-3 border-t border-white/10 flex flex-col items-center gap-2 text-center">
                <span className="text-xs text-slate-400">
                  {t('welcomeCancelPromptLine', '¿Deseas dar de baja tu prueba de 48 horas o una suscripción activa?')}
                </span>
                <button
                  type="button"
                  onClick={() => setShowCancelModal(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-200 border border-rose-500/45 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-base text-rose-400">cancel</span>
                  <span>{t('welcomeCancelBtn', 'Dar de baja la suscripción')}</span>
                </button>
              </div>
            </div>
          )}

          {/* SECTION B: WHEN PAID PLAN (MENSUAL / ANUAL) IS SELECTED -> PAYMENT GATEWAYS (STRIPE & PAYPAL) */}
          {(selectedPlan === 'mensual' || selectedPlan === 'anual') && (
            <div className="space-y-6 max-w-2xl mx-auto">
              {/* Payment Method Selector Tabs (Stripe & PayPal) */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMethod === 'stripe'
                      ? 'bg-amber-300/15 border-amber-300/70 text-amber-200'
                      : 'bg-[#06080F] border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">credit_card</span>
                  <span className="text-xs font-bold">{t('welcomeMethodStripe', 'Stripe / Tarjeta')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMethod === 'paypal'
                      ? 'bg-sky-400/15 border-sky-400/70 text-sky-200'
                      : 'bg-[#06080F] border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                  <span className="text-xs font-bold">{t('welcomeMethodPaypal', 'PayPal')}</span>
                </button>
              </div>

              {/* Payment Success View */}
              {paymentSuccessData ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-400/50 space-y-4 text-center animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-400 text-slate-950 mx-auto flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl font-bold">check</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{t('welcomeSuccessTitle', '¡Suscripción Activada con Éxito!')}</h4>
                    <p className="text-xs text-emerald-200 mt-1">
                      {t('welcomeProcessedBy', 'Procesado por')} <strong>{paymentSuccessData.provider}</strong> · Ref:{' '}
                      <span className="font-mono text-white">{paymentSuccessData.transactionId}</span>
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#06080F] border border-white/10 rounded-xl max-w-sm mx-auto text-left text-xs space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span>{t('welcomePlanLabel', 'Plan:')}</span>
                      <span className="font-semibold text-white">{getLocalizedPlanName(paymentSuccessData.planId, language)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('welcomeAmountLabel', 'Importe:')}</span>
                      <span className="font-semibold text-white font-mono tabular-nums">{paymentSuccessData.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('welcomeStatusLabel', 'Estado:')}</span>
                      <span className="text-emerald-300 font-semibold">{t('welcomeStatusActiveValue', 'Activo · Acceso Total')}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (onTriggerInstall) {
                          onTriggerInstall();
                        } else {
                          window.dispatchEvent(new CustomEvent('open-install-modal'));
                        }
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer mx-auto"
                    >
                      <div className="w-5 h-5 shrink-0">
                        <svg viewBox="0 0 100 90" className="w-full h-full" fill="none">
                          <path
                            d="M 44 16 L 52 34 L 72 35 L 56.5 48 L 62 69 L 44 57.5 L 26 69 L 31.5 48 L 16 35 L 36 34 Z"
                            fill="#0f172a"
                          />
                          <path
                            d="M 12 66 C 9 53, 21 35, 45 28 C 64 22, 80 27, 84 38 C 88 49, 79 66, 55 73 C 34 79, 16 75, 12 66"
                            stroke="#0f172a"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <circle cx="73" cy="15.5" r="3" fill="#0f172a" />
                        </svg>
                      </div>
                      <span>{t('welcomeInstallIconPhoneBtn', 'Poner Icono en Pantalla de mi Teléfono')}</span>
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-400/15 border border-amber-300/40 text-amber-100 text-xs font-semibold leading-relaxed max-w-md mx-auto flex items-start gap-2 text-left">
                    <span className="material-symbols-outlined text-amber-300 text-base shrink-0 mt-0.5">phone_iphone</span>
                    <span>
                      {t(
                        'installIosBannerNotice',
                        '¿Tienes iPhone? En Apple se añade desde Safari: toca Compartir (□↑) → «Añadir a la pantalla de inicio» → «Añadir».'
                      )}
                    </span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={onEnterApp}
                      className="px-8 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs cursor-pointer transition-colors border border-white/20"
                    >
                      {t('welcomeEnterAppBtn', 'Entrar a StellaWay Astroturismo')} →
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* STRIPE FORM (Redirects to hosted Stripe Checkout) */}
                  {paymentMethod === 'stripe' && (
                    <form onSubmit={handleStripePayment} className="space-y-4 bg-[#06080F] p-5 sm:p-6 rounded-2xl border border-white/15">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-300">
                          {t('welcomeCardDetails', 'Pasarela Segura Stripe Checkout')}
                        </span>
                        <div className="text-[11px] font-medium text-slate-400">
                          Visa · Mastercard · Amex · Apple Pay · Google Pay
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {t(
                          'welcomeStripeHostedNote',
                          'Introducirás tu tarjeta o Apple Pay / Google Pay de forma cifrada directamente en la página oficial de Stripe.'
                        )}
                      </p>

                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          {t('welcomeBillingEmailLabel', 'Correo Electrónico (para facturación y gestión de suscripción)')}
                        </label>
                        <input
                          type="email"
                          required
                          value={billingEmail}
                          onChange={(e) => {
                            setBillingEmail(e.target.value);
                            setPaymentError('');
                          }}
                          placeholder={t('welcomeBillingEmailPlaceholder', 'tu-correo@ejemplo.com')}
                          className="w-full bg-[#0D111C] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-xs sm:text-sm font-medium placeholder-slate-500 focus:border-amber-300 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          {t('welcomeCardHolder', 'Nombre completo')}
                        </label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder={t('welcomeCardHolderPlaceholder', 'Nombre y Apellidos')}
                          className="w-full bg-[#0D111C] border border-white/20 rounded-xl px-3.5 py-2.5 text-white text-xs sm:text-sm font-medium placeholder-slate-500 focus:border-amber-300 outline-none"
                        />
                      </div>

                      {paymentError && (
                        <div className="p-3 bg-red-950/60 border border-red-500/45 rounded-xl text-xs text-red-200 font-medium leading-relaxed">
                          {paymentError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isProcessingPayment}
                        className="w-full py-3.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                      >
                        {isProcessingPayment ? (
                          <>
                            <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                            <span>{t('welcomeProcessingStripe', 'Abriendo pasarela Stripe...')}</span>
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-base">lock</span>
                            <span>
                              {t('welcomePayWithStripe', 'Continuar al Pago Seguro Stripe')} ({selectedPlan === 'mensual' ? '3,99 €' : '19,99 €'})
                            </span>
                          </>
                        )}
                      </button>

                      {/* Direct Stripe Checkout Link (Official StellaWay Link) */}
                      <div className="pt-3 border-t border-white/10 flex flex-col items-center gap-2 text-center">
                        <span className="text-xs text-slate-400">
                          {t('welcomeStripeNewTabNotice', '¿Prefieres abrir la pasarela oficial de Stripe en pestaña nueva?')}
                        </span>
                        <a
                          href={getDirectStripeUrl(selectedPlan)}
                          target={isAiStudioEnvironment() ? '_blank' : undefined}
                          rel={isAiStudioEnvironment() ? 'noopener noreferrer' : undefined}
                          onClick={() => markPendingStripeCheckout(selectedPlan, 'checkout')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#635BFF] hover:bg-[#5349DF] text-white text-xs font-bold transition-colors"
                        >
                          <span>{t('welcomeOpenOfficialStripe', 'Abrir Enlace Oficial de Stripe')} ({selectedPlan === 'mensual' ? '3,99 €' : '19,99 €'})</span>
                          <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>
                      </div>
                    </form>
                  )}

                  {/* PAYPAL FLOW */}
                  {paymentMethod === 'paypal' && (
                    <div className="space-y-4 bg-[#06080F] p-5 sm:p-6 rounded-2xl border border-white/15 text-center">
                      <div className="space-y-2">
                        <div className="w-11 h-11 rounded-xl bg-[#0070BA] text-white mx-auto flex items-center justify-center">
                          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                        </div>
                        <h4 className="text-base font-bold text-white">
                          {t('welcomePaypalTitle', 'Pagar de forma rápida y segura con PayPal')}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                          {t('welcomePaypalDesc', 'Inicia sesión con tu cuenta de PayPal para autorizar el pago con protección completa al comprador.')}{' '}
                          <strong className="text-white font-mono tabular-nums">
                            ({selectedPlan === 'mensual'
                              ? `3,99 € ${t('welcomePlanMonthlyUnit', '/ mes')}`
                              : `19,99 € ${t('welcomePlanAnnualUnit', '/ año')}`})
                          </strong>
                        </p>
                      </div>

                      {paymentError && (
                        <div className="p-3 bg-red-950/60 border border-red-500/45 rounded-xl text-xs text-red-200 font-medium leading-relaxed text-left">
                          {paymentError}
                        </div>
                      )}

                      {gatewaysStatus.paypal.connected ? (
                        <button
                          type="button"
                          onClick={handlePayPalPayment}
                          disabled={isProcessingPayment}
                          className="w-full py-3.5 rounded-xl bg-[#FFC439] hover:bg-[#F4B400] text-[#003087] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                        >
                          {isProcessingPayment ? (
                            <>
                              <span className="w-4 h-4 border-2 border-[#003087] border-t-transparent rounded-full animate-spin" />
                              <span>{t('welcomePaypalConnecting', 'Conectando con PayPal...')}</span>
                            </>
                          ) : (
                            <>
                              <span className="font-extrabold font-serif italic text-base">P</span>
                              <span>{t('welcomePaypalBtn', 'Pagar con PayPal Express')}</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="space-y-3">
                          <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/40 text-amber-200 text-xs leading-relaxed">
                            {t(
                              'welcomePaypalUnavailableErr',
                              'PayPal no está activado en el servidor en este momento. Utiliza Stripe (Tarjeta, Apple Pay o Google Pay) para completar tu suscripción.'
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentError('');
                              setPaymentMethod('stripe');
                            }}
                            className="w-full py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer transition-colors"
                          >
                            {t('welcomeSwitchToStripeBtn', 'Pagar con Stripe (Tarjeta / Apple Pay / Google Pay)')}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* 5. CANCELLATION & LEGAL UN-SUBSCRIPTION SECTION */}
        <div
          id="dar-de-baja-seccion"
          className="rounded-2xl p-6 sm:p-7 bg-[#11080B]/90 border border-rose-500/35 backdrop-blur-xl space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                <span className="material-symbols-outlined text-2xl">cancel</span>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-rose-300">
                  {t('welcomeCancelSectionBadge', 'Derecho de desistimiento y baja directa')}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {t('welcomeCancelSectionTitle', 'Dar de baja la suscripción o prueba gratuita')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {t(
                    'welcomeCancelSectionDesc',
                    'Conforme a la normativa legal de protección de consumidores y usuarios (Real Decreto Legislativo 1/2007 y Directiva UE), puedes tramitar la baja o cancelación de la renovación de cualquier suscripción o prueba en cualquier momento de forma gratuita, inmediata y sin penalización.'
                  )}
                </p>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setShowCancelModal(true)}
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg">cancel</span>
                <span>{t('welcomeCancelBtn', 'Dar de baja la suscripción')}</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="material-symbols-outlined text-sm text-rose-400">verified</span>
              {t('welcomeCancelLegal', 'Baja inmediata sin permanencia ni cobros futuros')}
            </span>
            <div className="flex items-center gap-3 font-semibold">
              <a
                href={withStripeLocale('https://billing.stripe.com/', language)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 hover:text-white underline underline-offset-4"
              >
                {t('welcomeStripePortalLink', 'Portal Clientes Stripe')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Cancellation Modal */}
      <SubscriptionCancellationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onCancellationSuccess={() => {
          setActiveTrialEmail(null);
          setEmailStep('form');
          setPaymentSuccessData(null);
          setTrialError('');
        }}
      />
    </div>
  );
};
