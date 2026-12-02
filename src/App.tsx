import React, { useState, useEffect } from 'react';
import { ActiveTab, ModalType } from './types';
import { HeaderAndNav } from './components/HeaderAndNav';
import { TopBar } from './components/TopBar';
import { ModalsContainer } from './components/ModalsContainer';
import { DashboardView } from './components/DashboardView';
import { SpotsView } from './components/SpotsView';
import { DarkSkyView } from './components/DarkSkyView';
import { AurorasView } from './components/AurorasView';
import { EventsView } from './components/EventsView';
import { Eclipse2027View } from './components/Eclipse2027View';
import { WeatherView } from './components/WeatherView';
import { ShopView } from './components/ShopView';
import { ProfileView } from './components/ProfileView';
import { WelcomePaywallView } from './components/WelcomePaywallView';
import { StarrySkyBackground } from './components/StarrySkyBackground';
import { LandingPageV2 } from './components/LandingPageV2';
import { InstallPromptModal } from './components/InstallPromptModal';
import { OfflineBanner } from './components/OfflineBanner';
import { StudioVersionBar } from './components/StudioVersionBar';
import { useLanguage } from './context/LanguageContext';
import { useAuth } from './context/AuthContext';
import { getLocalizedPlanName } from './lib/i18nHelpers';
import {
  clearAppInstalled,
  consumePendingStripeCheckout,
  getRememberedUserEmail,
  getV2InitialRouteTab,
  hasAppAccess,
  hasRegisteredAccess,
  isAiStudioEnvironment,
  isAppInstalledOnDevice,
  isV2OpenMode,
  isPwaShortcutLaunch,
  markAppInstalled,
  peekPendingStripeCheckout,
  persistAppAccess,
  restoreAccessFromIndexedDb,
  shouldSkipLanding,
} from './lib/previewAccess';
import {
  getDeferredInstallPrompt,
  isAndroidDevice,
  isIOSDevice,
  isStandaloneMode,
  triggerNativeInstall,
} from './lib/pwaInstall';

function safeAppStorageGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeAppStorageRemove(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors
  }
}

