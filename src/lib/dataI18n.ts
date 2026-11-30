import type { CelestialEvent, ObservationLog, PlanetaryEnergy, StarlightSpot } from '../types';
import type { AuroraSpot } from '../data/aurorasData';
import type { DarkSkyZone } from '../data/darkSkyData';
import type { ShopProduct } from '../data/shopData';
import { SupportedLanguage, normalizeLanguage } from './i18nHelpers';
import { translateBortleText, translateCountry } from './locationI18n';
import {
  AURORA_BORTLE_I18N,
  REGIONS_I18N,
  SEASONS_I18N,
  TargetLang,
} from '../data/i18n/regionsAndSeasonsI18n';
import { DARKSKY_CUSTOM_PART1_I18N } from '../data/i18n/darkSkyCustomPart1';
import { DARKSKY_CUSTOM_PART2_I18N } from '../data/i18n/darkSkyCustomPart2';
import {
  translateTemplatedDarkSkyDescription,
  translateTemplatedDarkSkyHighlight,
  translateTemplatedDarkSkySite,
} from '../data/i18n/darkSkyTemplates';
import { AURORAS_PART1_I18N } from '../data/i18n/aurorasPart1';
import { AURORAS_PART2_I18N } from '../data/i18n/aurorasPart2';
import {
  SPOT_FACILITIES_I18N,
  STARLIGHT_SPOT_DESCS_I18N,
  translateSubAreaLabel,
} from '../data/i18n/spotsTranslations';
import {
  CELESTIAL_EVENTS_I18N,
  PLANETARY_ENERGIES_I18N,
} from '../data/i18n/eventsTranslations';
import { SHOP_PRODUCTS_I18N } from '../data/i18n/shopTranslations';

const DARKSKY_CUSTOM_ALL = {
  ...DARKSKY_CUSTOM_PART1_I18N,
  ...DARKSKY_CUSTOM_PART2_I18N,
};

const AURORAS_ALL = {
  ...AURORAS_PART1_I18N,
  ...AURORAS_PART2_I18N,
};

const EXTRA_REGIONS_I18N: Record<string, Record<TargetLang, string>> = {
  'Hautes-Pyrénées (Occitania)': {
    en: 'Hautes-Pyrénées (Occitanie)',
    fr: 'Hautes-Pyrénées (Occitanie)',
    pt: 'Altos Pirenéus (Occitânia)',
    it: 'Alti Pirenei (Occitania)',
    de: 'Hautes-Pyrénées (Okzitanien)',
  },
  'California / Nevada': {
    en: 'California / Nevada',
    fr: 'Californie / Nevada',
    pt: 'Califórnia / Nevada',
    it: 'California / Nevada',
    de: 'Kalifornien / Nevada',
  },
  "Quebec (Cantons-de-l'Est)": {
    en: 'Quebec (Eastern Townships)',
    fr: "Québec (Cantons-de-l'Est)",
    pt: "Quebeque (Cantons-de-l'Est)",
    it: "Québec (Cantons-de-l'Est)",
    de: 'Québec (Eastern Townships)',
  },
  Quebec: {
    en: 'Quebec',
    fr: 'Québec',
    pt: 'Quebeque',
    it: 'Québec',
    de: 'Québec',
  },
  Tasmania: {
    en: 'Tasmania',
    fr: 'Tasmanie',
    pt: 'Tasmânia',
    it: 'Tasmania',
    de: 'Tasmanien',
  },
  'Hobart, Tasmania': {
    en: 'Hobart, Tasmania',
    fr: 'Hobart, Tasmanie',
    pt: 'Hobart, Tasmânia',
    it: 'Hobart, Tasmania',
    de: 'Hobart, Tasmanien',
  },
  'Brooks Range': {
    en: 'Brooks Range',
    fr: 'Chaîne Brooks',
    pt: 'Cordilheira Brooks',
    it: 'Catena dei Monti Brooks',
    de: 'Brooks Range',
  },
  'Southcentral Alaska': {
    en: 'Southcentral Alaska',
    fr: 'Centre-Sud de l’Alaska',
    pt: 'Centro-Sul do Alasca',
    it: 'Alaska Centro-Meridionale',
    de: 'Süd-Zentral-Alaska',
  },
  'Yamalo-Nénets': {
    en: 'Yamalo-Nenets',
    fr: 'Iamalo-Nénétsie',
    pt: 'Yamalo-Nenets',
    it: 'Jamal-Nenec',
    de: 'Jamal-Nenzen',
  },
  Navarra: {
    en: 'Navarre',
    fr: 'Navarre',
    pt: 'Navarra',
    it: 'Navarra',
    de: 'Navarra',
  },
  'Southland': {
    en: 'Southland',
    fr: 'Southland',
    pt: 'Southland',
    it: 'Southland',
    de: 'Southland',
  },
};

