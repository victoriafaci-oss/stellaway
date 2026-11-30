import type { TargetLang } from './regionsAndSeasonsI18n';
import type { DarkSkyZone } from '../darkSkyData';

function getCountryDisplay(country: string, translateCountry: (c: string, l: TargetLang) => string, lang: TargetLang): string {
  return translateCountry(country, lang);
}

const POLAND: Record<TargetLang, string> = {
  en: 'Poland',
  fr: 'Pologne',
  pt: 'Polónia',
  it: 'Polonia',
  de: 'Polen',
};

const GREECE: Record<TargetLang, string> = {
  en: 'Greece',
  fr: 'Grèce',
  pt: 'Grécia',
  it: 'Grecia',
  de: 'Griechenland',
};

const SWITZERLAND: Record<TargetLang, string> = {
  en: 'Switzerland',
  fr: 'Suisse',
  pt: 'Suíça',
  it: 'Svizzera',
  de: 'Schweiz',
};

const CANADA: Record<TargetLang, string> = {
  en: 'Canada',
  fr: 'Canada',
  pt: 'Canadá',
  it: 'Canada',
  de: 'Kanada',
};

const BRAZIL: Record<TargetLang, string> = {
  en: 'Brazil',
  fr: 'Brésil',
  pt: 'Brasil',
  it: 'Brasile',
  de: 'Brasilien',
};

const QUEBEC: Record<TargetLang, string> = {
  en: 'Quebec',
  fr: 'Québec',
  pt: 'Quebeque',
  it: 'Québec',
  de: 'Québec',
};

const NEW_MEXICO: Record<TargetLang, string> = {
  en: 'New Mexico',
  fr: 'Nouveau-Mexique',
  pt: 'Novo México',
  it: 'Nuovo Messico',
  de: 'New Mexico',
};

const NORTH_CAROLINA: Record<TargetLang, string> = {
  en: 'North Carolina',
  fr: 'Caroline du Nord',
  pt: 'Carolina do Norte',
  it: 'Carolina del Nord',
  de: 'North Carolina',
};

const STANDARD_SUFFIX: Record<TargetLang, string> = {
  en: 'Area of exceptional scenic and astronomical value preserved through strict light-control standards and astronomy outreach programs.',
  fr: 'Espace d’une valeur paysagère et astronomique exceptionnelle préservé par des normes strictes de contrôle lumineux et des programmes de médiation scientifique.',
  pt: 'Espaço de excecional valor paisagístico e astronómico preservado mediante rigorosos padrões de controlo luminoso e programas de divulgação astronómica.',
  it: 'Area di eccezionale valore paesaggistico e astronomico tutelata tramite rigorosi standard di controllo luminoso e programmi di divulgazione scientifica.',
  de: 'Gebiet von außergewöhnlichem landschaftlichem und astronomischem Wert, geschützt durch strenge Lichtschutz-Standards und öffentliche Astronomieprogramme.',
};

function makePrefix(place: string, lang: TargetLang): string {
  switch (lang) {
    case 'en':
      return `Official DarkSky International certification in ${place}. `;
    case 'fr':
      return `Certification officielle de DarkSky International — ${place}. `;
    case 'pt':
      return `Certificação oficial da DarkSky International em ${place}. `;
    case 'it':
      return `Certificazione ufficiale DarkSky International in ${place}. `;
    case 'de':
      return `Offizielle DarkSky-International-Zertifizierung in ${place}. `;
  }
}

