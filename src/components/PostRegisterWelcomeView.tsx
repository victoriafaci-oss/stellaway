import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPlanName } from '../lib/i18nHelpers';
import { markAppInstalled } from '../lib/previewAccess';
import {
  getDeferredInstallPrompt,
  isIOSDevice,
  isRestrictedAndroidWebView,
  isStandaloneMode,
  openInSystemAndroidBrowser,
  triggerNativeInstall,
} from '../lib/pwaInstall';
import heroNebulaImg from '../assets/images/v2_hero_nebula_sky_1795505139848.jpg';

interface PostRegisterWelcomeViewProps {
  onEnterApp: () => void;
  onTriggerInstall?: () => void;
  onOpenCancelModal?: () => void;
  planId?: string | null;
}

type IOSBrowserKind = 'safari' | 'chrome' | 'edge' | 'firefox' | 'inapp';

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
  const [isStandalone, setIsStandalone] = useState(() => isStandaloneMode());
  const [alreadyInstalledOnPhone, setAlreadyInstalledOnPhone] = useState(false);
  const [showIosGuideOnAndroid, setShowIosGuideOnAndroid] = useState(false);
  const [livePrompt, setLivePrompt] = useState<any>(() => getDeferredInstallPrompt());
  const [installSuccess, setInstallSuccess] = useState<boolean>(() => isStandaloneMode());
  const [openingBrowser, setOpeningBrowser] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const resolvedPlanId =
    planId ||
    (typeof window !== 'undefined' ? window.localStorage.getItem('stellaway_active_plan') : null) ||
    'anual';
  const planName = getLocalizedPlanName(resolvedPlanId, language);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (typeof window === 'undefined') return;

    const refreshPromptState = () => {
      const prompt = getDeferredInstallPrompt();
      setLivePrompt(prompt);
      setIsAndroidInApp(isRestrictedAndroidWebView());
      if (isStandaloneMode()) {
        setIsStandalone(true);
        setInstallSuccess(true);
      }
    };

    const handleAppInstalled = () => {
      markAppInstalled();
      setLivePrompt(null);
      setInstallSuccess(true);
    };

    window.addEventListener('stellaway-install-prompt-ready', refreshPromptState);
    window.addEventListener('beforeinstallprompt', refreshPromptState);
    window.addEventListener('appinstalled', handleAppInstalled);

    const ua = window.navigator.userAgent || '';
    const ios = isIOSDevice();
    setIsIOS(ios);

    const isKnownInApp =
      /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Line|MicroMessenger|Telegram|Snapchat|Twitter|TikTok|BytedanceWebview|GSA\/|LinkedInApp/i.test(
        ua
      );

    if (ios) {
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
      setIsAndroidInApp(isRestrictedAndroidWebView());
    }

    const standalone = isStandaloneMode();
    setIsStandalone(standalone);
    if (standalone) {
      markAppInstalled();
      setInstallSuccess(true);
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
      window.removeEventListener('stellaway-install-prompt-ready', refreshPromptState);
      window.removeEventListener('beforeinstallprompt', refreshPromptState);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const [installUnavailableHint, setInstallUnavailableHint] = useState(false);

  const handleNativeInstall = async () => {
    const result = await triggerNativeInstall();
    setLivePrompt(getDeferredInstallPrompt());
    if (result === 'installed') {
      setInstallSuccess(true);
      setInstallUnavailableHint(false);
      return;
    }
    if (result === 'unavailable') {
      setInstallUnavailableHint(true);
    }
  };

  const handleOpenInSystemBrowser = async () => {
    setOpeningBrowser(true);
    try {
      await openInSystemAndroidBrowser();
    } finally {
      setOpeningBrowser(false);
    }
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
            {installSuccess || isStandalone
              ? t(
                  'postRegDescInstalled',
                  'Tu acceso ya está activo y el acceso directo está listo en tu teléfono. Pulsa abajo para entrar a StellaWay.'
                )
              : t(
                  'postRegDesc',
                  'Tu acceso ya está activo. Añade el acceso directo con un toque para abrir StellaWay directo desde tu pantalla de inicio.'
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

      {/* 2. DIRECT HOME SCREEN SHORTCUT INSTALL CARD */}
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
              {t('postRegInstallTitleDirect', 'Acceso directo en la pantalla de tu teléfono')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t(
                'postRegInstallSub',
                'Añade StellaWay a la pantalla de inicio de tu teléfono para abrirla en un toque, a pantalla completa y sin barras del navegador.'
              )}
            </p>
          </div>
        </div>

        {(isStandalone || installSuccess) && (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">check_circle</span>
            <span>
              {isStandalone
                ? t('installAlreadyStandalone', '¡Acceso directo ya instalado! Estás abriendo StellaWay directamente en modo app.')
                : t('installSuccessBanner', '¡Icono de StellaWay añadido a tu pantalla!')}
            </span>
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

        {/* ANDROID DIRECT 1-TAP ACTION */}
        {!isStandalone && !isIOS && !installSuccess && !showIosGuideOnAndroid && (
          <div className="space-y-3">
            {livePrompt ? (
              <button
                type="button"
                onClick={handleNativeInstall}
                className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-[0_0_24px_rgba(240,222,170,0.35)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">add_to_home_screen</span>
                <span>{t('installButtonDirectAndroid', 'Poner Acceso Directo en mi Pantalla')}</span>
              </button>
            ) : (
              <>
                {isAndroidInApp && (
                  <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-400/50 space-y-3 text-left">
                    <p className="text-xs font-bold text-sky-200">
                      {t('installAndroidInAppTitle', 'Estás dentro del navegador interno de otra app')}
                    </p>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {t(
                        'installAndroidWebViewDesc',
                        'Has abierto StellaWay desde dentro de otra aplicación (WhatsApp, Instagram o buscador), y Android bloquea los accesos directos desde ventanas internas. Pulsa abajo para abrirla en el navegador de tu teléfono:'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenInSystemBrowser}
                      disabled={openingBrowser}
                      className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-105 cursor-pointer disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-lg">open_in_browser</span>
                      <span>
                        {openingBrowser
                          ? t('installOpeningChromeBtn', 'Abriendo en el navegador...')
                          : t('installOpenChromeBtn', 'Abrir en el Navegador del Teléfono')}
                      </span>
                    </button>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-[#06080F] border border-amber-300/35 text-xs text-slate-200 space-y-3 text-left">
                  <div className="text-xs font-bold text-[#F0DEAA] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">install_mobile</span>
                    <span>{t('installAndroidTitle', 'Añadir acceso directo en tu Android:')}</span>
                  </div>
                  <p className="text-[11px] text-amber-200/95 leading-relaxed">
                    {installUnavailableHint
                      ? t(
                          'installManualHintAndroid',
                          'Tu navegador bloqueó la ventana automática (puede ocurrir si ya cancelaste o instalaste antes esta web). Añádela desde el menú superior del navegador:'
                        )
                      : t(
                          'installAndroidAutoNote',
                          'Si Android no muestra el aviso automático (por ejemplo si ya la instalaste o cerraste el aviso antes), puedes añadirla en 2 toques desde el menú de tu navegador:'
                        )}
                  </p>
                  <ol className="space-y-2 text-xs sm:text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <span>{t('installAndroidStep1', 'Toca el menú ⋮ (arriba o abajo a la derecha de tu navegador)')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <span>{t('installAndroidStep2', 'Pulsa «Instalar aplicación» o «Añadir a pantalla de inicio»')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/20 text-[#F0DEAA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <span>{t('installAndroidStep3', 'Confirma pulsando «Instalar» y verás la estrella dorada en tu pantalla')}</span>
                    </li>
                  </ol>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleNativeInstall}
                      className="flex-1 min-w-[160px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">add_to_home_screen</span>
                      <span>{t('installRetryDirectBtn', 'Reintentar Instalación Directa')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyAppUrl}
                      className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">{copiedLink ? 'check' : 'content_copy'}</span>
                      <span>{copiedLink ? t('installIosCopiedShort', '¡Copiado!') : t('installIosCopyBtn', 'Copiar enlace')}</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowIosGuideOnAndroid(true)}
                className="text-[11px] text-slate-400 hover:text-slate-200 underline underline-offset-4 cursor-pointer"
              >
                {t('installSwitchToIosLink', '¿También quieres instalarla en un iPhone / iPad?')}
              </button>
            </div>
          </div>
        )}

        {/* iOS GUIDED STEPS (shown automatically on iPhone/iPad or if toggled) */}
        {!isStandalone && !installSuccess && (isIOS || showIosGuideOnAndroid) && (
          <div className="bg-[#06080F] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#F0DEAA] uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">phone_iphone</span>
                <span>
                  {iosBrowser === 'chrome' || iosBrowser === 'edge' || iosBrowser === 'firefox'
                    ? t('installIosChromeTitle', 'En iPhone / iPad (Chrome o navegador):')
                    : t('installIosTitle', 'En iPhone / iPad (Safari):')}
                </span>
              </div>
              {!isIOS && showIosGuideOnAndroid && (
                <button
                  type="button"
                  onClick={() => setShowIosGuideOnAndroid(false)}
                  className="text-[11px] text-sky-300 hover:text-sky-200 font-semibold cursor-pointer"
                >
                  {t('installBackToAndroidBtn', '← Volver a Android')}
                </button>
              )}
            </div>

            {iosBrowser === 'inapp' && isIOS && (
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
                  className="flex-1 min-w-[190px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:brightness-105"
                >
                  <span className="material-symbols-outlined text-sm">touch_app</span>
                  <span>{t('installIosPointShareBtn', 'Señalar el botón Compartir en mi iPhone')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyAppUrl}
                  className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">{copiedLink ? 'check' : 'content_copy'}</span>
                  <span>{copiedLink ? t('installIosCopiedShort', '¡Copiado!') : t('installIosCopyBtn', 'Copiar enlace')}</span>
                </button>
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