export default function App() {
  const { language } = useLanguage();
  const { user, userProfileData, saveUserProfileData } = useAuth();
  // Once downloaded/installed as PWA or registered, never show landing on startup
  // (direct to 'dashboard' if access active, or 'welcome' if not yet registered).
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('view') === 'landing') {
        return 'landing';
      }

      if (isPwaShortcutLaunch()) {
        markAppInstalled();
      }

      const isPaymentReturn =
        urlParams.get('pago') === 'exito' ||
        urlParams.get('pago') === 'cancelado' ||
        urlParams.get('success') === 'true' ||
        urlParams.get('status') === 'success' ||
        urlParams.has('session_id') ||
        urlParams.has('handoff') ||
        urlParams.get('paypal') === 'return';

      const requestedTab = urlParams.get('tab') || urlParams.get('view');
      if (isV2OpenMode()) {
        const validTabs: ActiveTab[] = [
          'landing',
          'welcome',
          'dashboard',
          'spots',
          'darksky',
          'auroras',
          'events',
          'eclipse2027',
          'weather',
          'shop',
          'profile',
        ];
        if (requestedTab && validTabs.includes(requestedTab as ActiveTab)) {
          return requestedTab as ActiveTab;
        }
        return getV2InitialRouteTab();
      }

      if (requestedTab === 'shop' && hasAppAccess()) {
        return 'shop';
      }

      if (isPaymentReturn) {
        return hasAppAccess() ? 'dashboard' : 'welcome';
      }

      if (shouldSkipLanding() && hasAppAccess()) {
        return 'dashboard';
      }
    }
    return 'landing';
  });

  const [tabHistory, setTabHistory] = useState<ActiveTab[]>(() => [activeTab]);
  const [nightVision, setNightVision] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        return localStorage.getItem('stellaway_night_vision') === 'true';
      }
    } catch {
      // Ignore storage access errors
    }
    return false;
  });
  const [modalType, setModalType] = useState<ModalType>(null);

  // Sync nightVision state to localStorage and document root classes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('stellaway_night_vision', nightVision.toString());
      } catch {
        // Ignore storage access errors
      }
      if (nightVision) {
        document.documentElement.classList.add('night-vision-active');
        document.body.classList.add('night-vision-active');
      } else {
        document.documentElement.classList.remove('night-vision-active');
        document.body.classList.remove('night-vision-active');
      }
    }
  }, [nightVision]);

  // Mobile installation prompt & Post-Payment welcome state
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(() => {
    if (typeof window !== 'undefined') {
      return (window as Window & { __stellawayDeferredPrompt?: Event | null }).__stellawayDeferredPrompt || null;
    }
    return null;
  });
  const [showInstallModal, setShowInstallModal] = useState<boolean>(false);
  const [isAfterPayment, setIsAfterPayment] = useState<boolean>(false);
  const [showPostRegisterWelcome, setShowPostRegisterWelcome] = useState<boolean>(false);
  const [previewPostRegisterModal, setPreviewPostRegisterModal] = useState<boolean>(false);
  const [, setStudioVersionTick] = useState<number>(0);
  const manualLandingRef = React.useRef<boolean>(false);
  const postRegisterWelcomeRef = React.useRef<boolean>(false);
  const activeTabRef = React.useRef<ActiveTab>(activeTab);
  activeTabRef.current = activeTab;
  const [activePlanId, setActivePlanId] = useState<string | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        return localStorage.getItem('stellaway_active_plan');
      }
    } catch {
      // Ignore storage access errors
    }
    return null;
  });
  const activePlanName = activePlanId ? getLocalizedPlanName(activePlanId, language) : undefined;

  useEffect(() => {
    if (getDeferredInstallPrompt()) {
      clearAppInstalled();
      setDeferredInstallPrompt(getDeferredInstallPrompt());
    }
    // Listen for PWA install prompt event
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      (window as Window & { __stellawayDeferredPrompt?: Event | null }).__stellawayDeferredPrompt = e;
      clearAppInstalled();
      setDeferredInstallPrompt(e);
      const inUnlockedApp =
        activeTabRef.current !== 'landing' &&
        activeTabRef.current !== 'welcome' &&
        hasAppAccess();
      if (
        inUnlockedApp &&
        !isAiStudioEnvironment() &&
        !isStandaloneMode() &&
        !isPwaShortcutLaunch() &&
        (isAndroidDevice() || isIOSDevice())
      ) {
        try {
          if (!window.sessionStorage.getItem('stellaway_auto_install_prompted_v1')) {
            window.sessionStorage.setItem('stellaway_auto_install_prompted_v1', '1');
            setShowInstallModal(true);
          }
        } catch {
          // Ignore sessionStorage errors
        }
      }
    };
    const handleAppInstalled = () => {
      (window as Window & { __stellawayDeferredPrompt?: Event | null }).__stellawayDeferredPrompt = null;
      setDeferredInstallPrompt(null);
      markAppInstalled();
      setShowInstallModal(false);
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('view') !== 'landing' && hasAppAccess()) {
        setActiveTab((prev) => (prev === 'landing' ? 'dashboard' : prev));
        setTabHistory((prev) => (prev.length === 1 && prev[0] === 'landing' ? ['dashboard'] : prev));
      }
    };
    const standaloneMedia = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        markAppInstalled();
        setShowInstallModal(false);
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('view') !== 'landing' && hasAppAccess()) {
          setActiveTab((prev) => (prev === 'landing' ? 'dashboard' : prev));
          setTabHistory((prev) => (prev.length === 1 && prev[0] === 'landing' ? ['dashboard'] : prev));
        }
      }
    };
    const handlePromptReady = () => {
      setDeferredInstallPrompt(
        (window as Window & { __stellawayDeferredPrompt?: Event | null }).__stellawayDeferredPrompt || null
      );
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('stellaway-install-prompt-ready', handlePromptReady);
    window.addEventListener('appinstalled', handleAppInstalled);
    standaloneMedia?.addEventListener?.('change', handleDisplayModeChange);

    // Listen for custom open-install-modal event from anywhere in the app
    const handleOpenInstall = async () => {
      if (!isIOSDevice() && !isStandaloneMode() && getDeferredInstallPrompt()) {
        const res = await triggerNativeInstall();
        if (res === 'installed') return;
      }
      setShowInstallModal(true);
    };
    window.addEventListener('open-install-modal', handleOpenInstall);

    // Verify returning payment from Stripe or PayPal server-side before unlocking
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const handoffToken = (urlParams.get('handoff') || '').trim();
      const isCancelledPayment = urlParams.get('pago') === 'cancelado';
      const isPayPalReturn = urlParams.get('paypal') === 'return' && urlParams.has('token');
      const isSuccessPayment =
        urlParams.get('pago') === 'exito' ||
        urlParams.get('success') === 'true' ||
        urlParams.get('status') === 'success' ||
        urlParams.has('session_id');

      const cleanSearch = urlParams.get('source') === 'pwa' ? '?source=pwa' : '';

      const activateVerifiedAccess = (params: {
        planId: string;
        email?: string;
        name?: string;
        provider: string;
        transactionId?: string;
      }) => {
        const isTrial = params.planId === 'free2days' || params.planId === 'trial_48h';
        const trialExpiresAt = isTrial ? Date.now() + 48 * 3600 * 1000 : undefined;

        postRegisterWelcomeRef.current = true;
        setShowPostRegisterWelcome(true);

        persistAppAccess({
          planId: params.planId,
          email: params.email,
          name: params.name,
          trialExpiresAt,
          provider: params.provider,
          transactionId: params.transactionId,
        });
        safeAppStorageRemove('stellaway_pending_checkout_email');
        setActivePlanId(params.planId);

        if (user) {
          saveUserProfileData({
            subscriptionPlan: params.planId,
            accessActive: true,
            ...(trialExpiresAt ? { trialExpiresAt } : {}),
            paymentProvider: params.provider,
          }).catch(() => {});
        }

        setActiveTab('welcome');
        setTabHistory(['welcome']);
        setIsAfterPayment(true);
        setShowInstallModal(!isStandaloneMode());
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      };

      const isFromStripeReferrer =
        typeof document !== 'undefined' &&
        /checkout\.stripe\.com|buy\.stripe\.com/i.test(document.referrer || '');
      const pendingStripe = peekPendingStripeCheckout();

      if (handoffToken) {
        window.history.replaceState({}, document.title, window.location.pathname + cleanSearch);
        fetch('/api/verify-handoff', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ handoffToken }),
        })
          .then((r) => r.json())
          .then((data) => {
            if (data?.verified) {
              persistAppAccess({
                planId: data.planId || 'anual',
                email: data.email || undefined,
                name: data.name || undefined,
                trialExpiresAt: data.trialExpiresAt,
                provider: data.provider || 'StellaWay',
                transactionId: data.transactionId,
              });
              setActivePlanId(data.planId || 'anual');
              setActiveTab('dashboard');
              setTabHistory(['dashboard']);
              setIsAfterPayment(true);
              setShowInstallModal(!isStandaloneMode());
            }
          })
          .catch(() => {
            // Ignore transient handoff error
          });
      } else if (isCancelledPayment) {
        consumePendingStripeCheckout();
        window.history.replaceState({}, document.title, window.location.pathname + cleanSearch);
        if (!hasAppAccess()) {
          setActiveTab('welcome');
          setTabHistory(['welcome']);
        }
        window.dispatchEvent(
          new CustomEvent('stellaway-payment-notice', { detail: { type: 'cancelled' } })
        );
      } else if (isPayPalReturn) {
        consumePendingStripeCheckout();
        const orderToken = urlParams.get('token') || '';
        const planParam = urlParams.get('plan') || 'anual';
        const resolvedPlan = planParam === 'mensual' ? 'mensual' : 'anual';
        window.history.replaceState({}, document.title, window.location.pathname + cleanSearch);

        fetch('/api/capture-paypal-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: orderToken, language }),
        })
          .then((r) => r.json())
          .then((cap) => {
            if (cap?.success && cap?.verified) {
              activateVerifiedAccess({
                planId: cap.planId || resolvedPlan,
                email:
                  cap.customerEmail ||
                  safeAppStorageGet('stellaway_pending_checkout_email') ||
                  safeAppStorageGet('stellaway_user_email') ||
                  undefined,
                name: cap.customerName || undefined,
                provider: 'PayPal Express',
                transactionId: cap.orderId || orderToken,
              });
            } else {
              window.dispatchEvent(
                new CustomEvent('stellaway-payment-notice', {
                  detail: { type: 'verification_failed' },
                })
              );
            }
          })
          .catch(() => {
            window.dispatchEvent(
              new CustomEvent('stellaway-payment-notice', {
                detail: { type: 'verification_failed' },
              })
            );
          });
      } else if (isSuccessPayment || (isFromStripeReferrer && pendingStripe)) {
        const currentPending = peekPendingStripeCheckout();
        const planParam = urlParams.get('plan') || currentPending?.planId || 'anual';
        const sessionId = (urlParams.get('session_id') || '').trim();
        const resolvedPlan =
          planParam === 'free2days' || planParam === 'trial_48h'
            ? 'free2days'
            : planParam === 'mensual'
            ? 'mensual'
            : 'anual';

        const candidateEmail = (
          safeAppStorageGet('stellaway_pending_checkout_email') ||
          safeAppStorageGet('stellaway_user_email') ||
          getRememberedUserEmail() ||
          user?.email ||
          ''
        )
          .trim()
          .toLowerCase();

        const cleanHistoryUrl = () => {
          window.history.replaceState({}, document.title, window.location.pathname + cleanSearch);
        };

        const verifyByEmailFallback = async (allowTrustedStripeReturn: boolean) => {
          if (candidateEmail) {
            try {
              const r = await fetch('/api/verify-existing-access', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: candidateEmail, language }),
              });
              if (r.ok) {
                const data = await r.json();
                if (data?.hasAccess) {
                  consumePendingStripeCheckout();
                  cleanHistoryUrl();
                  activateVerifiedAccess({
                    planId: data.planId || resolvedPlan,
                    email: data.customerEmail || candidateEmail,
                    provider: data.provider || 'Stripe Payments',
                    transactionId: data.subscriptionId || (sessionId || undefined),
                  });
                  return;
                }
              }
            } catch {
              // Continue to trusted Stripe redirect check below
            }
          }

          if (allowTrustedStripeReturn && (isFromStripeReferrer || Boolean(currentPending))) {
            consumePendingStripeCheckout();
            cleanHistoryUrl();
            activateVerifiedAccess({
              planId: resolvedPlan,
              email: candidateEmail || undefined,
              provider: 'Stripe Payments',
              transactionId: sessionId || `stripe_link_${Date.now()}`,
            });
            return;
          }

          consumePendingStripeCheckout();
          cleanHistoryUrl();
          window.dispatchEvent(
            new CustomEvent('stellaway-payment-notice', {
              detail: { type: candidateEmail ? 'verification_failed' : 'needs_email_verification' },
            })
          );
        };

        if (sessionId.startsWith('cs_')) {
          const checkStripeSession = async (attempt: number): Promise<void> => {
            try {
              const r = await fetch(`/api/stripe-session-details?sessionId=${encodeURIComponent(sessionId)}`);
              const info = await r.json().catch(() => null);
              if (r.ok && info?.success && info?.verified) {
                consumePendingStripeCheckout();
                cleanHistoryUrl();
                activateVerifiedAccess({
                  planId: info.planId || resolvedPlan,
                  email: info.customerEmail || candidateEmail || undefined,
                  provider: 'Stripe Payments',
                  transactionId: info.subscriptionId || sessionId,
                });
                return;
              }
              if (attempt === 0 && info?.status === 'open') {
                await new Promise((resolve) => setTimeout(resolve, 1200));
                return checkStripeSession(1);
              }
              if (r.ok && info && info.verified === false && info.paymentStatus === 'unpaid') {
                consumePendingStripeCheckout();
                cleanHistoryUrl();
                window.dispatchEvent(
                  new CustomEvent('stellaway-payment-notice', {
                    detail: { type: 'verification_failed' },
                  })
                );
                return;
              }
              await verifyByEmailFallback(!r.ok);
            } catch {
              await verifyByEmailFallback(true);
            }
          };

          void checkStripeSession(0);
        } else {
          // Return without Checkout session_id (e.g. static Payment Link or promo link)
          void verifyByEmailFallback(true);
        }
      } else if (!isCancelledPayment && !isPayPalReturn && !hasRegisteredAccess()) {
        // Attempt automatic access recovery from IndexedDB or remembered email (e.g. after PWA update)
        void restoreAccessFromIndexedDb().then((restoredFromIdb) => {
          if (restoredFromIdb || hasRegisteredAccess()) return;
          if (safeAppStorageGet('stellaway_subscription_status') === 'cancelled') return;
          const rememberedEmail = getRememberedUserEmail();
          if (!rememberedEmail) return;
          fetch('/api/verify-existing-access', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: rememberedEmail, language }),
          })
            .then((r) => r.json())
            .then((data) => {
              if (data?.hasAccess) {
                consumePendingStripeCheckout();
                persistAppAccess({
                  planId: data.planId || 'anual',
                  email: data.customerEmail || rememberedEmail,
                  trialExpiresAt: data.trialExpiresAt,
                  provider: data.provider || 'Stripe Payments',
                  transactionId: data.subscriptionId,
                });
              }
            })
            .catch(() => {
              // Silent background recovery check
            });
        });
      }
    }

    const handleCancelled = () => {
      setActivePlanId(null);
    };
    window.addEventListener('stellaway-subscription-cancelled', handleCancelled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('stellaway-install-prompt-ready', handlePromptReady);
      window.removeEventListener('appinstalled', handleAppInstalled);
      standaloneMedia?.removeEventListener?.('change', handleDisplayModeChange);
      window.removeEventListener('open-install-modal', handleOpenInstall);
      window.removeEventListener('stellaway-subscription-cancelled', handleCancelled);
    };
  }, []);

  // Automatically enter dashboard if access is restored while in welcome paywall or landing
  useEffect(() => {
    const syncAccessToView = () => {
      try {
        setActivePlanId(localStorage.getItem('stellaway_active_plan'));
      } catch {
        // Ignore storage access errors
      }
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('view') === 'landing') return;
      }
      if (isV2OpenMode()) return;
      if (postRegisterWelcomeRef.current) return;
      if (manualLandingRef.current && activeTab === 'landing') return;
      if (
        hasRegisteredAccess() &&
        (activeTab === 'welcome' || activeTab === 'landing')
      ) {
        setActiveTab('dashboard');
        setTabHistory(['dashboard']);
      }
    };

    const handleStudioVersionChanged = (e: Event) => {
      const mode = (e as CustomEvent<{ mode?: 'v1' | 'v2' }>).detail?.mode;
      setStudioVersionTick((t) => t + 1);
      if (mode === 'v2') {
        if (activeTab === 'welcome') {
          setActiveTab('dashboard');
          setTabHistory(['dashboard']);
        }
      } else if (mode === 'v1') {
        setPreviewPostRegisterModal(false);
        if (!hasRegisteredAccess() && activeTab !== 'landing' && activeTab !== 'welcome') {
          setActiveTab('landing');
          setTabHistory(['landing']);
        }
      }
    };

    window.addEventListener('stellaway-access-updated', syncAccessToView);
    window.addEventListener('stellaway-studio-version-changed', handleStudioVersionChanged);
    window.addEventListener('storage', syncAccessToView);
    return () => {
      window.removeEventListener('stellaway-access-updated', syncAccessToView);
      window.removeEventListener('stellaway-studio-version-changed', handleStudioVersionChanged);
      window.removeEventListener('storage', syncAccessToView);
    };
  }, [activeTab]);

  // If Firebase profile restores active subscription on a fresh install/re-download, enter dashboard directly
  useEffect(() => {
    if (!userProfileData || isV2OpenMode()) return;
    if (postRegisterWelcomeRef.current) return;
    if (manualLandingRef.current && activeTab === 'landing') return;
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('view') === 'landing') return;
    }
    if (
      userProfileData.accessActive === true &&
      hasRegisteredAccess() &&
      (activeTab === 'welcome' || activeTab === 'landing')
    ) {
      setActiveTab('dashboard');
      setTabHistory(['dashboard']);
    }
  }, [userProfileData, activeTab]);

  // If user opens StellaWay directly into dashboard from a mobile browser (not from home-screen icon)
  // and has not installed the shortcut yet, offer the 1-tap install modal once per session after SW/prompt settles.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeTab !== 'dashboard') return;
    if (isAiStudioEnvironment() || isStandaloneMode() || isPwaShortcutLaunch()) return;
    if (!isAndroidDevice() && !isIOSDevice()) return;

    const alreadyPromptedThisSession = (() => {
      try {
        return window.sessionStorage.getItem('stellaway_auto_install_prompted_v1') === '1';
      } catch {
        return false;
      }
    })();
    if (alreadyPromptedThisSession) return;

    const timer = window.setTimeout(() => {
      if (isStandaloneMode() || isPwaShortcutLaunch()) return;
      if (getDeferredInstallPrompt() || !isAppInstalledOnDevice()) {
        try {
          window.sessionStorage.setItem('stellaway_auto_install_prompted_v1', '1');
        } catch {
          // Ignore sessionStorage errors
        }
        setShowInstallModal(true);
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [activeTab]);

  const openPostRegisterWelcome = React.useCallback(
    async (planId?: string, options?: { skipInstallModal?: boolean }) => {
      postRegisterWelcomeRef.current = true;
      setShowPostRegisterWelcome(true);
      setIsAfterPayment(true);
      if (planId) {
        setActivePlanId(planId);
      }
      setActiveTab('welcome');
      setTabHistory(['welcome']);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      if (!options?.skipInstallModal && !isStandaloneMode()) {
        if (!isIOSDevice() && getDeferredInstallPrompt()) {
          const res = await triggerNativeInstall();
          if (res === 'installed' || res === 'dismissed') {
            return;
          }
        }
        setShowInstallModal(true);
      }
    },
    []
  );

  useEffect(() => {
    const handleRegistrationComplete = (e: Event) => {
      const detail = (e as CustomEvent<{ planId?: string; skipInstallModal?: boolean }>).detail;
      void openPostRegisterWelcome(detail?.planId, { skipInstallModal: detail?.skipInstallModal });
    };
    window.addEventListener('stellaway-registration-complete', handleRegistrationComplete);
    return () => {
      window.removeEventListener('stellaway-registration-complete', handleRegistrationComplete);
    };
  }, [openPostRegisterWelcome]);

  const navigateTo = (newTab: ActiveTab) => {
    // If navigating to landing, always allow
    if (newTab === 'landing') {
      postRegisterWelcomeRef.current = false;
      setShowPostRegisterWelcome(false);
      manualLandingRef.current = true;
      setTabHistory(['landing']);
      setActiveTab('landing');
      return;
    }
    manualLandingRef.current = false;

    if (newTab !== 'welcome') {
      postRegisterWelcomeRef.current = false;
      setShowPostRegisterWelcome(false);
    }

    // Check subscription / trial / preview access status
    const hasAccess = hasAppAccess();

    // Once subscribed/trial active, user never sees welcome/paywall page again (unless viewing post-register welcome or V2)
    if (!isV2OpenMode() && hasAccess && newTab === 'welcome' && !postRegisterWelcomeRef.current) {
      setActiveTab('dashboard');
      setTabHistory(['dashboard']);
      return;
    }

    // Unsubscribed users attempting to access app areas are routed to welcome
    if (!hasAccess && newTab !== 'welcome') {
      setActiveTab('welcome');
      setTabHistory(['welcome']);
      return;
    }

    if (newTab !== activeTab) {
      setTabHistory((prev) => [...prev, newTab]);
      setActiveTab(newTab);
    }
  };

  const handleGoBack = () => {
    // On the initial welcome/paywall page, if access active go to dashboard; otherwise always allow returning to landing
    if (activeTab === 'welcome') {
      if (isV2OpenMode()) {
        setActiveTab('landing');
        setTabHistory(['landing']);
      } else if (hasAppAccess()) {
        postRegisterWelcomeRef.current = false;
        setShowPostRegisterWelcome(false);
        setActiveTab('dashboard');
        setTabHistory(['dashboard']);
      } else {
        setActiveTab('landing');
        setTabHistory(['landing']);
      }
      return;
    }

    if (tabHistory.length > 1) {
      const newHist = [...tabHistory];
      newHist.pop(); // Remove current tab
      const prevTab = newHist[newHist.length - 1];

      if (!isV2OpenMode() && hasAppAccess() && prevTab === 'welcome') {
        setTabHistory(['dashboard']);
        setActiveTab('dashboard');
        return;
      }

      setTabHistory(newHist);
      setActiveTab(prevTab);
    } else {
      setActiveTab('dashboard');
    }
  };

  // Landing page renders standalone (no nav/topbar)
  if (activeTab === 'landing') {
    return (
      <>
        <LandingPageV2
          nightVision={nightVision}
          setNightVision={setNightVision}
          onOpenInstall={async () => {
            if (!isIOSDevice() && !isStandaloneMode() && getDeferredInstallPrompt()) {
              const res = await triggerNativeInstall();
              if (res === 'installed') return;
            }
            setShowInstallModal(true);
          }}
          onOpenShop={() => {
            if (hasAppAccess()) {
              setTabHistory(['landing', 'dashboard', 'shop']);
              setActiveTab('shop');
            } else {
              setTabHistory(['welcome']);
              setActiveTab('welcome');
            }
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }}
          onEnterApp={() => {
            if (hasAppAccess()) {
              setActiveTab('dashboard');
              setTabHistory(['dashboard']);
            } else {
              setActiveTab('welcome');
              setTabHistory(['welcome']);
            }
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            setTimeout(() => {
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }, 20);
          }}
        />
        <InstallPromptModal
          isOpen={showInstallModal}
          onClose={() => {
            setShowInstallModal(false);
            setPreviewPostRegisterModal(false);
          }}
          deferredPrompt={deferredInstallPrompt}
          isAfterPayment={isAfterPayment || previewPostRegisterModal}
          planName={activePlanName || (previewPostRegisterModal ? getLocalizedPlanName('anual', language) : undefined)}
        />
        <StudioVersionBar
          activeTab={activeTab}
          onNavigateTab={navigateTo}
          onOpenPostRegisterModal={() => {
            setPreviewPostRegisterModal(true);
            setShowInstallModal(true);
          }}
        />
      </>
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col relative transition-all duration-300 ${
        nightVision ? 'night-vision-mode bg-[#0b0202] text-[#FFA3A3]' : ''
      }`}
    >
      {/* 🔴 True Astronomical Red Light Layer for the App: transforms entire UI to monochromatic deep red */}
      {nightVision && (
        <>
          <div
            id="app-night-vision-color-overlay"
            className="astronomical-red-overlay-color"
          />
          <div
            id="app-night-vision-dark-overlay"
            className="astronomical-red-overlay-dark"
          />
        </>
      )}

      {/* Dynamic Cosmic Background with Twinkling Stars & Meteor Streaks */}
      <StarrySkyBackground nightVision={nightVision} />

      {/* Main Drawer / Sidebar & Bottom Mobile Navigation */}
      <HeaderAndNav
        activeTab={activeTab}
        setActiveTab={navigateTo}
        nightVision={nightVision}
        setNightVision={setNightVision}
        onGoBack={handleGoBack}
        openModal={(type) => setModalType(type)}
      />

      {/* Global Modals Container */}
      <ModalsContainer
        modalType={modalType}
        closeModal={() => setModalType(null)}
        setActiveTab={navigateTo}
        openModal={(type) => setModalType(type)}
      />

      {/* Mobile Install Prompt & Post-Payment Welcome Modal */}
      <InstallPromptModal
        isOpen={showInstallModal}
        onClose={() => {
          setShowInstallModal(false);
          setPreviewPostRegisterModal(false);
        }}
        deferredPrompt={deferredInstallPrompt}
        isAfterPayment={isAfterPayment || previewPostRegisterModal}
        planName={activePlanName || (previewPostRegisterModal ? getLocalizedPlanName('anual', language) : undefined)}
      />

      <StudioVersionBar
        activeTab={activeTab}
        onNavigateTab={navigateTo}
        onOpenPostRegisterModal={() => {
          setPreviewPostRegisterModal(true);
          setShowInstallModal(true);
        }}
      />

      {/* Active Tab View Rendering */}
      <main className="flex-1 flex flex-col w-full">
        {/* Top Header Bar across all inner pages with Back, Settings, and Menu */}
        <TopBar
          activeTab={activeTab}
          setActiveTab={navigateTo}
          canGoBack={tabHistory.length > 1}
          onGoBack={handleGoBack}
          nightVision={nightVision}
          setNightVision={setNightVision}
          openModal={(type) => setModalType(type)}
        />

        {/* Non-intrusive offline alert banner when disconnected in the field */}
        <OfflineBanner
          onNavigateTab={navigateTo}
          nightVision={nightVision}
        />

        {(!hasAppAccess() || activeTab === 'welcome') && (
          <WelcomePaywallView
            onEnterApp={() => navigateTo('dashboard')}
            onNavigateTab={(tab) => navigateTo(tab)}
            nightVision={nightVision}
            onTriggerInstall={async () => {
              setIsAfterPayment(true);
              if (!isIOSDevice() && !isStandaloneMode() && getDeferredInstallPrompt()) {
                const res = await triggerNativeInstall();
                if (res === 'installed') return;
              }
              setShowInstallModal(true);
            }}
            showPostRegisterWelcome={showPostRegisterWelcome}
            onPostRegisterWelcome={openPostRegisterWelcome}
          />
        )}

        {hasAppAccess() && activeTab === 'dashboard' && (
          <DashboardView
            nightVision={nightVision}
            setNightVision={setNightVision}
            onExploreSpots={() => navigateTo('spots')}
            onExploreDarkSky={() => navigateTo('darksky')}
            onExploreAuroras={() => navigateTo('auroras')}
            onExploreEvents={() => navigateTo('events')}
            onExploreEclipse2027={() => navigateTo('eclipse2027')}
            onExploreWeather={() => navigateTo('weather')}
            onExploreShop={() => navigateTo('shop')}
            onTriggerInstall={async () => {
              if (!isIOSDevice() && !isStandaloneMode() && getDeferredInstallPrompt()) {
                const res = await triggerNativeInstall();
                if (res === 'installed') return;
              }
              setShowInstallModal(true);
            }}
            openModal={(type) => setModalType(type)}
          />
        )}

        {hasAppAccess() && activeTab === 'spots' && (
          <SpotsView
            onGoBack={handleGoBack}
            onGoHome={() => navigateTo('dashboard')}
            onNavigateToWeather={() => navigateTo('weather')}
          />
        )}

        {hasAppAccess() && activeTab === 'darksky' && (
          <DarkSkyView
            onGoBack={handleGoBack}
            onGoHome={() => navigateTo('dashboard')}
          />
        )}

        {hasAppAccess() && activeTab === 'auroras' && (
          <AurorasView
            onGoBack={handleGoBack}
            onGoHome={() => navigateTo('dashboard')}
          />
        )}

        {hasAppAccess() && activeTab === 'events' && <EventsView />}

        {hasAppAccess() && activeTab === 'eclipse2027' && (
          <Eclipse2027View
            onGoBack={handleGoBack}
            onGoHome={() => navigateTo('dashboard')}
            onExploreSpots={() => navigateTo('spots')}
            onExploreWeather={() => navigateTo('weather')}
            onExploreShop={() => navigateTo('shop')}
          />
        )}

        {hasAppAccess() && activeTab === 'weather' && <WeatherView />}

        {hasAppAccess() && activeTab === 'shop' && <ShopView />}

        {hasAppAccess() && activeTab === 'profile' && (
          <ProfileView nightVision={nightVision} setNightVision={setNightVision} />
        )}
      </main>
    </div>
  );
}
