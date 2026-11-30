import type { SupportedLanguage } from '../../lib/i18nHelpers';

type TargetLang = Exclude<SupportedLanguage, 'es'>;

export interface PlanetaryEnergyI18n {
  planet: string;
  signOrTransit: string;
  title: string;
  energySummary: string;
  astronomicalDetail: string;
  stargazingRecommendation: string;
}

export interface CelestialEventI18n {
  title: string;
  date: string;
  peakTime: string;
  description: string;
  bestVisibilityZone: string;
  equipmentNeeded: string;
}

export const PLANETARY_ENERGIES_I18N: Record<string, Record<TargetLang, PlanetaryEnergyI18n>> = {
  'jupiter-retro-gemini': {
    en: {
      planet: 'Jupiter',
      signOrTransit: 'Winter Opposition Transit · Taurus / Gemini',
      title: 'Celestial Expansion & Peak Jovian Brightness',
      energySummary:
        'Jupiter reaches its closest winter orbital approach, radiating mental clarity, panoramic vision, and openness to explore new astronomical horizons.',
      astronomicalDetail:
        'Near magnitude -2.7 with an angular diameter over 46 arcseconds, its four Galilean moons (Io, Europa, Ganymede, and Callisto) and equatorial belts stand out even in 10x50 binoculars.',
      stargazingRecommendation:
        'Aim a medium refractor or reflector between 22:00 and 02:00 UTC to spot the Great Red Spot and moon shadow transits.',
    },
    fr: {
      planet: 'Jupiter',
      signOrTransit: 'Transit d’Opposition Hivernale · Taureau / Gémeaux',
      title: 'Expansion Céleste et Éclat Maximal de Jupiter',
      energySummary:
        'Jupiter atteint son approche orbitale hivernale maximale, irradiant clarté mentale, vision panoramique et ouverture vers de nouveaux horizons astronomiques.',
      astronomicalDetail:
        'Avec une magnitude proche de -2,7 et un diamètre apparent supérieur à 46 secondes d’arc, ses quatre lunes galiléennes (Io, Europe, Ganymède, Callisto) et ses bandes équatoriales sont visibles même aux jumelles 10x50.',
      stargazingRecommendation:
        'Pointez une lunette ou un télescope moyen entre 22:00 et 02:00 UTC pour distinguer la Grande Tache Rouge et les transits d’ombres.',
    },
    pt: {
      planet: 'Júpiter',
      signOrTransit: 'Trânsito de Oposição Invernal · Touro / Gémeos',
      title: 'Expansão Celeste e Brilho Máximo de Júpiter',
      energySummary:
        'Júpiter atinge a maior aproximação orbital do inverno, irradiando clareza mental, visão panorâmica e abertura para explorar novos horizontes astronómicos.',
      astronomicalDetail:
        'Com magnitude próxima de -2,7 e diâmetro angular acima de 46 segundos de arco, as suas quatro luas galileanas (Io, Europa, Ganimedes e Calisto) e faixas equatoriais destacam-se mesmo com binóculos 10x50.',
      stargazingRecommendation:
        'Aponte um refrator ou refletor médio entre as 22:00 e as 02:00 UTC para distinguir a Grande Mancha Vermelha e trânsitos de sombras lunares.',
    },
    it: {
      planet: 'Giove',
      signOrTransit: 'Transito di Opposizione Invernale · Toro / Gemelli',
      title: 'Espansione Celeste e Massimo Splendore Gioviano',
      energySummary:
        'Giove raggiunge la massima vicinanza orbitale dell’inverno, irradiando chiarezza mentale, visione panoramica e apertura verso nuovi orizzonti astronomici.',
      astronomicalDetail:
        'Con magnitudine prossima a -2,7 e diametro angolare oltre 46 secondi d’arco, le quattro lune galileiane (Io, Europa, Ganimede, Callisto) e le bande equatoriali spiccano persino con binocoli 10x50.',
      stargazingRecommendation:
        'Punta un rifrattore o riflettore medio tra le 22:00 e le 02:00 UTC per distinguere la Grande Macchia Rossa e i transiti d’ombra.',
    },
    de: {
      planet: 'Jupiter',
      signOrTransit: 'Winter-Opposition · Stier / Zwillinge',
      title: 'Kosmische Weite & Maximaler Jupiter-Glanz',
      energySummary:
        'Jupiter erreicht im Winter seine größte Erdnähe und steht für geistige Klarheit, Weitblick und Offenheit für neue astronomische Horizonte.',
      astronomicalDetail:
        'Bei rund -2,7 mag Helligkeit und über 46 Bogensekunden Durchmesser treten die vier Galileischen Monde (Io, Europa, Ganymed, Kallisto) sowie Wolkenbänder schon im 10x50-Fernglas hervor.',
      stargazingRecommendation:
        'Richten Sie zwischen 22:00 und 02:00 UTC ein mittleres Teleskop auf Jupiter, um den Großen Roten Fleck und Mondschattentransite zu sehen.',
    },
  },
  'saturn-pisces': {
    en: {
      planet: 'Saturn',
      signOrTransit: 'Nearly Edge-On Ring Plane · Pisces / Aquarius',
      title: 'Pure Geometry & High-Mountain Temperance',
      energySummary:
        'Saturnian energy brings precision, patience for long-exposure astrophotography, and serenity beneath crisp winter skies.',
      astronomicalDetail:
        'The tilt angle of Saturn’s rings becomes extraordinarily narrow, turning observations of Titan and equatorial ring-plane crossings into a rare technical spectacle.',
      stargazingRecommendation:
        'Use 6 mm to 9 mm eyepieces from a Bortle 2–3 site at dusk facing the west-southwest quadrant.',
    },
    fr: {
      planet: 'Saturne',
      signOrTransit: 'Plan des Anneaux Presque par la Tranche · Poissons / Verseau',
      title: 'Géométrie Pure et Tempérance en Haute Montagne',
      energySummary:
        'L’énergie saturnienne apporte précision, patience en astrophotographie longue pose et sérénité sous les ciels froids d’hiver.',
      astronomicalDetail:
        'L’inclinaison des anneaux de Saturne devient extraordinairement fine, rendant l’observation de Titan et des transits équatoriaux particulièrement fascinante.',
      stargazingRecommendation:
        'Utilisez des oculaires de 6 mm à 9 mm depuis un site Bortle 2–3 au crépuscule vers le quadrant ouest-sud-ouest.',
    },
    pt: {
      planet: 'Saturno',
      signOrTransit: 'Plano dos Anéis Quase de Perfil · Peixes / Aquário',
      title: 'Geometria Pura e Temperança em Alta Montanha',
      energySummary:
        'A energia saturnina traz precisão, paciência na astrofotografia de longa exposição e serenidade sob os céus frios de inverno.',
      astronomicalDetail:
        'O ângulo de inclinação dos anéis de Saturno torna-se extraordinariamente fino, transformando a observação de Titã e dos trânsitos equatoriais num espetáculo técnico único.',
      stargazingRecommendation:
        'Utilize oculares de 6 mm a 9 mm a partir de um local Bortle 2–3 ao anoitecer virado para o quadrante oeste-sudoeste.',
    },
    it: {
      planet: 'Saturno',
      signOrTransit: 'Piano degli Anelli Quasi di Taglio · Pesci / Acquario',
      title: 'Geometria Pura e Temperanza in Alta Quota',
      energySummary:
        'L’energia saturnina dona precisione, pazienza nell’astrofotografia a lunga posa e serenità sotto i cieli limpidi dell’inverno.',
      astronomicalDetail:
        'L’inclinazione degli anelli di Saturno diventa sottilissima, rendendo l’osservazione di Titano e dei transiti equatoriali uno spettacolo tecnico unico.',
      stargazingRecommendation:
        'Usa oculari da 6 mm a 9 mm da un sito Bortle 2–3 al crepuscolo verso il quadrante ovest-sudovest.',
    },
    de: {
      planet: 'Saturn',
      signOrTransit: 'Ringebene fast in Kantenstellung · Fische / Wassermann',
      title: 'Reine Geometrie & Hochgebirgs-Ruhe',
      energySummary:
        'Die Saturn-Konstellation steht für Präzision, Geduld bei Langzeitbelichtungen und Gelassenheit unter klarem Winterhimmel.',
      astronomicalDetail:
        'Der Neigungswinkel der Saturnringe wird extrem flach, sodass die Beobachtung von Titan und äquatorialen Durchgängen zu einem besonderen technischen Highlight wird.',
      stargazingRecommendation:
        'Nutzen Sie 6–9-mm-Okulare an einem Bortle 2–3 Standort in der Abenddämmerung Richtung West-Südwest.',
    },
  },
  'venus-aquarius': {
    en: {
      planet: 'Venus',
      signOrTransit: 'Evening Star · West at Dusk',
      title: 'Aesthetic Harmony & Twilight Clarity',
      energySummary:
        'Venus commands the western horizon after sunset, favoring shared stargazing outings, nightscape photography, and unhurried contemplation.',
      astronomicalDetail:
        'Magnitude -4.1 in waning gibbous phase; bright to the naked eye from sunset and an ideal landmark for aligning finderscopes before astronomical twilight ends.',
      stargazingRecommendation:
        'Begin your session 35 minutes after sunset to capture conjunctions with the crescent Moon above unobstructed horizons.',
    },
    fr: {
      planet: 'Vénus',
      signOrTransit: 'Étoile du Berger · Ouest au Crépuscule',
      title: 'Harmonie Esthétique et Clarté Crépusculaire',
      energySummary:
        'Vénus domine l’horizon occidental après le coucher du soleil, idéale pour les sorties partagées, la photo de paysage nocturne et la contemplation.',
      astronomicalDetail:
        'Magnitude -4,1 en phase gibbeuse décroissante ; visible à l’œil nu dès le coucher du soleil et repère parfait pour aligner les chercheurs.',
      stargazingRecommendation:
        'Commencez votre séance 35 minutes après le coucher du soleil pour saisir les conjonctions avec le croissant lunaire sur un horizon dégagé.',
    },
    pt: {
      planet: 'Vénus',
      signOrTransit: 'Estrela Vespertina · Oeste ao Crepúsculo',
      title: 'Harmonia Estética e Clareza Crepuscular',
      energySummary:
        'Vénus domina o horizonte ocidental após o pôr do sol, favorecendo saídas partilhadas, fotografia de paisagem noturna e contemplação serena.',
      astronomicalDetail:
        'Magnitude -4,1 em fase gibosa minguante; visível a olho nu desde o entardecer e referência perfeita para alinhar buscadores antes do breu total.',
      stargazingRecommendation:
        'Comece a sessão 35 minutos após o pôr do sol para captar conjunções com a Lua crescente sobre horizontes desimpedidos.',
    },
    it: {
      planet: 'Venere',
      signOrTransit: 'Stella della Sera · Ovest al Crepuscolo',
      title: 'Armonia Estetica e Chiarezza Crepuscolare',
      energySummary:
        'Venere domina l’orizzonte occidentale dopo il tramonto, favorendo uscite condivise, fotografia di paesaggio notturno e contemplazione.',
      astronomicalDetail:
        'Magnitudine -4,1 in fase gibbosa calante; visibile a occhio nudo dal tramonto e riferimento ideale per allineare i cercatori prima del buio.',
      stargazingRecommendation:
        'Inizia la sessione 35 minuti dopo il tramonto per riprendere congiunzioni con la falce lunare su orizzonti aperti.',
    },
    de: {
      planet: 'Venus',
      signOrTransit: 'Abendstern · Westen in der Dämmerung',
      title: 'Ästhetische Harmonie & Dämmerungsklarheit',
      energySummary:
        'Venus dominiert den Westhorizont nach Sonnenuntergang – ideal für gemeinsame Beobachtungen, Nachtlandschaftsfotos und ruhiges Staunen.',
      astronomicalDetail:
        'Helligkeit -4,1 mag in abnehmender Gibbous-Phase; ab Sonnenuntergang freiäugig sichtbar und perfekter Bezugspunkt zum Sucher-Ausrichten.',
      stargazingRecommendation:
        'Starten Sie 35 Minuten nach Sonnenuntergang für Konjunktionen mit der Mondsichel über freiem Horizont.',
    },
  },
  'moon-neptune-pisces': {
    en: {
      planet: 'Moon & Neptune',
      signOrTransit: 'High-Transparency Winter Cycle',
      title: 'Nocturnal Intuition & Deep-Sky Clarity',
      energySummary:
        'Around New Moon, the absence of lunar glare awakens subtle perception of faint nebulae, open clusters, and the winter Milky Way.',
      astronomicalDetail:
        'Up to 9 continuous hours of moonless darkness, ideal for reaching SQM > 21.6 mag/arcsec² inside certified Starlight reserves.',
      stargazingRecommendation:
        'Plan exposures of the Orion Nebula (M42), Pleiades (M45), and Andromeda Galaxy (M31) during moonless nights.',
    },
    fr: {
      planet: 'Lune & Neptune',
      signOrTransit: 'Cycle Hivernal de Haute Transparence',
      title: 'Intuition Nocturne et Ciels Profonds',
      energySummary:
        'Autour de la Nouvelle Lune, l’absence d’éclat lunaire révèle les nébuleuses subtiles, amas ouverts et la Voie lactée d’hiver.',
      astronomicalDetail:
        'Jusqu’à 9 heures continues d’obscurité sans Lune, idéal pour dépasser SQM > 21,6 mag/arcsec² dans les réserves Starlight.',
      stargazingRecommendation:
        'Planifiez vos poses sur la nébuleuse d’Orion (M42), les Pléiades (M45) et Andromède (M31) durant les nuits sans Lune.',
    },
    pt: {
      planet: 'Lua & Neptuno',
      signOrTransit: 'Ciclo Invernal de Alta Transparência',
      title: 'Intuição Noturna e Céus Profundos',
      energySummary:
        'Nos dias próximos da Lua Nova, a ausência de brilho lunar desperta a perceção sutil de nebulosas, enxames abertos e a Via Láctea de inverno.',
      astronomicalDetail:
        'Janela escura de até 9 horas contínuas sem interferência lunar, ideal para atingir SQM > 21,6 mag/arcsec² em reservas Starlight.',
      stargazingRecommendation:
        'Planeie capturas da Nebulosa de Orion (M42), Plêiades (M45) e Galáxia de Andrómeda (M31) nas noites sem Lua.',
    },
    it: {
      planet: 'Luna & Nettuno',
      signOrTransit: 'Ciclo Invernale ad Alta Trasparenza',
      title: 'Intuizione Notturna e Profondo Cielo',
      energySummary:
        'Nei giorni attorno alla Luna Nuova, l’assenza di bagliore lunare svela nebulose tenui, ammassi aperti e la Via Lattea invernale.',
      astronomicalDetail:
        'Finestra buia fino a 9 ore continue senza Luna, ideale per raggiungere SQM > 21,6 mag/arcsec² nelle riserve Starlight.',
      stargazingRecommendation:
        'Programma riprese della Nebulosa di Orione (M42), Pleiadi (M45) e Galassia di Andromeda (M31) nelle notti senza Luna.',
    },
    de: {
      planet: 'Mond & Neptun',
      signOrTransit: 'Transparenter Winter-Zyklus',
      title: 'Nächtliche Intuition & Deep-Sky-Tiefe',
      energySummary:
        'Rund um Neumond lässt das fehlende Mondlicht feine Nebel, offene Sternhaufen und die Winter-Milchstraße besonders klar hervortreten.',
      astronomicalDetail:
        'Bis zu 9 Stunden ungestörte Dunkelheit ohne Mondlicht – ideal für SQM > 21,6 mag/arcsec² in zertifizierten Reservaten.',
      stargazingRecommendation:
        'Planen Sie Belichtungen von Orionnebel (M42), Plejaden (M45) und Andromeda (M31) in den mondlosen Nächten.',
    },
  },
};

