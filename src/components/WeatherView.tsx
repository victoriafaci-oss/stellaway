import React, { useState, useEffect, useRef } from 'react';
import {
  CloudSun,
  Search,
  Navigation,
  Wind,
  Thermometer,
  Eye,
  Moon,
  Sparkles,
  Download,
  Check,
  ExternalLink,
  RefreshCw,
  Trash2,
  MapPin,
  Droplets,
  Layers,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { STARLIGHT_SPOTS } from '../data/stellaData';
import {
  fetchRealSkyWeather,
  searchCitiesGeocoding,
  loadSavedWeatherReports,
  saveWeatherReportOffline,
  removeWeatherReportOffline,
  buildClearOutsideUrl,
  buildWindyUrl,
  RealSkyWeatherReport,
  GeocodingCandidate,
} from '../lib/weatherService';
import {
  watchLivePosition,
  buildGoogleMapsPinUrl,
  GeolocationErrorCode,
} from '../lib/locationService';
import { getLocaleTag } from '../lib/i18nHelpers';
import { translateCountry } from '../lib/locationI18n';
import {
  translateRegionName,
  translateSeeingQuality,
  translateMoonPhase,
  translateCompassDirection,
  translateTransparencyLabel,
} from '../lib/dataI18n';

export const WeatherView: React.FC = () => {
  const { t, language } = useLanguage();

  const featuredSpots = STARLIGHT_SPOTS.filter((s) => s.featured);
  const initialSpot = featuredSpots[0] || STARLIGHT_SPOTS[0];

  const [searchInput, setSearchInput] = useState<string>('');
  const [candidates, setCandidates] = useState<GeocodingCandidate[]>([]);
  const [report, setReport] = useState<RealSkyWeatherReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchingCities, setSearchingCities] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedReports, setSavedReports] = useState<RealSkyWeatherReport[]>(() =>
    loadSavedWeatherReports()
  );
  const [locatingGps, setLocatingGps] = useState<boolean>(false);
  const stopWatchRef = useRef<(() => void) | null>(null);

  const loadForecastFor = async (params: {
    lat: number;
    lng: number;
    locationName: string;
    region?: string;
    country?: string;
    elevationMeters?: number;
    bortleClass?: number | null;
    sqm?: number | null;
    catalogSpotName?: string | null;
  }) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const live = await fetchRealSkyWeather(params);
      setReport(live);
    } catch {
      const cached = loadSavedWeatherReports();
      setSavedReports(cached);
      if (cached.length > 0 && !report) {
        setReport(cached[0]);
      }
      setErrorMsg(t('weatherFetchErr'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadForecastFor({
      lat: initialSpot.latitude,
      lng: initialSpot.longitude,
      locationName: initialSpot.name,
      region: initialSpot.region,
      country: initialSpot.country,
      elevationMeters: initialSpot.elevationMeters,
      bortleClass: initialSpot.bortleClass,
      sqm: initialSpot.sqm,
      catalogSpotName: initialSpot.name,
    });
    return () => {
      if (stopWatchRef.current) stopWatchRef.current();
    };
  }, []);

  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchInput.trim();
    if (!clean) return;
    setSearchingCities(true);
    setErrorMsg(null);
    try {
      const results = await searchCitiesGeocoding(clean, language);
      if (results.length === 0) {
        setCandidates([]);
        setErrorMsg(t('weatherNoCityResults'));
      } else if (results.length === 1) {
        setCandidates([]);
        const first = results[0];
        await loadForecastFor({
          lat: first.latitude,
          lng: first.longitude,
          locationName: first.name,
          region: first.admin1 || t('weatherDynamicRegion'),
          country: first.country || '',
          elevationMeters: first.elevation,
        });
      } else {
        setCandidates(results);
      }
    } catch {
      setErrorMsg(t('weatherFetchErr'));
    } finally {
      setSearchingCities(false);
    }
  };

  const handleUseMyGps = () => {
    if (stopWatchRef.current) {
      stopWatchRef.current();
      stopWatchRef.current = null;
    }
    setLocatingGps(true);
    setErrorMsg(null);
    stopWatchRef.current = watchLivePosition(
      (coords) => {
        if (stopWatchRef.current) {
          stopWatchRef.current();
          stopWatchRef.current = null;
        }
        setLocatingGps(false);
        loadForecastFor({
          lat: coords.lat,
          lng: coords.lng,
          locationName: t('weatherMyGpsLoc'),
          region: t('weatherDynamicRegion'),
          country: '',
        });
      },
      (code: GeolocationErrorCode) => {
        setLocatingGps(false);
        if (code === 'denied') setErrorMsg(t('gpsErrDenied'));
        else if (code === 'unsupported') setErrorMsg(t('gpsErrUnsupported'));
        else setErrorMsg(t('gpsErrUnavailable'));
      }
    );
  };

  const isCurrentReportSaved = Boolean(
    report &&
      savedReports.some(
        (r) =>
          Math.abs(r.latitude - report.latitude) < 0.02 &&
          Math.abs(r.longitude - report.longitude) < 0.02
      )
  );

  const handleSaveOfflineToggle = () => {
    if (!report) return;
    if (isCurrentReportSaved) {
      setSavedReports(removeWeatherReportOffline(report.latitude, report.longitude));
    } else {
      setSavedReports(saveWeatherReportOffline(report));
    }
  };

  const isClearNow = report ? report.totalCloudsPct <= 25 && report.windKmH < 30 : false;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Header & Search */}
      <div className="card-pastel-gold rounded-3xl p-6 md:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-[#FEE685] text-[11px] font-bold uppercase tracking-wider">
                <CloudSun className="w-3.5 h-3.5" />
                {t('weatherRealtimeBadge')}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold uppercase tracking-widest">
                ● {t('weatherLivePill')}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-luxury">
              {t('weatherTitle')}
            </h1>
            <p className="text-sm text-sky-100/85 max-w-3xl">{t('weatherSubtitle')}</p>
          </div>

          <button
            type="button"
            onClick={handleUseMyGps}
            disabled={locatingGps}
            className="shrink-0 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-colors"
          >
            <Navigation className={`w-4 h-4 ${locatingGps ? 'animate-spin' : ''}`} />
            {locatingGps ? t('detectingGPS') : t('weatherUseGpsBtn')}
          </button>
        </div>

        {/* City Search Form */}
        <form onSubmit={handleCitySearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-sky-300 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t('searchWeatherPlaceholder')}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/45 border border-white/20 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FEE685]"
            />
          </div>
          <button
            type="submit"
            disabled={searchingCities}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FEE685] hover:bg-amber-300 disabled:opacity-60 text-[#120D1C] font-bold text-sm transition-colors"
          >
            {searchingCities && <RefreshCw className="w-4 h-4 animate-spin" />}
            {searchingCities ? t('searchingWeather') : t('getRealtimeWeather')}
          </button>
        </form>

        {/* Geocoding Candidates */}
        {candidates.length > 0 && (
          <div className="rounded-2xl bg-black/40 border border-sky-400/30 p-4 space-y-2">
            <p className="text-xs font-bold text-sky-200">{t('weatherSelectMatchLabel')}</p>
            <div className="flex flex-wrap gap-2">
              {candidates.map((c, idx) => (
                <button
                  key={`${c.name}-${idx}`}
                  type="button"
                  onClick={() => {
                    setCandidates([]);
                    loadForecastFor({
                      lat: c.latitude,
                      lng: c.longitude,
                      locationName: c.name,
                      region: c.admin1 || t('weatherDynamicRegion'),
                      country: c.country || '',
                      elevationMeters: c.elevation,
                    });
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-[#FEE685] hover:text-[#120D1C] text-xs font-semibold text-white transition-colors"
                >
                  {c.name}
                  {c.admin1 ? `, ${c.admin1}` : ''}
                  {c.country ? ` (${c.country})` : ''}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Starlight Presets */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-200">
            {t('weatherQuickPresets')}
          </p>
          <div className="flex flex-wrap gap-2">
            {featuredSpots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() =>
                  loadForecastFor({
                    lat: spot.latitude,
                    lng: spot.longitude,
                    locationName: spot.name,
                    region: spot.region,
                    country: spot.country,
                    elevationMeters: spot.elevationMeters,
                    bortleClass: spot.bortleClass,
                    sqm: spot.sqm,
                    catalogSpotName: spot.name,
                  })
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  report?.catalogSpotName === spot.name
                    ? 'bg-[#FEE685] text-[#120D1C] border-[#FEE685]'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                }`}
              >
                {spot.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-2xl bg-amber-950/60 border border-amber-400/40 px-5 py-3.5 flex items-center gap-3 text-xs text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="card-pastel-gold rounded-3xl p-10 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-[#FEE685] mx-auto animate-spin" />
          <p className="text-sm font-semibold text-sky-100">{t('searchingWeather')}</p>
        </div>
      )}

      {/* Active Report */}
      {!loading && report && (
        <>
          <div className="card-pastel-gold rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-sky-200 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FEE685]" />
                  <span>
                    {report.region === 'Ubicación dinámica'
                      ? t('weatherDynamicRegion')
                      : translateRegionName(report.region, language)}
                    {report.country ? ` · ${translateCountry(report.country, language)}` : ''}
                  </span>
                  <span className="font-mono text-gray-300">
                    ({report.latitude.toFixed(4)}°, {report.longitude.toFixed(4)}°)
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white font-luxury">
                  {report.locationName === 'Mi ubicación GPS' ? t('weatherMyGpsLoc') : report.locationName}
                </h2>
                <p className="text-xs text-gray-300 mt-1">
                  {t('weatherUpdatedLabel')}:{' '}
                  <span className="font-mono">
                    {new Date(report.updatedAtISO).toLocaleString(getLocaleTag(language))}
                  </span>{' '}
                  · {report.sources.weather}
                  {report.sources.astro ? ` + ${report.sources.astro}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveOfflineToggle}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                    isCurrentReportSaved
                      ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200'
                      : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                  }`}
                >
                  {isCurrentReportSaved ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                  {isCurrentReportSaved ? t('weatherSavedBtn') : t('weatherSaveBtn')}
                </button>
                <a
                  href={buildGoogleMapsPinUrl(report.latitude, report.longitude)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors"
                >
                  {t('weatherOpenExactGmapsBtn')}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 6 Telemetry KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Thermometer className="w-3.5 h-3.5 text-[#FEE685]" />
                  {t('weatherTempLabel')}
                </span>
                <p className="text-2xl font-mono tabular-nums font-bold text-white">
                  {report.temperatureC}°C
                </p>
                <p className="text-[11px] text-gray-400">
                  {t('weatherHumidityShort')}: {report.humidityPct}%
                </p>
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Eye className="w-3.5 h-3.5 text-[#FEE685]" />
                  {t('weatherSeeingLabel')}
                </span>
                <p className="text-lg font-bold text-[#FEE685]">
                  {translateSeeingQuality(report.seeingQuality, language) || t('weatherSeeingUnavailable')}
                </p>
                <p className="text-[11px] font-mono text-gray-300">
                  {report.seeingArcsec || '—'}
                </p>
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Wind className="w-3.5 h-3.5 text-sky-300" />
                  {t('weatherWindLabel')}
                </span>
                <p className="text-2xl font-mono tabular-nums font-bold text-white">
                  {report.windKmH} <span className="text-sm font-normal">km/h</span>
                </p>
                <p className="text-[11px] font-mono text-gray-300">
                  {translateCompassDirection(report.windDirection, language)}
                </p>
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Droplets className="w-3.5 h-3.5 text-sky-300" />
                  {t('weatherTranspLabel')}
                </span>
                <p className="text-sm font-bold text-white">
                  {translateTransparencyLabel(report.transparencyLabel, language) ||
                    `${report.totalCloudsPct}% ${t('weatherCloudsLabelShort')}`}
                </p>
                <p className="text-[11px] font-mono text-gray-300">
                  {report.visibilityKm !== null
                    ? `${t('weatherVisPrefix')}: ${report.visibilityKm} km`
                    : `${report.totalCloudsPct}%`}
                </p>
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Moon className="w-3.5 h-3.5 text-[#FEE685]" />
                  {t('weatherMoonLabel')}
                </span>
                <p className="text-sm font-bold text-white">
                  {translateMoonPhase(report.moonPhaseName, language)}
                </p>
                <p className="text-xs font-mono tabular-nums text-[#FEE685]">
                  {report.moonIlluminationPct}%
                </p>
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#FEE685]" />
                  {t('weatherBortleLabel')}
                </span>
                {report.bortleClass !== null ? (
                  <>
                    <p className="text-2xl font-mono tabular-nums font-bold text-[#FEE685]">
                      {t('weatherBortleClassPrefix')} {report.bortleClass}
                    </p>
                    <p className="text-[11px] font-mono text-gray-300">
                      SQM {report.sqm?.toFixed(2) || '—'}
                    </p>
                  </>
                ) : (
                  <p className="text-[11px] text-gray-300 leading-snug pt-1">
                    {t('weatherBortleCatalogOnly')}
                  </p>
                )}
              </div>
            </div>

            {/* Cloud Layers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: t('weatherLowCloudsTitle'),
                  desc: t('weatherLowCloudsDesc'),
                  pct: report.lowCloudsPct,
                  color: 'bg-sky-400',
                },
                {
                  title: t('weatherMidCloudsTitle'),
                  desc: t('weatherMidCloudsDesc'),
                  pct: report.midCloudsPct,
                  color: 'bg-indigo-400',
                },
                {
                  title: t('weatherHighCloudsTitle'),
                  desc: t('weatherHighCloudsDesc'),
                  pct: report.highCloudsPct,
                  color: 'bg-amber-300',
                },
              ].map((layer) => (
                <div key={layer.title} className="rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-sky-300" />
                      {layer.title}
                    </span>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#FEE685]">
                      {layer.pct}%
                    </span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className={`h-full rounded ${layer.color} transition-all duration-500`}
                      style={{ width: `${Math.min(100, Math.max(0, layer.pct))}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-gray-400">{layer.desc}</p>
                </div>
              ))}
            </div>

            {/* Astronomical Night Recommendation */}
            <div
              className={`rounded-2xl border p-5 space-y-2 ${
                isClearNow
                  ? 'bg-emerald-950/40 border-emerald-400/35'
                  : 'bg-amber-950/35 border-amber-400/35'
              }`}
            >
              <h3 className="text-sm font-bold text-[#FEE685] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {t('weatherRecTitlePrefix')} {report.locationName}
              </h3>
              <p className="text-xs md:text-sm text-gray-100 leading-relaxed">
                {isClearNow
                  ? `${t('weatherRealClearSummary')} ${report.totalCloudsPct}% ${t(
                      'weatherAndWind'
                    )} ${report.windKmH} km/h. ${t('weatherRecClearAfter')}`
                  : `${t('weatherRealCloudySummary')} ${report.totalCloudsPct}% ${t(
                      'weatherCloudsLabelShort'
                    )}, ${t('weatherAndWind')} ${report.windKmH} km/h. ${t('weatherCheck7DaysHint')}`}
              </p>
              {report.forecast7Days[0]?.clearWindowHours && (
                <p className="text-xs font-mono text-emerald-300 font-bold">
                  {t('weatherTonightWindowPrefix')}: {report.forecast7Days[0].clearWindowHours}
                </p>
              )}
            </div>

            {/* External Astro Tools Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href={buildClearOutsideUrl(report.latitude, report.longitude)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-4 flex items-center justify-between transition-colors"
              >
                <div>
                  <p className="text-[11px] text-sky-300 font-bold uppercase tracking-wider">
                    {t('weatherClearOutsideBadge')}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {t('weatherOpenClearOutsideBtn')}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#FEE685] shrink-0" />
              </a>

              <a
                href={buildWindyUrl(report.latitude, report.longitude)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-4 flex items-center justify-between transition-colors"
              >
                <div>
                  <p className="text-[11px] text-sky-300 font-bold uppercase tracking-wider">
                    {t('weatherWindyBadge')}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {t('weatherOpenWindyBtn')}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#FEE685] shrink-0" />
              </a>
            </div>
          </div>

          {/* 7-Day Nighttime Clear-Window Forecast */}
          <div className="card-pastel-gold rounded-3xl p-6 md:p-8 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-white font-luxury">{t('weather7DaysTitle')}</h3>
              <p className="text-xs text-sky-100/80 mt-1">{t('weather7DaysDesc')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {report.forecast7Days.map((day, index) => (
                <div
                  key={day.dateISO}
                  className="rounded-2xl bg-black/35 border border-white/10 p-3.5 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#FEE685]">
                      {index === 0
                        ? t('weatherTodayLabel')
                        : index === 1
                          ? t('weatherTomorrowLabel')
                          : day.dateISO.slice(5)}
                    </span>
                    <span className="font-mono text-gray-300">
                      {day.tempMinC}° / {day.tempMaxC}°
                    </span>
                  </div>

                  <div className="space-y-1 font-mono text-[11px] text-gray-200">
                    <div className="flex justify-between">
                      <span className="text-gray-400">{t('weatherLayerLowShort')}:</span>
                      <span>{day.nightLowCloudsPct}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{t('weatherLayerMidShort')}:</span>
                      <span>{day.nightMidCloudsPct}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{t('weatherLayerHighShort')}:</span>
                      <span>{day.nightHighCloudsPct}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{t('weatherWindShort')}:</span>
                      <span>
                        {day.nightWindKmH} km/h {translateCompassDirection(day.nightWindDirection, language)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-1 border-t border-white/10">
                    <p className="text-[10px] text-sky-200">{t('weatherWindowShort')}:</p>
                    <p
                      className={`font-mono font-bold text-[11px] ${
                        day.clearWindowHours ? 'text-emerald-300' : 'text-gray-400'
                      }`}
                    >
                      {day.clearWindowHours || t('weatherNoWindowShort')}
                    </p>
                    <p className="text-[10px] text-amber-200/90 mt-1">
                      ☾ {day.moonIlluminationPct}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Offline Saved Reports Switcher */}
      {savedReports.length > 0 && (
        <div className="card-pastel-gold rounded-3xl p-6 space-y-3">
          <h3 className="text-sm font-bold text-[#FEE685]">{t('weatherOfflineSavedList')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {savedReports.map((item) => (
              <div
                key={`${item.latitude}-${item.longitude}`}
                className="rounded-xl bg-black/35 border border-white/15 p-3.5 flex items-center justify-between gap-2"
              >
                <button
                  type="button"
                  onClick={() => setReport(item)}
                  className="text-left flex-1 min-w-0"
                >
                  <p className="text-xs font-bold text-white truncate">
                    {item.locationName === 'Mi ubicación GPS' ? t('weatherMyGpsLoc') : item.locationName}
                  </p>
                  <p className="text-[11px] font-mono text-sky-200">
                    {item.temperatureC}°C · {item.totalCloudsPct}% ·{' '}
                    {new Date(item.updatedAtISO).toLocaleDateString(getLocaleTag(language))}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSavedReports(removeWeatherReportOffline(item.latitude, item.longitude))
                  }
                  aria-label={t('spotsRemoveBtn')}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 text-gray-300 hover:text-white"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
