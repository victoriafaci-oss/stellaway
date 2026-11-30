import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  MapPin,
  Search,
  Navigation,
  Star,
  Download,
  Check,
  Compass,
  Mountain,
  Eye,
  CloudSun,
  ArrowLeft,
  Home,
  X,
  ExternalLink,
  Trash2,
  Map as MapIcon,
  LayoutGrid,
  WifiOff,
  Sparkles,
} from 'lucide-react';
import { STARLIGHT_SPOTS } from '../data/stellaData';
import { StarlightSpot } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useOfflineStorage } from '../lib/offlineStorage';
import {
  watchLivePosition,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsPinUrl,
  LiveCoordinates,
  GeolocationErrorCode,
} from '../lib/locationService';
import {
  SPANISH_PROVINCE_LABELS_I18N,
  translateCountry,
  translateProvinceLabel,
  matchesMultilingualSearch,
} from '../lib/locationI18n';
import { localizeStarlightSpot, translateRegionName } from '../lib/dataI18n';

interface SpotsViewProps {
  onGoBack?: () => void;
  onGoHome?: () => void;
  onNavigateToWeather?: () => void;
}

const REGION_FALLBACK_GRADIENT =
  'radial-gradient(circle at 30% 20%, rgba(56,189,248,0.35), rgba(30,18,51,0.92))';