export function translateRegionName(region: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (l === 'es' || !region) return region;
  return REGIONS_I18N[region]?.[l] || EXTRA_REGIONS_I18N[region]?.[l] || region;
}

export function translateBestSeason(bestSeason: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (l === 'es' || !bestSeason) return bestSeason;
  return SEASONS_I18N[bestSeason]?.[l] || bestSeason;
}

export function translateAuroraBortle(bortle: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (l === 'es' || !bortle) return bortle;
  if (AURORA_BORTLE_I18N[bortle]) {
    return AURORA_BORTLE_I18N[bortle][l];
  }
  return translateBortleText(bortle, l);
}

export function localizeDarkSkyZone(zone: DarkSkyZone, lang: SupportedLanguage): DarkSkyZone {
  const l = normalizeLanguage(lang);
  if (l === 'es') return zone;

  const custom = DARKSKY_CUSTOM_ALL[zone.id]?.[l];
  const isTemplated = zone.description.startsWith('Certificación oficial de DarkSky International');

  const description = custom
    ? custom.description
    : isTemplated
      ? translateTemplatedDarkSkyDescription(
          zone,
          l,
          (r, tl) => translateRegionName(r, tl),
          (c, tl) => translateCountry(c, tl),
        )
      : zone.description;

  const highlights = custom
    ? custom.highlights
    : isTemplated
      ? zone.highlights.map((h) => translateTemplatedDarkSkyHighlight(h, zone.bortleClass, zone.sqm, l))
      : zone.highlights;

  const keyObservingSites = custom
    ? custom.keyObservingSites
    : isTemplated
      ? zone.keyObservingSites.map((s) =>
          translateTemplatedDarkSkySite(s, zone, l, (r, tl) => translateRegionName(r, tl)),
        )
      : zone.keyObservingSites;

  return {
    ...zone,
    region: translateRegionName(zone.region, l),
    bestSeason: translateBestSeason(zone.bestSeason, l),
    description,
    highlights,
    keyObservingSites,
  };
}

export function localizeAuroraSpot(spot: AuroraSpot, lang: SupportedLanguage): AuroraSpot {
  const l = normalizeLanguage(lang);
  if (l === 'es') return spot;

  const tEntry = AURORAS_ALL[spot.id]?.[l];
  return {
    ...spot,
    region: translateRegionName(spot.region, l),
    bestSeason: translateBestSeason(spot.bestSeason, l),
    bortle: translateAuroraBortle(spot.bortle, l),
    description: tEntry?.description || spot.description,
    highlights: tEntry?.highlights || spot.highlights,
    orientation: tEntry?.orientation || spot.orientation,
    accessibility: tEntry?.accessibility || spot.accessibility,
  };
}

export function localizeStarlightSpot(spot: StarlightSpot, lang: SupportedLanguage): StarlightSpot {
  const l = normalizeLanguage(lang);
  if (l === 'es') return spot;

  const translatedDesc = STARLIGHT_SPOT_DESCS_I18N[spot.id]?.[l] || spot.description;
  const translatedFacilities = spot.facilities.map((f) => SPOT_FACILITIES_I18N[f]?.[l] || f);
  const translatedSubAreas = spot.subAreas?.map((sa) => translateSubAreaLabel(sa, l));

  return {
    ...spot,
    region: translateRegionName(spot.region, l),
    bestSeason: translateBestSeason(spot.bestSeason, l),
    description: translatedDesc,
    facilities: translatedFacilities,
    subAreas: translatedSubAreas,
  };
}

export function localizeCelestialEvent(evt: CelestialEvent, lang: SupportedLanguage): CelestialEvent {
  const l = normalizeLanguage(lang);
  if (l === 'es') return evt;

  const tEvt = CELESTIAL_EVENTS_I18N[evt.id]?.[l];
  if (!tEvt) return evt;
  return {
    ...evt,
    title: tEvt.title,
    date: tEvt.date,
    peakTime: tEvt.peakTime,
    description: tEvt.description,
    bestVisibilityZone: tEvt.bestVisibilityZone,
    equipmentNeeded: tEvt.equipmentNeeded,
  };
}

