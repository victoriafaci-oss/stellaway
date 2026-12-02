import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPlanName } from '../lib/i18nHelpers';
import {
  getRememberedUserEmail,
  hasRegisteredAccess,
  markAppInstalled,
} from '../lib/previewAccess';
import heroNebulaImg from '../assets/images/v2_hero_nebula_sky_1795505139848.jpg';

interface PostRegisterWelcomeViewProps {
  onEnterApp: () => void;
  onTriggerInstall?: () => void;
  onOpenCancelModal?: () => void;
  planId?: string | null;
}

type IOSBrowserKind = 'safari' | 'chrome' | 'edge' | 'firefox' | 'inapp';

function readGlobalDeferredPrompt(): any {
  if (typeof window === 'undefined') return null;
  return (window as Window & { __stellawayDeferredPrompt?: any }).__stellawayDeferredPrompt || null;
}

function clearGlobalDeferredPrompt(): void {
  if (typeof window === 'undefined') return;
  (window as Window & { __stellawayDeferredPrompt?: any }).__stellawayDeferredPrompt = null;
}

export const PostRegisterWelcomeView: React.FC<PostRegisterWelcomeViewProps> = ({
  onEnterApp,
  onTriggerInstall,
  onOpenCancelModal,
  planId,
}) => {
  const { t, language } = useLanguage();
  const [isIOS, setIsIOS] = useState(false);
  const [iosBrowser, setIosBrowser] = useState<IOSBrowserKind>('safari');
  const [isAndroidInApp, setIsAndroidInApp] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [alreadyInstalledOnPhone, setAlreadyInstalledOnPhone] = useState(false);
  const [guidePlatform, setGuidePlatform] = useState<'ios' | 'android'>('android');
  const [livePrompt, setLivePrompt] = useState<any>(() => readGlobalDeferredPrompt());
  const [installSuccess, setInstallSuccess] = useState(false);
  const [manualHintVisible, setManualHintVisible] = useState(false);
  const [openingChrome, setOpeningChrome] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const resolvedPlanId =
    planId ||
    (typeof window !== 'undefined' ? window.localStorage.getItem('stellaway_active_plan') : null) ||
    'anual';
  const planName = getLocalizedPlanName(resolvedPlanId, language);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (typeof window === 'undefined') return;

    const handlePromptReady = () => {
      setLivePrompt(readGlobalDeferredPrompt());
    };
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      (window as Window & { __stellawayDeferredPrompt?: Event | null }).__stellawayDeferredPrompt = e;
      setLivePrompt(e);
    };

    window.addEventListener('stellaway-install-prompt-ready', handlePromptReady);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    const ua = window.navigator.userAgent || '';
    const isIosDevice =
      /iPhone|iPad|iPod/i.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    setIsIOS(isIosDevice);
    setGuidePlatform(isIosDevice ? 'ios' : 'android');

    const isKnownInApp =
      /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Line|MicroMessenger|Telegram|Snapchat|Twitter|TikTok|BytedanceWebview|GSA\/|LinkedInApp/i.test(
        ua
      );

    if (isIosDevice) {
      const isChrome = /CriOS/i.test(ua);
      const isEdge = /EdgiOS/i.test(ua);
      const isFirefox = /FxiOS/i.test(ua);
      const hasSafariToken = /Safari/i.test(ua);

      if (isKnownInApp || (!hasSafariToken && !isChrome && !isEdge && !isFirefox)) {
        setIosBrowser('inapp');
      } else if (isChrome) {
        setIosBrowser('chrome');
      } else if (isEdge) {
        setIosBrowser('edge');
      } else if (isFirefox) {
        setIosBrowser('firefox');
      } else {
        setIosBrowser('safari');
      }
      setIsAndroidInApp(false);
    } else {
      const isWebView = /; wv\)/i.test(ua);
      setIsAndroidInApp(isKnownInApp || isWebView);
    }

    const standaloneMode =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.matchMedia?.('(display-mode: fullscreen)').matches ||
      window.matchMedia?.('(display-mode: minimal-ui)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standaloneMode);
    if (standaloneMode) {
      markAppInstalled();
    } else {
      const nav = window.navigator as Navigator & {
        getInstalledRelatedApps?: () => Promise<Array<{ platform?: string; url?: string }>>;
      };
      if (typeof nav.getInstalledRelatedApps === 'function') {
        nav
          .getInstalledRelatedApps()
          .then((apps) => {
            if (Array.isArray(apps) && apps.length > 0) {
              setAlreadyInstalledOnPhone(true);
            }
          })
          .catch(() => {});
      }
    }

    return () => {
      window.removeEventListener('stellaway-install-prompt-ready', handlePromptReady);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleNativeInstall = async () => {
    const promptEvent = livePrompt || readGlobalDeferredPrompt();
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        clearGlobalDeferredPrompt();
        setLivePrompt(null);
        if (choice?.outcome === 'accepted') {
          markAppInstalled();
          setInstallSuccess(true);
          return;
        }
      } catch {
        // Fallback to visual guide below
      }
    }
    setManualHintVisible(true);
    if (onTriggerInstall) {
      onTriggerInstall();
    }
  };

  const handleOpenInChrome = async () => {
    if (typeof window === 'undefined') return;
    setOpeningChrome(true);
    let targetPath = '/';

    try {
      if (hasRegisteredAccess()) {
        const activePlan = window.localStorage.getItem('stellaway_active_plan') || 'anual';
        const email = getRememberedUserEmail() || undefined;
        const name = window.localStorage.getItem('stellaway_user_name') || undefined;
        const provider = window.localStorage.getItem('stellaway_payment_provider') || undefined;
        const transactionId = window.localStorage.getItem('stellaway_transaction_id') || undefined;
        const rawExpiry = window.localStorage.getItem('stellaway_trial_expires');
        const trialExpiresAt = rawExpiry ? Number(rawExpiry) : undefined;

        const res = await fetch('/api/session-handoff', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            planId: activePlan,
            email,
            name,
            provider,
            transactionId,
            trialExpiresAt,
          }),
          signal: AbortSignal.timeout(2000),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.handoffToken) {
          targetPath = `/?handoff=${encodeURIComponent(data.handoffToken)}`;
        }
      }
    } catch {
      // Fallback to direct URL
    } finally {
      setOpeningChrome(false);
    }

    const host = window.location.host;
    const isHttps = window.location.protocol === 'https:';
    const scheme = isHttps ? 'https' : 'http';
    window.location.href = `intent://${host}${targetPath}#Intent;scheme=${scheme};package=com.android.chrome;end`;
  };

  const handleCopyAppUrl = async () => {
    const cleanUrl = `${window.location.origin}/`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cleanUrl);
      } else {
        const input = document.createElement('input');
        input.value = cleanUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
    } catch {
      // Ignore copy fallback failure
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div id="post-register-welcome" className="space-y-6 animate-fadeIn">
      {/* 1. WELCOME TO STELLAWAY HERO */}
      <div className="relative rounded-2xl overflow-hidden p-6 sm:p-10 border border-emerald-400/35 bg-[#0B0F1A] shadow-2xl">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={heroNebulaImg}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(6,8,15,0.92) 0%, rgba(15,20,38,0.8) 55%, rgba(6,8,15,0.95) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-bold">
            <span className="material-symbols-outlined text-base">verified</span>
            <span>
              {t('postRegBadge', '¡Registro Completado · Acceso Activado!')} · {planName}
            </span>
          </div>

          <h1
            id="post-register-welcome-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]"
          >
            {t('postRegTitle', 'Bienvenido a')}{' '}
            <span
              className="italic font-semibold text-[#FFD700]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t('welcomeSubtitle', 'StellaWay Astroturismo')}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto">
            {t(
              'postRegDesc',
              'Tu acceso ya está activo. Antes de entrar, aquí tienes cómo poner el icono de la estrella dorada en tu pantalla para entrar directo con un solo toque.'
            )}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              id="btn-post-register-enter-app"
              onClick={onEnterApp}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(52,211,153,0.3)] cursor-pointer transition-colors"
            >
              <span>{t('postRegEnterBtn', 'Entrar en StellaWay Astroturismo')}</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. HOW TO INSTALL ICON ON HOME SCREEN FOR DIRECT 1-TAP ACCESS */}
      <div className="rounded-2xl p-6 sm:p-8 bg-[#0B0F1A] border border-amber-300/35 shadow-xl space-y-5 max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#1E1035] via-[#2A1549] to-[#381B5E] border-2 border-[#F0DEAA]/65 p-2 shadow-lg flex items-center justify-center shrink-0">
            <svg viewBox="0 0 100 90" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="44" cy="46" r="26" fill="#F0DEAA" fillOpacity="0.22" />
              <path
                d="M 44 16 L 52 34 L 72 35 L 56.5 48 L 62 69 L 44 57.5 L 26 69 L 31.5 48 L 16 35 L 36 34 Z"
                fill="#F0DEAA"
                stroke="#FFFDF2"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <path
                d="M 12 66 C 9 53, 21 35, 45 28 C 64 22, 80 27, 84 38 C 88 49, 79 66, 55 73 C 34 79, 16 75, 12 66"
                stroke="#F0DEAA"
                strokeWidth="3.4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="73" cy="15.5" r="2.2" fill="#FFFDF2" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              {t('postRegInstallTitle', 'Cómo instalar el icono en pantalla para acceso directo')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t(
                'postRegInstallSub',
                'Añade StellaWay a la pantalla de inicio de tu teléfono para abrirla en un toque, a pantalla completa y sin barras del navegador.'
              )}
            </p>
          </div>
        </div>

        {isStandalone && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 text-xs font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">verified</span>
            <span>{t('installAlreadyStandalone', '¡Acceso directo ya instalado! Estás abriendo StellaWay directamente en modo app.')}</span>
          </div>
        )}

        {!isStandalone && alreadyInstalledOnPhone && !installSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 text-xs leading-relaxed flex items-start gap-2.5">
            <span className="material-symbols-outlined text-emerald-300 text-lg shrink-0 mt-0.5">apps</span>
            <div className="space-y-0.5">
              <p className="font-bold text-emerald-200">
                {t('installAlreadyDrawerTitle', '¡StellaWay ya está instalada en tu móvil!')}
              </p>
              <p className="text-slate-200">
                {t(
                  'installAlreadyDrawerDesc',
                  'Si no ves el icono en la primera pantalla, desliza el dedo hacia arriba desde la pantalla de inicio para abrir el Cajón de Aplicaciones, busca la estrella dorada de StellaWay y arrástrala a tu pantalla.'
                )}
              </p>
            </div>
          </div>
        )}

        {installSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center text-xs font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">check_circle</span>
            <span>{t('installSuccessBanner', '¡Icono de StellaWay añadido a tu pantalla!')}</span>
          </div>
        )}

        {/* Quick 1-Tap Action on Android / Desktop */}
        {!isStandalone && !isIOS && !installSuccess && (
          <div className="space-y-2.5">
            {isAndroidInApp ? (
              <button
                type="button"
                onClick={handleOpenInChrome}
                disabled={openingChrome}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-105 cursor-pointer disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-lg">open_in_browser</span>
                <span>
                  {openingChrome
                    ? t('installOpeningChromeBtn', 'Abriendo en Chrome...')
                    : t('installOpenChromeBtn', 'Abrir en Chrome e Instalar Icono')}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNativeInstall}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-105 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">install_mobile</span>
                <span>{t('installButtonNative', 'Instalar Icono en Pantalla')}</span>
              </button>
            )}

            {manualHintVisible && (
              <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-300/35 rounded-xl p-3">
                {t(
                  'installManualHintAndroid',
                  'Si tu navegador no mostró el aviso automático, toca los 3 puntos ⋮ arriba a la derecha y elige «Añadir a pantalla de inicio» o «Instalar aplicación».'
                )}
              </p>
            )}
          </div>
        )}

        {/* Platform Switcher & Clear Step-by-Step Instructions */}
        {!isStandalone && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/10 border border-white/15">
              <button
                type="button"
                onClick={() => setGuidePlatform('ios')}
                className={`py-2 px-3 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  guidePlatform === 'ios'
                    ? 'bg-[#FEE685] text-[#120822] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="material-symbols-outlined text-sm">phone_iphone</span>
                <span>iPhone / Safari</span>
              </button>
              <button
                type="button"
                onClick={() => setGuidePlatform('android')}
                className={`py-2 px-3 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  guidePlatform === 'android'
                    ? 'bg-[#38BDF8] text-[#082F49] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="material-symbols-outlined text-sm">phone_android</span>
                <span>Android / Chrome</span>
              </button>
            </div>

            {guidePlatform === 'ios' ? (
              <div className="bg-[#06080F] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold text-[#F0DEAA] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">phone_iphone</span>
                  <span>
                    {iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox'
                      ? t('installIosChromeTitle', 'En iPhone / iPad (Chrome o navegador):')
                      : t('installIosTitle', 'En iPhone / iPad (Safari):')}
                  </span>
                </div>

                {iosBrowser === 'inapp' && (
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/60 space-y-2">
                    <p className="text-xs font-bold text-amber-200">
                      {t('installIosInAppTitle', 'Estás abriendo StellaWay dentro de otra app (WhatsApp, etc.)')}
                    </p>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {t(
                        'installIosInAppDesc',
                        'En iPhone, Apple no permite crear el icono desde dentro de WhatsApp. Primero toca el icono de brújula (Safari) abajo a la derecha, o copia el enlace y ábrelo en Safari:'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAppUrl}
                      className="w-full py-2 px-3 rounded-lg bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">{copiedLink ? 'check' : 'content_copy'}</span>
                      <span>
                        {copiedLink
                          ? t('installIosCopiedLink', '✓ Enlace copiado — Pégalo en Safari')
                          : t('installIosCopyForSafari', 'Copiar enlace para abrir en Safari')}
                      </span>
                    </button>
                  </div>
                )}

                <ol className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      {iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox'
                        ? t('installIosChromeStep1', 'Toca el botón Compartir arriba a la derecha (junto a la dirección web)')
                        : t('installIosStep1', 'Toca el botón Compartir en la barra inferior de Safari')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')} ➕
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      {t('installIosStep3', 'Pulsa «Añadir» (arriba a la derecha). Verás la estrella dorada en tu pantalla.')}
                    </span>
                  </li>
                </ol>

                {onTriggerInstall && (
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={onTriggerInstall}
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-[#FEE685] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">touch_app</span>
                      <span>{t('postRegOpenVisualGuide', 'Abrir instalador interactivo')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyAppUrl}
                      className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">{copiedLink ? 'check' : 'content_copy'}</span>
                      <span>{copiedLink ? t('installIosCopiedShort', '¡Copiado!') : t('installIosCopyBtn', 'Copiar enlace')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#06080F] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">phone_android</span>
                  <span>{t('installAndroidTitle', 'En tu teléfono (Chrome o navegador):')}</span>
                </div>
                <ol className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>{t('installAndroidStep1', 'Toca los tres puntos ⋮ arriba a la derecha en el navegador.')}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>{t('installAndroidStep2', 'Selecciona «Instalar aplicación» o «Añadir a pantalla de inicio».')}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>{t('installAndroidStep3', 'Confirma pulsando «Instalar». ¡Aparecerá el icono de la estrella dorada!')}</span>
                  </li>
                </ol>
              </div>
            )}
          </div>
        )}

        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={onEnterApp}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>{t('postRegEnterBtn', 'Entrar en StellaWay Astroturismo')}</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* 3. DISCREET LEGAL & SUBSCRIPTION CANCELLATION NOTICE AT THE BOTTOM OF WELCOME PAGE */}
      <div
        id="post-register-cancel-notice"
        className="max-w-3xl mx-auto rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 bg-[#0B0F1A]/85 border border-white/10 text-slate-300 text-xs leading-relaxed"
      >
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined text-slate-400 text-lg shrink-0 mt-0.5">info</span>
          <div className="space-y-1">
            <p className="font-semibold text-slate-200">
              {t('postRegCancelNoticeTitle', 'Gestión y baja de tu suscripción')}
            </p>
            <p className="text-slate-400 leading-relaxed">
              {t(
                'postRegCancelNoticeBody',
                'Dentro de la app, abriendo el menú de tres rayas (☰) situado arriba a la izquierda, tienes en todo momento la opción de dar de baja tu suscripción cuando quieras, de forma gratuita, inmediata y sin permanencia.'
              )}
            </p>
            {onOpenCancelModal && (
              <button
                type="button"
                onClick={onOpenCancelModal}
                className="text-[11px] text-slate-400 hover:text-slate-200 underline underline-offset-4 pt-0.5 cursor-pointer"
              >
                {t('postRegCancelOpenLink', 'Gestionar o dar de baja ahora')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