export const SpotsView: React.FC<SpotsViewProps> = ({
  onGoBack,
  onGoHome,
  onNavigateToWeather,
}) => {
  const { t, language } = useLanguage();
  const {
    savedSpots,
    isSpotSaved,
    toggleSaveSpot,
    saveSpot,
    removeSpot,
  } = useOfflineStorage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<string>('todas');
  const [selectedCountry, setSelectedCountry] = useState<string>('todos');
  const [spotTypeFilter, setSpotTypeFilter] = useState<'all' | 'certified' | 'optimal_free'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'map' | 'offline'>('grid');
  const [selectedSpot, setSelectedSpot] = useState<StarlightSpot | null>(null);
  const [batchSavedNotice, setBatchSavedNotice] = useState<boolean>(false);
  const [confirmClearOffline, setConfirmClearOffline] = useState<boolean>(false);

  // Real-time GPS state
  const [userCoords, setUserCoords] = useState<LiveCoordinates | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [sortByDistance, setSortByDistance] = useState<boolean>(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);
  const stopWatchRef = useRef<(() => void) | null>(null);

  // Interactive free map / coordinate calculator
  const [customLat, setCustomLat] = useState<string>('40.4168');
  const [customLng, setCustomLng] = useState<string>('-3.7038');
  const [mapClickedPoint, setMapClickedPoint] = useState<{
    lat: number;
    lng: number;
    estBortle: number;
  }>({ lat: 40.0419, lng: -1.0161, estBortle: 2 });

  useEffect(() => {
    return () => {
      if (stopWatchRef.current) stopWatchRef.current();
    };
  }, []);

  const calculateDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  const handleDetectGps = () => {
    if (stopWatchRef.current) {
      stopWatchRef.current();
      stopWatchRef.current = null;
    }
    setIsLocating(true);
    setGpsStatusMsg(t('spotsGpsObtaining'));

    stopWatchRef.current = watchLivePosition(
      (coords) => {
        setUserCoords(coords);
        setIsLocating(false);
        setSortByDistance(true);
        setGpsStatusMsg(
          `${t('spotsGpsDetectedPrefix')} ${coords.lat.toFixed(4)}°, ${coords.lng.toFixed(4)}°`
        );
      },
      (errCode: GeolocationErrorCode) => {
        setIsLocating(false);
        if (errCode === 'denied') setGpsStatusMsg(t('gpsErrDenied'));
        else if (errCode === 'unsupported') setGpsStatusMsg(t('gpsErrUnsupported'));
        else setGpsStatusMsg(t('gpsErrUnavailable'));
      }
    );
  };

  const availableCountries = useMemo(() => {
    const set = new Set<string>();
    STARLIGHT_SPOTS.forEach((s) => set.add(s.country || 'España'));
    return Array.from(set);
  }, []);

  const provinceMatchesSpot = (spot: StarlightSpot, prov: string): boolean => {
    if (prov === 'todas') return true;
    const haystack = `${spot.name} ${spot.region} ${spot.description} ${(spot.subAreas || []).join(' ')}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (prov === 'castellon') return haystack.includes('castellon') || haystack.includes('penyagolosa') || haystack.includes('culla');
    if (prov === 'valencia') return haystack.includes('valencia') || haystack.includes('alto turia');
    if (prov === 'cataluna') return haystack.includes('catalun') || haystack.includes('montsec') || haystack.includes('prades') || haystack.includes('aiguestortes');
    if (prov === 'pais vasco') return haystack.includes('pais vasco') || haystack.includes('valderejo') || haystack.includes('izki');
    if (prov === 'ciudad real') return haystack.includes('ciudad real') || haystack.includes('cabaneros') || haystack.includes('ruidera') || haystack.includes('alcudia');
    if (prov === 'madrid-guadalajara') return haystack.includes('madrid') || haystack.includes('guadalajara') || haystack.includes('guadarrama') || haystack.includes('alto tajo');
    return haystack.includes(
      prov
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
    );
  };

  const filteredSpots = useMemo(() => {
    const list = STARLIGHT_SPOTS.filter((spot) => {
      if (selectedCountry !== 'todos' && (spot.country || 'España') !== selectedCountry) {
        return false;
      }
      if (!provinceMatchesSpot(spot, selectedProvince)) {
        return false;
      }
      if (spotTypeFilter === 'certified' && !spot.certified) return false;
      if (spotTypeFilter === 'optimal_free' && spot.certified) return false;

      const localized = localizeStarlightSpot(spot, language);
      return matchesMultilingualSearch(searchQuery, [
        spot.name,
        spot.region,
        localized.region,
        spot.country,
        translateCountry(spot.country, language),
        spot.description,
        localized.description,
        ...(spot.subAreas || []),
        ...(localized.subAreas || []),
      ]);
    });

    if (sortByDistance && userCoords) {
      return [...list].sort(
        (a, b) =>
          calculateDistanceKm(userCoords.lat, userCoords.lng, a.latitude, a.longitude) -
          calculateDistanceKm(userCoords.lat, userCoords.lng, b.latitude, b.longitude)
      );
    }
    return list;
  }, [searchQuery, selectedProvince, selectedCountry, spotTypeFilter, sortByDistance, userCoords, language]);

  const handleBatchSaveVisible = () => {
    filteredSpots.forEach((spot) => saveSpot(spot));
    setBatchSavedNotice(true);
    setTimeout(() => setBatchSavedNotice(false), 3200);
  };

  const getSpotImageUrl = (spot: StarlightSpot): string => {
    return spot.imageUrl || '';
  };

  const handleMapSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const yPct = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    // Project over Iberian Peninsula + surrounding skies (-10..+5 lng, 44..35 lat)
    const lat = Number((44 - yPct * 9).toFixed(4));
    const lng = Number((-10 + xPct * 15).toFixed(4));
    const centerDist = Math.hypot(xPct - 0.52, yPct - 0.45);
    const estBortle = centerDist < 0.08 ? 8 : centerDist < 0.18 ? 5 : centerDist < 0.32 ? 3 : 2;
    setMapClickedPoint({ lat, lng, estBortle });
    setCustomLat(String(lat));
    setCustomLng(String(lng));
  };

  const parsedCustomLat = Number(customLat);
  const parsedCustomLng = Number(customLng);
  const areCustomCoordsValid =
    Number.isFinite(parsedCustomLat) &&
    Number.isFinite(parsedCustomLng) &&
    parsedCustomLat >= -90 &&
    parsedCustomLat <= 90 &&
    parsedCustomLng >= -180 &&
    parsedCustomLng <= 180;

  const isZaragozaSelected =
    selectedProvince === 'zaragoza' || searchQuery.toLowerCase().includes('zaragoza');
  const isGaliciaSelected =
    selectedProvince === 'galicia' || searchQuery.toLowerCase().includes('galicia');

  const spotIdsWithPhoto = useMemo(() => {
    const ids = new Set<string>();
    const seenImages = new Set<string>();
    filteredSpots.forEach((spot) => {
      const imgUrl = getSpotImageUrl(spot);
      if (imgUrl && !seenImages.has(imgUrl)) {
        seenImages.add(imgUrl);
        ids.add(spot.id);
      }
    });
    return ids;
  }, [filteredSpots]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="card-pastel-gold rounded-3xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-[#FEE685] text-[11px] font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5" />
                {t('spotsHeaderBadge')}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-300/35 text-sky-200 text-[11px] font-mono tabular-nums font-bold">
                {filteredSpots.length} {t('spotsCountUnit')}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-luxury">
              {t('spotsHeaderTitle')}
            </h1>
            <p className="text-sm text-sky-100/85 max-w-3xl">{t('spotsHeaderDesc')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onGoBack && (
              <button
                type="button"
                onClick={onGoBack}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('back')}
              </button>
            )}
            {onGoHome && (
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <Home className="w-4 h-4" />
                {t('home')}
              </button>
            )}
            {onNavigateToWeather && (
              <button
                type="button"
                onClick={onNavigateToWeather}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FEE685] hover:bg-amber-300 text-[#120D1C] text-xs font-bold transition-colors"
              >
                <CloudSun className="w-4 h-4" />
                {t('weather')}
              </button>
            )}
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#FEE685] text-[#120D1C]'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              {t('spotsAllRegisteredBtn')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                viewMode === 'map'
                  ? 'bg-[#FEE685] text-[#120D1C]'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              {t('spotsMapTitle')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('offline')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                viewMode === 'offline'
                  ? 'bg-[#FEE685] text-[#120D1C]'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
              }`}
            >
              <WifiOff className="w-4 h-4" />
              {t('spotsOfflineTitle')} ({savedSpots.length})
            </button>
          </div>

          <button
            type="button"
            onClick={handleDetectGps}
            disabled={isLocating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-colors"
          >
            <Navigation className={`w-4 h-4 ${isLocating ? 'animate-pulse' : ''}`} />
            {isLocating ? t('spotsGpsDetectingBtn') : t('spotsGpsDetectBtn')}
          </button>
        </div>

        {gpsStatusMsg && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/35 border border-emerald-400/30 px-4 py-2.5 text-xs text-emerald-200">
            <span>{gpsStatusMsg}</span>
            {userCoords && (
              <a
                href={buildGoogleMapsPinUrl(userCoords.lat, userCoords.lng)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FEE685] underline font-semibold"
              >
                {t('gpsOpenMyLocationMaps')}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* GRID VIEW */}
      {viewMode === 'grid' && (
        <>
          {/* Search & Filters */}
          <div className="card-pastel-gold rounded-3xl p-5 md:p-6 space-y-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-sky-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('spotsSearchPlaceholder')}
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-black/40 border border-white/20 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FEE685]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t('spotsClearSearch')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <select
                value={selectedCountry}
                onChange={(e) => {
                  setSelectedCountry(e.target.value);
                  if (e.target.value !== 'España' && e.target.value !== 'todos') {
                    setSelectedProvince('todas');
                  }
                }}
                aria-label={t('countryFilter')}
                className="px-4 py-3 rounded-xl bg-[#0e0a1a] border border-white/20 text-sm text-white focus:outline-none focus:border-[#FEE685]"
              >
                <option value="todos">{t('allCountries')}</option>
                {availableCountries.map((c) => (
                  <option key={c} value={c}>
                    {translateCountry(c, language)}
                  </option>
                ))}
              </select>

              <select
                value={spotTypeFilter}
                onChange={(e) => setSpotTypeFilter(e.target.value as 'all' | 'certified' | 'optimal_free')}
                aria-label={t('typeFilter')}
                className="px-4 py-3 rounded-xl bg-[#0e0a1a] border border-white/20 text-sm text-white focus:outline-none focus:border-[#FEE685]"
              >
                <option value="all">{t('allTypes')}</option>
                <option value="certified">{t('certifiedOnly')}</option>
                <option value="optimal_free">{t('optimalFree')}</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-sky-200">
                  {t('spotsRegionFilter')}
                </label>
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0e0a1a] border border-white/20 text-xs sm:text-sm text-white focus:outline-none focus:border-[#FEE685]"
                >
                  {Object.keys(SPANISH_PROVINCE_LABELS_I18N).map((key) => (
                    <option key={key} value={key}>
                      {translateProvinceLabel(key, language)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-black/30 border border-white/10 p-3.5">
                <div className="text-xs">
                  <p className="font-bold text-[#FEE685]">{t('spotsBatchPrompt1')}</p>
                  <p className="text-gray-300">{t('spotsBatchPrompt2')}</p>
                </div>
                <button
                  type="button"
                  onClick={handleBatchSaveVisible}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/40 text-[#FEE685] text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t('spotsBatchBtn')}
                </button>
              </div>
            </div>

            {batchSavedNotice && (
              <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-2 text-xs font-semibold text-emerald-200">
                ✓ {filteredSpots.length} {t('spotsBatchSavedToast')}
              </div>
            )}
          </div>

          {/* Regional Zaragoza / Galicia Highlights */}
          {isZaragozaSelected && (
            <div className="rounded-2xl bg-gradient-to-r from-amber-500/20 via-sky-900/40 to-indigo-950/60 border border-amber-300/40 p-5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#FEE685] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-[#FEE685] text-sm">{t('spotsZaragozaBannerTitle')}</h3>
                <p className="text-xs text-sky-100/90 mt-1">{t('spotsZaragozaBannerDesc')}</p>
              </div>
            </div>
          )}

          {isGaliciaSelected && (
            <div className="rounded-2xl bg-gradient-to-r from-sky-500/20 via-teal-900/40 to-indigo-950/60 border border-sky-300/40 p-5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sky-200 text-sm">{t('spotsGaliciaBannerTitle')}</h3>
                <p className="text-xs text-sky-100/90 mt-1">{t('spotsGaliciaBannerDesc')}</p>
              </div>
            </div>
          )}

          {/* Spots Grid */}
          {filteredSpots.length === 0 ? (
            <div className="card-pastel-gold rounded-3xl p-10 text-center space-y-4">
              <Compass className="w-10 h-10 text-[#FEE685] mx-auto opacity-80" />
              <h3 className="text-lg font-bold text-white">{t('spotsEmptyTitle')}</h3>
              <p className="text-sm text-gray-300 max-w-md mx-auto">{t('spotsEmptyDesc')}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedProvince('todas');
                  setSelectedCountry('todos');
                  setSpotTypeFilter('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#FEE685] text-[#120D1C] font-bold text-xs"
              >
                {t('spotsResetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSpots.map((spot) => {
                const displaySpot = localizeStarlightSpot(spot, language);
                const saved = isSpotSaved(spot.id);
                const showPhoto = spotIdsWithPhoto.has(spot.id);
                const distKm = userCoords
                  ? calculateDistanceKm(
                      userCoords.lat,
                      userCoords.lng,
                      spot.latitude,
                      spot.longitude
                    )
                  : null;
                return (
                  <article
                    key={spot.id}
                    className="card-pastel-gold card-pastel-gold-hover rounded-3xl overflow-hidden flex flex-col"
                  >
                    {showPhoto ? (
                      <div
                        className="relative h-44 bg-[#120D22]"
                        style={{ backgroundImage: REGION_FALLBACK_GRADIENT }}
                      >
                        <img
                          src={getSpotImageUrl(spot)}
                          alt={spot.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b172a] via-transparent to-black/30" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                              spot.certified
                                ? 'bg-amber-400/90 text-[#120D1C]'
                                : 'bg-sky-500/80 text-white'
                            }`}
                          >
                            {spot.certified ? t('spotsCertifiedBadge') : t('spotsOptimalBadge')}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-mono font-bold text-[#FEE685]">
                            Bortle {spot.bortleClass}
                          </span>
                        </div>
                        {distKm !== null && (
                          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-emerald-600/85 backdrop-blur-md text-[11px] font-mono font-bold text-white">
                            {t('spotsAwayPrefix')} {distKm} {t('spotsAwaySuffix')}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="px-5 pt-5 pb-0 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              spot.certified
                                ? 'bg-amber-400/90 text-[#120D1C]'
                                : 'bg-sky-500/80 text-white'
                            }`}
                          >
                            {spot.certified ? t('spotsCertifiedBadge') : t('spotsOptimalBadge')}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-black/45 border border-white/15 text-[10px] font-mono font-bold text-[#FEE685]">
                            Bortle {spot.bortleClass}
                          </span>
                        </div>
                        {distKm !== null && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-600/85 text-[11px] font-mono font-bold text-white">
                            {t('spotsAwayPrefix')} {distKm} {t('spotsAwaySuffix')}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs text-sky-200 font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-[#FEE685] shrink-0" />
                          <span className="truncate">
                            {displaySpot.region} · {translateCountry(spot.country, language)}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white leading-snug">{spot.name}</h3>
                        <p className="text-xs text-gray-200/90 line-clamp-3 leading-relaxed">
                          {displaySpot.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-2 rounded-xl bg-black/30 border border-white/10 p-2.5 text-center">
                          <div>
                            <p className="text-[10px] text-gray-400">{t('spotsSqmLabel')}</p>
                            <p className="text-xs font-mono tabular-nums font-bold text-[#FEE685]">
                              {spot.sqm.toFixed(2)}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-400">{t('spotsAltitudeLabel')}</p>
                            <p className="text-xs font-mono tabular-nums font-bold text-white">
                              {spot.elevationMeters} m
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-400">Bortle</p>
                            <p className="text-xs font-mono tabular-nums font-bold text-sky-300">
                              {spot.bortleClass}/9
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedSpot(spot)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FEE685] hover:bg-amber-300 text-[#120D1C] text-xs font-bold transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {t('spotsSheetBtn')}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaveSpot(spot)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                              saved
                                ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200'
                                : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                            }`}
                          >
                            {saved ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                            {saved ? t('spotsSavedShort') : t('spotsSaveShort')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* INTERACTIVE BORTLE MAP & DIRECT GPS COORDINATES */}
      {viewMode === 'map' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card-pastel-gold rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FEE685]">
                  {t('spotsMapFreeModeBadge')}
                </span>
                <h2 className="text-xl font-bold text-white">{t('spotsMapTitle')}</h2>
                <p className="text-xs text-sky-100/80">{t('spotsMapDesc')}</p>
              </div>
            </div>

            {/* Interactive SVG Sky Darkness Map */}
            <div
              onClick={handleMapSurfaceClick}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              className="relative h-80 md:h-96 rounded-2xl overflow-hidden border border-sky-400/40 cursor-crosshair select-none bg-[#070b18]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 52% 45%, rgba(251,191,36,0.38) 0%, rgba(245,158,11,0.18) 12%, rgba(56,189,248,0.16) 28%, rgba(15,23,42,0.92) 60%)',
              }}
            >
              {/* Coordinate Grid */}
              <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 600 360">
                {[60, 120, 180, 240, 300].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="600" y2={y} stroke="#7DD3FC" strokeWidth="0.6" strokeDasharray="4 4" />
                ))}
                {[100, 200, 300, 400, 500].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="360" stroke="#7DD3FC" strokeWidth="0.6" strokeDasharray="4 4" />
                ))}
                {/* Starlight spot markers projected roughly onto Iberian/global grid */}
                {STARLIGHT_SPOTS.slice(0, 16).map((s) => {
                  const px = Math.max(20, Math.min(580, ((s.longitude + 10) / 15) * 600));
                  const py = Math.max(20, Math.min(340, ((44 - s.latitude) / 9) * 360));
                  return (
                    <circle key={s.id} cx={px} cy={py} r="4" fill="#FEE685" opacity="0.85" />
                  );
                })}
              </svg>

              {/* Selected Crosshair Pin */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  left: `${Math.max(4, Math.min(96, ((mapClickedPoint.lng + 10) / 15) * 100))}%`,
                  top: `${Math.max(6, Math.min(94, ((44 - mapClickedPoint.lat) / 9) * 100))}%`,
                }}
              >
                <div className="w-6 h-6 rounded-full border-2 border-[#FEE685] bg-[#FEE685]/25 animate-pulse flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#FEE685]" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 bg-black/70 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2 text-xs">
                <span className="text-sky-200">{t('spotsMapClickHint')}</span>
                <span className="font-mono text-[#FEE685] font-bold">
                  Bortle {mapClickedPoint.estBortle} · {mapClickedPoint.lat}°, {mapClickedPoint.lng}°
                </span>
              </div>
            </div>
          </div>

          <div className="card-pastel-gold rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">{t('spotsCoordsDirectTitle')}</h3>
            <p className="text-xs text-gray-300 leading-relaxed">{t('spotsCoordsDirectDesc')}</p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  {t('spotsLatLabel')}
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={customLat}
                  onChange={(e) => setCustomLat(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/45 border border-white/20 text-sm font-mono text-white focus:outline-none focus:border-[#FEE685]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  {t('spotsLngLabel')}
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={customLng}
                  onChange={(e) => setCustomLng(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/45 border border-white/20 text-sm font-mono text-white focus:outline-none focus:border-[#FEE685]"
                />
              </div>
            </div>

            {!areCustomCoordsValid && (
              <p className="text-xs text-red-300">{t('spotsInvalidCoords')}</p>
            )}

            <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">{t('spotsMapEstBortle')}:</span>
                <span className="font-mono font-bold text-[#FEE685]">
                  Bortle {mapClickedPoint.estBortle} / 9
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">{t('spotsMapSelCoords')}:</span>
                <span className="font-mono text-white">
                  {areCustomCoordsValid
                    ? `${parsedCustomLat.toFixed(4)}°, ${parsedCustomLng.toFixed(4)}°`
                    : '—'}
                </span>
              </div>
            </div>

            {areCustomCoordsValid && (
              <a
                href={buildGoogleMapsDirectionsUrl(parsedCustomLat, parsedCustomLng, userCoords)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FEE685] hover:bg-amber-300 text-[#120D1C] font-bold text-xs transition-colors"
              >
                <Navigation className="w-4 h-4" />
                {t('spotsMapOpenNav')}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* OFFLINE SAVED VIEW */}
      {viewMode === 'offline' && (
        <div className="card-pastel-gold rounded-3xl p-6 md:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">{t('spotsOfflineTitle')}</h2>
              <p className="text-xs text-sky-200 mt-1">
                {savedSpots.length} {t('spotsOfflineSavedCount')} · {t('spotsOfflineDesc1')}
              </p>
            </div>

            {savedSpots.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (!confirmClearOffline) {
                    setConfirmClearOffline(true);
                    return;
                  }
                  savedSpots.forEach((s) => removeSpot(s.id));
                  setConfirmClearOffline(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-red-200 text-xs font-bold transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                {confirmClearOffline ? t('spotsOfflineConfirmClearBtn') : t('spotsOfflineClearBtn')}
              </button>
            )}
          </div>

          {savedSpots.length === 0 ? (
            <div className="rounded-2xl bg-black/30 border border-white/10 p-8 text-center space-y-3">
              <WifiOff className="w-8 h-8 text-sky-300 mx-auto opacity-80" />
              <h3 className="font-bold text-white">{t('spotsOfflineEmptyTitle')}</h3>
              <p className="text-xs text-gray-300 max-w-md mx-auto">{t('spotsOfflineEmptyDesc')}</p>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="px-4 py-2.5 rounded-xl bg-[#FEE685] text-[#120D1C] font-bold text-xs"
              >
                {t('spotsOfflineSearchBtn')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedSpots.map((spot) => (
                <div
                  key={spot.id}
                  className="rounded-2xl bg-black/35 border border-white/15 p-4 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <p className="text-[11px] text-sky-300 font-semibold">
                      {translateRegionName(spot.region, language)} · {translateCountry(spot.country, language)}
                    </p>
                    <h4 className="font-bold text-white text-sm mt-0.5">{spot.name}</h4>
                    <p className="text-xs font-mono text-[#FEE685] mt-1">
                      Bortle {spot.bortleClass} · SQM {spot.sqm.toFixed(2)} · {spot.latitude.toFixed(4)}°,{' '}
                      {spot.longitude.toFixed(4)}°
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSpot(spot)}
                      className="flex-1 px-3 py-2 rounded-lg bg-[#FEE685] text-[#120D1C] text-xs font-bold"
                    >
                      {t('spotsViewOfflineBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSpot(spot.id)}
                      className="px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500/25 text-xs text-gray-200"
                    >
                      {t('spotsRemoveBtn')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DETAIL MODAL */}
      {(() => {
        const activeSpot = selectedSpot ? localizeStarlightSpot(selectedSpot, language) : null;
        if (!activeSpot) return null;
        return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-sky-400/40 bg-[#120D22]/95 text-white shadow-2xl">
            {(() => {
              const modalImgUrl = getSpotImageUrl(activeSpot);
              if (modalImgUrl) {
                return (
                  <div
                    className="relative h-56 bg-[#120D22]"
                    style={{ backgroundImage: REGION_FALLBACK_GRADIENT }}
                  >
                    <img
                      src={modalImgUrl}
                      alt={activeSpot.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120D22] via-black/30 to-transparent" />
                    <button
                      type="button"
                      onClick={() => setSelectedSpot(null)}
                      aria-label={t('spotsCloseBtn')}
                      className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 hover:bg-black/80 border border-white/20 text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-6 right-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FEE685]">
                        {activeSpot.region} · {translateCountry(activeSpot.country, language)}
                      </span>
                      <h2 className="text-xl md:text-2xl font-bold text-white font-luxury">
                        {activeSpot.name}
                      </h2>
                    </div>
                  </div>
                );
              }
              return (
                <div className="relative p-6 pb-4 bg-gradient-to-br from-[#1a1230] via-[#150f28] to-[#120D22] border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedSpot(null)}
                    aria-label={t('spotsCloseBtn')}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="pr-12 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FEE685]">
                      {activeSpot.region} · {translateCountry(activeSpot.country, language)}
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold text-white font-luxury">
                      {activeSpot.name}
                    </h2>
                  </div>
                </div>
              );
            })()}

            <div className="p-6 space-y-5">
              <p className="text-sm text-gray-200 leading-relaxed">{activeSpot.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[10px] text-gray-400">Bortle</p>
                  <p className="text-base font-mono font-bold text-[#FEE685]">
                    {activeSpot.bortleClass} / 9
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[10px] text-gray-400">{t('spotsSqmLabel')}</p>
                  <p className="text-base font-mono font-bold text-sky-300">
                    {activeSpot.sqm.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[10px] text-gray-400">{t('spotsAltitudeLabel')}</p>
                  <p className="text-base font-mono font-bold text-white">
                    {activeSpot.elevationMeters} {t('spotsElevUnitLabel')}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[10px] text-gray-400">{t('spotsBestSeasonLabel')}</p>
                  <p className="text-xs font-semibold text-emerald-300 mt-0.5">
                    {activeSpot.bestSeason}
                  </p>
                </div>
              </div>

              {activeSpot.subAreas && activeSpot.subAreas.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-200 mb-2 flex items-center gap-1.5">
                    <Mountain className="w-3.5 h-3.5 text-[#FEE685]" />
                    {t('spotsSubAreasLabel')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeSpot.subAreas.map((sub) => (
                      <span
                        key={sub}
                        className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs text-white"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-200 mb-2">
                  {t('spotsFacilitiesLabel')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeSpot.facilities.map((fac) => (
                    <span
                      key={fac}
                      className="px-3 py-1 rounded-lg bg-sky-500/15 border border-sky-400/30 text-xs text-sky-100"
                    >
                      {fac}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-black/40 border border-white/10 p-3 flex items-center justify-between text-xs">
                <span className="text-gray-400">{t('spotsCoordsLabel')}:</span>
                <span className="font-mono text-[#FEE685]">
                  {activeSpot.latitude.toFixed(5)}°, {activeSpot.longitude.toFixed(5)}°
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={buildGoogleMapsDirectionsUrl(
                    activeSpot.latitude,
                    activeSpot.longitude,
                    userCoords
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FEE685] hover:bg-amber-300 text-[#120D1C] font-bold text-xs transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  {t('spotsOpenGMapsBtn')}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => toggleSaveSpot(selectedSpot!)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-xs font-bold transition-colors ${
                    isSpotSaved(activeSpot.id)
                      ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200'
                      : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                  }`}
                >
                  {isSpotSaved(activeSpot.id) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  {isSpotSaved(activeSpot.id)
                    ? t('spotsOfflineBoxSaved')
                    : t('spotsOfflineBoxSave')}
                </button>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
};