export function translateTemplatedDarkSkyDescription(
  zone: DarkSkyZone,
  lang: TargetLang,
  translateRegion: (r: string, l: TargetLang) => string,
  translateCountry: (c: string, l: TargetLang) => string,
): string {
  const desc = zone.description;
  const regionT = translateRegion(zone.region, lang);
  const countryT = getCountryDisplay(zone.country, translateCountry, lang);

  if (desc.includes('preservado en el oeste alemán')) {
    const place = `${countryT}`;
    switch (lang) {
      case 'en':
        return `Official DarkSky International certification in ${place}. Area of exceptional scenic and astronomical value preserved in western Germany through strict light-control standards and astronomy outreach.`;
      case 'fr':
        return `Certification officielle DarkSky International (${place}). Espace de valeur paysagère et astronomique exceptionnelle préservé dans l’ouest de l’Allemagne grâce à des normes strictes d’éclairage.`;
      case 'pt':
        return `Certificação oficial DarkSky International em ${place}. Espaço de excecional valor paisagístico e astronómico preservado no oeste alemão através de rigoroso controlo luminoso.`;
      case 'it':
        return `Certificazione ufficiale DarkSky International in ${place}. Area di eccezionale valore paesaggistico e astronomico tutelata nella Germania occidentale mediante rigidi standard di controllo luminoso.`;
      case 'de':
        return `Offizielle DarkSky-International-Zertifizierung in ${place}. Gebiet von außergewöhnlichem Wert im Westen Deutschlands, geschützt durch strenge Lichtschutz-Standards und Astronomievermittlung.`;
    }
  }

  if (desc.includes('Mar de Frisia')) {
    switch (lang) {
      case 'en':
        return `Official DarkSky International certification in ${countryT}. Coastal wetland national park along the Wadden Sea offering exceptional light-pollution-free night skies.`;
      case 'fr':
        return `Certification officielle DarkSky International (${countryT}). Parc national de zones humides et côtes ouvertes bordant la mer des Wadden sous des ciels nocturnes exceptionnels.`;
      case 'pt':
        return `Certificação oficial DarkSky International em ${countryT}. Parque nacional de zonas húmidas e costas abertas junto ao Mar de Frísia com céus noturnos excecionais.`;
      case 'it':
        return `Certificazione ufficiale DarkSky International in ${countryT}. Parco nazionale di zone umide e coste aperte sul Mare dei Wadden con cieli notturni eccezionali.`;
      case 'de':
        return `Offizielle DarkSky-International-Zertifizierung in ${countryT}. Nationalpark aus Watt- und Küstenlandschaften am Wattenmeer mit außergewöhnlich lichtfreiem Nachthimmel.`;
    }
  }

  if (desc.includes('Primera Reserva Internacional de Cielo Oscuro de Gales')) {
    switch (lang) {
      case 'en':
        return `Official DarkSky International certification in ${regionT} (${countryT}). Wales’s first International Dark Sky Reserve featuring glacial ridges and crisp dark skies.`;
      case 'fr':
        return `Certification officielle DarkSky International — ${regionT} (${countryT}). Première Réserve Internationale de Cielo Étoilé du pays de Galles entre crêtes glaciaires et ciels purs.`;
      case 'pt':
        return `Certificação oficial DarkSky International em ${regionT} (${countryT}). Primeira Reserva Internacional de Céu Escuro do País de Gales com cristas glaciares e céus limpos.`;
      case 'it':
        return `Certificazione ufficiale DarkSky International in ${regionT} (${countryT}). Prima Riserva Internazionale di Cielo Buio del Galles con creste glaciali e cieli tersi.`;
      case 'de':
        return `Offizielle DarkSky-International-Zertifizierung in ${regionT} (${countryT}). Erstes Dark-Sky-Reservat von Wales mit Gletscherkämmen und klarem Sternenhimmel.`;
    }
  }

  if (desc.includes('Primer Parque Internacional de Cielo Oscuro del Reino Unido')) {
    switch (lang) {
      case 'en':
        return `Official DarkSky International certification in ${regionT} (${countryT}). The United Kingdom’s first International Dark Sky Park across vast forests and lochs in southwest Scotland.`;
      case 'fr':
        return `Certification officielle DarkSky International — ${regionT} (${countryT}). Premier Parc International de Ciel Étoilé du Royaume-Uni avec de vastes forêts et lochs du sud-ouest écossais.`;
      case 'pt':
        return `Certificação oficial DarkSky International em ${regionT} (${countryT}). Primeiro Parque Internacional de Céu Escuro do Reino Unido com extensas florestas e lagos no sudoeste escocês.`;
      case 'it':
        return `Certificazione ufficiale DarkSky International in ${regionT} (${countryT}). Primo Parco Internazionale di Cielo Buio del Regno Unito tra vaste foreste e laghi della Scozia sudoccidentale.`;
      case 'de':
        return `Offizielle DarkSky-International-Zertifizierung in ${regionT} (${countryT}). Erster Dark-Sky-Park des Vereinigten Königreichs mit weiten Wäldern und Lochs in Südwestschottland.`;
    }
  }

  // Remaining standard geographic suffixes
  if (desc.includes('en Polonia (Polonia)')) {
    return `${makePrefix(POLAND[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('(Grecia)')) {
    return `${makePrefix(GREECE[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('(Polonia)')) {
    return `${makePrefix(POLAND[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('(Suiza)')) {
    return `${makePrefix(SWITZERLAND[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('(Canadá)')) {
    return `${makePrefix(CANADA[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('(Brasil)')) {
    return `${makePrefix(BRAZIL[lang], lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en Michigan (')) {
    return `${makePrefix(`Michigan (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en New Mexico (')) {
    return `${makePrefix(`${NEW_MEXICO[lang]} (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en North Carolina (')) {
    return `${makePrefix(`${NORTH_CAROLINA[lang]} (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en Oregon (')) {
    return `${makePrefix(`Oregon (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en Alberta (')) {
    return `${makePrefix(`Alberta (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }
  if (desc.includes('en Quebec (')) {
    return `${makePrefix(`${QUEBEC[lang]} (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
  }

  return `${makePrefix(`${regionT} (${countryT})`, lang)}${STANDARD_SUFFIX[lang]}`;
}

export function translateTemplatedDarkSkyHighlight(
  hl: string,
  bortle: number | string,
  sqm: number | string,
  lang: TargetLang,
): string {
  if (hl.startsWith('Cielo de alta pureza con escala Bortle')) {
    switch (lang) {
      case 'en':
        return `High-purity night sky rated Bortle ${bortle} with SQM ${sqm} mag/arcsec²`;
      case 'fr':
        return `Ciel d’une grande pureté de classe Bortle ${bortle} et SQM de ${sqm} mag/arcsec²`;
      case 'pt':
        return `Céu de elevada pureza na escala Bortle ${bortle} com SQM de ${sqm} mag/arcsec²`;
      case 'it':
        return `Cielo di elevata purezza su scala Bortle ${bortle} con SQM di ${sqm} mag/arcsec²`;
      case 'de':
        return `Hochreiner Nachthimmel der Bortle-Klasse ${bortle} mit SQM ${sqm} mag/arcsec²`;
    }
  }
  if (hl.startsWith('Plan de conservación y alumbrado')) {
    switch (lang) {
      case 'en':
        return 'Conservation plan and shielded lighting certified by DarkSky International';
      case 'fr':
        return 'Plan de préservation et éclairage défilé certifié par DarkSky International';
      case 'pt':
        return 'Plano de conservação e iluminação blindada certificada pela DarkSky International';
      case 'it':
        return 'Piano di conservazione e illuminazione schermata certificato da DarkSky International';
      case 'de':
        return 'Von DarkSky International zertifizierter Schutzplan mit abgeschirmter Beleuchtung';
    }
  }
  if (hl.startsWith('Miradores y zonas habilitadas para la astrofotografía')) {
    switch (lang) {
      case 'en':
        return 'Dedicated viewpoints and zones for astrophotography and visual deep-sky observing';
      case 'fr':
        return 'Belvédères et aires aménagées pour l’astrophotographie et l’observation du ciel profond';
      case 'pt':
        return 'Miradouros e zonas preparadas para astrofotografia e observação visual do céu profundo';
      case 'it':
        return 'Punti panoramici e aree attrezzate per astrofotografia e osservazione del cielo profondo';
      case 'de':
        return 'Ausgewiesene Aussichtspunkte für Astrofotografie und visuelle Deep-Sky-Beobachtung';
    }
  }
  if (hl === 'Miradores y plataformas de observación sobre las marismas del norte') {
    switch (lang) {
      case 'en':
        return 'Viewing platforms and overlooks above the northern tidal marshes';
      case 'fr':
        return 'Belvédères et plateformes d’observation au-dessus des marais côtiers du nord';
      case 'pt':
        return 'Miradouros e plataformas de observação sobre os sapais do norte';
      case 'it':
        return 'Punti panoramici e piattaforme d’osservazione sulle paludi costiere settentrionali';
      case 'de':
        return 'Aussichtsplattformen über den nördlichen Salzwiesen und Marschen';
    }
  }
  return hl;
}

const EXACT_SITE_TRANSLATIONS: Record<string, Record<TargetLang, string>> = {
  'Área de observación nocturna y cielo abierto': {
    en: 'Open-sky nocturnal observing area',
    fr: 'Aire d’observation nocturne à ciel ouvert',
    pt: 'Área de observação noturna e céu aberto',
    it: 'Area di osservazione notturna a cielo aperto',
    de: 'Nachtbeobachtungsbereich unter freiem Himmel',
  },
  'Punto panorámico de alta cota': {
    en: 'High-elevation panoramic viewpoint',
    fr: 'Point panoramique de haute altitude',
    pt: 'Ponto panorâmico de alta cota',
    it: 'Punto panoramico d’alta quota',
    de: 'Hochgelegener Panoramapunkt',
  },
  'Observatorio Astronómico de Vogelsang IP': {
    en: 'Vogelsang IP Astronomical Observatory',
    fr: 'Observatoire astronomique de Vogelsang IP',
    pt: 'Observatório Astronómico de Vogelsang IP',
    it: 'Osservatorio Astronomico di Vogelsang IP',
    de: 'Sternwarte Vogelsang IP',
  },
  'Mirador astronómico principal de Islas del Pacífico': {
    en: 'Main Astronomical Viewpoint of the Pacific Islands',
    fr: 'Belvédère astronomique principal des îles du Pacifique',
    pt: 'Miradouro astronómico principal das Ilhas do Pacífico',
    it: 'Belvedere astronomico principale delle Isole del Pacifico',
    de: 'Haupt-Sternenaussichtspunkt der Pazifikinseln',
  },
};

export function translateTemplatedDarkSkySite(
  site: string,
  zone: DarkSkyZone,
  lang: TargetLang,
  translateRegion: (r: string, l: TargetLang) => string,
): string {
  if (EXACT_SITE_TRANSLATIONS[site]) {
    return EXACT_SITE_TRANSLATIONS[site][lang];
  }
  if (site.startsWith('Mirador astronómico principal de Desengano State Park')) {
    const reg = translateRegion(zone.region, lang);
    switch (lang) {
      case 'en':
        return `Main Astronomical Viewpoint of Desengano State Park (${reg} — Latin America’s first International Dark Sky Park)`;
      case 'fr':
        return `Belvédère astronomique principal du parc d’État de Desengano (${reg} — premier International Dark Sky Park d’Amérique latine)`;
      case 'pt':
        return `Miradouro astronómico principal do Parque Estadual do Desengano (${reg} — o primeiro International Dark Sky Park da América Latina)`;
      case 'it':
        return `Belvedere astronomico principale del Desengano State Park (${reg} — primo International Dark Sky Park dell’America Latina)`;
      case 'de':
        return `Haupt-Sternenaussichtspunkt des Desengano State Park (${reg} — erster International Dark Sky Park Lateinamerikas)`;
    }
  }
  const PREFIX = 'Mirador astronómico principal de ';
  if (site.startsWith(PREFIX)) {
    let target = site.slice(PREFIX.length).trim();
    if (target.endsWith(' CROACIA')) {
      const base = target.slice(0, -' CROACIA'.length).trim();
      const croatiaWord: Record<TargetLang, string> = {
        en: 'Croatia',
        fr: 'Croatie',
        pt: 'Croácia',
        it: 'Croazia',
        de: 'Kroatien',
      };
      target = `${base} (${croatiaWord[lang]})`;
    }
    switch (lang) {
      case 'en':
        return `Main Astronomical Viewpoint — ${target}`;
      case 'fr':
        return `Belvédère astronomique principal — ${target}`;
      case 'pt':
        return `Miradouro astronómico principal — ${target}`;
      case 'it':
        return `Belvedere astronomico principale — ${target}`;
      case 'de':
        return `Haupt-Sternenaussichtspunkt — ${target}`;
    }
  }
  return site;
}
