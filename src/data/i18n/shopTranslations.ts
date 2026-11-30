import type { SupportedLanguage } from '../../lib/i18nHelpers';

export interface ShopProductI18n {
  title: string;
  specs: string;
  description: string;
  recommendedFor: string;
}

type TargetLang = Exclude<SupportedLanguage, 'es'>;

export const SHOP_PRODUCTS_I18N: Record<string, Record<TargetLang, ShopProductI18n>> = {
  'prod-eclipse-glasses-iso': {
    en: {
      title: 'ISO 12312-2 Certified Solar Filter Glasses',
      specs: 'ISO 12312-2 Standard · 100% UV/IR Block',
      description:
        'Essential for safely observing all partial phases of the 2026–2027 Total Solar Eclipses and sunspots without risking eye damage.',
      recommendedFor: 'Solar Eclipse 2026–2027',
    },
    fr: {
      title: 'Lunettes Filtre Solaire Certifiées ISO 12312-2',
      specs: 'Norme ISO 12312-2 · Blocage 100% UV/IR',
      description:
        'Indispensables pour observer en toute sécurité les phases partielles des éclipses solaires totales 2026–2027 et les taches solaires.',
      recommendedFor: 'Éclipse Solaire 2026–2027',
    },
    pt: {
      title: 'Óculos com Filtro Solar Certificados ISO 12312-2',
      specs: 'Norma ISO 12312-2 · Bloqueio UV/IR 100%',
      description:
        'Indispensáveis para observar com total segurança as fases parciais dos Eclipses Solares Totais de 2026–2027 e manchas solares sem danificar a visão.',
      recommendedFor: 'Eclipse Solar 2026–2027',
    },
    it: {
      title: 'Occhiali Filtro Solare Omologati ISO 12312-2',
      specs: 'Norma ISO 12312-2 · Blocco UV/IR 100%',
      description:
        'Indispensabili per osservare in totale sicurezza le fasi parziali delle Eclissi Solari Totali 2026–2027 e le macchie solari senza danni alla vista.',
      recommendedFor: 'Eclissi Solare 2026–2027',
    },
    de: {
      title: 'ISO 12312-2 Zertifizierte Sonnenfinsternis-Brille',
      specs: 'ISO 12312-2 Norm · 100% UV/IR-Schutz',
      description:
        'Unverzichtbar zur sicheren Beobachtung aller partiellen Phasen der totalen Sonnenfinsternisse 2026–2027 und von Sonnenflecken ohne Augenschäden.',
      recommendedFor: 'Sonnenfinsternis 2026–2027',
    },
  },
  'prod-red-headlamp': {
    en: {
      title: 'Astronomical Red-Light LED Headlamp (~650 nm)',
      specs: 'Dimmable red light · Hands-free · IPX4',
      description:
        'Illuminates star charts and your tripod without breaking dark adaptation of your pupils inside Starlight or DarkSky reserves.',
      recommendedFor: 'Any night-sky outing',
    },
    fr: {
      title: 'Lampe Frontale LED Lumière Rouge Astronomique (~650 nm)',
      specs: 'Lumière rouge réglable · Mains libres · IPX4',
      description:
        'Éclaire vos cartes du ciel et votre trépied sans rompre l’adaptation nocturne de vos pupilles dans les réserves Starlight ou DarkSky.',
      recommendedFor: 'Toute sortie nocturne',
    },
    pt: {
      title: 'Lanterna Frontal LED Luz Vermelha Astronómica (~650 nm)',
      specs: 'Luz vermelha regulável · Mãos livres · IPX4',
      description:
        'Ilumina mapas estelares e o tripé sem quebrar a adaptação noturna das pupilas em reservas Starlight ou DarkSky.',
      recommendedFor: 'Qualquer saída noturna',
    },
    it: {
      title: 'Lampada Frontale LED Luce Rossa Astronomica (~650 nm)',
      specs: 'Luce rossa regolabile · Mani libere · IPX4',
      description:
        'Illumina mappe stellari e treppiede senza compromettere l’adattamento al buio delle pupille nelle riserve Starlight o DarkSky.',
      recommendedFor: 'Qualsiasi uscita notturna',
    },
    de: {
      title: 'Astronomie-Stirnlampe mit Rotlicht-LED (~650 nm)',
      specs: 'Dimmbares Rotlicht · Freihändig · IPX4',
      description:
        'Beleuchtet Sternkarten und Stativ, ohne die Dunkeladaption der Augen in Starlight- oder DarkSky-Reservaten zu stören.',
      recommendedFor: 'Jede Nachtbeobachtung',
    },
  },
  'prod-binoculars-15x70': {
    en: {
      title: '15x70 BaK-4 Astronomy Binoculars + Tripod Adapter',
      specs: '15x Magnification · 70 mm Aperture · BaK-4 Prisms',
      description:
        'The most rewarding entry point for sweeping the Milky Way, Pleiades, Andromeda Galaxy, and lunar craters from dark viewpoints.',
      recommendedFor: 'Milky Way & wide-field sky',
    },
    fr: {
      title: 'Jumelles Astronomiques 15x70 BaK-4 + Adaptateur Trépied',
      specs: 'Grossissement 15x · Ouverture 70 mm · Prismes BaK-4',
      description:
        'Le point d’entrée idéal pour parcourir la Voie lactée, les Pléiades, la galaxie d’Andromède et les cratères lunaires sous un ciel sombre.',
      recommendedFor: 'Voie lactée et grand champ',
    },
    pt: {
      title: 'Binóculos Astronómicos 15x70 BaK-4 + Adaptador de Tripé',
      specs: 'Ampliação 15x · Abertura 70 mm · Prismas BaK-4',
      description:
        'O ponto de entrada mais gratificante para explorar a Via Láctea, Plêiades, Galáxia de Andrómeda e crateras lunares em miradouros escuros.',
      recommendedFor: 'Via Láctea e campo amplo',
    },
    it: {
      title: 'Binocolo Astronomico 15x70 BaK-4 + Adattatore Treppiede',
      specs: 'Ingrandimento 15x · Apertura 70 mm · Prismi BaK-4',
      description:
        'La scelta più appagante per esplorare la Via Lattea, le Pleiadi, la Galassia di Andromeda e i crateri lunari da cieli bui.',
      recommendedFor: 'Via Lattea e ampio campo',
    },
    de: {
      title: 'Astronomie-Fernglas 15x70 BaK-4 + Stativadapter',
      specs: '15x Vergrößerung · 70 mm Öffnung · BaK-4 Prismen',
      description:
        'Der lohnendste Einstieg für Streifzüge durch Milchstraße, Plejaden, Andromedagalaxie und Mondkrater an dunklen Beobachtungsplätzen.',
      recommendedFor: 'Milchstraße & Weitfeld',
    },
  },
  'prod-telescope-refractor-90': {
    en: {
      title: '90/900 Altazimuth Refractor Telescope with Tripod',
      specs: '90 mm Aperture · 900 mm Focal Length · 25/10 mm Eyepieces',
      description:
        'Lightweight, aligns in minutes, and requires no collimation. Ideal for viewing the Moon, Saturn’s rings, and Jupiter’s Galilean moons.',
      recommendedFor: 'Moon, planets & families',
    },
    fr: {
      title: 'Lunette Astronomique 90/900 Azimutale avec Trépied',
      specs: 'Ouverture 90 mm · Focale 900 mm · Oculaires 25/10 mm',
      description:
        'Léger, simple à aligner en quelques minutes et sans collimation. Idéal pour observer la Lune, les anneaux de Saturne et les lunes de Jupiter.',
      recommendedFor: 'Lune, planètes et familles',
    },
    pt: {
      title: 'Telescópio Refrator 90/900 Altazimutal com Tripé',
      specs: 'Abertura 90 mm · Focal 900 mm · Oculares 25/10 mm',
      description:
        'Leve, fácil de alinhar em minutos e sem colimação. Ideal para observar a Lua, os anéis de Saturno e as luas galileanas de Júpiter.',
      recommendedFor: 'Lua, planetas e famílias',
    },
    it: {
      title: 'Telescopio Rifrattore 90/900 Altazimutale con Treppiede',
      specs: 'Apertura 90 mm · Focale 900 mm · Oculari 25/10 mm',
      description:
        'Leggero, facile da allineare in pochi minuti e senza collimazione. Ideale per osservare la Luna, gli anelli di Saturno e le lune di Giove.',
      recommendedFor: 'Luna, pianeti e famiglie',
    },
    de: {
      title: '90/900 Azimutales Linsenteleskop mit Stativ',
      specs: '90 mm Öffnung · 900 mm Brennweite · 25/10 mm Okulare',
      description:
        'Leicht, in wenigen Minuten einsatzbereit und justierstabil. Ideal für Mond, Saturnringe und die Galileischen Monde des Jupiter.',
      recommendedFor: 'Mond, Planeten & Familien',
    },
  },
  'prod-binoculars-10x50-ed': {
    en: {
      title: '10x50 Wide-Field ED Optics Binoculars',
      specs: '10x Magnification · ED Glass · 6.5° Field of View',
      description:
        'Comfortable handheld viewing without needing a tripod. Excellent light transmission for comets, open star clusters, and northern lights.',
      recommendedFor: 'Travel, comets & auroras',
    },
    fr: {
      title: 'Jumelles Grand Champ 10x50 Optique ED',
      specs: 'Grossissement 10x · Verres ED · Champ 6,5°',
      description:
        'Observation confortable à main levée sans trépied obligatoire. Excellente transmission lumineuse pour comètes, amas ouverts et aurores boréales.',
      recommendedFor: 'Voyages, comètes et aurores',
    },
    pt: {
      title: 'Binóculos Grande Campo 10x50 Ótica ED',
      specs: 'Ampliação 10x · Lentes ED · Campo 6,5°',
      description:
        'Observação confortável à mão sem tripé obrigatório. Excelente transmissão luminosa para cometas, enxames abertos e auroras boreais.',
      recommendedFor: 'Viagens, cometas e auroras',
    },
    it: {
      title: 'Binocolo Grandangolo 10x50 Ottica ED',
      specs: 'Ingrandimento 10x · Lenti ED · Campo 6,5°',
      description:
        'Osservazione comoda a mano libera senza treppiede obbligatorio. Eccellente trasmissione luminosa per comete, ammassi aperti e aurore.',
      recommendedFor: 'Viaggi, comete e aurore',
    },
    de: {
      title: '10x50 Weitfeld-Fernglas mit ED-Optik',
      specs: '10x Vergrößerung · ED-Gläser · 6,5° Sehfeld',
      description:
        'Bequeme Freihandbeobachtung ohne Stativpflicht. Hervorragende Lichttransmission für Kometen, offene Sternhaufen und Polarlichter.',
      recommendedFor: 'Reisen, Kometen & Polarlichter',
    },
  },
  'prod-dobson-150': {
    en: {
      title: '150/750 Tabletop or Floor Dobsonian Telescope',
      specs: '150 mm Mirror · f/5 Focal Ratio · Red-Dot Finder',
      description:
        'High light-gathering power in a portable package to explore nebulae, globular clusters, and galaxies under Bortle 1–3 skies.',
      recommendedFor: 'Visual deep-sky observing',
    },
    fr: {
      title: 'Télescope Dobson 150/750 de Table ou de Sol',
      specs: 'Miroir 150 mm · Focale f/5 · Chercheur point rouge',
      description:
        'Grande capacité de collecte lumineuse en format portable pour explorer nébuleuses, amas globulaires et galaxies sous un ciel Bortle 1–3.',
      recommendedFor: 'Ciel profond visuel',
    },
    pt: {
      title: 'Telescópio Dobsoniano 150/750 de Mesa ou Chão',
      specs: 'Espelho 150 mm · Focal f/5 · Buscador ponto vermelho',
      description:
        'Grande captação de luz num formato portátil para explorar nebulosas, enxames globulares e galáxias sob céus Bortle 1–3.',
      recommendedFor: 'Céu profundo visual',
    },
    it: {
      title: 'Telescopio Dobson 150/750 da Tavolo o da Terra',
      specs: 'Specchio 150 mm · Focale f/5 · Cercatore punto rosso',
      description:
        'Grande raccolta di luce in formato portatile per esplorare nebulose, ammassi globulari e galassie sotto cieli Bortle 1–3.',
      recommendedFor: 'Profondo cielo visuale',
    },
    de: {
      title: '150/750 Dobson-Teleskop (Tisch- oder Standmodell)',
      specs: '150 mm Spiegel · f/5 Öffnung · Leuchtpunktsucher',
      description:
        'Hohe Lichtsammelleistung im kompakten Format für Nebel, Kugelsternhaufen und Galaxien unter Bortle 1–3 Himmel.',
      recommendedFor: 'Visuelle Deep-Sky-Beobachtung',
    },
  },
  'prod-star-tracker-equatorial': {
    en: {
      title: 'Portable Equatorial Mount (Star Tracker) + Polar Wedge',
      specs: '5 kg Payload · Sidereal Tracking · USB-C',
      description:
        'Compensates for Earth’s rotation to photograph the Milky Way and aurora arcs with a DSLR or mirrorless camera in sharp long exposures.',
      recommendedFor: 'Nightscape astrophotography',
    },
    fr: {
      title: 'Monture Équatoriale Portable (Star Tracker) + Base Polaire',
      specs: 'Charge utile 5 kg · Suivi sidéral · USB-C',
      description:
        'Compense la rotation terrestre pour photographier la Voie lactée et les arcs auroraux au reflex ou hybride en poses longues sans filé.',
      recommendedFor: 'Astrophotographie de paysage',
    },
    pt: {
      title: 'Montagem Equatorial Portátil (Star Tracker) + Cunha Polar',
      specs: 'Carga útil 5 kg · Seguimento sideral · USB-C',
      description:
        'Compensa a rotação terrestre para fotografar a Via Láctea e arcos de auroras com câmara DSLR ou mirrorless em longas exposições sem arrastamento.',
      recommendedFor: 'Astrofotografia de paisagem',
    },
    it: {
      title: 'Astroinseguitore Portatile (Star Tracker) + Testa Polare',
      specs: 'Portata 5 kg · Inseguimento siderale · USB-C',
      description:
        'Compensa la rotazione terrestre per fotografare la Via Lattea e gli archi aurorali con reflex o mirrorless a lunga esposizione senza mosso.',
      recommendedFor: 'Astrofotografia di paesaggio',
    },
    de: {
      title: 'Tragbare Reisemontierung (Star Tracker) + Polhöhenwiege',
      specs: '5 kg Traglast · Siderische Nachführung · USB-C',
      description:
        'Gleicht die Erdrotation aus, um Milchstraße und Polarlichtbögen mit DSLR oder spiegelloser Kamera gestochen scharf lang zu belichten.',
      recommendedFor: 'Landschafts-Astrofotografie',
    },
  },
  'prod-apo-triplet-pro': {
    en: {
      title: 'ED Triplet Apochromatic Refractor + GoTo Equatorial Mount',
      specs: 'FPL-53 Triplet Optics · Motorized GoTo Mount',
      description:
        'Reference-grade color correction and precision automated tracking for advanced visual observing and deep-sky astrophotography.',
      recommendedFor: 'Advanced astrophotography',
    },
    fr: {
      title: 'Lunette Apochromatique Triplet ED + Monture Équatoriale GoTo',
      specs: 'Optique triplet FPL-53 · Monture GoTo motorisée',
      description:
        'Correction chromatique de référence et suivi automatisé de précision pour l’observation avancée et l’imagerie du ciel profond.',
      recommendedFor: 'Astrophotographie avancée',
    },
    pt: {
      title: 'Refrator Apocromático Tripleto ED + Montagem GoTo Equatorial',
      specs: 'Ótica tripleto FPL-53 · Montagem GoTo motorizada',
      description:
        'Correção cromática de referência e seguimento automatizado de precisão para observação avançada e captura de céu profundo.',
      recommendedFor: 'Astrofotografia avançada',
    },
    it: {
      title: 'Rifrattore Apocromatico Tripletto ED + Montatura GoTo Equatoriale',
      specs: 'Ottica tripletto FPL-53 · Montatura GoTo motorizzata',
      description:
        'Correzione cromatica di riferimento e inseguimento automatizzato di precisione per osservazione avanzata e foto del profondo cielo.',
      recommendedFor: 'Astrofotografia avanzata',
    },
    de: {
      title: 'ED-Triplet-Apochromat + Motorisierte GoTo-Montierung',
      specs: 'FPL-53 Triplet-Optik · Motorisierte GoTo-Montierung',
      description:
        'Referenz-Farbkorrektur und präzise automatische Nachführung für anspruchsvolle Beobachtung und Deep-Sky-Astrofotografie.',
      recommendedFor: 'Fortgeschrittene Astrofotografie',
    },
  },
  'prod-pro-carbon-tripod-tracker': {
    en: {
      title: 'Dual-Axis Tracking System + High-Rigidity Carbon Tripod',
      specs: 'Carbon Fiber · ST-4 Autoguiding · Fine Leveling',
      description:
        'Millimeter-grade wind stability on mountain summits and dark-sky reserves for fast telephoto lenses or compact refractors.',
      recommendedFor: 'Summits, wind & telephoto lenses',
    },
    fr: {
      title: 'Système de Suivi Double Axe + Trépied Carbone Haute Rigidité',
      specs: 'Fibre de carbone · Autoguidage ST-4 · Nivellement fin',
      description:
        'Stabilité millimétrique face au vent sur les sommets et réserves noires pour téléobjectifs lumineux ou lunettes compactes.',
      recommendedFor: 'Sommets, vent et téléobjectifs',
    },
    pt: {
      title: 'Sistema de Seguimento Dual + Tripé em Carbono Alta Rigidez',
      specs: 'Fibra de carbono · Autoguiagem ST-4 · Nivelamento fino',
      description:
        'Estabilidade milimétrica contra o vento em cumes e reservas escuras para teleobjetivas luminosas ou refratores compactos.',
      recommendedFor: 'Cumes, vento e teleobjetivas',
    },
    it: {
      title: 'Sistema di Inseguimento Dual + Treppiede in Carbonio Alta Rigidità',
      specs: 'Fibra di carbonio · Autoguida ST-4 · Livellamento fine',
      description:
        'Stabilità millimetrica contro il vento su vette e riserve buie per teleobiettivi luminosi o rifrattori compatti.',
      recommendedFor: 'Vette, vento e teleobiettivi',
    },
    de: {
      title: 'Zwei-Achsen-Tracker + Hochsteifes Carbon-Stativ',
      specs: 'Carbonfaser · ST-4 Autoguiding · Feinnivellierung',
      description:
        'Millimetergenaue Windstabilität auf Berggipfeln und in Dark-Sky-Reservaten für lichtstarke Teleobjektive oder kompakte Refraktoren.',
      recommendedFor: 'Gipfel, Wind & Teleobjektive',
    },
  },
};