export const CELESTIAL_EVENTS_I18N: Record<string, Record<TargetLang, CelestialEventI18n>> = {
  'perseids-2026': {
    en: {
      title: 'Perseid Meteor Shower Peak 2026 (New Moon)',
      date: 'Aug 12–13, 2026',
      peakTime: '02:00 – 04:30 UTC',
      description:
        'Summer peak coinciding with New Moon right after the great August solar eclipse in Spain; rates above 90 meteors/hour under Bortle 1–3 skies.',
      bestVisibilityZone: 'Northern Hemisphere · Starlight Reserves in Aragon, Galicia, Castile & Andalusia',
      equipmentNeeded: 'Naked eye, reclining lounge chair, and 660 nm red headlamp',
    },
    fr: {
      title: 'Maximum des Perséides 2026 (Nouvelle Lune)',
      date: '12–13 août 2026',
      peakTime: '02:00 – 04:30 UTC',
      description:
        'Pic estival coïncidant avec la Nouvelle Lune juste après la grande éclipse solaire d’août en Espagne ; plus de 90 météores/heure en ciel Bortle 1–3.',
      bestVisibilityZone: 'Hémisphère Nord · Réserves Starlight d’Aragon, Galice, Castille et Andalousie',
      equipmentNeeded: 'À l’œil nu, chaise longue inclinable et lampe frontale rouge 660 nm',
    },
    pt: {
      title: 'Máximo da Chuva de Meteoros Perseidas 2026 (Lua Nova)',
      date: '12–13 Ago 2026',
      peakTime: '02:00 – 04:30 UTC',
      description:
        'Máximo de verão coincidindo com Lua Nova após o grande eclipse solar de agosto em Espanha; taxas acima de 90 meteoros/hora em céus Bortle 1–3.',
      bestVisibilityZone: 'Hemisfério Norte · Reservas Starlight de Aragão, Galiza, Castela e Andaluzia',
      equipmentNeeded: 'A olho nu, espreguiçadeira reclinável e lanterna vermelha 660 nm',
    },
    it: {
      title: 'Picco Sciame Meteorico Perseidi 2026 (Luna Nuova)',
      date: '12–13 Ago 2026',
      peakTime: '02:00 – 04:30 UTC',
      description:
        'Massimo estivo in coincidenza con la Luna Nuova dopo la grande eclissi solare di agosto in Spagna; oltre 90 meteore/ora in cieli Bortle 1–3.',
      bestVisibilityZone: 'Emisfero Nord · Riserve Starlight di Aragona, Galizia, Castiglia e Andalusia',
      equipmentNeeded: 'A occhio nudo, sdraio reclinabile e lampada rossa 660 nm',
    },
    de: {
      title: 'Perseiden-Meteorstrom Maximum 2026 (Neumond)',
      date: '12.–13. Aug. 2026',
      peakTime: '02:00 – 04:30 UTC',
      description:
        'Sommer-Maximum bei Neumond direkt nach der großen Sonnenfinsternis in Spanien; über 90 Meteore/Stunde unter Bortle 1–3 Himmel.',
      bestVisibilityZone: 'Nordhalbkugel · Starlight-Reservate in Aragon, Galicien, Kastilien & Andalusien',
      equipmentNeeded: 'Freies Auge, Liegestuhl und 660-nm-Rotlichtlampe',
    },
  },
  'eclipse-solar-2026-es': {
    en: {
      title: 'Great Total Solar Eclipse in Spain (North–Center–Balearics Path)',
      date: 'Aug 12, 2026',
      peakTime: '18:26 – 18:32 UTC',
      description:
        'First total solar eclipse visible across the Iberian Peninsula in over a century, sweeping Galicia, Castile and León, Aragon, Valencia, and Mallorca at sunset.',
      bestVisibilityZone: 'A Coruña, León, Soria, Zaragoza, Teruel, Castellón, and Palma de Mallorca',
      equipmentNeeded: 'ISO 12312-2 certified glasses for partial phases and solar-filtered telephoto lens',
    },
    fr: {
      title: 'Grande Éclipse Solaire Totale en Espagne (Axe Nord–Centre–Baléares)',
      date: '12 août 2026',
      peakTime: '18:26 – 18:32 UTC',
      description:
        'Première éclipse solaire totale visible dans la péninsule Ibérique depuis plus d’un siècle, traversant Galice, Castille-et-León, Aragon, Valence et Majorque au coucher du soleil.',
      bestVisibilityZone: 'La Corogne, León, Soria, Saragosse, Teruel, Castellón et Palma de Majorque',
      equipmentNeeded: 'Lunettes certifiées ISO 12312-2 pour la phase partielle et téléobjectif avec filtre solaire',
    },
    pt: {
      title: 'Grande Eclipse Solar Total em Espanha (Faixa Norte–Centro–Baleares)',
      date: '12 Ago 2026',
      peakTime: '18:26 – 18:32 UTC',
      description:
        'Primeiro eclipse solar total visível na Península Ibérica em mais de um século, cruzando Galiza, Castela e Leão, Aragão, Valência e Maiorca ao pôr do sol.',
      bestVisibilityZone: 'Corunha, Leão, Sória, Saragoça, Teruel, Castellón e Palma de Maiorca',
      equipmentNeeded: 'Óculos certificados ISO 12312-2 para parcialidade e teleobjetiva com filtro solar',
    },
    it: {
      title: 'Grande Eclissi Solare Totale in Spagna (Fascia Nord–Centro–Baleari)',
      date: '12 Ago 2026',
      peakTime: '18:26 – 18:32 UTC',
      description:
        'Prima eclissi solare totale nella penisola iberica da oltre un secolo, attraversando Galizia, Castiglia e León, Aragona, Valencia e Maiorca al tramonto.',
      bestVisibilityZone: 'La Coruña, León, Soria, Saragozza, Teruel, Castellón e Palma di Maiorca',
      equipmentNeeded: 'Occhiali omologati ISO 12312-2 per le fasi parziali e teleobiettivo con filtro solare',
    },
    de: {
      title: 'Große Totale Sonnenfinsternis in Spanien (Nord–Zentrum–Balearen)',
      date: '12. Aug. 2026',
      peakTime: '18:26 – 18:32 UTC',
      description:
        'Erste totale Sonnenfinsternis auf der Iberischen Halbinsel seit über einem Jahrhundert – bei Sonnenuntergang über Galicien, Kastilien, Aragon, Valencia und Mallorca.',
      bestVisibilityZone: 'A Coruña, León, Soria, Saragossa, Teruel, Castellón und Palma de Mallorca',
      equipmentNeeded: 'ISO 12312-2 Brille für partielle Phasen und Teleobjektiv mit Sonnenfilter',
    },
  },
  'leonids-2026': {
    en: {
      title: 'Leonid Meteor Shower 2026',
      date: 'Nov 17–18, 2026',
      peakTime: '03:00 – 05:30 UTC',
      description:
        'Fast meteors originating from Comet 55P/Tempel-Tuttle with frequent greenish fireballs and persistent trains before dawn.',
      bestVisibilityZone: 'Clear skies with open eastern horizon · Europe & the Americas',
      equipmentNeeded: 'Naked eye and wide-angle f/2.8 camera on tripod',
    },
    fr: {
      title: 'Pluie de Météores Léonides 2026',
      date: '17–18 nov. 2026',
      peakTime: '03:00 – 05:30 UTC',
      description:
        'Météores rapides issus de la comète 55P/Tempel-Tuttle avec de fréquents bolides verdâtres et traînées persistantes vers l’aube.',
      bestVisibilityZone: 'Ciel dégagé avec horizon est ouvert · Europe et Amériques',
      equipmentNeeded: 'À l’œil nu et appareil photo grand angle f/2,8 sur trépied',
    },
    pt: {
      title: 'Chuva de Meteoros Leónidas 2026',
      date: '17–18 Nov 2026',
      peakTime: '03:00 – 05:30 UTC',
      description:
        'Meteoros velozes oriundos do cometa 55P/Tempel-Tuttle com bólides esverdeados frequentes e rastos persistentes antes do amanhecer.',
      bestVisibilityZone: 'Céu limpo com horizonte leste aberto · Europa e Américas',
      equipmentNeeded: 'A olho nu e câmara grande angular f/2.8 em tripé',
    },
    it: {
      title: 'Sciame Meteorico Leonidi 2026',
      date: '17–18 Nov 2026',
      peakTime: '03:00 – 05:30 UTC',
      description:
        'Meteore veloci generate dalla cometa 55P/Tempel-Tuttle con frequenti bolidi verdastri e scie persistenti prima dell’alba.',
      bestVisibilityZone: 'Cieli sereni con orizzonte est libero · Europa e Americhe',
      equipmentNeeded: 'A occhio nudo e fotocamera grandangolare f/2.8 su treppiede',
    },
    de: {
      title: 'Leoniden-Meteorstrom 2026',
      date: '17.–18. Nov. 2026',
      peakTime: '03:00 – 05:30 UTC',
      description:
        'Schnelle Meteore des Kometen 55P/Tempel-Tuttle mit häufigen grünlichen Feuerkugeln und nachleuchtenden Schweifen vor Morgengrauen.',
      bestVisibilityZone: 'Klarer Himmel mit freiem Osthorizont · Europa & Amerika',
      equipmentNeeded: 'Freies Auge und Weitwinkel-Kamera f/2.8 auf Stativ',
    },
  },
  'new-moon-dec-2026': {
    en: {
      title: 'December New Moon · Peak Dark Night',
      date: 'Dec 09, 2026',
      peakTime: '00:51 UTC',
      description:
        '0% lunar illumination: the best window of the month for deep-sky astrophotography (Orion, Rosette, Horsehead) and the winter Milky Way.',
      bestVisibilityZone: 'Global · All Starlight & DarkSky reserves',
      equipmentNeeded: 'Reflector/refractor telescope or DSLR/mirrorless camera with star tracker',
    },
    fr: {
      title: 'Nouvelle Lune de Décembre · Nuit Noire Maximale',
      date: '09 déc. 2026',
      peakTime: '00:51 UTC',
      description:
        'Éclairement lunaire à 0 % : la meilleure fenêtre du mois pour la photo du ciel profond (Orion, Rosette, Tête de Cheval) et la Voie lactée d’hiver.',
      bestVisibilityZone: 'Mondial · Tous les sites Starlight et DarkSky',
      equipmentNeeded: 'Télescope ou appareil photo DSLR/hybride avec monture de suivi',
    },
    pt: {
      title: 'Lua Nova de Dezembro · Noite Escura Máxima',
      date: '09 Dez 2026',
      peakTime: '00:51 UTC',
      description:
        'Iluminação lunar a 0 %: a melhor janela do mês para fotografia de céu profundo (Orion, Roseta, Cabeça de Cavalo) e Via Láctea invernal.',
      bestVisibilityZone: 'Global · Todos os locais Starlight e DarkSky',
      equipmentNeeded: 'Telescópio refletor/refrator ou câmara DSLR/mirrorless com tracker',
    },
    it: {
      title: 'Luna Nuova di Dicembre · Buio Astronomico Massimo',
      date: '09 Dic 2026',
      peakTime: '00:51 UTC',
      description:
        'Illuminazione lunare allo 0 %: la migliore finestra del mese per astrofotografia del profondo cielo (Orione, Rosetta, Testa di Cavallo) e Via Lattea invernale.',
      bestVisibilityZone: 'Globale · Tutte le riserve Starlight e DarkSky',
      equipmentNeeded: 'Telescopio riflettore/rifrattore o reflex/mirrorless con astroinseguitore',
    },
    de: {
      title: 'Dezember-Neumond · Maximale Dunkelheit',
      date: '09. Dez. 2026',
      peakTime: '00:51 UTC',
      description:
        '0 % Mondbeleuchtung: das beste Fenster des Monats für Deep-Sky-Fotografie (Orion, Rosetten-, Pferdekopfnebel) und Winter-Milchstraße.',
      bestVisibilityZone: 'Weltweit · Alle Starlight- & DarkSky-Gebiete',
      equipmentNeeded: 'Teleskop oder DSLR/Systemkamera mit Star Tracker',
    },
  },
  'geminids-2026': {
    en: {
      title: 'Great Geminid Meteor Shower 2026',
      date: 'Dec 13–14, 2026',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Widely regarded as the richest and most reliable annual meteor shower (up to 120–150 meteors/hour) from asteroid 3200 Phaethon under ideal dark conditions.',
      bestVisibilityZone: 'Spain, Europe, North & Latin America · Bortle 1–3 viewpoints',
      equipmentNeeded: 'Thermal clothing, reclining chair, naked eye observation',
    },
    fr: {
      title: 'Grande Pluie d’Étoiles Filantes Géminides 2026',
      date: '13–14 déc. 2026',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Considérée comme la pluie de météores la plus intense et régulière de l’année (jusqu’à 120–150 météores/heure) issue de l’astéroïde 3200 Phaéton.',
      bestVisibilityZone: 'Espagne, Europe, Amérique du Nord et latine · Sites Bortle 1–3',
      equipmentNeeded: 'Vêtements thermiques, chaise inclinable, observation à l’œil nu',
    },
    pt: {
      title: 'Grande Chuva de Meteoros Gemínidas 2026',
      date: '13–14 Dez 2026',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Considerada a chuva de meteoros mais intensa e regular do ano (até 120–150 meteoros/hora) graças ao asteroide 3200 Phaethon, com ótimas condições noturnas.',
      bestVisibilityZone: 'Espanha, Europa, América do Norte e Latina · Miradouros Bortle 1–3',
      equipmentNeeded: 'Roupa térmica, cadeira reclinável, observação sem ótica',
    },
    it: {
      title: 'Grande Sciame delle Geminidi 2026',
      date: '13–14 Dic 2026',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Considerata la pioggia di meteore più intensa e regolare dell’anno (fino a 120–150 meteore/ora) dall’asteroide 3200 Phaethon, in condizioni notturne eccellenti.',
      bestVisibilityZone: 'Spagna, Europa, Nord e Sud America · Siti Bortle 1–3',
      equipmentNeeded: 'Abbigliamento termico, sedia reclinabile, osservazione a occhio nudo',
    },
    de: {
      title: 'Großer Geminiden-Meteorstrom 2026',
      date: '13.–14. Dez. 2026',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Gilt als der intensivste und verlässlichste Meteorstrom des Jahres (bis 120–150 Meteore/Stunde) vom Asteroiden 3200 Phaethon bei idealer Dunkelheit.',
      bestVisibilityZone: 'Spanien, Europa, Nord- & Lateinamerika · Bortle 1–3 Standorte',
      equipmentNeeded: 'Thermokleidung, Liegestuhl, Beobachtung mit bloßem Auge',
    },
  },
  'moon-saturn-conj-dec-2026': {
    en: {
      title: 'Crescent Moon – Saturn Conjunction',
      date: 'Dec 18, 2026',
      peakTime: '19:30 – 22:30 UTC',
      description:
        'Close visual pairing between the waxing Moon and the ringed planet over the southwest quadrant after evening twilight.',
      bestVisibilityZone: 'Visible from any clear southwestern horizon',
      equipmentNeeded: '10x50 binoculars or small telescope to frame both together',
    },
    fr: {
      title: 'Conjonction Lune Croissante – Saturne',
      date: '18 déc. 2026',
      peakTime: '19:30 – 22:30 UTC',
      description:
        'Rapprochement visuel entre la Lune croissante et la planète aux anneaux au-dessus du quadrant sud-ouest après le crépuscule.',
      bestVisibilityZone: 'Visible depuis tout horizon sud-ouest dégagé',
      equipmentNeeded: 'Jumelles 10x50 ou petit télescope pour cadrer les deux astres',
    },
    pt: {
      title: 'Conjunção Lua Crescente – Saturno',
      date: '18 Dez 2026',
      peakTime: '19:30 – 22:30 UTC',
      description:
        'Aproximação visual entre a Lua em fase crescente e o planeta dos anéis no quadrante sudoeste após o crepúsculo vespertino.',
      bestVisibilityZone: 'Visível a partir de qualquer horizonte sudoeste limpo',
      equipmentNeeded: 'Binóculos 10x50 ou pequeno telescópio para captar ambos no mesmo campo',
    },
    it: {
      title: 'Congiunzione Luna Crescente – Saturno',
      date: '18 Dic 2026',
      peakTime: '19:30 – 22:30 UTC',
      description:
        'Avvicinamento visivo tra la Luna crescente e il pianeta con gli anelli nel quadrante sud-occidentale dopo il crepuscolo serale.',
      bestVisibilityZone: 'Visibile da qualsiasi orizzonte sud-occidentale libero',
      equipmentNeeded: 'Binocolo 10x50 o piccolo telescopio per inquadrarli insieme',
    },
    de: {
      title: 'Konjunktion Zunehmender Mond – Saturn',
      date: '18. Dez. 2026',
      peakTime: '19:30 – 22:30 UTC',
      description:
        'Enge Begegnung zwischen zunehmendem Mond und dem Ringplaneten am Südwesthorizont nach der Abenddämmerung.',
      bestVisibilityZone: 'Von jedem freien Südwesthorizont aus sichtbar',
      equipmentNeeded: '10x50 Fernglas oder kleines Teleskop für ein gemeinsames Sichtfeld',
    },
  },
  'winter-solstice-2026': {
    en: {
      title: 'Winter Solstice · Longest Night of the Year',
      date: 'Dec 21, 2026',
      peakTime: '20:50 UTC',
      description:
        'Official start of northern astronomical winter and the longest night in the Northern Hemisphere, offering nearly 15 hours of darkness at Iberian latitudes.',
      bestVisibilityZone: 'Northern Hemisphere · Ideal for extended astrophotography sessions',
      equipmentNeeded: 'Observing planner, spare batteries, and regular night gear',
    },
    fr: {
      title: 'Solstice d’Hiver · La Nuit la Plus Longue de l’Année',
      date: '21 déc. 2026',
      peakTime: '20:50 UTC',
      description:
        'Début officiel de l’hiver boréal et nuit astronomique la plus longue dans l’hémisphère Nord, avec près de 15 heures d’obscurité aux latitudes ibériques.',
      bestVisibilityZone: 'Hémisphère Nord · Idéal pour de longues séances d’astrophotographie',
      equipmentNeeded: 'Planificateur astronomique, batteries de secours et équipement habituel',
    },
    pt: {
      title: 'Solstício de Inverno · A Noite Mais Longa do Ano',
      date: '21 Dez 2026',
      peakTime: '20:50 UTC',
      description:
        'Início oficial do inverno boreal e noite astronómica mais longa no hemisfério norte, com quase 15 horas de escuridão contínua em latitudes ibéricas.',
      bestVisibilityZone: 'Hemisfério Norte · Ideal para longas sessões de astrofotografia',
      equipmentNeeded: 'Planificador astronómico, baterias extra e equipamento habitual',
    },
    it: {
      title: 'Solstizio d’Inverno · La Notte Più Lunga dell’Anno',
      date: '21 Dic 2026',
      peakTime: '20:50 UTC',
      description:
        'Inizio ufficiale dell’inverno boreale e notte astronomica più lunga nell’emisfero nord, con quasi 15 ore di buio continuo alle latitudini iberiche.',
      bestVisibilityZone: 'Emisfero Nord · Ideale per lunghe sessioni di astrofotografia',
      equipmentNeeded: 'Pianificatore astronomico, batterie di riserva e attrezzatura abituale',
    },
    de: {
      title: 'Wintersonnenwende · Längste Nacht des Jahres',
      date: '21. Dez. 2026',
      peakTime: '20:50 UTC',
      description:
        'Offizieller Beginn des Nordwinters und längste astronomische Nacht auf der Nordhalbkugel mit fast 15 Stunden Dunkelheit in iberischen Breiten.',
      bestVisibilityZone: 'Nordhalbkugel · Ideal für lange Astrofotografie-Sessions',
      equipmentNeeded: 'Beobachtungsplaner, Ersatzakkus und gewohnte Ausrüstung',
    },
  },
  'ursids-2026': {
    en: {
      title: 'Ursid Meteor Shower 2026',
      date: 'Dec 21–23, 2026',
      peakTime: '01:00 – 05:00 UTC',
      description:
        'Subtle circumpolar meteor shower radiating near Ursa Minor; from dark sites it pairs well with star-trail compositions around Polaris.',
      bestVisibilityZone: 'Northern Hemisphere · Mountain reserves & mid-to-high latitudes',
      equipmentNeeded: 'Fast wide-angle lens and intervalometer',
    },
    fr: {
      title: 'Pluie de Météores Ursides 2026',
      date: '21–23 déc. 2026',
      peakTime: '01:00 – 05:00 UTC',
      description:
        'Pluie circumpolaire discrète dont le radiant se situe près de la Petite Ourse ; idéale pour les filés d’étoiles autour de Polaris en site noir.',
      bestVisibilityZone: 'Hémisphère Nord · Réserves de montagne et moyennes/hautes latitudes',
      equipmentNeeded: 'Grand angle lumineux et intervallomètre',
    },
    pt: {
      title: 'Chuva de Meteoros Úrsidas 2026',
      date: '21–23 Dez 2026',
      peakTime: '01:00 – 05:00 UTC',
      description:
        'Chuva circumpolar discreta com radiante junto à Ursa Menor; em locais escuros permite combinar rastos estelares em torno de Polaris.',
      bestVisibilityZone: 'Hemisfério Norte · Reservas de montanha e latitudes médias-altas',
      equipmentNeeded: 'Grande angular luminosa e intervalómetro',
    },
    it: {
      title: 'Sciame Meteorico Ursidi 2026',
      date: '21–23 Dic 2026',
      peakTime: '01:00 – 05:00 UTC',
      description:
        'Discreto sciame circumpolare con radiante presso l’Orsa Minore; nei siti bui si abbina bene alle tracce stellari attorno a Polaris.',
      bestVisibilityZone: 'Emisfero Nord · Riserve montane e medie/alte latitudini',
      equipmentNeeded: 'Grandangolo luminoso e intervallometro',
    },
    de: {
      title: 'Ursiden-Meteorstrom 2026',
      date: '21.–23. Dez. 2026',
      peakTime: '01:00 – 05:00 UTC',
      description:
        'Dezenter zirkumpolarer Strom mit Radiant beim Kleinen Bären – ideal für Startrail-Aufnahmen rund um Polaris an dunklen Orten.',
      bestVisibilityZone: 'Nordhalbkugel · Gebirgsreservate & mittlere bis hohe Breiten',
      equipmentNeeded: 'Lichtstarkes Weitwinkelobjektiv und Intervallauslöser',
    },
  },
  'cold-supermoon-dec-2026': {
    en: {
      title: 'December Cold Supermoon (Lunar Perigee)',
      date: 'Dec 23–24, 2026',
      peakTime: '01:28 UTC (Rise 17:15 UTC)',
      description:
        'The final Full Moon of the year near orbital perigee, appearing ~7% larger and up to 15% brighter as it rises over the eastern horizon.',
      bestVisibilityZone: 'Global · Spectacular from coastal overlooks and mountain ridges',
      equipmentNeeded: '200–600 mm telephoto lens for landscape moonrise photography',
    },
    fr: {
      title: 'Super Lune Froide de Décembre (Périgée Lunaire)',
      date: '23–24 déc. 2026',
      peakTime: '01:28 UTC (Lever 17:15 UTC)',
      description:
        'Dernière Pleine Lune de l’année près de son périgée orbital, ~7 % plus grande et jusqu’à 15 % plus brillante au lever à l’est.',
      bestVisibilityZone: 'Mondial · Spectaculaire depuis côtes et crêtes montagneuses',
      equipmentNeeded: 'Téléobjectif 200–600 mm pour photographier le lever sur le paysage',
    },
    pt: {
      title: 'Superlua Fria de Dezembro (Perigeu Lunar)',
      date: '23–24 Dez 2026',
      peakTime: '01:28 UTC (Nascer 17:15 UTC)',
      description:
        'Última Lua Cheia do ano perto do perigeu orbital, surgindo ~7 % maior em diâmetro aparente e até 15 % mais luminosa no horizonte leste.',
      bestVisibilityZone: 'Global · Espetacular em miradouros costeiros e cristas serranas',
      equipmentNeeded: 'Teleobjetiva 200–600 mm para fotografar o nascer lunar na paisagem',
    },
    it: {
      title: 'Superluna Fredda di Dicembre (Perigeo Lunare)',
      date: '23–24 Dic 2026',
      peakTime: '01:28 UTC (Sorgere 17:15 UTC)',
      description:
        'Ultima Luna Piena dell’anno vicina al perigeo orbitale, apparendo ~7 % più grande e fino al 15 % più luminosa al sorgere a est.',
      bestVisibilityZone: 'Globale · Spettacolare da belvederi costieri e creste montuose',
      equipmentNeeded: 'Teleobiettivo 200–600 mm per fotografare il sorgere lunare sul paesaggio',
    },
    de: {
      title: 'Kalter Supermond im Dezember (Perigäum)',
      date: '23.–24. Dez. 2026',
      peakTime: '01:28 UTC (Aufgang 17:15 UTC)',
      description:
        'Letzter Vollmond des Jahres nahe dem erdnächsten Punkt: rund 7 % größer und bis zu 15 % heller beim Aufgang am Osthorizont.',
      bestVisibilityZone: 'Weltweit · Spektakulär an Küsten und Bergkämmen',
      equipmentNeeded: '200–600 mm Teleobjektiv für Mondaufgangsfotos über der Landschaft',
    },
  },
  'moon-jupiter-parade-dec-2026': {
    en: {
      title: 'Moon – Jupiter Conjunction & Year-End Planetary Parade',
      date: 'Dec 27–30, 2026',
      peakTime: '20:30 – 01:00 UTC',
      description:
        'Jupiter shines in winter brilliance next to the waning Moon while Venus and Saturn trace the ecliptic arc at nightfall.',
      bestVisibilityZone: 'Global · Easy viewing from urban or rural viewpoints',
      equipmentNeeded: '8x42 / 10x50 binoculars or medium-power telescope',
    },
    fr: {
      title: 'Conjonction Lune – Jupiter & Défilé Planétaire de Fin d’Année',
      date: '27–30 déc. 2026',
      peakTime: '20:30 – 01:00 UTC',
      description:
        'Jupiter rayonne en plein éclat hivernal près de la Lune décroissante tandis que Vénus et Saturne dessinent l’arc de l’écliptique au crépuscule.',
      bestVisibilityZone: 'Mondial · Facile à observer depuis des belvédères urbains ou ruraux',
      equipmentNeeded: 'Jumelles 8x42 / 10x50 ou télescope à grossissement moyen',
    },
    pt: {
      title: 'Conjunção Lua – Júpiter & Desfile Planetário de Fim de Ano',
      date: '27–30 Dez 2026',
      peakTime: '20:30 – 01:00 UTC',
      description:
        'Júpiter brilha em pleno esplendor invernal junto à Lua minguante enquanto Vénus e Saturno desenham o arco da eclíptica ao anoitecer.',
      bestVisibilityZone: 'Global · Observação fácil em miradouros urbanos ou rurais',
      equipmentNeeded: 'Binóculos 8x42 / 10x50 ou telescópio com ocular média',
    },
    it: {
      title: 'Congiunzione Luna – Giove & Parata Planetaria di Fine Anno',
      date: '27–30 Dic 2026',
      peakTime: '20:30 – 01:00 UTC',
      description:
        'Giove risplende in pieno inverno accanto alla Luna calante mentre Venere e Saturno disegnano l’arco dell’eclittica al tramonto.',
      bestVisibilityZone: 'Globale · Facile osservazione da belvederi urbani o rurali',
      equipmentNeeded: 'Binocolo 8x42 / 10x50 o telescopio a medio ingrandimento',
    },
    de: {
      title: 'Mond–Jupiter-Konjunktion & Planetenparade zum Jahresende',
      date: '27.–30. Dez. 2026',
      peakTime: '20:30 – 01:00 UTC',
      description:
        'Jupiter strahlt im Winterglanz neben dem abnehmenden Mond, während Venus und Saturn bei Einbruch der Dunkelheit die Ekliptik nachzeichnen.',
      bestVisibilityZone: 'Weltweit · Leicht sichtbar von städtischen und ländlichen Aussichtspunkten',
      equipmentNeeded: '8x42 / 10x50 Fernglas oder Teleskop bei mittlerer Vergrößerung',
    },
  },
  'quadrantids-2027': {
    en: {
      title: 'Quadrantid Meteor Shower 2027',
      date: 'Jan 03–04, 2027',
      peakTime: '02:00 – 06:00 UTC',
      description:
        'First major meteor peak of the year with a sharp, intense window (80–120 meteors/hour) and favorable waning Moon conditions.',
      bestVisibilityZone: 'Northern Hemisphere · High mountains & clear inland plains',
      equipmentNeeded: 'Naked-eye observing and heavy winter thermal gear',
    },
    fr: {
      title: 'Pluie de Météores Quadrantides 2027',
      date: '03–04 janv. 2027',
      peakTime: '02:00 – 06:00 UTC',
      description:
        'Premier grand pic météoritique de l’année avec une fenêtre brève mais intense (80–120 météores/heure) et une Lune décroissante favorable.',
      bestVisibilityZone: 'Hémisphère Nord · Haute montagne et plaines intérieures dégagées',
      equipmentNeeded: 'Observation à l’œil nu et équipement grand froid hivernal',
    },
    pt: {
      title: 'Chuva de Meteoros Quadrântidas 2027',
      date: '03–04 Jan 2027',
      peakTime: '02:00 – 06:00 UTC',
      description:
        'Primeiro grande pico de meteoros do ano com janela breve mas intensa (80–120 meteoros/hora) e Lua minguante favorável.',
      bestVisibilityZone: 'Hemisfério Norte · Alta montanha e planícies interiores limpas',
      equipmentNeeded: 'Observação a olho nu e agasalho térmico de inverno',
    },
    it: {
      title: 'Sciame Meteorico Quadrantidi 2027',
      date: '03–04 Gen 2027',
      peakTime: '02:00 – 06:00 UTC',
      description:
        'Primo grande picco di meteore dell’anno con una finestra breve ma intensa (80–120 meteore/ora) e Luna calante favorevole.',
      bestVisibilityZone: 'Emisfero Nord · Alta montagna e pianure interne serene',
      equipmentNeeded: 'Osservazione a occhio nudo e abbigliamento invernale pesante',
    },
    de: {
      title: 'Quadrantiden-Meteorstrom 2027',
      date: '03.–04. Jan. 2027',
      peakTime: '02:00 – 06:00 UTC',
      description:
        'Erstes großes Meteor-Maximum des Jahres mit kurzem, intensivem Peak (80–120 Meteore/Stunde) bei günstigem abnehmendem Mond.',
      bestVisibilityZone: 'Nordhalbkugel · Hochgebirge & klare Binnenebenen',
      equipmentNeeded: 'Beobachtung mit bloßem Auge und warme Winterkleidung',
    },
  },
  'eclipse-2027-total': {
    en: {
      title: 'Great Total Solar Eclipse of the Century (Andalusia & Strait)',
      date: 'Aug 02, 2027',
      peakTime: '08:45 – 10:15 UTC (Max > 4m 30s)',
      description:
        'Historic event crossing southern Spain (Cádiz, Tarifa, Málaga, Costa Tropical, and Melilla) and North Africa with over 4.5 minutes of midday totality.',
      bestVisibilityZone: 'Tarifa, Cádiz, Conil, Marbella, Málaga, Motril, Ceuta, Melilla & Tangier',
      equipmentNeeded: 'ISO 12312-2 glasses mandatory for partial phases; Baader AstroSolar filters',
    },
    fr: {
      title: 'Grande Éclipse Solaire Totale du Siècle (Andalousie & Détroit)',
      date: '02 août 2027',
      peakTime: '08:45 – 10:15 UTC (Max > 4m 30s)',
      description:
        'Événement historique traversant le sud de l’Espagne (Cadix, Tarifa, Malaga, Costa Tropical, Melilla) et l’Afrique du Nord avec plus de 4m30 de totalité à la mi-journée.',
      bestVisibilityZone: 'Tarifa, Cadix, Conil, Marbella, Malaga, Motril, Ceuta, Melilla et Tanger',
      equipmentNeeded: 'Lunettes ISO 12312-2 obligatoires en phase partielle ; filtres Baader AstroSolar',
    },
    pt: {
      title: 'O Grande Eclipse Solar Total do Século (Andaluzia & Estreito)',
      date: '02 Ago 2027',
      peakTime: '08:45 – 10:15 UTC (Máx > 4m 30s)',
      description:
        'Acontecimento histórico que atravessará o sul de Espanha (Cádis, Tarifa, Málaga, Costa Tropical e Melilha) e o Norte de África com mais de 4m30 de totalidade.',
      bestVisibilityZone: 'Tarifa, Cádis, Conil, Marbella, Málaga, Motril, Ceuta, Melilha e Tânger',
      equipmentNeeded: 'Óculos ISO 12312-2 obrigatórios nas fases parciais; filtros Baader AstroSolar',
    },
    it: {
      title: 'La Grande Eclissi Solare Totale del Secolo (Andalusia & Stretto)',
      date: '02 Ago 2027',
      peakTime: '08:45 – 10:15 UTC (Max > 4m 30s)',
      description:
        'Evento storico che attraverserà il sud della Spagna (Cadice, Tarifa, Malaga, Costa Tropical, Melilla) e il Nord Africa con oltre 4m30 di totalità a mezzogiorno.',
      bestVisibilityZone: 'Tarifa, Cadice, Conil, Marbella, Malaga, Motril, Ceuta, Melilla e Tangeri',
      equipmentNeeded: 'Occhiali ISO 12312-2 obbligatori nelle fasi parziali; filtri Baader AstroSolar',
    },
    de: {
      title: 'Große Totale Sonnenfinsternis des Jahrhunderts (Andalusien & Straße von Gibraltar)',
      date: '02. Aug. 2027',
      peakTime: '08:45 – 10:15 UTC (Max > 4m 30s)',
      description:
        'Historisches Ereignis über Südspanien (Cádiz, Tarifa, Málaga, Costa Tropical, Melilla) und Nordafrika mit über 4,5 Minuten Totalität zur Mittagszeit.',
      bestVisibilityZone: 'Tarifa, Cádiz, Conil, Marbella, Málaga, Motril, Ceuta, Melilla & Tanger',
      equipmentNeeded: 'ISO 12312-2 Brille für partielle Phasen Pflicht; Baader AstroSolar Filter',
    },
  },
  'perseids-2027': {
    en: {
      title: 'Perseid Meteor Shower 2027',
      date: 'Aug 12–13, 2027',
      peakTime: '01:30 – 04:30 UTC',
      description:
        'Summer peak of the Perseids ("Tears of St. Lawrence") just ten days after the 2027 Total Solar Eclipse.',
      bestVisibilityZone: 'Northern Hemisphere · All across Spain and Europe',
      equipmentNeeded: 'Naked eye in dark environments free from light pollution',
    },
    fr: {
      title: 'Pluie d’Étoiles Filantes Perséides 2027',
      date: '12–13 août 2027',
      peakTime: '01:30 – 04:30 UTC',
      description:
        'Maximum estival des Perséides dix jours après l’Éclipse Solaire Totale de 2027.',
      bestVisibilityZone: 'Hémisphère Nord · Ensemble du territoire espagnol et européen',
      equipmentNeeded: 'À l’œil nu dans des sites sombres sans pollution lumineuse',
    },
    pt: {
      title: 'Chuva de Meteoros Perseidas 2027',
      date: '12–13 Ago 2027',
      peakTime: '01:30 – 04:30 UTC',
      description:
        'Máximo estival das Perseidas dez dias após o Eclipse Solar Total de 2027.',
      bestVisibilityZone: 'Hemisfério Norte · Todo o território ibérico e europeu',
      equipmentNeeded: 'A olho nu em ambientes escuros sem poluição luminosa',
    },
    it: {
      title: 'Sciame Meteorico Perseidi 2027',
      date: '12–13 Ago 2027',
      peakTime: '01:30 – 04:30 UTC',
      description:
        'Picco estivo delle Lacrime di San Lorenzo dieci giorni dopo l’Eclissi Solare Totale 2027.',
      bestVisibilityZone: 'Emisfero Nord · Tutto il territorio spagnolo ed europeo',
      equipmentNeeded: 'A occhio nudo in luoghi bui privi di inquinamento luminoso',
    },
    de: {
      title: 'Perseiden-Meteorstrom 2027',
      date: '12.–13. Aug. 2027',
      peakTime: '01:30 – 04:30 UTC',
      description:
        'Sommer-Maximum der Perseiden zehn Tage nach der totalen Sonnenfinsternis 2027.',
      bestVisibilityZone: 'Nordhalbkugel · Gesamter spanischer und europäischer Raum',
      equipmentNeeded: 'Freies Auge an dunklen Orten ohne Lichtverschmutzung',
    },
  },
  'geminids-2027': {
    en: {
      title: 'Geminid Meteor Shower 2027',
      date: 'Dec 13–14, 2027',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Annual grand finale with over 120 meteors per hour visible after moonset.',
      bestVisibilityZone: 'Global · Bortle 1–3 Skies',
      equipmentNeeded: 'Warm winter clothing and astronomical red flashlight',
    },
    fr: {
      title: 'Pluie d’Étoiles Filantes Géminides 2027',
      date: '13–14 déc. 2027',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Grand final annuel avec plus de 120 météores par heure visibles après le coucher de la Lune.',
      bestVisibilityZone: 'Mondial · Ciels Bortle 1–3',
      equipmentNeeded: 'Vêtements chauds et lampe frontale rouge astronomique',
    },
    pt: {
      title: 'Chuva de Meteoros Gemínidas 2027',
      date: '13–14 Dez 2027',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Fecho anual em grande com mais de 120 meteoros por hora visíveis após o ocaso lunar.',
      bestVisibilityZone: 'Global · Céus Bortle 1–3',
      equipmentNeeded: 'Agasalho de inverno e lanterna vermelha astronómica',
    },
    it: {
      title: 'Sciame Meteorico Geminidi 2027',
      date: '13–14 Dic 2027',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Gran finale annuale con oltre 120 meteore all’ora visibili dopo il tramonto lunare.',
      bestVisibilityZone: 'Globale · Cieli Bortle 1–3',
      equipmentNeeded: 'Abbigliamento caldo e torcia rossa astronomica',
    },
    de: {
      title: 'Geminiden-Meteorstrom 2027',
      date: '13.–14. Dez. 2027',
      peakTime: '23:00 – 04:00 UTC',
      description:
        'Glanzvolles Jahresfinale mit über 120 Meteoren pro Stunde nach Monduntergang.',
      bestVisibilityZone: 'Weltweit · Bortle 1–3 Himmel',
      equipmentNeeded: 'Warme Kleidung und astronomische Rotlichtlampe',
    },
  },
};