export function localizePlanetaryEnergy(pe: PlanetaryEnergy, lang: SupportedLanguage): PlanetaryEnergy {
  const l = normalizeLanguage(lang);
  if (l === 'es') return pe;

  const tPe = PLANETARY_ENERGIES_I18N[pe.id]?.[l];
  if (!tPe) return pe;
  return {
    ...pe,
    planet: tPe.planet,
    signOrTransit: tPe.signOrTransit,
    title: tPe.title,
    energySummary: tPe.energySummary,
    astronomicalDetail: tPe.astronomicalDetail,
    stargazingRecommendation: tPe.stargazingRecommendation,
  };
}

export function localizeShopProduct(product: ShopProduct, lang: SupportedLanguage): ShopProduct {
  const l = normalizeLanguage(lang);
  if (l === 'es') return product;

  const tProd = SHOP_PRODUCTS_I18N[product.id]?.[l];
  if (!tProd) return product;
  return {
    ...product,
    title: tProd.title,
    specs: tProd.specs,
    description: tProd.description,
    recommendedFor: tProd.recommendedFor,
  };
}

export function translateKpStatusLabel(kpIndex: number, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (kpIndex >= 5) {
    return {
      es: ' · Tormenta Geomagnética',
      en: ' · Geomagnetic Storm',
      fr: ' · Tempête Géomagnétique',
      pt: ' · Tempestade Geomagnética',
      it: ' · Tempesta Geomagnetica',
      de: ' · Geomagnetischer Sturm',
    }[l];
  }
  if (kpIndex >= 3) {
    return {
      es: ' · Actividad Moderada',
      en: ' · Moderate Activity',
      fr: ' · Activité Modérée',
      pt: ' · Atividade Moderada',
      it: ' · Attività Moderata',
      de: ' · Mäßige Aktivität',
    }[l];
  }
  return {
    es: ' · Calma',
    en: ' · Quiet',
    fr: ' · Calme',
    pt: ' · Calma',
    it: ' · Calma',
    de: ' · Ruhig',
  }[l];
}

export function getNoaaUnavailableText(lang: SupportedLanguage): string {
  return {
    es: 'NOAA SWPC Kp: no disponible',
    en: 'NOAA SWPC Kp: unavailable',
    fr: 'NOAA SWPC Kp : indisponible',
    pt: 'NOAA SWPC Kp: indisponível',
    it: 'NOAA SWPC Kp: non disponibile',
    de: 'NOAA SWPC Kp: nicht verfügbar',
  }[normalizeLanguage(lang)];
}

export function getNoaaOvalLabel(lang: SupportedLanguage): string {
  return {
    es: 'NOAA Óvalo 30 min',
    en: 'NOAA 30-min Oval',
    fr: 'Ovale NOAA 30 min',
    pt: 'Oval NOAA 30 min',
    it: 'Ovale NOAA 30 min',
    de: 'NOAA 30-Min-Oval',
  }[normalizeLanguage(lang)];
}

export function translateSeeingQuality(
  quality: 'Excelente' | 'Bueno' | 'Regular' | 'Malo' | null,
  lang: SupportedLanguage,
): string | null {
  if (!quality) return null;
  const l = normalizeLanguage(lang);
  const map: Record<'Excelente' | 'Bueno' | 'Regular' | 'Malo', Record<SupportedLanguage, string>> = {
    Excelente: { es: 'Excelente', en: 'Excellent', fr: 'Excellent', pt: 'Excelente', it: 'Eccellente', de: 'Ausgezeichnet' },
    Bueno: { es: 'Bueno', en: 'Good', fr: 'Bon', pt: 'Bom', it: 'Buono', de: 'Gut' },
    Regular: { es: 'Regular', en: 'Fair', fr: 'Moyen', pt: 'Razoável', it: 'Discreto', de: 'Mäßig' },
    Malo: { es: 'Malo', en: 'Poor', fr: 'Mauvais', pt: 'Fraco', it: 'Scarso', de: 'Schlecht' },
  };
  return map[quality]?.[l] || quality;
}

