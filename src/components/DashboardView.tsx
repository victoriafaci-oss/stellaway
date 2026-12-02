import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { isAppInstalledOnDevice, isPwaShortcutLaunch } from '../lib/previewAccess';
import { getDeferredInstallPrompt, isStandaloneMode, triggerNativeInstall } from '../lib/pwaInstall';
import eclipseImg from '../assets/images/eclipse_total_2026_1787656886887.jpg';

interface DashboardViewProps {
  nightVision: boolean;
  setNightVision: React.Dispatch<React.SetStateAction<boolean>>;
  onExploreSpots?: () => void;
  onExploreDarkSky?: () => void;
  onExploreAuroras?: () => void;
  onExploreEvents?: () => void;
  onExploreEclipse2027?: () => void;
  onExploreWeather?: () => void;
  onExploreShop?: () => void;
  onTriggerInstall?: () => void;
  openModal?: (type: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  nightVision,
  setNightVision,
  onExploreSpots,
  onExploreDarkSky,
  onExploreAuroras,
  onExploreEvents,
  onExploreEclipse2027,
  onExploreWeather,
  onExploreShop,
  onTriggerInstall,
  openModal,
}) => {
  const { t } = useLanguage();
  const [hasLivePrompt, setHasLivePrompt] = useState<boolean>(() => Boolean(getDeferredInstallPrompt()));
  const [installBarDismissed, setInstallBarDismissed] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage.getItem('stellaway_dash_install_dismissed') === '1';
    } catch {
      return false;
    }
  });
  const [showMobileInstallBar, setShowMobileInstallBar] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (isStandaloneMode() || isPwaShortcutLaunch()) return false;
    return Boolean(getDeferredInstallPrompt()) || !isAppInstalledOnDevice();
  });
  // Real dynamic countdown to August 2, 2027 10:10 UTC (The Great Eclipse of the Century)
  const [timeLeft, setTimeLeft] = useState({ days: 342, hours: 14, minutes: 22, seconds: 45 });

  useEffect(() => {
    const syncInstalled = () => {
      const promptReady = Boolean(getDeferredInstallPrompt());
      setHasLivePrompt(promptReady);
      if (isStandaloneMode() || isPwaShortcutLaunch()) {
        setShowMobileInstallBar(false);
      } else if (promptReady || !isAppInstalledOnDevice()) {
        setShowMobileInstallBar(true);
      }
    };
    const handleAppInstalled = () => {
      setHasLivePrompt(false);
      setShowMobileInstallBar(false);
    };
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('beforeinstallprompt', syncInstalled);
    window.addEventListener('stellaway-install-prompt-ready', syncInstalled);
    return () => {
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('beforeinstallprompt', syncInstalled);
      window.removeEventListener('stellaway-install-prompt-ready', syncInstalled);
    };
  }, []);

  useEffect(() => {
    const eclipseDate = new Date('2027-08-02T10:10:00Z').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = eclipseDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-grow pt-4 md:pt-6 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-6 md:gap-10 pb-28 md:pb-16">
      {/* Top 1-Tap Mobile Shortcut Card (visible right away when opened in browser, hidden inside PWA app) */}
      {showMobileInstallBar && !installBarDismissed && (
        <section className="max-w-6xl mx-auto w-full">
          <div className="relative rounded-2xl border border-[#FEE685]/55 bg-gradient-to-r from-[#24153F]/95 via-[#1B1030]/95 to-[#24153F]/95 backdrop-blur-md p-3.5 sm:p-4 pr-10 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
            <button
              type="button"
              onClick={() => {
                setInstallBarDismissed(true);
                try {
                  window.sessionStorage.setItem('stellaway_dash_install_dismissed', '1');
                } catch {
                  // Ignore
                }
              }}
              aria-label={t('landingLegalCloseBtn', 'Cerrar')}
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <div className="w-10 h-10 rounded-xl bg-[#FEE685]/15 border border-[#FEE685]/50 text-[#FEE685] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">add_to_home_screen</span>
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-white">
                  {t('installTitleMain', 'Instalar StellaWay en tu Móvil')}
                </h4>
                <p className="text-xs text-slate-300 leading-snug">
                  {t('installDashCardDesc', 'Pon el icono dorado en la pantalla de tu móvil para entrar directo con 1 toque.')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                if (getDeferredInstallPrompt()) {
                  const res = await triggerNativeInstall();
                  if (res === 'installed') {
                    setShowMobileInstallBar(false);
                    return;
                  }
                }
                if (onTriggerInstall) {
                  onTriggerInstall();
                } else {
                  window.dispatchEvent(new CustomEvent('open-install-modal'));
                }
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FEE685] to-[#E5B54F] hover:brightness-110 text-[#120D1C] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-md"
            >
              <span className="material-symbols-outlined text-base">add_to_home_screen</span>
              <span>
                {hasLivePrompt
                  ? t('installButtonDirectAndroid', 'Poner Acceso Directo en mi Pantalla')
                  : t('installButtonNative', 'Instalar Icono en Pantalla')}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* Hero: Eclipse Countdown Timer */}
      <section className="flex flex-col items-center justify-center text-center pt-1 md:pt-2">
        <div className="mb-5 md:mb-7 flex flex-col items-center gap-2.5">
          <span className="font-['JetBrains_Mono'] text-xs md:text-sm text-[#FFD700] uppercase tracking-[0.2em] font-bold drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
            {t('grandEclipse', 'Gran Eclipse Solar Total 2027')}
          </span>

          <div className="flex items-center gap-2 bg-[#24153F]/80 rounded-full px-4 py-1.5 border border-[#FEE685]/30 backdrop-blur-md shadow-md">
            <span className="material-symbols-outlined text-base text-[#FEE685]">
              location_on
            </span>
            <span className="font-['JetBrains_Mono'] text-[11px] md:text-xs text-[#FFF8D6] uppercase tracking-wider font-bold">
              {t('foco', 'Foco: Castellón & Arco Mediterráneo')}
            </span>
          </div>
        </div>

        {/* Ring Countdown Widget */}
        <div className="eclipse-ring my-2" style={{ '--progress': '78%' } as React.CSSProperties}>
          <div className="eclipse-content flex flex-col gap-1 md:gap-2">
            <span
              className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_0_14px_rgba(255,255,255,0.85)]"
              id="countdown-timer"
            >
              {timeLeft.days}:{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-['JetBrains_Mono'] text-xs md:text-sm text-[#FFD700] tracking-[0.25em] font-bold uppercase drop-shadow">
              {t('daysHoursMin', 'DÍAS : HRS : MIN')}
            </span>
          </div>
        </div>

        {/* SIX PRIMARY ACTION CARDS: Starlight, DarkSky Mundial, Auroras, Eventos, Previsión del Tiempo, Tienda Astronómica */}
        <div className="mt-5 sm:mt-6 flex flex-col gap-2.5 sm:gap-3 max-w-xl w-full mx-auto lg:max-w-6xl lg:grid lg:grid-cols-3 lg:gap-4">
          {/* Card 1: Encuentra Zonas Starlight */}
          <button
            onClick={() => onExploreSpots && onExploreSpots()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#7DD3FC]/40 hover:border-[#7DD3FC]"
            id="btn-main-spots"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center text-[#7DD3FC] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#38BDF8]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">near_me</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('spots', 'Zonas & Destinos Starlight')}
              </span>
              <span className="text-xs text-[#BAE6FD] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('mapGps', 'Mapa terráqueo & GPS')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F0F9FF] bg-[#0284C7]/90 group-hover:bg-[#0284C7] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#7DD3FC]/80 shadow-md backdrop-blur-sm max-w-full truncate">
                {t('exploreSpotsBadge', 'Explorar Starlight →')}
              </span>
            </div>
          </button>

          {/* Card 2: Encuentra Zonas DarkSky */}
          <button
            onClick={() => onExploreDarkSky && onExploreDarkSky()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#7DD3FC]/40 hover:border-[#7DD3FC]"
            id="btn-main-darksky"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center text-[#7DD3FC] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#38BDF8]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">public</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('dashDarkSkyTitle', 'Santuarios DarkSky®')}
              </span>
              <span className="text-xs text-[#BAE6FD] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('dashDarkSkySub', 'Parques, Reservas y Santuarios Internacionales')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F0F9FF] bg-[#0284C7]/90 group-hover:bg-[#0284C7] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#7DD3FC]/80 shadow-md backdrop-blur-sm max-w-full truncate">
                {t('dashDarkSkyCta', 'Explorar DarkSky Global →')}
              </span>
            </div>
          </button>

          {/* Card 3: Auroras Boreales y Australes */}
          <button
            onClick={() => onExploreAuroras && onExploreAuroras()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#7DD3FC]/40 hover:border-[#7DD3FC]"
            id="btn-main-auroras"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center text-[#7DD3FC] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#38BDF8]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">auto_awesome</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('dashAurorasTitle', 'Auroras Boreales & Australes')}
              </span>
              <span className="text-xs text-[#BAE6FD] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('dashAurorasSub', 'Círculo Polar Ártico y Antártico · Índice Kp NOAA en vivo')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F0F9FF] bg-[#0284C7]/90 group-hover:bg-[#0284C7] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#7DD3FC]/80 shadow-md backdrop-blur-sm max-w-full truncate">
                {t('dashAurorasCta', 'Ver Zonas de Auroras →')}
              </span>
            </div>
          </button>

          {/* Card 4: Eventos Estelares */}
          <button
            onClick={() => onExploreEvents && onExploreEvents()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#7DD3FC]/40 hover:border-[#7DD3FC]"
            id="btn-main-events"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center text-[#7DD3FC] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#38BDF8]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">flare</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('events', 'Eventos Estelares')}
              </span>
              <span className="text-xs text-[#BAE6FD] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('planetaryEnergy', 'Energía planetaria & Eclipses')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F0F9FF] bg-[#0284C7]/90 group-hover:bg-[#0284C7] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#7DD3FC]/80 shadow-md backdrop-blur-sm max-w-full truncate">
                {t('viewCalendarBadge', 'Ver Calendario →')}
              </span>
            </div>
          </button>

          {/* Card 5: Previsión del tiempo */}
          <button
            onClick={() => onExploreWeather && onExploreWeather()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#7DD3FC]/40 hover:border-[#7DD3FC]"
            id="btn-main-weather"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center text-[#7DD3FC] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#38BDF8]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">cloud_sync</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('weather', 'Previsión del tiempo')}
              </span>
              <span className="text-xs text-[#BAE6FD] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('realtimeAnim', 'Tiempo real & 7 días')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#F0F9FF] bg-[#0284C7]/90 group-hover:bg-[#0284C7] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#7DD3FC]/80 shadow-md backdrop-blur-sm max-w-full truncate">
                {t('checkSkyBadge', 'Consultar Cielo →')}
              </span>
            </div>
          </button>

          {/* Card 6: Tienda Astronómica */}
          <button
            onClick={() => onExploreShop && onExploreShop()}
            className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 lg:p-5 rounded-2xl lg:rounded-[26px] card-celestial-blue-glass transition-all flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3.5 lg:gap-0 text-left lg:text-center group cursor-pointer shadow-xl relative overflow-hidden backdrop-blur-md border border-[#FEE685]/45 hover:border-[#FEE685]"
            id="btn-main-shop"
          >
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-[#24153F]/90 backdrop-blur-sm flex items-center justify-center text-[#FEE685] shrink-0 lg:mb-3 group-hover:scale-105 transition-transform shadow-lg border border-[#FEE685]/60">
              <span className="material-symbols-outlined text-2xl lg:text-3xl font-bold">storefront</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col items-start lg:items-center">
              <span className="font-['Plus_Jakarta_Sans'] text-[15px] sm:text-base lg:text-lg font-black text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                {t('shopMenuTitle', 'Tienda Astronómica')}
              </span>
              <span className="text-xs text-[#FDE68A] mt-0.5 lg:mt-1 font-semibold line-clamp-1 lg:line-clamp-2">
                {t('mcQuickShopDesc', 'Telescopios, prismáticos, astrofotografía y gafas ISO')}
              </span>
              <span className="mt-2 lg:mt-3.5 inline-flex items-center text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#120D1C] bg-gradient-to-r from-[#FEE685] to-[#E5B54F] group-hover:from-white group-hover:to-[#FEE685] px-3.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#FEE685] shadow-md max-w-full truncate">
                {t('mcQuickShopBadge', 'Equipo')} →
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Visual Celestial Showcase Card: Gran Eclipse Solar Total 2027 */}
      <section className="max-w-6xl mx-auto w-full">
        <div className="relative rounded-3xl overflow-hidden border border-[#FEE685]/40 shadow-2xl bg-[#170E28]/90 backdrop-blur-xl group hover:border-[#FEE685] transition-all flex flex-col lg:flex-row">
          <div className="relative h-48 sm:h-56 lg:h-auto lg:min-h-[260px] lg:w-5/12 w-full overflow-hidden shrink-0">
            <img
              src={eclipseImg}
              alt={t('eclipseCardTitle', 'El Gran Eclipse del Siglo: 2 de Agosto de 2027')}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#170E28] via-[#170E28]/40 to-transparent lg:from-transparent lg:via-[#170E28]/25 lg:to-[#170E28]" />
            <div className="absolute top-3 left-3">
              <span className="bg-[#130B22]/90 border border-[#FEE685] text-[#FEE685] font-extrabold text-[10px] sm:text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">wb_twilight</span>
                {t('eclipseCardBadge', 'Eclipse del Siglo • Totalidad >4 min')}
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center gap-3 -mt-6 lg:mt-0 relative z-10 flex-1">
            <h3 className="font-['Plus_Jakarta_Sans'] text-lg sm:text-xl lg:text-2xl font-extrabold text-white leading-tight">
              {t('eclipseCardTitle', 'El Gran Eclipse del Siglo: 2 de Agosto de 2027')}
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-medium">
              {t('eclipseCardDesc', 'Conocido como el mayor eclipse total de nuestra era por su extraordinaria duración (más de 4 minutos y medio en el sur de España). Franja de totalidad sobre Andalucía: Cádiz, Tarifa, Málaga, Granada, Almería y el Estrecho de Gibraltar (10:10 UTC).')}
            </p>
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => (onExploreEclipse2027 ? onExploreEclipse2027() : onExploreEvents && onExploreEvents())}
                className="px-4 py-2.5 bg-gradient-to-r from-[#FEE685] to-[#E5B54F] hover:from-white hover:to-[#FEE685] text-[#120D1C] font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all active:scale-95"
              >
                <span>{t('viewEclipseGuide', 'Ver Información y Ruta del Eclipse 2027 →')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
