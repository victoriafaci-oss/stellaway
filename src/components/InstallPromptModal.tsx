import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getRememberedUserEmail, hasRegisteredAccess, markAppInstalled } from '../lib/previewAccess';

interface InstallPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt?: any;
  isAfterPayment?: boolean;
  planName?: string;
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

export const InstallPromptModal: React.FC<InstallPromptModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  isAfterPayment = false,
  planName = 'Pro',
}) => {
  const { t } = useLanguage();
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [iosBrowser, setIosBrowser] = useState<IOSBrowserKind>('safari');
  const [isAndroidInApp, setIsAndroidInApp] = useState<boolean>(false);
  const [alreadyInstalledOnPhone, setAlreadyInstalledOnPhone] = useState<boolean>(false);
  const [isStandalone, setIsStandalone] = useState<boolean>(false);
  const [livePrompt, setLivePrompt] = useState<any>(() => deferredPrompt || readGlobalDeferredPrompt());
  const [manualGuideOpen, setManualGuideOpen] = useState<boolean>(false);
  const [openingChrome, setOpeningChrome] = useState<boolean>(false);
  const [installSuccess, setInstallSuccess] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showSharePointer, setShowSharePointer] = useState<boolean>(false);
  const [guidePlatform, setGuidePlatform] = useState<'ios' | 'android'>('android');

  useEffect(() => {
    setLivePrompt(deferredPrompt || readGlobalDeferredPrompt());
  }, [deferredPrompt, isOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePromptReady = () => {
      setLivePrompt(deferredPrompt || readGlobalDeferredPrompt());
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
          .catch(() => {
            // Ignore unsupported getInstalledRelatedApps
          });
      }
    }

    return () => {
      window.removeEventListener('stellaway-install-prompt-ready', handlePromptReady);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, [deferredPrompt]);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    const promptEvent = livePrompt || deferredPrompt || readGlobalDeferredPrompt();
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        clearGlobalDeferredPrompt();
        setLivePrompt(null);
        if (choice?.outcome === 'accepted') {
          markAppInstalled();
          setInstallSuccess(true);
          setTimeout(() => {
            onClose();
          }, 1500);
          return;
        }
      } catch (err) {
        console.error('Error launching install prompt:', err);
      }
    }
    setManualGuideOpen(true);
  };

  const handleOpenInChrome = async () => {
    if (typeof window === 'undefined') return;
    setOpeningChrome(true);
    let targetPath = '/';

    try {
      if (hasRegisteredAccess()) {
        const planId = window.localStorage.getItem('stellaway_active_plan') || 'anual';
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
            planId,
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
      // Fallback to direct URL without handoff token
    } finally {
      setOpeningChrome(false);
    }

    const host = window.location.host;
    const isHttps = window.location.protocol === 'https:';
    const scheme = isHttps ? 'https' : 'http';
    const intentUrl = `intent://${host}${targetPath}#Intent;scheme=${scheme};package=com.android.chrome;end`;
    window.location.href = intentUrl;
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
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  if (showSharePointer) {
    const isTopBarBrowser = isIOS && (iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox');
    return (
      <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px] flex flex-col justify-between p-4 pointer-events-auto"
        onClick={() => setShowSharePointer(false)}
      >
        {isTopBarBrowser ? (
          <div className="flex flex-col items-end pt-[env(safe-area-inset-top)] animate-fade-in">
            <div className="mr-3 mb-1 text-amber-300 animate-bounce flex items-center gap-1 font-bold text-xs">
              <span>{t('installIosPointerTapHere', 'Pulsa aquí (Compartir)')}</span>
              <span className="material-symbols-outlined text-2xl">north</span>
            </div>
            <div
              className="w-full max-w-sm rounded-2xl bg-[#1A0E2E] border-2 border-[#F0DEAA] p-4 text-white shadow-2xl space-y-2"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs font-bold text-[#F0DEAA]">
                1. {t('installIosChromeStep1', 'Toca el botón Compartir arriba a la derecha (junto a la dirección web)')}
              </p>
              <p className="text-xs text-white/90">
                2. {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')} ➕
              </p>
              <p className="text-xs text-white/90">
                3. {t('installIosStep3', 'Pulsa «Añadir» (arriba a la derecha). Verás la estrella dorada en tu pantalla.')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowSharePointer(false);
                  onClose();
                }}
                className="w-full mt-2 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
              >
                {t('landingLegalCloseBtn', 'Cerrar')}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div />
            <div className="flex flex-col items-center pb-[calc(0.5rem+env(safe-area-inset-bottom))] animate-fade-in">
              <div
                className="w-full max-w-sm rounded-2xl bg-[#1A0E2E] border-2 border-[#F0DEAA] p-4 text-white shadow-2xl space-y-2 mb-2"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-xs font-bold text-[#F0DEAA]">
                  1. {t('installIosStep1', 'Toca el botón Compartir en la barra inferior de Safari')}
                </p>
                <p className="text-xs text-white/90">
                  2. {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')} ➕
                </p>
                <p className="text-xs text-white/90">
                  3. {t('installIosStep3', 'Pulsa «Añadir» (arriba a la derecha). Verás la estrella dorada en tu pantalla.')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowSharePointer(false);
                    onClose();
                  }}
                  className="w-full mt-2 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
                >
                  {t('landingLegalCloseBtn', 'Cerrar')}
                </button>
              </div>
              <div className="text-amber-300 animate-bounce flex flex-col items-center font-extrabold text-xs">
                <span>{t('installIosPointerTapHere', 'Pulsa aquí abajo (Compartir)')}</span>
                <span className="material-symbols-outlined text-3xl">south</span>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3.5 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#24143D] via-[#1A0E2E] to-[#120822] border-2 border-[#F0DEAA]/50 rounded-3xl p-5 sm:p-7 shadow-[0_0_60px_rgba(240,222,170,0.25)] text-white overflow-hidden my-auto">
        {/* Glow ambient circle */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#F0DEAA]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          title={t('landingLegalCloseBtn', 'Cerrar')}
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {/* Header with the EXACT Brand Logo: Star with Orbit and Diamond Sparkle */}
        <div className="text-center mb-5">
          <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-[#1E1035] via-[#2A1549] to-[#381B5E] border-2 border-[#F0DEAA]/60 p-2 shadow-2xl flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#F0DEAA]/10 rounded-2xl blur-md" />
            <svg
              viewBox="0 0 100 90"
              className="w-16 h-16 relative z-10 drop-shadow-[0_0_12px_rgba(240,222,170,0.65)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Ambient Golden Core Halo */}
              <circle cx="44" cy="46" r="26" fill="#F0DEAA" fillOpacity="0.25" />

              {/* 1. Main 5-Point Star Body */}
              <path
                d="M 44 16
                   L 52 34
                   L 72 35
                   L 56.5 48
                   L 62 69
                   L 44 57.5
                   L 26 69
                   L 31.5 48
                   L 16 35
                   L 36 34 Z"
                fill="#F0DEAA"
                stroke="#FFFDF2"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />

              {/* 2. Sweeping Orbital Ring / Swoosh (Wraps around star) */}
              <path
                d="M 12 66 
                   C 9 53, 21 35, 45 28
                   C 64 22, 80 27, 84 38
                   C 88 49, 79 66, 55 73
                   C 34 79, 16 75, 12 66"
                stroke="#F0DEAA"
                strokeWidth="3.4"
                strokeLinecap="round"
                fill="none"
              />

              {/* 3. Four-Point Diamond Sparkle Star */}
              <path
                d="M 73 9
                   Q 73 15.5 78 15.5
                   Q 73 15.5 73 22
                   Q 73 15.5 68 15.5
                   Q 73 15.5 73 9 Z"
                fill="#FFFDF2"
              />
              <circle cx="73" cy="15.5" r="1.3" fill="#FFFFFF" />
            </svg>
          </div>

          {isAfterPayment && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider mb-2">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span>{planName} · {t('installPlanActivated', '¡Acceso Activado!')}</span>
            </div>
          )}

          <h3 className="font-['Cinzel',serif] text-xl sm:text-2xl font-black text-white tracking-wide">
            {isAfterPayment
              ? `${t('postRegTitle', 'Bienvenido a')} StellaWay`
              : t('installTitleMain', 'Instalar StellaWay en tu Móvil')}
          </h3>
          <p className="text-xs sm:text-sm text-white/75 mt-1 leading-relaxed max-w-sm mx-auto">
            {isAfterPayment
              ? t(
                  'postRegInstallSub',
                  'Añade StellaWay a la pantalla de inicio de tu teléfono para abrirla en un toque, a pantalla completa y sin barras del navegador.'
                )
              : t(
                  'installSubtitle',
                  'Añade el icono con la estrella dorada a la pantalla de tu teléfono para entrar con 1 solo toque, a pantalla completa y sin barras de navegación.'
                )}
          </p>
        </div>

        {isStandalone && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center text-xs font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">verified</span>
            <span>{t('installAlreadyStandalone', '¡Acceso directo ya instalado! Estás abriendo StellaWay directamente en modo app.')}</span>
          </div>
        )}

        {!isStandalone && alreadyInstalledOnPhone && !installSuccess && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/60 text-emerald-100 text-xs leading-relaxed flex items-start gap-2.5 text-left">
            <span className="material-symbols-outlined text-emerald-300 text-xl shrink-0 mt-0.5">apps</span>
            <div className="space-y-1">
              <p className="font-extrabold text-emerald-200">
                {t('installAlreadyDrawerTitle', '¡StellaWay ya está instalada en tu móvil!')}
              </p>
              <p className="text-[11px] text-white/85">
                {t(
                  'installAlreadyDrawerDesc',
                  'Si no ves el icono en la primera pantalla, desliza el dedo hacia arriba desde la pantalla de inicio para abrir el Cajón de Aplicaciones, busca la estrella dorada de StellaWay y arrástrala a tu pantalla.'
                )}
              </p>
            </div>
          </div>
        )}

        {/* ANDROID IN-APP BROWSER (e.g. Google Search App, WhatsApp, Instagram): 1-Tap Chrome Launch with Handoff */}
        {!installSuccess && !isStandalone && !isIOS && guidePlatform === 'android' && isAndroidInApp && (
          <div className="mb-4 p-4 rounded-2xl bg-sky-500/15 border-2 border-sky-400/70 text-left space-y-3">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-sky-300 text-xl shrink-0 mt-0.5">open_in_browser</span>
              <div>
                <p className="text-xs font-extrabold text-sky-200">
                  {t('installAndroidInAppTitle', 'Estás dentro del navegador interno de Google o de otra app')}
                </p>
                <p className="text-[11px] text-white/85 mt-1 leading-relaxed">
                  {t(
                    'installAndroidInAppDesc',
                    'Para añadir el icono dorado sin tocar las tres rayas ni compartir manualmente, pulsa este botón: se abrirá Chrome con tu sesión activa para instalarla en 1 toque.'
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleOpenInChrome}
              disabled={openingChrome}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_24px_rgba(240,222,170,0.45)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-white/80 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-lg">launch</span>
              <span>
                {openingChrome
                  ? t('installOpeningChromeBtn', 'Abriendo en Chrome...')
                  : t('installOpenChromeBtn', 'Abrir en Chrome e Instalar Icono')}
              </span>
            </button>
          </div>
        )}

        {/* PRIMARY ACTION BUTTON: Only shown on Android/Desktop where 1-tap native install exists */}
        {!installSuccess && !isStandalone && !isIOS && guidePlatform === 'android' && (!isAndroidInApp || Boolean(livePrompt)) && (
          <div className="mb-4 space-y-2.5">
            <button
              onClick={handleNativeInstall}
              id="btn-pwa-install-action"
              className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(240,222,170,0.5)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer border-2 border-white/80"
            >
              {/* Star & Orbit Icon inside button */}
              <div className="w-7 h-7 shrink-0">
                <svg viewBox="0 0 100 90" className="w-full h-full" fill="none">
                  <path
                    d="M 44 16 L 52 34 L 72 35 L 56.5 48 L 62 69 L 44 57.5 L 26 69 L 31.5 48 L 16 35 L 36 34 Z"
                    fill="#120822"
                  />
                  <path
                    d="M 12 66 C 9 53, 21 35, 45 28 C 64 22, 80 27, 84 38 C 88 49, 79 66, 55 73 C 34 79, 16 75, 12 66"
                    stroke="#120822"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="73" cy="15.5" r="3" fill="#120822" />
                </svg>
              </div>
              <span className="font-extrabold tracking-wide">
                {t('installButtonNative', 'Instalar Icono en Pantalla')}
              </span>
            </button>

            {manualGuideOpen && (
              <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-300/60 text-left space-y-2.5">
                <p className="text-xs font-bold text-amber-200 flex items-start gap-2">
                  <span className="material-symbols-outlined text-base shrink-0 mt-0.5">info</span>
                  <span>
                    {alreadyInstalledOnPhone
                      ? t(
                          'installAlreadyDrawerDesc',
                          'Si no ves el icono en la primera pantalla, desliza el dedo hacia arriba desde la pantalla de inicio para abrir el Cajón de Aplicaciones, busca la estrella dorada de StellaWay y arrástrala a tu pantalla.'
                        )
                      : t(
                          'installManualHintAndroid',
                          'Si tu navegador no mostró el aviso automático, toca los 3 puntos ⋮ arriba a la derecha y elige «Añadir a pantalla de inicio» o «Instalar aplicación».'
                        )}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {!alreadyInstalledOnPhone && (
                    <button
                      type="button"
                      onClick={handleOpenInChrome}
                      disabled={openingChrome}
                      className="flex-1 min-w-[140px] py-2 px-3 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/50 text-sky-100 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">open_in_browser</span>
                      <span>
                        {openingChrome
                          ? t('installOpeningChromeBtn', 'Abriendo en Chrome...')
                          : t('installOpenChromeBtn', 'Abrir en Chrome e Instalar Icono')}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyAppUrl}
                    className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#F0DEAA] text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">
                      {copiedLink ? 'check' : 'content_copy'}
                    </span>
                    <span>
                      {copiedLink
                        ? t('installIosCopiedShort', '¡Copiado!')
                        : t('installIosCopyBtn', 'Copiar enlace')}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {installSuccess && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center text-xs font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">check_circle</span>
            <span>{t('installSuccessBanner', '¡Icono de StellaWay añadido a tu pantalla!')}</span>
          </div>
        )}

        {/* Step-by-step instructions based on device (with switcher so iPhone guide is always viewable) */}
        {!isStandalone && (
          <div className="space-y-3 mb-4 text-left animate-fadeIn">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/10 border border-white/15">
              <button
                type="button"
                onClick={() => setGuidePlatform('ios')}
                className={`py-2 px-2.5 rounded-lg text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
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
                className={`py-2 px-2.5 rounded-lg text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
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
              <>
                {/* Special Alert if opened inside WhatsApp / Instagram / Gmail in-app browser on iPhone */}
                {iosBrowser === 'inapp' && (
                  <div className="bg-amber-500/15 border-2 border-amber-400/70 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-amber-300 text-xl shrink-0 mt-0.5">warning</span>
                      <div>
                        <p className="text-xs font-extrabold text-amber-200">
                          {t('installIosInAppTitle', 'Estás abriendo StellaWay dentro de otra app (WhatsApp, etc.)')}
                        </p>
                        <p className="text-xs text-white/85 mt-1 leading-relaxed">
                          {t(
                            'installIosInAppDesc',
                            'En iPhone, Apple no permite crear el icono desde dentro de WhatsApp. Primero toca el icono de brújula (Safari) abajo a la derecha, o copia el enlace y ábrelo en Safari:'
                          )}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAppUrl}
                      className="w-full py-2.5 px-4 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#120822] font-extrabold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">
                        {copiedLink ? 'check_circle' : 'content_copy'}
                      </span>
                      <span>
                        {copiedLink
                          ? t('installIosCopiedLink', '✓ Enlace copiado — Pégalo en Safari')
                          : t('installIosCopyForSafari', 'Copiar enlace para abrir en Safari')}
                      </span>
                    </button>
                  </div>
                )}

                {/* iPhone / iPad Guided Steps */}
                <div className="bg-white/5 border border-white/15 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] font-bold text-[#F0DEAA] uppercase tracking-wider flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">phone_iphone</span>
                      <span>
                        {iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox'
                          ? t('installIosChromeTitle', 'En iPhone / iPad (Chrome o navegador):')
                          : t('installIosTitle', 'En iPhone / iPad (Safari):')}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-white/70 leading-relaxed">
                    {t(
                      'installIosAppleNote',
                      'En iPhone, Apple no permite instalación automática con un botón; se añade en 3 pasos desde el menú Compartir:'
                    )}
                  </p>

                  {iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox' ? (
                    <ol className="space-y-2.5 text-xs text-white/90">
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                        <span>
                          {t('installIosChromeStep1', 'Toca el botón Compartir arriba a la derecha (junto a la dirección web)')}{' '}
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/15 text-white font-mono text-[10px] align-middle">
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current" fill="none" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0-12l-4 4m4-4l4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                            {t('installShareBtnText', 'Compartir')}
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                        <span>
                          {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')}{' '}
                          <span className="inline-block px-1.5 py-0.5 rounded bg-white/15 text-white font-mono text-[10px]">➕</span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                        <span>
                          {t('installIosStep3', 'Pulsa «Añadir» (arriba a la derecha). Verás la estrella dorada en tu pantalla.')}
                        </span>
                      </li>
                    </ol>
                  ) : (
                    <ol className="space-y-2.5 text-xs text-white/90">
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                        <span>
                          {t('installIosStep1', 'Toca el botón Compartir en la barra inferior de Safari')}{' '}
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-400/20 border border-sky-300/40 text-sky-200 font-mono text-[10px] align-middle">
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current" fill="none" strokeWidth="2.2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0-12l-4 4m4-4l4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                            {t('installShareBtnText', 'Compartir')}
                          </span>
                          <span className="block text-[11px] text-white/60 mt-0.5">
                            {t('installIosStep1Hint', '(Si usas la barra compacta de iOS reciente, toca antes ••• junto a la dirección)')}
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                        <span>
                          {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')}{' '}
                          <span className="inline-block px-1.5 py-0.5 rounded bg-white/15 text-white font-mono text-[10px]">➕</span>
                          <span className="block text-[11px] text-white/60 mt-0.5">
                            {t('installIosStep2Hint', '(Si no aparece arriba, desliza hacia abajo o pulsa «Más»)')}
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                        <span>
                          {t('installIosStep3', 'Pulsa «Añadir» (arriba a la derecha). Verás la estrella dorada en tu pantalla.')}
                        </span>
                      </li>
                    </ol>
                  )}

                  {iosBrowser !== 'inapp' && (
                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <button
                        type="button"
                        onClick={() => setShowSharePointer(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-md"
                      >
                        <span className="material-symbols-outlined text-base">touch_app</span>
                        <span>{t('installIosPointShareBtn', 'Señalar el botón Compartir en mi iPhone')}</span>
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] text-white/60">
                          {iosBrowser === 'safari'
                            ? t('installIosCopyHint', '¿Prefieres copiar el enlace?')
                            : t('installIosTrySafariHint', '¿No aparece la opción? Ábrelo en Safari:')}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyAppUrl}
                          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F0DEAA] text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                        >
                          <span className="material-symbols-outlined text-sm">
                            {copiedLink ? 'check' : 'content_copy'}
                          </span>
                          <span>
                            {copiedLink
                              ? t('installIosCopiedShort', '¡Copiado!')
                              : t('installIosCopyBtn', 'Copiar enlace')}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-[11px] font-bold text-[#38BDF8] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">phone_android</span>
                    <span>{t('installAndroidTitle', 'En tu teléfono (Chrome o navegador):')}</span>
                  </div>
                  <ol className="space-y-2 text-xs text-white/85">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#38BDF8]/25 text-[#38BDF8] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <span>{t('installAndroidStep1', 'Toca los tres puntos ⋮ arriba a la derecha en el navegador.')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#38BDF8]/25 text-[#38BDF8] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <span>{t('installAndroidStep2', 'Selecciona «Instalar aplicación» o «Añadir a pantalla de inicio».')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#38BDF8]/25 text-[#38BDF8] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <span>{t('installAndroidStep3', 'Confirma pulsando «Instalar». ¡Aparecerá el icono de la estrella dorada!')}</span>
                    </li>
                  </ol>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-400/15 border border-amber-300/45 text-amber-100 text-xs font-semibold leading-relaxed flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-amber-300 text-lg shrink-0 mt-0.5">phone_iphone</span>
                  <span>
                    {t(
                      'installIosBannerNotice',
                      '¿Tienes iPhone? En Apple se añade desde Safari: toca Compartir (□↑) → «Añadir a la pantalla de inicio» → «Añadir».'
                    )}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Enter Dashboard Button */}
        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white/20 cursor-pointer"
        >
          <span>{t('installStartBtn', 'Continuar a StellaWay')}</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>

        {isAfterPayment && (
          <div className="mt-3 p-3 rounded-2xl bg-white/5 border border-white/10 text-left flex items-start gap-2 text-[11px] text-white/70 leading-relaxed">
            <span className="material-symbols-outlined text-white/60 text-sm shrink-0 mt-0.5">info</span>
            <span>
              {t(
                'postRegCancelNoticeBody',
                'Dentro de la app, abriendo el menú de tres rayas (☰) situado arriba a la izquierda, tienes en todo momento la opción de dar de baja tu suscripción cuando quieras, de forma gratuita, inmediata y sin permanencia.'
              )}
            </span>
          </div>
        )}

        <p className="text-[10px] text-white/40 text-center mt-3">
          {t('installFooterHint', 'Puedes volver a abrir este instalador en cualquier momento desde el menú lateral o desde tu Perfil.')}
        </p>
      </div>
    </div>
  );
};