export function translateMoonPhase(phaseName: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (l === 'es' || !phaseName) return phaseName;
  const map: Record<string, Record<TargetLang, string>> = {
    'Luna Nueva': { en: 'New Moon', fr: 'Nouvelle Lune', pt: 'Lua Nova', it: 'Luna Nuova', de: 'Neumond' },
    'Luna Creciente': { en: 'Waxing Crescent', fr: 'Premier Croissant', pt: 'Lua Crescente', it: 'Luna Crescente', de: 'Zunehmende Sichel' },
    'Cuarto Creciente': { en: 'First Quarter', fr: 'Premier Quartier', pt: 'Quarto Crescente', it: 'Primo Quarto', de: 'Erstes Viertel' },
    'Gibosa Creciente': { en: 'Waxing Gibbous', fr: 'Gibbeuse Croissante', pt: 'Gibosa Crescente', it: 'Gibbosa Crescente', de: 'Zunehmender Mond' },
    'Luna Llena': { en: 'Full Moon', fr: 'Pleine Lune', pt: 'Lua Cheia', it: 'Luna Piena', de: 'Vollmond' },
    'Gibosa Menguante': { en: 'Waning Gibbous', fr: 'Gibbeuse Décroissante', pt: 'Gibosa Minguante', it: 'Gibbosa Calante', de: 'Abnehmender Mond' },
    'Cuarto Menguante': { en: 'Last Quarter', fr: 'Dernier Quartier', pt: 'Quarto Minguante', it: 'Ultimo Quarto', de: 'Letztes Viertel' },
    'Luna Menguante': { en: 'Waning Crescent', fr: 'Dernier Croissant', pt: 'Lua Minguante', it: 'Luna Calante', de: 'Abnehmende Sichel' },
  };
  return map[phaseName]?.[l] || phaseName;
}

export function translateCompassDirection(dir: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (!dir) return dir;
  if (l === 'en' || l === 'de') {
    return dir.replace(/O/g, 'W');
  }
  return dir;
}

export function translateTransparencyLabel(label: string | null, lang: SupportedLanguage): string | null {
  if (!label) return null;
  const l = normalizeLanguage(lang);
  if (l === 'en') return label;
  const airmassWord: Record<SupportedLanguage, string> = {
    es: 'masa de aire',
    en: 'airmass',
    fr: 'masse d’air',
    pt: 'massa de ar',
    it: 'massa d’aria',
    de: 'Luftmasse',
  };
  return label.replace(/airmass/g, airmassWord[l]);
}

const SAMPLE_OBSERVATION_LOGS_I18N: Record<
  string,
  Record<TargetLang, Pick<ObservationLog, 'location' | 'targetObject' | 'telescopeEquipment' | 'notes'>>
> = {
  '1': {
    en: {
      location: 'Penyagolosa Observatory',
      targetObject: 'M31 Andromeda Galaxy & Ring Nebula M57',
      telescopeEquipment: '130mm Reflector + 25mm Eyepiece + 10mm Eyepiece',
      notes: 'Outstanding transparency. Spiral arms of M31 hinted at naked-eye level with averted vision.',
    },
    fr: {
      location: 'Observatoire de Penyagolosa',
      targetObject: 'M31 Galaxie d’Andromède & Nébuleuse de l’Anneau M57',
      telescopeEquipment: 'Télescope 130 mm + Oculaire 25 mm + Oculaire 10 mm',
      notes: 'Transparence remarquable. Bras spiraux de M31 devinés à l’œil nu en vision décalée.',
    },
    pt: {
      location: 'Observatório de Penyagolosa',
      targetObject: 'M31 Galáxia de Andrómeda e Nebulosa do Anel M57',
      telescopeEquipment: 'Refletor 130 mm + Ocular 25 mm + Ocular 10 mm',
      notes: 'Transparência excelente. Braços espirais de M31 percecionados a olho nu com visão periférica.',
    },
    it: {
      location: 'Osservatorio di Penyagolosa',
      targetObject: 'M31 Galassia di Andromeda e Nebulosa Anello M57',
      telescopeEquipment: 'Riflettore 130 mm + Oculare 25 mm + Oculare 10 mm',
      notes: 'Trasparenza eccezionale. Bracci a spirale di M31 intuiti a occhio nudo in visione distolta.',
    },
    de: {
      location: 'Observatorium Penyagolosa',
      targetObject: 'M31 Andromedagalaxie & Ringnebel M57',
      telescopeEquipment: '130-mm-Reflektor + 25-mm-Okular + 10-mm-Okular',
      notes: 'Hervorragende Transparenz. Spiralarme von M31 mit indirektem Sehen sogar freiäugig erahnt.',
    },
  },
  '2': {
    en: {
      location: 'Culla Starlight Viewpoint',
      targetObject: 'Saturn & Hercules Globular Cluster M13',
      telescopeEquipment: '15x70 Binoculars on Tripod',
      notes: 'M13 looked bright and grainy. Saturn razor-sharp with minimal atmospheric twinkling.',
    },
    fr: {
      location: 'Belvédère Starlight de Culla',
      targetObject: 'Saturne & Amas d’Hercule M13',
      telescopeEquipment: 'Jumelles 15x70 sur trépied',
      notes: 'M13 brillant et granuleux. Saturne très nette avec une scintillation minimale.',
    },
    pt: {
      location: 'Miradouro Starlight de Culla',
      targetObject: 'Saturno e Aglomerado de Hércules M13',
      telescopeEquipment: 'Binóculos 15x70 com tripé',
      notes: 'Aglomerado M13 brilhante e granular. Saturno nítido com cintilação mínima.',
    },
    it: {
      location: 'Belvedere Starlight di Culla',
      targetObject: 'Saturno e Ammasso di Ercole M13',
      telescopeEquipment: 'Binocolo 15x70 su treppiede',
      notes: 'Ammasso M13 luminoso e granulare. Saturno nitido con scintillazione minima.',
    },
    de: {
      location: 'Starlight-Aussichtspunkt Culla',
      targetObject: 'Saturn & Kugelsternhaufen M13 im Herkules',
      telescopeEquipment: '15x70-Fernglas auf Stativ',
      notes: 'M13 leuchtend und körnig aufgelöst. Saturn gestochen scharf bei kaum Luftunruhe.',
    },
  },
};

