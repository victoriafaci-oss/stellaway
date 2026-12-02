import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { markAppInstalled } from '../lib/previewAccess';
import {
  getDeferredInstallPrompt,
  isChromeAndroidBrowser,
  isIOSDevice,
  isRestrictedAndroidWebView,
  isStandaloneMode,
  openInSystemAndroidBrowser,
  triggerNativeInstall,
} from '../lib/pwaInstall';

interface InstallPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt?: any;
  isAfterPayment?: boolean;
  planName?: string;
}

type IOSBrowserKind = 'safari' | 'chrome' | 'edge' | 'firefox' | 'inapp';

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
  const [isStandalone, setIsStandalone] = useState<boolean>(() => isStandaloneMode());
  const [livePrompt, setLivePrompt] = useState<any>(() => getDeferredInstallPrompt());
  const [manualGuideOpen, setManualGuideOpen] = useState<boolean>(false);
  const [openingBrowser, setOpeningBrowser] = useState<boolean>(false);
  const [installSuccess, setInstallSuccess] = useState<boolean>(() => isStandaloneMode());
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showSharePointer, setShowSharePointer] = useState<boolean>(false);
  const [showIosGuideOnAndroid, setShowIosGuideOnAndroid] = useState<boolean>(false);

  useEffect(() => {
    const standalone = isStandaloneMode();
    setIsStandalone(standalone);
    setLivePrompt(getDeferredInstallPrompt());
    setIsAndroidInApp(isRestrictedAndroidWebView());
    setShowSharePointer(false);
    setManualGuideOpen(false);
    if (standalone) {
      markAppInstalled();
      setInstallSuccess(true);
    } else if (!isOpen) {
      setInstallSuccess(false);
    }
  }, [deferredPrompt, isOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const refreshPrompt = () => {
      setLivePrompt(getDeferredInstallPrompt());
      setIsAndroidInApp(isRestrictedAndroidWebView());
    };
    const handleAppInstalled = () => {
      markAppInstalled();
      setLivePrompt(null);
      setInstallSuccess(true);
      setManualGuideOpen(false);
    };

    window.addEventListener('stellaway-install-prompt-ready', refreshPrompt);
    window.addEventListener('beforeinstallprompt', refreshPrompt);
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
          .catch(() => {
            // Ignore unsupported getInstalledRelatedApps
          });
      }
    }

    return () => {
      window.removeEventListener('stellaway-install-prompt-ready', refreshPrompt);
      window.removeEventListener('beforeinstallprompt', refreshPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [deferredPrompt]);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    const result = await triggerNativeInstall();
    setLivePrompt(getDeferredInstallPrompt());
    if (result === 'installed') {
      setInstallSuccess(true);
      setManualGuideOpen(false);
      setTimeout(() => {
        onClose();
      }, 1400);
      return;
    }
    if (result === 'unavailable') {
      setManualGuideOpen(true);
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
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#F0DEAA]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          title={t('landingLegalCloseBtn', 'Cerrar')}
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {/* Brand Star Logo */}
        <div className="text-center mb-5">
          <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-[#1E1035] via-[#2A1549] to-[#381B5E] border-2 border-[#F0DEAA]/60 p-2 shadow-2xl flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#F0DEAA]/10 rounded-2xl blur-md" />
            <svg
              viewBox="0 0 100 90"
              className="w-16 h-16 relative z-10 drop-shadow-[0_0_12px_rgba(240,222,170,0.65)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="44" cy="46" r="26" fill="#F0DEAA" fillOpacity="0.25" />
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
              <path
                d="M 73 9 Q 73 15.5 78 15.5 Q 73 15.5 73 22 Q 73 15.5 68 15.5 Q 73 15.5 73 9 Z"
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

        {(isStandalone || installSuccess) && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center text-xs font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">verified</span>
            <span>
              {isStandalone
                ? t('installAlreadyStandalone', '¡Acceso directo ya instalado! Estás abriendo StellaWay directamente en modo app.')
                : t('installSuccessBanner', '¡Icono de StellaWay añadido a tu pantalla!')}
            </span>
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

        {/* ANDROID DIRECT 1-TAP ACTION */}
        {!installSuccess && !isStandalone && !isIOS && !showIosGuideOnAndroid && (
          <div className="mb-4 space-y-3">
            {livePrompt ? (
              <button
                type="button"
                onClick={handleNativeInstall}
                id="btn-pwa-install-action"
                className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(240,222,170,0.5)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer border-2 border-white/80"
              >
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
                  {t('installButtonDirectAndroid', 'Poner Acceso Directo en mi Pantalla')}
                </span>
              </button>
            ) : isAndroidInApp ? (
              <div className="p-4 rounded-2xl bg-sky-500/15 border-2 border-sky-400/70 text-left space-y-3">
                <p className="text-xs font-extrabold text-sky-200">
                  {t('installAndroidInAppTitle', 'Estás dentro del navegador interno de otra app')}
                </p>
                <p className="text-xs text-white/90 leading-relaxed">
                  {t(
                    'installAndroidWebViewDesc',
                    'Has abierto StellaWay desde dentro de otra aplicación (WhatsApp, Instagram o buscador), y Android bloquea los accesos directos desde ventanas internas. Pulsa abajo para abrir en Chrome y añadir el icono en 1 toque:'
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleOpenInSystemBrowser}
                  disabled={openingBrowser}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_24px_rgba(240,222,170,0.45)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-white/80 disabled:opacity-60"
                >
                  <span className="material-symbols-outlined text-lg">open_in_browser</span>
                  <span>
                    {openingBrowser
                      ? t('installOpeningChromeBtn', 'Abriendo en Chrome...')
                      : t('installOpenChromeBtn', 'Abrir en Chrome e Instalar Icono')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyAppUrl}
                  className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#F0DEAA] text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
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
            ) : (
              <div className="bg-white/5 border border-[#F0DEAA]/35 rounded-2xl p-4 text-left space-y-3">
                <div className="text-[11px] font-bold text-[#F0DEAA] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">install_mobile</span>
                  <span>{t('installAndroidTitle', 'En tu teléfono (Chrome o navegador):')}</span>
                </div>

                {manualGuideOpen && (
                  <p className="text-[11px] text-amber-200 font-semibold leading-relaxed">
                    {t(
                      'installManualHintAndroid',
                      'Tu navegador requiere añadir el acceso directo desde el menú superior:'
                    )}
                  </p>
                )}

                <ol className="space-y-2 text-xs text-white/90">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <span>{t('installAndroidStep1', 'Toca los tres puntos ⋮ arriba a la derecha de tu navegador')}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <span>{t('installAndroidStep2', 'Selecciona «Instalar aplicación» o «Añadir a pantalla de inicio»')}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                    <span>{t('installAndroidStep3', 'Confirma pulsando «Instalar» y verás la estrella dorada en tu pantalla')}</span>
                  </li>
                </ol>

                <div className="flex flex-wrap gap-2 pt-1">
                  {!isChromeAndroidBrowser() && !alreadyInstalledOnPhone && (
                    <button
                      type="button"
                      onClick={handleOpenInSystemBrowser}
                      disabled={openingBrowser}
                      className="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#FEE685] via-[#F0DEAA] to-[#E5B54F] text-[#120822] text-[11px] font-extrabold flex items-center justify-center gap-1.5 cursor-pointer hover:brightness-105"
                    >
                      <span className="material-symbols-outlined text-sm">open_in_browser</span>
                      <span>
                        {openingBrowser
                          ? t('installOpeningChromeBtn', 'Abriendo en Chrome...')
                          : t('installOpenChromeBtn', 'Abrir en Chrome e Instalar Icono')}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyAppUrl}
                    className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#F0DEAA] text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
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

            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowIosGuideOnAndroid(true)}
                className="text-[11px] text-white/60 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {t('installSwitchToIosLink', '¿También quieres instalarla en un iPhone / iPad?')}
              </button>
            </div>
          </div>
        )}

        {/* iPhone / iPad Guided Steps */}
        {!installSuccess && !isStandalone && (isIOS || showIosGuideOnAndroid) && (
          <div className="space-y-3 mb-4 text-left animate-fadeIn">
            {iosBrowser === 'inapp' && isIOS && (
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
                      {t('installIosChromeStep1', 'Toca el botón Compartir arriba a la derecha (junto a la dirección web)')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <span>
                      {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')} ➕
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
                      {t('installIosStep1', 'Toca el botón Compartir en la barra inferior de Safari')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F0DEAA]/25 text-[#F0DEAA] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <span>
                      {t('installIosStep2', 'Baja un poco en el menú y pulsa «Añadir a la pantalla de inicio»')} ➕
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

              {iosBrowser !== 'inapp' && isIOS && (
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
          </div>
        )}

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