export interface EventsExtraCopy {
  updatedDecTag: string;
  featuredBadge: string;
  archiveBadge: string;
  dossierKicker: string;
  dossierTitle: string;
  dossierSummary: string;
  col1Title: string;
  col1Items: [string, string, string, string];
  col2Title: string;
  col2Items: [string, string, string];
  col3Title: string;
  col3Items: [string, string, string];
}

export const EVENTS_EXTRA_COPY: Record<SupportedLanguage, EventsExtraCopy> = {
  es: {
    updatedDecTag: '| Diciembre 2026 actualizado',
    featuredBadge: '★ Destacado',
    archiveBadge: 'Archivo',
    dossierKicker: 'Dossier Mensual',
    dossierTitle: 'Guía Rápida Diciembre 2026 · Fases Lunares, Lanzamientos y Auroras',
    dossierSummary: 'Fases, lanzamientos espaciales y auroras',
    col1Title: 'Fases Lunares · Dic 2026',
    col1Items: [
      '• 01 Dic · Cuarto Menguante (~50 %): cielo favorable tras medianoche.',
      '• 09 Dic · Luna Nueva (0 %): oscuridad máxima para cielo profundo y nebulosas.',
      '• 16–17 Dic · Cuarto Creciente: perfecta para relieve lunar y conjunción con Saturno.',
      '• 23–24 Dic · Superluna Llena Fría: disco lunar ~7 % mayor en el horizonte.',
    ],
    col2Title: 'Lanzamientos & Satélites',
    col2Items: [
      '• Falcon 9 / Starlink: tandas frecuentes desde Florida y California; trenes visibles al crepúsculo.',
      '• Misiones Artemis & Carga ISS: pasos brillantes de la ISS de hasta magnitud -3.8 durante ~4 min.',
      '• Evita confusión con meteoros: los satélites cruzan con brillo continuo y velocidad constante.',
    ],
    col3Title: 'Auroras, Cielos Oscuros & Astrofoto',
    col3Items: [
      '• Auroras boreales (Kp ≥ 5): máxima probabilidad en Tromsø, Laponia, Islandia, Yukon y Alaska.',
      '• Vía Láctea invernal: Orión, Tauro y Auriga reinan tras el anochecer en reservas Starlight.',
      '• Consejo foto: objetivo gran angular 14–24 mm f/2.8, ISO 1600–3200 y exposición 10–15 s.',
    ],
  },
  en: {
    updatedDecTag: '| December 2026 updated',
    featuredBadge: '★ Featured',
    archiveBadge: 'Archive',
    dossierKicker: 'Monthly Dossier',
    dossierTitle: 'Quick Guide December 2026 · Moon Phases, Launches & Auroras',
    dossierSummary: 'Moon phases, space launches & auroras',
    col1Title: 'Moon Phases · Dec 2026',
    col1Items: [
      '• Dec 01 · Last Quarter (~50%): favorable dark skies after midnight.',
      '• Dec 09 · New Moon (0%): maximum darkness for deep-sky objects & nebulae.',
      '• Dec 16–17 · First Quarter: crisp lunar terminator relief & Saturn pairing.',
      '• Dec 23–24 · Cold Full Supermoon: ~7% larger lunar disk rising at dusk.',
    ],
    col2Title: 'Launches & Satellites',
    col2Items: [
      '• Falcon 9 / Starlink: frequent Florida & California launches; bright twilight trains.',
      '• Artemis & ISS Supply Missions: bright ISS passes up to mag -3.8 lasting ~4 min.',
      '• Don’t confuse with meteors: satellites move steadily with constant brightness.',
    ],
    col3Title: 'Auroras, Dark Skies & Astrophotography',
    col3Items: [
      '• Northern Lights (Kp ≥ 5): peak probability in Tromsø, Lapland, Iceland, Yukon & Alaska.',
      '• Winter Milky Way: Orion, Taurus, and Auriga dominate after dusk in Starlight reserves.',
      '• Photo tip: 14–24 mm f/2.8 wide-angle lens, ISO 1600–3200, and 10–15 s exposure.',
    ],
  },
  fr: {
    updatedDecTag: '| Décembre 2026 mis à jour',
    featuredBadge: '★ À la une',
    archiveBadge: 'Archives',
    dossierKicker: 'Dossier Mensuel',
    dossierTitle: 'Guide Rapide Décembre 2026 · Phases Lunaires, Lancements et Aurores',
    dossierSummary: 'Phases lunaires, lancements et aurores',
    col1Title: 'Phases Lunaires · Déc. 2026',
    col1Items: [
      '• 01 déc. · Dernier Quartier (~50 %) : ciel favorable après minuit.',
      '• 09 déc. · Nouvelle Lune (0 %) : obscurité maximale pour ciel profond et nébuleuses.',
      '• 16–17 déc. · Premier Quartier : relief lunaire net et conjonction avec Saturne.',
      '• 23–24 déc. · Super Pleine Lune Froide : disque ~7 % plus grand à l’horizon.',
    ],
    col2Title: 'Lancements & Satellites',
    col2Items: [
      '• Falcon 9 / Starlink : tirs fréquents depuis Floride et Californie ; trains visibles au crépuscule.',
      '• Missions Artemis & ravitaillement ISS : passages ISS jusqu’à mag -3,8 durant ~4 min.',
      '• À ne pas confondre avec les météores : les satellites avancent à vitesse et éclat constants.',
    ],
    col3Title: 'Aurores, Ciels Noirs & Astrophotographie',
    col3Items: [
      '• Aurores boréales (Kp ≥ 5) : probabilité maximale à Tromsø, Laponie, Islande, Yukon et Alaska.',
      '• Voie lactée d’hiver : Orion, Taureau et Cocher dominent dès la nuit tombée.',
      '• Conseil photo : grand-angle 14–24 mm f/2.8, ISO 1600–3200 et pose 10–15 s.',
    ],
  },
  pt: {
    updatedDecTag: '| Dezembro 2026 atualizado',
    featuredBadge: '★ Destaque',
    archiveBadge: 'Arquivo',
    dossierKicker: 'Dossiê Mensal',
    dossierTitle: 'Guia Rápido Dezembro 2026 · Fases Lunares, Lançamentos e Auroras',
    dossierSummary: 'Fases lunares, lançamentos espaciais e auroras',
    col1Title: 'Fases Lunares · Dez 2026',
    col1Items: [
      '• 01 Dez · Quarto Minguante (~50 %): céu favorável após a meia-noite.',
      '• 09 Dez · Lua Nova (0 %): escuridão máxima para céu profundo e nebulosas.',
      '• 16–17 Dez · Quarto Crescente: ótimo relevo lunar e conjunção com Saturno.',
      '• 23–24 Dez · Superlua Cheia Fria: disco lunar ~7 % maior no horizonte.',
    ],
    col2Title: 'Lançamentos & Satélites',
    col2Items: [
      '• Falcon 9 / Starlink: lançamentos frequentes da Flórida e Califórnia; comboios visíveis ao crepúsculo.',
      '• Missões Artemis & Carga ISS: passagens brilhantes da ISS até mag -3,8 durante ~4 min.',
      '• Não confundir com meteoros: satélites cruzam com brilho contínuo e velocidade constante.',
    ],
    col3Title: 'Auroras, Céus Escuros & Astrofoto',
    col3Items: [
      '• Auroras boreais (Kp ≥ 5): máxima probabilidade em Tromsø, Lapónia, Islândia, Yukon e Alasca.',
      '• Via Láctea invernal: Orion, Touro e Cocheiro dominam ao anoitecer em reservas Starlight.',
      '• Dica foto: grande angular 14–24 mm f/2.8, ISO 1600–3200 e exposição de 10–15 s.',
    ],
  },
  it: {
    updatedDecTag: '| Dicembre 2026 aggiornato',
    featuredBadge: '★ In evidenza',
    archiveBadge: 'Archivio',
    dossierKicker: 'Dossier Mensile',
    dossierTitle: 'Guida Rapida Dicembre 2026 · Fasi Lunari, Lanci e Aurore',
    dossierSummary: 'Fasi lunari, lanci spaziali e aurore',
    col1Title: 'Fasi Lunari · Dic 2026',
    col1Items: [
      '• 01 Dic · Ultimo Quarto (~50 %): cielo favorevole dopo mezzanotte.',
      '• 09 Dic · Luna Nuova (0 %): buio massimo per profondo cielo e nebulose.',
      '• 16–17 Dic · Primo Quarto: rilievo lunare netto e congiunzione con Saturno.',
      '• 23–24 Dic · Superluna Piena Fredda: disco lunare ~7 % più grande all’orizzonte.',
    ],
    col2Title: 'Lanci & Satelliti',
    col2Items: [
      '• Falcon 9 / Starlink: lanci frequenti da Florida e California; trenini visibili al crepuscolo.',
      '• Missioni Artemis & Rifornimenti ISS: passaggi luminosi della ISS fino a mag -3,8 per ~4 min.',
      '• Non confondere con le meteore: i satelliti hanno luminosità continua e velocità costante.',
    ],
    col3Title: 'Aurore, Cieli Bui & Astrofotografia',
    col3Items: [
      '• Aurore boreali (Kp ≥ 5): massima probabilità a Tromsø, Lapponia, Islanda, Yukon e Alaska.',
      '• Via Lattea invernale: Orione, Toro e Auriga dominano dopo il tramonto nelle riserve Starlight.',
      '• Consiglio foto: grandangolo 14–24 mm f/2.8, ISO 1600–3200 e posa da 10–15 s.',
    ],
  },
  de: {
    updatedDecTag: '| Dezember 2026 aktualisiert',
    featuredBadge: '★ Highlight',
    archiveBadge: 'Archiv',
    dossierKicker: 'Monatsdossier',
    dossierTitle: 'Kurzguide Dezember 2026 · Mondphasen, Raketenstarts & Polarlichter',
    dossierSummary: 'Mondphasen, Raumfahrtstarts & Polarlichter',
    col1Title: 'Mondphasen · Dez. 2026',
    col1Items: [
      '• 01. Dez. · Letztes Viertel (~50 %): gute Bedingungen nach Mitternacht.',
      '• 09. Dez. · Neumond (0 %): maximale Dunkelheit für Deep-Sky & Nebel.',
      '• 16.–17. Dez. · Erstes Viertel: scharfe Mondkrater & Konjunktion mit Saturn.',
      '• 23.–24. Dez. · Kalter Supervollmond: ~7 % größere Mondscheibe am Horizont.',
    ],
    col2Title: 'Starts & Satelliten',
    col2Items: [
      '• Falcon 9 / Starlink: häufige Starts aus Florida & Kalifornien; Züge in der Dämmerung.',
      '• Artemis & ISS-Versorgung: helle ISS-Überflüge bis -3,8 mag für ca. 4 Min.',
      '• Nicht mit Meteoren verwechseln: Satelliten ziehen gleichmäßig und konstant.',
    ],
    col3Title: 'Polarlichter, Dunkler Himmel & Astrofoto',
    col3Items: [
      '• Polarlichter (Kp ≥ 5): höchste Chancen in Tromsø, Lappland, Island, Yukon & Alaska.',
      '• Winter-Milchstraße: Orion, Stier und Fuhrmann dominieren nach Einbruch der Dunkelheit.',
      '• Foto-Tipp: Weitwinkel 14–24 mm f/2.8, ISO 1600–3200 und 10–15 s Belichtung.',
    ],
  },
};