export function localizeObservationLog(log: ObservationLog, lang: SupportedLanguage): ObservationLog {
  const l = normalizeLanguage(lang);
  if (l === 'es') return log;
  const sample = SAMPLE_OBSERVATION_LOGS_I18N[log.id]?.[l];
  if (!sample) return log;
  return {
    ...log,
    ...sample,
  };
}

export interface DecDossierCopy {
  guideTitle: string;
  guideSubtitle: string;
  col1Heading: string;
  moonRows: Array<{ time: string; desc: string }>;
  eclipseBold: string;
  eclipseText: string;
  col2Heading: string;
  launchRows: Array<{ date: string; desc: string }>;
  satBold: string;
  satText: string;
  col3Heading: string;
  auroraBold: string;
  auroraText: string;
  zonesBold: string;
  zonesText: string;
  photoBold: string;
  photoText: string;
}

export const DECEMBER_DOSSIER_COPY: Record<SupportedLanguage, DecDossierCopy> = {
  es: {
    guideTitle: 'Guía Rápida Diciembre 2026 · Fases Lunares, Lanzamientos y Auroras',
    guideSubtitle: 'Horarios UTC/CET, lluvias menores, lanzamientos espaciales, zonas Starlight/DarkSky y nota de eclipses',
    col1Heading: 'Fases Lunares (Dic 2026)',
    moonRows: [
      { time: '9 Dic · 00:51 UTC', desc: '(01:51 CET) — Luna Nueva (0%)' },
      { time: '17 Dic · 05:42 UTC', desc: '(06:42 CET) — Primer Cuarto (~50%)' },
      { time: '24 Dic · 01:28 UTC', desc: '(02:28 CET) — Luna Llena “Luna Fría” / Superluna ~358.000 km (100%, salida atardecer 23 Dic)' },
      { time: '30 Dic · 18:59 UTC', desc: '(19:59 CET) — Último Cuarto (~50%)' },
    ],
    eclipseBold: 'Eclipses:',
    eclipseText: 'Sin eclipses solares ni lunares en diciembre de 2026. Próximo gran eclipse total: 2 Ago 2027.',
    col2Heading: 'Lanzamientos & Satélites (Dic 2026)',
    launchRows: [
      { date: '2 Dic:', desc: 'SpaceX NROL-132 (Falcon 9 · EE. UU.)' },
      { date: '4 Dic:', desc: 'SpaceX CHORUS C (Falcon 9 · Canadá)' },
      { date: '10 Dic:', desc: 'CASC SatNet LEO (CZ-12 · China)' },
      { date: '18 Dic:', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europa)' },
      { date: '30 Dic:', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satélites y lluvias menores:',
    satText: 'Pases de la ISS (hasta mag -3) y trenes Starlink al crepúsculo. Lluvias débiles: φ-Casiopeidas (6 Dic), Monocerótidas (9 Dic), σ-Hídridas (12 Dic), Comae Berenícidas (17 Dic) y Leónidas Menores (21 Dic).',
    col3Heading: 'Auroras, Cielos Oscuros & Campo',
    auroraBold: 'Auroras Dic 2026:',
    auroraText: 'Noches largas árticas con tormentas previstas de Kp ≥ 5 (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Murmansk) y brotes australes ocasionales (Patagonia, Tasmania, Isla Sur NZ).',
    zonesBold: 'Zonas recomendadas:',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand y Torres del Paine.',
    photoBold: 'Astrofoto:',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, enfoque manual en estrella brillante, trípode sólido, abrigo térmico y linterna de luz roja.',
  },
  en: {
    guideTitle: 'December 2026 Quick Guide · Moon Phases, Launches & Auroras',
    guideSubtitle: 'UTC/CET timings, minor meteor showers, space launches, Starlight/DarkSky zones & eclipse outlook',
    col1Heading: 'Moon Phases (Dec 2026)',
    moonRows: [
      { time: 'Dec 9 · 00:51 UTC', desc: '(01:51 CET) — New Moon (0%)' },
      { time: 'Dec 17 · 05:42 UTC', desc: '(06:42 CET) — First Quarter (~50%)' },
      { time: 'Dec 24 · 01:28 UTC', desc: '(02:28 CET) — Full "Cold Moon" / Supermoon ~358,000 km (100%, rises at dusk Dec 23)' },
      { time: 'Dec 30 · 18:59 UTC', desc: '(19:59 CET) — Last Quarter (~50%)' },
    ],
    eclipseBold: 'Eclipses:',
    eclipseText: 'No solar or lunar eclipses in December 2026. Next major total solar eclipse: Aug 2, 2027.',
    col2Heading: 'Launches & Satellites (Dec 2026)',
    launchRows: [
      { date: 'Dec 2:', desc: 'SpaceX NROL-132 (Falcon 9 · USA)' },
      { date: 'Dec 4:', desc: 'SpaceX CHORUS C (Falcon 9 · Canada)' },
      { date: 'Dec 10:', desc: 'CASC SatNet LEO (CZ-12 · China)' },
      { date: 'Dec 18:', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europe)' },
      { date: 'Dec 30:', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satellites & minor showers:',
    satText: 'Bright ISS passes (up to mag -3) and twilight Starlink trains. Minor showers: φ-Cassiopeids (Dec 6), Monocerotids (Dec 9), σ-Hydrids (Dec 12), Comae Berenicids (Dec 17) & Leonis Minorids (Dec 21).',
    col3Heading: 'Auroras, Dark Skies & Field Tips',
    auroraBold: 'Dec 2026 Auroras:',
    auroraText: 'Long Arctic nights with forecast Kp ≥ 5 storms (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Murmansk) and occasional Southern Lights (Patagonia, Tasmania, NZ South Island).',
    zonesBold: 'Recommended sites:',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand & Torres del Paine.',
    photoBold: 'Astrophoto:',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, manual focus on a bright star, sturdy tripod, thermal layers & red headlamp.',
  },
  fr: {
    guideTitle: 'Guide Rapide Décembre 2026 · Phases Lunaires, Lancements et Aurores',
    guideSubtitle: 'Horaires UTC/CET, essaims mineurs, lancements spatiaux, sites Starlight/DarkSky et note éclipses',
    col1Heading: 'Phases Lunaires (Déc 2026)',
    moonRows: [
      { time: '9 Déc · 00:51 UTC', desc: '(01:51 CET) — Nouvelle Lune (0 %)' },
      { time: '17 Déc · 05:42 UTC', desc: '(06:42 CET) — Premier Quartier (~50 %)' },
      { time: '24 Déc · 01:28 UTC', desc: '(02:28 CET) — Pleine Lune « Lune Froide » / Super Lune ~358 000 km (100 %, lever au crépuscule le 23 déc.)' },
      { time: '30 Déc · 18:59 UTC', desc: '(19:59 CET) — Dernier Quartier (~50 %)' },
    ],
    eclipseBold: 'Éclipses :',
    eclipseText: 'Aucune éclipse solaire ou lunaire en décembre 2026. Prochaine grande éclipse totale : 2 août 2027.',
    col2Heading: 'Lancements & Satellites (Déc 2026)',
    launchRows: [
      { date: '2 Déc :', desc: 'SpaceX NROL-132 (Falcon 9 · États-Unis)' },
      { date: '4 Déc :', desc: 'SpaceX CHORUS C (Falcon 9 · Canada)' },
      { date: '10 Déc :', desc: 'CASC SatNet LEO (CZ-12 · Chine)' },
      { date: '18 Déc :', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europe)' },
      { date: '30 Déc :', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satellites et essaims mineurs :',
    satText: 'Passages de l’ISS (jusqu’à mag -3) et trains Starlink au crépuscule. Essaims mineurs : φ-Cassiopéides (6 déc.), Monocérotides (9 déc.), σ-Hydrides (12 déc.), Coma Bérénicides (17 déc.) et Léonides mineures (21 déc.).',
    col3Heading: 'Aurores, Ciels Noirs & Terrain',
    auroraBold: 'Aurores Déc 2026 :',
    auroraText: 'Longues nuits arctiques avec tempêtes attendues Kp ≥ 5 (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Mourmansk) et sursauts austraux ponctuels (Patagonie, Tasmanie, Île du Sud NZ).',
    zonesBold: 'Zones recommandées :',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand et Torres del Paine.',
    photoBold: 'Astrophoto :',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, mise au point manuelle sur étoile brillante, trépied rigide, vêtements chauds et lampe rouge.',
  },
  pt: {
    guideTitle: 'Guia Rápido Dezembro 2026 · Fases Lunares, Lançamentos e Auroras',
    guideSubtitle: 'Horários UTC/CET, chuvas menores, lançamentos espaciais, zonas Starlight/DarkSky e eclipses',
    col1Heading: 'Fases Lunares (Dez 2026)',
    moonRows: [
      { time: '9 Dez · 00:51 UTC', desc: '(01:51 CET) — Lua Nova (0%)' },
      { time: '17 Dez · 05:42 UTC', desc: '(06:42 CET) — Quarto Crescente (~50%)' },
      { time: '24 Dez · 01:28 UTC', desc: '(02:28 CET) — Lua Cheia «Lua Fria» / Superlua ~358.000 km (100%, nasce ao entardecer de 23 Dez)' },
      { time: '30 Dez · 18:59 UTC', desc: '(19:59 CET) — Quarto Minguante (~50%)' },
    ],
    eclipseBold: 'Eclipses:',
    eclipseText: 'Sem eclipses solares ou lunares em dezembro de 2026. Próximo grande eclipse total: 2 Ago 2027.',
    col2Heading: 'Lançamentos & Satélites (Dez 2026)',
    launchRows: [
      { date: '2 Dez:', desc: 'SpaceX NROL-132 (Falcon 9 · EUA)' },
      { date: '4 Dez:', desc: 'SpaceX CHORUS C (Falcon 9 · Canadá)' },
      { date: '10 Dez:', desc: 'CASC SatNet LEO (CZ-12 · China)' },
      { date: '18 Dez:', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europa)' },
      { date: '30 Dez:', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satélites e chuvas menores:',
    satText: 'Passagens da ISS (até mag -3) e comboios Starlink ao crepúsculo. Chuvas fracas: φ-Cassiopeidas (6 Dez), Monocerótidas (9 Dez), σ-Hídridas (12 Dez), Comae Berenícidas (17 Dez) e Leónidas Menores (21 Dez).',
    col3Heading: 'Auroras, Céus Escuros & Campo',
    auroraBold: 'Auroras Dez 2026:',
    auroraText: 'Longas noites árticas com tempestades previstas de Kp ≥ 5 (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Murmansk) e surtos austrais ocasionais (Patagónia, Tasmânia, Ilha Sul NZ).',
    zonesBold: 'Zonas recomendadas:',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand e Torres del Paine.',
    photoBold: 'Astrofoto:',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, focagem manual numa estrela brilhante, tripé sólido, agasalho térmico e lanterna vermelha.',
  },
  it: {
    guideTitle: 'Guida Rapida Dicembre 2026 · Fasi Lunari, Lanci e Aurore',
    guideSubtitle: 'Orari UTC/CET, sciami minori, lanci spaziali, zone Starlight/DarkSky e nota eclissi',
    col1Heading: 'Fasi Lunari (Dic 2026)',
    moonRows: [
      { time: '9 Dic · 00:51 UTC', desc: '(01:51 CET) — Luna Nuova (0%)' },
      { time: '17 Dic · 05:42 UTC', desc: '(06:42 CET) — Primo Quarto (~50%)' },
      { time: '24 Dic · 01:28 UTC', desc: '(02:28 CET) — Luna Piena «Luna Fredda» / Superluna ~358.000 km (100%, sorge al tramonto 23 Dic)' },
      { time: '30 Dic · 18:59 UTC', desc: '(19:59 CET) — Ultimo Quarto (~50%)' },
    ],
    eclipseBold: 'Eclissi:',
    eclipseText: 'Nessuna eclissi solare o lunare a dicembre 2026. Prossima grande eclissi totale: 2 Ago 2027.',
    col2Heading: 'Lanci & Satelliti (Dic 2026)',
    launchRows: [
      { date: '2 Dic:', desc: 'SpaceX NROL-132 (Falcon 9 · USA)' },
      { date: '4 Dic:', desc: 'SpaceX CHORUS C (Falcon 9 · Canada)' },
      { date: '10 Dic:', desc: 'CASC SatNet LEO (CZ-12 · Cina)' },
      { date: '18 Dic:', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europa)' },
      { date: '30 Dic:', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satelliti e sciami minori:',
    satText: 'Passaggi della ISS (fino a mag -3) e trenini Starlink al crepuscolo. Sciami deboli: φ-Cassiopeidi (6 Dic), Monocerotidi (9 Dic), σ-Idridi (12 Dic), Comae Berenicidi (17 Dic) e Leonidi Minori (21 Dic).',
    col3Heading: 'Aurore, Cieli Bui & Campo',
    auroraBold: 'Aurore Dic 2026:',
    auroraText: 'Lunghe notti artiche con tempeste previste Kp ≥ 5 (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Murmansk) e bagliori australi occasionali (Patagonia, Tasmania, Isola Sud NZ).',
    zonesBold: 'Zone consigliate:',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand e Torres del Paine.',
    photoBold: 'Astrofoto:',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, fuoco manuale su stella luminosa, treppiede robusto, abbigliamento termico e torcia rossa.',
  },
  de: {
    guideTitle: 'Kurzguide Dezember 2026 · Mondphasen, Raketenstarts & Polarlichter',
    guideSubtitle: 'UTC/CET-Zeiten, schwächere Ströme, Raumfahrtstarts, Starlight-/DarkSky-Gebiete & Finsternis-Hinweis',
    col1Heading: 'Mondphasen (Dez 2026)',
    moonRows: [
      { time: '9. Dez · 00:51 UTC', desc: '(01:51 MEZ) — Neumond (0 %)' },
      { time: '17. Dez · 05:42 UTC', desc: '(06:42 MEZ) — Erstes Viertel (~50 %)' },
      { time: '24. Dez · 01:28 UTC', desc: '(02:28 MEZ) — Vollmond „Kalter Mond“ / Supermond ~358.000 km (100 %, Aufgang abends 23. Dez)' },
      { time: '30. Dez · 18:59 UTC', desc: '(19:59 MEZ) — Letztes Viertel (~50 %)' },
    ],
    eclipseBold: 'Finsternisse:',
    eclipseText: 'Keine Sonnen- oder Mondfinsternis im Dezember 2026. Nächste große totale Sonnenfinsternis: 2. Aug 2027.',
    col2Heading: 'Starts & Satelliten (Dez 2026)',
    launchRows: [
      { date: '2. Dez:', desc: 'SpaceX NROL-132 (Falcon 9 · USA)' },
      { date: '4. Dez:', desc: 'SpaceX CHORUS C (Falcon 9 · Kanada)' },
      { date: '10. Dez:', desc: 'CASC SatNet LEO (CZ-12 · China)' },
      { date: '18. Dez:', desc: 'Ariane 6 / Vega-C MetOp-SG B1 (Europa)' },
      { date: '30. Dez:', desc: 'SpaceX Globalstar 2R / Telesat & Vulcan NROL-64' },
    ],
    satBold: 'Satelliten & Nebenströme:',
    satText: 'Helle ISS-Überflüge (bis -3 mag) und Starlink-Züge in der Dämmerung. Schwache Ströme: φ-Cassiopeiden (6. Dez), Monocerotiden (9. Dez), σ-Hydriden (12. Dez), Coma-Bereniciden (17. Dez) & Leo-Minoriden (21. Dez).',
    col3Heading: 'Polarlichter, Dunkler Himmel & Praxis',
    auroraBold: 'Polarlichter Dez 2026:',
    auroraText: 'Lange arktische Nächte mit erwarteten Stürmen Kp ≥ 5 (Tromsø, Abisko, Kiruna, Fairbanks, Yellowknife, Murmansk) und gelegentlichen Südlichtern (Patagonien, Tasmanien, NZ Südinsel).',
    zonesBold: 'Empfohlene Regionen:',
    zonesText: 'Montsec, Teide, La Palma, Fuerteventura, Mont-Mégantic, Aoraki Mackenzie, NamibRand und Torres del Paine.',
    photoBold: 'Astrofoto:',
    photoText: 'RAW, f/2.8, ISO 1600–3200, 15–30 s, manueller Fokus auf hellen Stern, stabiles Stativ, Wärmeschutz & Rotlichtlampe.',
  },
};
