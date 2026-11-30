import type { TargetLang } from './regionsAndSeasonsI18n';

export interface DarkSkyZoneI18n {
  description: string;
  highlights: string[];
  keyObservingSites: string[];
}

export const DARKSKY_CUSTOM_PART1_I18N: Record<string, Record<TargetLang, DarkSkyZoneI18n>> = {
  'ds-aiguamolls': {
    en: {
      description:
        'World-renowned coastal wetland certified by DarkSky International for its strict coastal lighting reduction and shielding plan, preserving migratory bird biodiversity alongside the night sky.',
      highlights: [
        'First certified Dark Sky Park in Catalonia',
        'Ornithological refuge with over 300 nocturnal and migratory bird species',
        'Pioneering municipal ordinance against Costa Brava light glare',
      ],
      keyObservingSites: [
        'El Cortalet Viewpoint (Central Observatory)',
        'Torre Senillosa (360° Panorama)',
        'La Ribereta Trail',
      ],
    },
    fr: {
      description:
        'Zone humide de renommée mondiale reconnue par DarkSky International pour son plan strict de réduction et de protection de l’éclairage côtier, préservant la biodiversité des oiseaux migrateurs et le ciel nocturne.',
      highlights: [
        'Premier parc de ciel étoilé certifié en Catalogne',
        'Refuge ornithologique accueillant plus de 300 espèces d’oiseaux',
        'Arrêté pionnier contre le halo lumineux de la Costa Brava',
      ],
      keyObservingSites: [
        'Belvédère d’El Cortalet (Observatoire central)',
        'Torre Senillosa (Panorama 360°)',
        'Itinéraire de la Ribereta',
      ],
    },
    pt: {
      description:
        'Zona húmida de renome mundial reconhecida pela DarkSky International pelo seu rigoroso plano de redução e blindagem da iluminação costeira, preservando aves migratórias e o céu noturno.',
      highlights: [
        'Primeiro Parque de Céu Escuro certificado na Catalunha',
        'Refúgio ornitológico com mais de 300 espécies de aves noturnas',
        'Portaria pioneira contra o encandeamento luminoso da Costa Brava',
      ],
      keyObservingSites: [
        'Miradouro de El Cortalet (Observatório Central)',
        'Torre Senillosa (Panorâmica 360°)',
        'Trilho da Ribereta',
      ],
    },
    it: {
      description:
        'Zona umida di fama mondiale riconosciuta da DarkSky International per il rigoroso piano di riduzione e schermatura dell’illuminazione costiera, tutelando uccelli migratori e cielo notturno.',
      highlights: [
        'Primo Parco di Cielo Buio certificato in Catalogna',
        'Rifugio ornitologico con oltre 300 specie di uccelli notturni',
        'Ordinanza pionieristica contro il bagliore della Costa Brava',
      ],
      keyObservingSites: [
        'Belvedere di El Cortalet (Osservatorio Centrale)',
        'Torre Senillosa (Panoramica 360°)',
        'Itinerario della Ribereta',
      ],
    },
    de: {
      description:
        'Weltbekanntes Küstenfeuchtgebiet, ausgezeichnet von DarkSky International für seinen strengen Plan zur Reduzierung und Abschirmung der Küstenbeleuchtung zum Schutz von Zugvögeln und Nachthimmel.',
      highlights: [
        'Erster zertifizierter Dark-Sky-Park Kataloniens',
        'Vogelschutzgebiet mit über 300 Nacht- und Zugvogelarten',
        'Wegweisende Verordnung gegen Lichtstreuung der Costa Brava',
      ],
      keyObservingSites: [
        'Aussichtspunkt El Cortalet (Zentralobservatorium)',
        'Torre Senillosa (360°-Panorama)',
        'Ribereta-Lehrpfad',
      ],
    },
  },
  'ds-albanya': {
    en: {
      description:
        'First site on the Iberian Peninsula to receive IDA Dark Sky Park status. Features a state-of-the-art automated astronomical observatory inside the protected Muga River valley.',
      highlights: [
        'First Dark Sky Park certified in Spain by the IDA',
        'Albanyà Astronomical Observatory with a 400 mm telescope',
        'Pre-Pyrenean valley shielded from urban light pollution',
      ],
      keyObservingSites: [
        'Albanyà Astronomical Observatory',
        'Bassegoda Park Astro-Camp',
        'Mare de Déu del Mont Sanctuary Viewpoint',
      ],
    },
    fr: {
      description:
        'Premier site de la péninsule Ibérique à recevoir le statut Dark Sky Park de l’IDA. Il abrite un observatoire astronomique automatisé de pointe dans la vallée protégée de la Muga.',
      highlights: [
        'Premier parc Dark Sky certifié d’Espagne par l’IDA',
        'Observatoire astronomique d’Albanyà avec télescope de 400 mm',
        'Vallée pré-pyrénéenne isolée de toute pollution lumineuse urbaine',
      ],
      keyObservingSites: [
        'Observatoire astronomique d’Albanyà',
        'Bassegoda Park Astro-Camp',
        'Belvédère du sanctuaire de la Mare de Déu del Mont',
      ],
    },
    pt: {
      description:
        'Primeiro enclave da Península Ibérica a receber o estatuto Dark Sky Park da IDA. Conta com um observatório astronómico automatizado de última geração no vale protegido do rio Muga.',
      highlights: [
        'Primeiro Parque Dark Sky certificado em Espanha pela IDA',
        'Observatório Astronómico de Albanyà com telescópio de 400 mm',
        'Vale pré-pirenaico isolado de qualquer poluição luminosa urbana',
      ],
      keyObservingSites: [
        'Observatório Astronómico de Albanyà',
        'Bassegoda Park Astro-Camp',
        'Miradouro do Santuário da Mare de Déu del Mont',
      ],
    },
    it: {
      description:
        'Primo sito della Penisola Iberica a ricevere lo status Dark Sky Park dall’IDA. Ospita un osservatorio astronomico automatizzato di ultima generazione nella valle protetta del fiume Muga.',
      highlights: [
        'Primo Parco Dark Sky certificato in Spagna dall’IDA',
        'Osservatorio Astronomico di Albanyà con telescopio da 400 mm',
        'Valle prepirenaica isolata da ogni inquinamento luminoso urbano',
      ],
      keyObservingSites: [
        'Osservatorio Astronomico di Albanyà',
        'Bassegoda Park Astro-Camp',
        'Belvedere del Santuario Mare de Déu del Mont',
      ],
    },
    de: {
      description:
        'Erstes Gebiet auf der Iberischen Halbinsel mit IDA Dark-Sky-Park-Status. Verfügt über ein hochmodernes automatisiertes Observatorium im geschützten Tal des Flusses Muga.',
      highlights: [
        'Erster von der IDA zertifizierter Dark-Sky-Park Spaniens',
        'Observatorium Albanyà mit 400-mm-Teleskop',
        'Vorpyrenäen-Tal frei von städtischer Lichtverschmutzung',
      ],
      keyObservingSites: [
        'Observatorium Albanyà',
        'Bassegoda Park Astro-Camp',
        'Aussichtspunkt Mare de Déu del Mont',
      ],
    },
  },
  'ds-aras-olmos': {
    en: {
      description:
        'Benchmark astronomy community in Spain. The municipality adapted 100% of its street lighting and hosts multiple professional and amateur observatories above 1,300 meters.',
      highlights: [
        'Home to the University of Valencia observatories',
        'Model municipal ordinance against upward light scatter',
        'Transparent sky with low humidity and excellent seeing',
      ],
      keyObservingSites: [
        'La Cambra Observatory',
        'Alto Turia Astronomical Center (CAAT)',
        'Muela de Santa Catalina Viewpoint',
      ],
    },
    fr: {
      description:
        'Commune astronomique de référence en Espagne ayant adapté 100 % de son éclairage public et accueillant plusieurs observatoires professionnels et amateurs à plus de 1 300 m d’altitude.',
      highlights: [
        'Accueil des observatoires de l’Université de Valence',
        'Réglementation municipale exemplaire contre la dispersion lumineuse',
        'Ciel transparent à faible humidité et seeing remarquable',
      ],
      keyObservingSites: [
        'Observatoire de La Cambra',
        'Centre astronomique de l’Alto Turia (CAAT)',
        'Belvédère de la Muela de Santa Catalina',
      ],
    },
    pt: {
      description:
        'Comunidade astronómica de referência em Espanha. O município adaptou 100% da iluminação pública e acolhe vários observatórios profissionais e amadores acima de 1.300 metros.',
      highlights: [
        'Sede dos observatórios da Universidade de Valência',
        'Regulamento municipal exemplar contra a dispersão luminosa',
        'Céu transparente com baixa humidade e excelente seeing',
      ],
      keyObservingSites: [
        'Observatório de La Cambra',
        'Centro Astronómico do Alto Turia (CAAT)',
        'Miradouro da Muela de Santa Catalina',
      ],
    },
    it: {
      description:
        'Comunità astronomica di riferimento in Spagna. Il comune ha convertito il 100% dell’illuminazione pubblica e ospita osservatori professionali e amatoriali oltre i 1.300 metri di quota.',
      highlights: [
        'Sede degli osservatori dell’Università di Valencia',
        'Ordinanza comunale esemplare contro la dispersione luminosa',
        'Cielo trasparente con bassa umidità e ottimo seeing',
      ],
      keyObservingSites: [
        'Osservatorio di La Cambra',
        'Centro Astronomico dell’Alto Turia (CAAT)',
        'Belvedere della Muela de Santa Catalina',
      ],
    },
    de: {
      description:
        'Vorbild-Astronomiegemeinde in Spanien. Der Ort stellte seine gesamte öffentliche Beleuchtung um und beherbergt professionelle sowie Amateur-Sternwarten auf über 1.300 m Höhe.',
      highlights: [
        'Standort der Sternwarten der Universität Valencia',
        'Vorbildliche Gemeindeverordnung gegen Streulicht',
        'Transparenter Himmel mit geringer Luftfeuchtigkeit und starkem Seeing',
      ],
      keyObservingSites: [
        'Observatorium La Cambra',
        'Astronomiezentrum Alto Turia (CAAT)',
        'Aussichtspunkt Muela de Santa Catalina',
      ],
    },
  },
  'ds-alqueva': {
    en: {
      description:
        'The world’s first site to achieve dual Starlight and DarkSky International certification. A 3,000 km² territory surrounding Lake Alqueva with over 286 clear nights per year and virtually zero glare.',
      highlights: [
        'World’s first cross-border Dark Sky Reserve',
        'Atmosphere averaging 286 clear nights per year',
        'Silent catamaran stargazing outings on the reservoir',
      ],
      keyObservingSites: [
        'Official Dark Sky Alqueva Observatory (Cumeada)',
        'Monsaraz Castle',
        'Cheles & Olivenza Border Shore (Badajoz)',
      ],
    },
    fr: {
      description:
        'Premier site au monde à obtenir la double certification Starlight et DarkSky International. Un espace de 3 000 km² autour du lac d’Alqueva offrant plus de 286 nuits claires par an.',
      highlights: [
        'Première réserve transfrontalière de ciel étoilé au monde',
        'Moyenne de 286 nuits dégagées par an',
        'Observations en catamaran silencieux sur les eaux du lac',
      ],
      keyObservingSites: [
        'Observatoire officiel Dark Sky Alqueva (Cumeada)',
        'Château de Monsaraz',
        'Rive frontalière de Cheles et Olivenza (Badajoz)',
      ],
    },
    pt: {
      description:
        'O primeiro destino do mundo a obter a dupla certificação Starlight e DarkSky International. Uma área de 3.000 km² em torno do grande lago de Alqueva com mais de 286 noites limpas por ano.',
      highlights: [
        'Primeira Reserva de Céu Escuro transfronteiriça do mundo',
        'Atmosfera com uma média de 286 noites limpas anuais',
        'Observações noturnas em catamarã silencioso na albufeira',
      ],
      keyObservingSites: [
        'Observatório Oficial Dark Sky Alqueva (Cumeada)',
        'Castelo de Monsaraz',
        'Margem fronteiriça de Cheles e Olivenza (Badajoz)',
      ],
    },
    it: {
      description:
        'Il primo sito al mondo ad ottenere la doppia certificazione Starlight e DarkSky International. Un’area di 3.000 km² attorno al lago Alqueva con oltre 286 notti serene all’anno.',
      highlights: [
        'Prima Riserva di Cielo Buio transfrontaliera al mondo',
        'Media di 286 notti serene all’anno',
        'Osservazioni in catamarano silenzioso sulle acque del bacino',
      ],
      keyObservingSites: [
        'Osservatorio Ufficiale Dark Sky Alqueva (Cumeada)',
        'Castello di Monsaraz',
        'Sponda di confine di Cheles e Olivenza (Badajoz)',
      ],
    },
    de: {
      description:
        'Weltweit erstes Gebiet mit Doppelzertifizierung durch Starlight und DarkSky International. Ein 3.000 km² großer Raum rund um den Alqueva-Stausee mit über 286 klaren Nächten pro Jahr.',
      highlights: [
        'Erstes grenzüberschreitendes Dark-Sky-Reservat der Welt',
        'Durchschnittlich 286 klare Nächte pro Jahr',
        'Stille Katamaran-Ausfahrten zur Sternbeobachtung auf dem See',
      ],
      keyObservingSites: [
        'Offizielles Observatorium Dark Sky Alqueva (Cumeada)',
        'Burg von Monsaraz',
        'Grenz-Ufer bei Cheles und Olivenza (Badajoz)',
      ],
    },
  },
  'ds-aldeia-ruivas': {
    en: {
      description:
        'Model rural village in Portugal’s Douro basin that converted 100% of its streetlamps to full-cutoff amber technology (0% upward emission), becoming a European dark-sky conservation beacon.',
      highlights: [
        '100% ecological monochromatic amber street lighting',
        'Gathering hub for Iberian astrophotographers',
        'Guided night routes through Tua River vineyards and canyons',
      ],
      keyObservingSites: [
        'Senhora da Assunção Viewpoint',
        'Ruivas Community Center',
        'Banks of the Tua River',
      ],
    },
    fr: {
      description:
        'Village rural modèle du bassin du Douro portugais ayant converti 100 % de son éclairage public à la technologie ambre plein défilement (0 % d’émission vers le haut).',
      highlights: [
        'Éclairage public 100 % écologique ambre monochromatique',
        'Point de rendez-vous des astrophotographes ibériques',
        'Sentiers guidés à travers vignobles et canyons du fleuve Tua',
      ],
      keyObservingSites: [
        'Belvédère de Senhora da Assunção',
        'Centre communautaire des Ruivas',
        'Rives du fleuve Tua',
      ],
    },
    pt: {
      description:
        'Aldeia rural modelo na bacia do Douro português que reconverteu 100% da iluminação pública para tecnologia âmbar de corte total (0% de emissão superior), tornando-se um farol europeu de conservação.',
      highlights: [
        'Iluminação pública 100% ecológica âmbar monocromática',
        'Ponto de encontro de astrofotógrafos ibéricos',
        'Percursos noturnos guiados pelas vinhas e escarpas do rio Tua',
      ],
      keyObservingSites: [
        'Miradouro da Senhora da Assunção',
        'Centro Comunitário das Ruivas',
        'Margens do Rio Tua',
      ],
    },
    it: {
      description:
        'Borgo rurale modello nel bacino del Douro portoghese che ha convertito il 100% dell’illuminazione pubblica a tecnologia ambra a taglio totale (0% di emissione verso l’alto).',
      highlights: [
        'Illuminazione pubblica 100% ecologica ambra monocromatica',
        'Punto d’incontro per astrofotografi iberici',
        'Itinerari guidati tra i vigneti e i canyon del fiume Tua',
      ],
      keyObservingSites: [
        'Belvedere di Senhora da Assunção',
        'Centro Comunitario das Ruivas',
        'Sponde del Fiume Tua',
      ],
    },
    de: {
      description:
        'Modellhaftes Bergdorf im portugiesischen Douro-Becken, das seine Straßenbeleuchtung vollständig auf voll abgeschirmte Amber-Technik (0 % Streulicht nach oben) umgestellt hat.',
      highlights: [
        '100 % ökologische monochromatische Amber-Beleuchtung',
        'Treffpunkt für Astrofotografen der Iberischen Halbinsel',
        'Geführte Nachttouren durch Weinberge und Schluchten am Fluss Tua',
      ],
      keyObservingSites: [
        'Aussichtspunkt Senhora da Assunção',
        'Gemeindezentrum Ruivas',
        'Ufer des Flusses Tua',
      ],
    },
  },
  'ds-pic-du-midi': {
    en: {
      description:
        'One of the planet’s most legendary astronomical reserves. Perched at 2,877 m in the French Pyrenees across 3,112 km² bordering Ordesa y Monte Perdido National Park in Spain.',
      highlights: [
        'Historic high-mountain observatory at 2,877 m elevation',
        'Europe’s highest planetarium and astronomy museum',
        'Exceptional atmospheric seeing documented since the 19th century',
      ],
      keyObservingSites: [
        'Pic du Midi Terraces (2,877 m)',
        'Col du Tourmalet',
        'Cirque de Gavarnie',
      ],
    },
    fr: {
      description:
        'L’une des réserves astronomiques les plus légendaires de la planète. Située à 2 877 m dans les Hautes-Pyrénées sur 3 112 km² protégés jouxtant le parc national d’Ordesa en Espagne.',
      highlights: [
        'Observatoire historique de haute montagne à 2 877 m d’altitude',
        'Planétarium et musée astronomique les plus hauts d’Europe',
        'Seeing atmosphérique exceptionnel mesuré depuis le XIXe siècle',
      ],
      keyObservingSites: [
        'Terrasses du Pic du Midi (2 877 m)',
        'Col du Tourmalet',
        'Cirque de Gavarnie',
      ],
    },
    pt: {
      description:
        'Uma das reservas astronómicas mais lendárias do planeta. Situada nos Pirenéus franceses a 2.877 m de altitude, com 3.112 km² protegidos junto ao Parque Nacional de Ordesa em Espanha.',
      highlights: [
        'Observatório histórico de alta montanha a 2.877 m',
        'Planetário e museu astronómico mais altos da Europa',
        'Seeing atmosférico excecional comprovado desde o século XIX',
      ],
      keyObservingSites: [
        'Terraços do Pic du Midi (2.877 m)',
        'Col du Tourmalet',
        'Cirque de Gavarnie',
      ],
    },
    it: {
      description:
        'Una delle riserve astronomiche più leggendarie del pianeta. Situata nei Pirenei francesi a 2.877 m di quota su 3.112 km² protetti al confine con il Parco di Ordesa e Monte Perdido.',
      highlights: [
        'Storico osservatorio d’alta quota a 2.877 m',
        'Planetario e museo astronomico più alti d’Europa',
        'Seeing atmosferico eccezionale testato dal XIX secolo',
      ],
      keyObservingSites: [
        'Terrazze del Pic du Midi (2.877 m)',
        'Col du Tourmalet',
        'Cirque de Gavarnie',
      ],
    },
    de: {
      description:
        'Eines der legendärsten Astronomie-Reservate der Welt in 2.877 m Höhe in den französischen Pyrenäen – 3.112 km² Schutzgebiet direkt angrenzend an den spanischen Nationalpark Ordesa.',
      highlights: [
        'Historisches Hochgebirgs-Observatorium auf 2.877 m Höhe',
        'Europas höchstgelegenes Planetarium und Astronomiemuseum',
        'Seit dem 19. Jahrhundert nachgewiesenes Ausnahme-Seeing',
      ],
      keyObservingSites: [
        'Terrassen des Pic du Midi (2.877 m)',
        'Col du Tourmalet',
        'Cirque de Gavarnie',
      ],
    },
  },
  'ds-cevennes': {
    en: {
      description:
        'Continental Europe’s largest Dark Sky Reserve (3,560 km²). Located in France’s Massif Central, safeguarding deep limestone gorges and granite peaks beneath a vivid Milky Way.',
      highlights: [
        'Largest Dark Sky Reserve in Continental Europe',
        'Over 250 municipalities signed onto the dark-sky charter',
        'Refuge for threatened nocturnal wildlife including bats and owls',
      ],
      keyObservingSites: [
        'Mont Lozère (Sommet de Finiels, 1,699 m)',
        'Col de Prat Peyrot (Mont Aigoual)',
        'Gorges du Tarn',
      ],
    },
    fr: {
      description:
        'La plus vaste Réserve Internationale de Ciel Étoilé d’Europe continentale (3 560 km²). Dans le Massif central, elle protège gorges calcaires et sommets granitiques sous une Voie lactée saisissante.',
      highlights: [
        'Plus grande Réserve Dark Sky d’Europe continentale',
        'Plus de 250 communes engagées dans la charte du ciel pur',
        'Refuge d’espèces nocturnes menacées (chauves-souris et chouettes)',
      ],
      keyObservingSites: [
        'Mont Lozère (Sommet de Finiels, 1 699 m)',
        'Col de Prat Peyrot (Mont Aigoual)',
        'Gorges du Tarn',
      ],
    },
    pt: {
      description:
        'A maior Reserva Dark Sky da Europa continental (3.560 km²). No Maciço Central francês, protege desfiladeiros calcários e cumes graníticos onde a Via Láctea brilha em relevo.',
      highlights: [
        'Maior Reserva Dark Sky da Europa Continental',
        'Mais de 250 municípios aderentes à carta de céu puro',
        'Refúgio de fauna noturna ameaçada (morcegos e corujas)',
      ],
      keyObservingSites: [
        'Mont Lozère (Sommet de Finiels, 1.699 m)',
        'Col de Prat Peyrot (Mont Aigoual)',
        'Gorges du Tarn',
      ],
    },
    it: {
      description:
        'La più estesa Riserva Dark Sky dell’Europa continentale (3.560 km²). Nel Massiccio Centrale francese, tutela canyon calcarei e vette granitiche sotto una Via Lattea spettacolare.',
      highlights: [
        'Maggiore Riserva Dark Sky dell’Europa Continentale',
        'Oltre 250 comuni aderenti alla carta del cielo buio',
        'Rifugio di specie notturne minacciate (pipistrelli e gufi)',
      ],
      keyObservingSites: [
        'Mont Lozère (Sommet de Finiels, 1.699 m)',
        'Col de Prat Peyrot (Mont Aigoual)',
        'Gorges du Tarn',
      ],
    },
    de: {
      description:
        'Kontinentaleuropas größtes Dark-Sky-Reservat (3.560 km²) im französischen Zentralmassiv, das tiefe Kalkschluchten und Granitgipfel unter einer plastischen Milchstraße bewahrt.',
      highlights: [
        'Größtes Dark-Sky-Reservat Kontinentaleuropas',
        'Über 250 Gemeinden der Lichtschutz-Charta angeschlossen',
        'Schutzgebiet für bedrohte Nachtfauna (Fledermäuse und Eulen)',
      ],
      keyObservingSites: [
        'Mont Lozère (Sommet de Finiels, 1.699 m)',
        'Col de Prat Peyrot (Mont Aigoual)',
        'Gorges du Tarn',
      ],
    },
  },
  'ds-kerry': {
    en: {
      description:
        'Accredited Gold-Tier by DarkSky International. Wedged between the MacGillycuddy’s Reeks and the wild Atlantic Ocean, featuring dark oceanic horizons free of artificial glow.',
      highlights: [
        'Northern Hemisphere Gold-Tier Dark Sky Reserve',
        'Views toward a completely uninhabited Atlantic horizon',
        'Ring of Kerry coastal stretch shielded from intrusive lighting',
      ],
      keyObservingSites: [
        'Ballinskelligs Castle & Beach',
        'Coomanaspig Pass',
        'Derrynane National Historic Park',
      ],
    },
    fr: {
      description:
        'Classée Niveau Or par DarkSky International. Nichée entre les monts MacGillycuddy’s Reeks et l’Atlantique sauvage, elle offre des horizons océaniques préservés de toute lueur artificielle.',
      highlights: [
        'Réserve Niveau Or dans l’hémisphère nord',
        'Horizons atlantiques totalement inhabités',
        'Littoral du Ring of Kerry sans éclairage intrusif',
      ],
      keyObservingSites: [
        'Ballinskelligs Castle & Beach',
        'Coomanaspig Pass',
        'Derrynane National Historic Park',
      ],
    },
    pt: {
      description:
        'Acreditada como Nível Ouro pela DarkSky International. Encaixada entre os montes MacGillycuddy’s Reeks e o Oceano Atlântico, goza de horizontes oceânicos escuros livres de luz artificial.',
      highlights: [
        'Reserva Nível Ouro no hemisfério norte',
        'Horizonte atlântico totalmente desabitado',
        'Rota costeira Ring of Kerry livre de iluminação intrusiva',
      ],
      keyObservingSites: [
        'Ballinskelligs Castle & Beach',
        'Coomanaspig Pass',
        'Derrynane National Historic Park',
      ],
    },
    it: {
      description:
        'Accreditata Livello Oro da DarkSky International. Stretta tra i monti MacGillycuddy’s Reeks e l’Oceano Atlantico, vanta orizzonti oceanici bui privi di luce artificiale.',
      highlights: [
        'Riserva Livello Oro nell’emisfero settentrionale',
        'Vista sull’orizzonte atlantico completamente disabitato',
        'Tratto costiero del Ring of Kerry privo di luce intrusiva',
      ],
      keyObservingSites: [
        'Ballinskelligs Castle & Beach',
        'Coomanaspig Pass',
        'Derrynane National Historic Park',
      ],
    },
    de: {
      description:
        'Gold-Tier-Zertifizierung von DarkSky International zwischen den MacGillycuddy’s Reeks und dem wilden Atlantik mit völlig lichtfreien Ozeanhorizonten.',
      highlights: [
        'Gold-Tier-Reservat auf der Nordhalbkugel',
        'Blick auf einen völlig unbesiedelten Atlantikhorizont',
        'Küstenabschnitt des Ring of Kerry ohne Streulicht',
      ],
      keyObservingSites: [
        'Ballinskelligs Castle & Beach',
        'Coomanaspig Pass',
        'Derrynane National Historic Park',
      ],
    },
  },
  'ds-exmoor': {
    en: {
      description:
        'Europe’s very first Dark Sky Reserve. Renowned for coastal heather moorland and sea cliffs, hosting annual astrotourism festivals and guided night-sky walks.',
      highlights: [
        'First Dark Sky Reserve designated in Europe (2011)',
        'Home to the renowned Exmoor Dark Skies Festival',
        'Guided night wildlife and stargazing walks among wild red deer',
      ],
      keyObservingSites: [
        'Dunkery Beacon (Highest point on Exmoor)',
        'Wimbleball Lake',
        'Holdstone Down',
      ],
    },
    fr: {
      description:
        'Première Réserve de Ciel Étoilé d’Europe. Réputée pour ses landes côtières de bruyère et ses falaises marines, avec festivals annuels d’astrotourisme et randonnées nocturnes.',
      highlights: [
        'Première Réserve Dark Sky désignée en Europe (2011)',
        'Accueil du célèbre Exmoor Dark Skies Festival',
        'Sorties nocturnes guidées d’observation des cerfs et des étoiles',
      ],
      keyObservingSites: [
        'Dunkery Beacon (Point culminant d’Exmoor)',
        'Wimbleball Lake',
        'Holdstone Down',
      ],
    },
    pt: {
      description:
        'A primeira Reserva Dark Sky da Europa. Famosa pelas charnecas costeiras de urze e falésias marinhas, com festivais anuais de astroturismo e caminhadas noturnas.',
      highlights: [
        'Primeira Reserva de Céu Escuro designada na Europa (2011)',
        'Sede do prestigiado Exmoor Dark Skies Festival',
        'Percursos noturnos guiados de fauna e observação estelar',
      ],
      keyObservingSites: [
        'Dunkery Beacon (Ponto mais alto de Exmoor)',
        'Wimbleball Lake',
        'Holdstone Down',
      ],
    },
    it: {
      description:
        'La prima Riserva Dark Sky d’Europa. Celebre per le brughiere costiere e le scogliere marine, con festival annuali di astroturismo ed escursioni stellate notturne.',
      highlights: [
        'Prima Riserva di Cielo Buio designata in Europa (2011)',
        'Sede del prestigioso Exmoor Dark Skies Festival',
        'Escursioni notturne guidate tra cervi selvatici e stelle',
      ],
      keyObservingSites: [
        'Dunkery Beacon (Punto più alto di Exmoor)',
        'Wimbleball Lake',
        'Holdstone Down',
      ],
    },
    de: {
      description:
        'Europas allererstes Dark-Sky-Reservat. Bekannt für küstennahe Heidehügel und Klippen mit jährlichem Astrotourismus-Festival und geführten Nachtwanderungen.',
      highlights: [
        'Erstes ernanntes Dark-Sky-Reservat Europas (2011)',
        'Schauplatz des renommierten Exmoor Dark Skies Festivals',
        'Geführte Nachtwanderungen zur Sternen- und Rotwildbeobachtung',
      ],
      keyObservingSites: [
        'Dunkery Beacon (Höchster Punkt von Exmoor)',
        'Wimbleball Lake',
        'Holdstone Down',
      ],
    },
  },
  'ds-westhavelland': {
    en: {
      description:
        'Just 70 km west of Berlin, this Havel River wetland reserve is an ecological miracle: a pocket of true natural darkness amid Central Europe’s dense metropolitan belt.',
      highlights: [
        'Darkest site in Germany within easy reach of Berlin',
        'Protected river ecosystem rich in migratory birdlife',
        'Observing sites fitted with fixed telescope mounting piers',
      ],
      keyObservingSites: [
        'Gülpe (Darkest point)',
        'Parey am Havel',
        'Sternenblick Kolonie Zootzen',
      ],
    },
    fr: {
      description:
        'À seulement 70 km à l’ouest de Berlin, ce parc fluvial de la Havel est un miracle écologique : une oasis de nuit noire au cœur du bassin métropolitain d’Europe centrale.',
      highlights: [
        'Le site le plus sombre d’Allemagne à deux pas de Berlin',
        'Écosystème fluvial protégé riche en oiseaux migrateurs',
        'Aires équipées de piliers fixes pour installer des télescopes',
      ],
      keyObservingSites: [
        'Gülpe (Point le plus sombre)',
        'Parey am Havel',
        'Sternenblick Kolonie Zootzen',
      ],
    },
    pt: {
      description:
        'A apenas 70 km a oeste de Berlim, este parque fluvial do rio Havel é um milagre ecológico: um oásis de escuridão natural no meio da densa faixa metropolitana centro-europeia.',
      highlights: [
        'O lugar mais escuro da Alemanha perto de Berlim',
        'Ecossistema fluvial protegido rico em avifauna migratória',
        'Pontos equipados com pilares de suporte para telescópios',
      ],
      keyObservingSites: [
        'Gülpe (Ponto mais escuro)',
        'Parey am Havel',
        'Sternenblick Kolonie Zootzen',
      ],
    },
    it: {
      description:
        'A soli 70 km a ovest di Berlino, questo parco fluviale sull’Havel è un miracolo ecologico: un’oasi di notte buia nel cuore della fitta area metropolitana mitteleuropea.',
      highlights: [
        'Il sito più buio della Germania vicino a Berlino',
        'Ecosistema fluviale tutelato ricco di avifauna migratoria',
        'Piazzole dotate di colonne fisse di supporto per telescopi',
      ],
      keyObservingSites: [
        'Gülpe (Il punto più buio)',
        'Parey am Havel',
        'Sternenblick Kolonie Zootzen',
      ],
    },
    de: {
      description:
        'Nur 70 km westlich von Berlin bildet der Naturpark Westhavelland an der Havel eine echte Oase natürlicher Nachtdunkelheit inmitten Mitteleuropas.',
      highlights: [
        'Dunkelster Ort Deutschlands in Reichweite von Berlin',
        'Geschützte Flusslandschaft mit reicher Zugvogelwelt',
        'Beobachtungsplätze mit fest montierten Teleskopsäulen',
      ],
      keyObservingSites: [
        'Gülpe (Dunkelster Punkt)',
        'Parey am Havel',
        'Sternenblick Kolonie Zootzen',
      ],
    },
  },
  'ds-grand-canyon': {
    en: {
      description:
        'One of Earth’s most awe-inspiring natural wonders. The park completed an extensive retrofit of over 1,500 historic light fixtures to certify nearly 5,000 km² of dramatic canyon.',
      highlights: [
        'The Grand Canyon beneath a sculptural Milky Way arch',
        'Grand Canyon Star Party (one of the world’s largest astro gatherings)',
        'High-plateau desert skies above 2,100 m elevation',
      ],
      keyObservingSites: [
        'Mather Point & Yavapai Point (South Rim)',
        'Desert View Watchtower',
        'Bright Angel Point (North Rim)',
      ],
    },
    fr: {
      description:
        'L’un des monuments naturels les plus saisissants de la Terre. Le parc a modernisé plus de 1 500 luminaires historiques pour certifier ses près de 5 000 km² de canyon géologique.',
      highlights: [
        'Le Grand Canyon sous une Voie lactée sculpturale',
        'Grand Canyon Star Party (l’un des plus grands événements astro au monde)',
        'Ciels désertiques de haut plateau à plus de 2 100 m d’altitude',
      ],
      keyObservingSites: [
        'Mather Point & Yavapai Point (South Rim)',
        'Desert View Watchtower',
        'Bright Angel Point (North Rim)',
      ],
    },
    pt: {
      description:
        'Um dos monumentos naturais mais arrebatadores da Terra. O parque concluiu a reconversão de mais de 1.500 luminárias históricas para certificar quase 5.000 km² de desfiladeiro.',
      highlights: [
        'O Grand Canyon sob uma Via Láctea escultural',
        'Grand Canyon Star Party (um dos maiores eventos astronómicos do mundo)',
        'Céus desérticos de planalto a mais de 2.100 m de altitude',
      ],
      keyObservingSites: [
        'Mather Point & Yavapai Point (South Rim)',
        'Desert View Watchtower',
        'Bright Angel Point (North Rim)',
      ],
    },
    it: {
      description:
        'Uno dei monumenti naturali più straordinari della Terra. Il parco ha riconvertito oltre 1.500 apparecchi storici per certificare i suoi quasi 5.000 km² di canyon.',
      highlights: [
        'Il Grand Canyon sotto una Via Lattea scultorea',
        'Grand Canyon Star Party (tra i maggiori eventi astronomici al mondo)',
        'Cieli desertici d’altopiano oltre 2.100 m di quota',
      ],
      keyObservingSites: [
        'Mather Point & Yavapai Point (South Rim)',
        'Desert View Watchtower',
        'Bright Angel Point (North Rim)',
      ],
    },
    de: {
      description:
        'Eines der eindrucksvollsten Naturwunder der Erde. Über 1.500 historische Leuchten wurden umgerüstet, um fast 5.000 km² Schluchtenlandschaft offiziell zu zertifizieren.',
      highlights: [
        'Der Grand Canyon unter einer plastischen Milchstraße',
        'Grand Canyon Star Party (eines der größten Astro-Treffen der Welt)',
        'Trockener Hochplateau-Himmel auf über 2.100 m Höhe',
      ],
      keyObservingSites: [
        'Mather Point & Yavapai Point (South Rim)',
        'Desert View Watchtower',
        'Bright Angel Point (North Rim)',
      ],
    },
  },
  'ds-death-valley': {
    en: {
      description:
        'The largest Dark Sky Park in the United States (over 13,600 km²). Certified Gold-Tier by DarkSky International thanks to near-zero atmospheric moisture and vast desert isolation.',
      highlights: [
        'Gold-Tier darkness with SQM readings near 22.00',
        'Martian landscape of sand dunes and salt flats under millions of stars',
        'Ultra-low relative humidity maximizing transparency',
      ],
      keyObservingSites: [
        'Badwater Basin (86 meters below sea level)',
        'Mesquite Flat Sand Dunes',
        'Zabriskie Point',
      ],
    },
    fr: {
      description:
        'Le plus grand Parc de Cielo Oscuro des États-Unis (plus de 13 600 km²). Classé Niveau Or grâce à une humidité quasi nulle et à son immensité désertique.',
      highlights: [
        'Obscurité Niveau Or avec SQM proche de 22,00',
        'Paysage martien de dunes et salines sous des millions d’étoiles',
        'Humidité relative infime optimisant la transparence',
      ],
      keyObservingSites: [
        'Badwater Basin (86 mètres sous le niveau de la mer)',
        'Mesquite Flat Sand Dunes',
        'Zabriskie Point',
      ],
    },
    pt: {
      description:
        'O maior Parque de Céu Escuro dos Estados Unidos (mais de 13.600 km²). Certificado Nível Ouro pela ausência quase total de humidade atmosférica e vastidão desértica.',
      highlights: [
        'Escuridão Nível Ouro com SQM próximo de 22,00',
        'Paisagem marciana de dunas e salinas sob milhões de estrelas',
        'Humidade relativa extremamente baixa que maximiza a transparência',
      ],
      keyObservingSites: [
        'Badwater Basin (86 metros abaixo do nível do mar)',
        'Mesquite Flat Sand Dunes',
        'Zabriskie Point',
      ],
    },
    it: {
      description:
        'Il più vasto Parco di Cielo Buio degli Stati Uniti (oltre 13.600 km²). Certificato Livello Oro grazie all’umidità atmosferica quasi nulla e all’immensità desertica.',
      highlights: [
        'Buio di Livello Oro con SQM vicino a 22,00',
        'Paesaggio marziano di dune e piane salate sotto milioni di stelle',
        'Umidità relativa bassissima per massima trasparenza',
      ],
      keyObservingSites: [
        'Badwater Basin (86 metri sotto il livello del mare)',
        'Mesquite Flat Sand Dunes',
        'Zabriskie Point',
      ],
    },
    de: {
      description:
        'Der größte Dark-Sky-Park der USA (über 13.600 km²). Dank extrem trockener Luft und weiter Wüstenisolation als Gold-Tier zertifiziert.',
      highlights: [
        'Gold-Tier-Dunkelheit mit SQM-Werten nahe 22,00',
        'Marsähnliche Dünen und Salztonebenen unter Millionen Sternen',
        'Extrem geringe Luftfeuchtigkeit für höchste Transparenz',
      ],
      keyObservingSites: [
        'Badwater Basin (86 Meter unter dem Meeresspiegel)',
        'Mesquite Flat Sand Dunes',
        'Zabriskie Point',
      ],
    },
  },
  'ds-big-bend': {
    en: {
      description:
        'The largest Dark Sky Reserve on Earth (over 38,800 km²), spanning Big Bend National Park, Big Bend Ranch State Park, McDonald Observatory, and protected areas in Mexico along the Rio Grande.',
      highlights: [
        'The largest Dark Sky Reserve on Earth (>38,000 km²)',
        'Home to the historic McDonald Observatory of the University of Texas',
        'Pure Bortle 1 desert skies above Santa Elena Canyon',
      ],
      keyObservingSites: [
        'Santa Elena Canyon',
        'Chisos Basin',
        'McDonald Observatory Visitor Center',
        'Sotol Vista Overlook',
      ],
    },
    fr: {
      description:
        'La plus grande Réserve de Ciel Étoilé de la planète (plus de 38 800 km²), englobant le parc national Big Bend, l’observatoire McDonald et des zones protégées mexicaines le long du Rio Grande.',
      highlights: [
        'Plus grande Réserve Dark Sky au monde (>38 000 km²)',
        'Siège de l’historique observatoire McDonald de l’Université du Texas',
        'Ciels désertiques purs Bortle 1 au-dessus du canyon de Santa Elena',
      ],
      keyObservingSites: [
        'Santa Elena Canyon',
        'Chisos Basin',
        'McDonald Observatory Visitor Center',
        'Sotol Vista Overlook',
      ],
    },
    pt: {
      description:
        'A maior Reserva de Céu Escuro do planeta (mais de 38.800 km²), abrangendo o Parque Nacional Big Bend, o Observatório McDonald e áreas protegidas do México ao longo do Rio Grande.',
      highlights: [
        'A maior Reserva Dark Sky do mundo (>38.000 km²)',
        'Sede do histórico Observatório McDonald da Universidade do Texas',
        'Céus desérticos puros Bortle 1 sobre o desfiladeiro de Santa Elena',
      ],
      keyObservingSites: [
        'Santa Elena Canyon',
        'Chisos Basin',
        'McDonald Observatory Visitor Center',
        'Sotol Vista Overlook',
      ],
    },
    it: {
      description:
        'La più grande Riserva di Cielo Buio del pianeta (oltre 38.800 km²), comprendente il Big Bend National Park, l’Osservatorio McDonald e aree protette del Messico lungo il Rio Grande.',
      highlights: [
        'La più estesa Riserva Dark Sky del mondo (>38.000 km²)',
        'Sede dello storico Osservatorio McDonald dell’Università del Texas',
        'Cieli desertici puri Bortle 1 sopra il canyon di Santa Elena',
      ],
      keyObservingSites: [
        'Santa Elena Canyon',
        'Chisos Basin',
        'McDonald Observatory Visitor Center',
        'Sotol Vista Overlook',
      ],
    },
    de: {
      description:
        'Das größte Dark-Sky-Reservat der Erde (über 38.800 km²), das den Big-Bend-Nationalpark, das McDonald-Observatorium und mexikanische Schutzgebiete am Rio Grande vereint.',
      highlights: [
        'Größtes Dark-Sky-Reservat der Welt (>38.000 km²)',
        'Standort des historischen McDonald Observatory der University of Texas',
        'Reiner Bortle-1-Wüstenhimmel über dem Santa Elena Canyon',
      ],
      keyObservingSites: [
        'Santa Elena Canyon',
        'Chisos Basin',
        'McDonald Observatory Visitor Center',
        'Sotol Vista Overlook',
      ],
    },
  },
  'ds-natural-bridges': {
    en: {
      description:
        'The world’s very first International Dark Sky Park certified by DarkSky International (2007). Its three colossal natural sandstone bridges frame the arching Milky Way.',
      highlights: [
        'The world’s first Dark Sky Park (designated in 2007)',
        'Owachomo natural bridge framing the river of stars',
        'High-elevation atmosphere (2,000 m) with near-perfect Bortle 1 darkness',
      ],
      keyObservingSites: [
        'Owachomo Bridge Viewpoint',
        'Sipapu Bridge Overlook',
        'Visitor Center Astronomy Patio',
      ],
    },
    fr: {
      description:
        'Le tout premier Parc International de Ciel Étoilé certifié au monde par DarkSky International (2007). Ses trois ponts naturels en grès encadrent magistralement la Voie lactée.',
      highlights: [
        'Tout premier Parc Dark Sky au monde (désigné en 2007)',
        'Pont naturel Owachomo encadrant le fleuve d’étoiles',
        'Atmosphère d’altitude (2 000 m) à l’obscurité Bortle 1 quasi parfaite',
      ],
      keyObservingSites: [
        'Owachomo Bridge Viewpoint',
        'Sipapu Bridge Overlook',
        'Visitor Center Astronomy Patio',
      ],
    },
    pt: {
      description:
        'O primeiro Parque Internacional de Céu Escuro certificado na história mundial pela DarkSky International (2007). As suas três pontes naturais de arenito emolduram a Via Láctea.',
      highlights: [
        'O primeiro Parque Dark Sky do mundo (designado em 2007)',
        'Ponte natural Owachomo a emoldurar o rio de estrelas da Via Láctea',
        'Atmosfera de grande altitude (2.000 m) com escuridão Bortle 1 quase perfeita',
      ],
      keyObservingSites: [
        'Owachomo Bridge Viewpoint',
        'Sipapu Bridge Overlook',
        'Visitor Center Astronomy Patio',
      ],
    },
    it: {
      description:
        'Il primo Parco Internazionale di Cielo Buio certificato al mondo da DarkSky International (2007). I suoi tre ponti naturali in arenaria incorniciano la Via Lattea.',
      highlights: [
        'Il primo Parco Dark Sky del mondo (designato nel 2007)',
        'Ponte naturale Owachomo che incornicia il fiume di stelle',
        'Atmosfera d’alta quota (2.000 m) con buio Bortle 1 quasi perfetto',
      ],
      keyObservingSites: [
        'Owachomo Bridge Viewpoint',
        'Sipapu Bridge Overlook',
        'Visitor Center Astronomy Patio',
      ],
    },
    de: {
      description:
        'Der weltweit erste von DarkSky International zertifizierte Dark-Sky-Park (2007). Drei gewaltige natürliche Sandsteinbrücken rahmen dort die Milchstraße ein.',
      highlights: [
        'Erster Dark-Sky-Park der Welt (ernannt 2007)',
        'Naturbrücke Owachomo vor dem Sternenband der Milchstraße',
        'Höhenluft (2.000 m) mit nahezu perfekter Bortle-1-Dunkelheit',
      ],
      keyObservingSites: [
        'Owachomo Bridge Viewpoint',
        'Sipapu Bridge Overlook',
        'Visitor Center Astronomy Patio',
      ],
    },
  },
  'ds-arches': {
    en: {
      description:
        'Over 2,000 natural red-sandstone arches sculpted by wind and water. Beloved by astrophotographers worldwide who frame the Milky Way through Delicate Arch and The Windows.',
      highlights: [
        'Iconic Delicate Arch and Double Arch under the galactic core',
        'Exemplary conversion to 100% amber full-cutoff park fixtures',
        'Prime Colorado Plateau setting with dry, transparent air',
      ],
      keyObservingSites: [
        'The Windows Section & Turret Arch',
        'Delicate Arch Viewpoint',
        'Garden of Eden',
        'Panorama Point',
      ],
    },
    fr: {
      description:
        'Plus de 2 000 arches naturelles de grès rouge sculptées par le vent et l’eau, célèbres auprès des astrophotographes capturant la Voie lactée à travers Delicate Arch.',
      highlights: [
        'Arches emblématiques Delicate Arch et Double Arch sous la Voie lactée',
        'Conversion exemplaire à 100 % de luminaires ambre plein défilement',
        'Situation privilégiée sur le plateau du Colorado à l’air sec',
      ],
      keyObservingSites: [
        'The Windows Section & Turret Arch',
        'Delicate Arch Viewpoint',
        'Garden of Eden',
        'Panorama Point',
      ],
    },
    pt: {
      description:
        'Mais de 2.000 arcos naturais de arenito vermelho esculpidos pelo vento e pela água. Famoso entre astrofotógrafos que captam a Via Láctea através do Delicate Arch.',
      highlights: [
        'Icónicos Delicate Arch e Double Arch sob o arco galáctico',
        'Reconversão exemplar para luminárias 100% âmbar de corte total',
        'Localização privilegiada no planalto do Colorado com ar seco e limpo',
      ],
      keyObservingSites: [
        'The Windows Section & Turret Arch',
        'Delicate Arch Viewpoint',
        'Garden of Eden',
        'Panorama Point',
      ],
    },
    it: {
      description:
        'Oltre 2.000 archi naturali di arenaria rossa scolpiti da vento e acqua. Celebre tra gli astrofotografi che inquadrano la Via Lattea attraverso il Delicate Arch.',
      highlights: [
        'Iconici Delicate Arch e Double Arch sotto l’arco galattico',
        'Conversione esemplare al 100% di lampade ambra schermate',
        'Posizione privilegiata sull’altopiano del Colorado con aria secca',
      ],
      keyObservingSites: [
        'The Windows Section & Turret Arch',
        'Delicate Arch Viewpoint',
        'Garden of Eden',
        'Panorama Point',
      ],
    },
    de: {
      description:
        'Über 2.000 natürliche rote Sandsteinbögen – weltberühmt bei Astrofotografen, die die Milchstraße durch den Delicate Arch und die Windows Section ablichten.',
      highlights: [
        'Ikonischer Delicate Arch und Double Arch unter dem galaktischen Band',
        'Vorbildliche Umrüstung auf 100 % abgeschirmte Amber-Beleuchtung',
        'Trockene Höhenluft auf dem Colorado-Plateau',
      ],
      keyObservingSites: [
        'The Windows Section & Turret Arch',
        'Delicate Arch Viewpoint',
        'Garden of Eden',
        'Panorama Point',
      ],
    },
  },
  'ds-bryce-canyon': {
    en: {
      description:
        'Known as the "Home of the Night Sky," Bryce Canyon is legendary for its annual astronomy festival and 7,500+ naked-eye stars above red-rock hoodoo amphitheaters at 2,700 m.',
      highlights: [
        'Elevation between 2,400 and 2,700 meters above sea level',
        'Sculpted red hoodoo spires under an unmatched star dome',
        'Pioneer of public park astronomy programs since 1969',
      ],
      keyObservingSites: [
        'Inspiration Point',
        'Sunrise Point',
        'Rainbow Point (2,778 m)',
        'Paria View',
      ],
    },
    fr: {
      description:
        'Surnommé « le foyer du ciel nocturne », Bryce Canyon est légendaire pour son festival d’astronomie et ses plus de 7 500 étoiles visibles à l’œil nu au-dessus des cheminées de fée à 2 700 m.',
      highlights: [
        'Altitude comprise entre 2 400 et 2 700 mètres',
        'Paysage de hoodoos rouges sculptés sous une voûte stellaire unique',
        'Pionnier des programmes publics d’astronomie depuis 1969',
      ],
      keyObservingSites: [
        'Inspiration Point',
        'Sunrise Point',
        'Rainbow Point (2 778 m)',
        'Paria View',
      ],
    },
    pt: {
      description:
        'Conhecido como «a casa do céu noturno», Bryce Canyon é lendário pelo seu festival anual de astronomia e mais de 7.500 estrelas visíveis a olho nu sobre anfiteatros de hoodoos a 2.700 m.',
      highlights: [
        'Altitude entre 2.400 e 2.700 metros acima do nível do mar',
        'Paisagem de hoodoos vermelhos esculpidos sob uma abóbada estelar única',
        'Pioneiro em programas públicos de astronomia desde 1969',
      ],
      keyObservingSites: [
        'Inspiration Point',
        'Sunrise Point',
        'Rainbow Point (2.778 m)',
        'Paria View',
      ],
    },
    it: {
      description:
        'Noto come «la dimora del cielo notturno», Bryce Canyon è celebre per il festival annuale di astronomia e le oltre 7.500 stelle visibili a occhio nudo sopra gli anfiteatri di hoodoos a 2.700 m.',
      highlights: [
        'Altitudine compresa tra 2.400 e 2.700 metri sul livello del mare',
        'Pinnacoli rossi (hoodoos) sotto una volta stellata impareggiabile',
        'Pioniere dei programmi pubblici di astronomia dal 1969',
      ],
      keyObservingSites: [
        'Inspiration Point',
        'Sunrise Point',
        'Rainbow Point (2.778 m)',
        'Paria View',
      ],
    },
    de: {
      description:
        'Bekannt als „Zuhause des Nachthimmels“: Der Bryce Canyon fasziniert mit seinem Astronomie-Festival und über 7.500 sichtbaren Sternen über den roten Hoodoo-Türmen in 2.700 m Höhe.',
      highlights: [
        'Höhenlage zwischen 2.400 und 2.700 Metern',
        'Felsnadeln (Hoodoos) unter einem einzigartigen Sternenzelt',
        'Vorreiter öffentlicher Park-Astronomieprogramme seit 1969',
      ],
      keyObservingSites: [
        'Inspiration Point',
        'Sunrise Point',
        'Rainbow Point (2.778 m)',
        'Paria View',
      ],
    },
  },
  'ds-canyonlands': {
    en: {
      description:
        'Wild labyrinth of canyons carved by the Colorado and Green Rivers. From Island in the Sky’s Mesa Arch and The Needles, horizons stretch 160+ km in pure wilderness darkness.',
      highlights: [
        'Mesa Arch overlooking abyssal canyons toward the Milky Way',
        'Pure Bortle 1 skies across The Needles and The Maze districts',
        'Gold-Tier Dark Sky recognition for untouched horizons',
      ],
      keyObservingSites: [
        'Mesa Arch',
        'Grand View Point',
        'Green River Overlook',
        'Elephant Hill',
      ],
    },
    fr: {
      description:
        'Labyrinthe sauvage de canyons creusés par le Colorado et la Green River. Sur le plateau Island in the Sky, Mesa Arch et The Needles offrent plus de 160 km d’horizon sans lumière.',
      highlights: [
        'Mesa Arch avec vues vertigineuses face à la Voie lactée',
        'Ciels purs Bortle 1 dans les secteurs The Needles et The Maze',
        'Reconnaissance Dark Sky Niveau Or pour ses horizons vierges',
      ],
      keyObservingSites: [
        'Mesa Arch',
        'Grand View Point',
        'Green River Overlook',
        'Elephant Hill',
      ],
    },
    pt: {
      description:
        'Labirinto selvagem de desfiladeiros esculpidos pelos rios Colorado e Green. Em Island in the Sky, o arco Mesa Arch e The Needles oferecem horizontes de mais de 160 km de pura escuridão.',
      highlights: [
        'Mesa Arch com vistas abissais voltadas para a Via Láctea',
        'Céus de pureza Bortle 1 em The Needles e The Maze',
        'Reconhecimento Dark Sky Nível Ouro pelos horizontes virgens',
      ],
      keyObservingSites: [
        'Mesa Arch',
        'Grand View Point',
        'Green River Overlook',
        'Elephant Hill',
      ],
    },
    it: {
      description:
        'Labirinto selvaggio di canyon scavati dai fiumi Colorado e Green. Dall’altopiano Island in the Sky, Mesa Arch e The Needles offrono oltre 160 km di orizzonti incontaminati.',
      highlights: [
        'Mesa Arch con panorami abissali verso la Via Lattea',
        'Cieli purissimi Bortle 1 nei settori The Needles e The Maze',
        'Riconoscimento Dark Sky Livello Oro per orizzonti intatti',
      ],
      keyObservingSites: [
        'Mesa Arch',
        'Grand View Point',
        'Green River Overlook',
        'Elephant Hill',
      ],
    },
    de: {
      description:
        'Wildes Canyon-Labyrinth entlang von Colorado und Green River. Vom Mesa Arch auf dem Plateau Island in the Sky reichen völlig dunkle Horizonte über 160 Kilometer weit.',
      highlights: [
        'Mesa Arch mit Tiefblick unter dem Milchstraßenbogen',
        'Reiner Bortle-1-Himmel in The Needles und The Maze',
        'Gold-Tier-Auszeichnung für unberührte Horizonte',
      ],
      keyObservingSites: [
        'Mesa Arch',
        'Grand View Point',
        'Green River Overlook',
        'Elephant Hill',
      ],
    },
  },
  'ds-zion': {
    en: {
      description:
        'The fifth of Utah’s "Mighty 5" parks to achieve Dark Sky certification. Colossal Navajo sandstone monoliths such as The Watchman stand silhouetted beneath an unspoiled sky.',
      highlights: [
        'Completes Utah’s stellar network of 5 Dark Sky National Parks',
        'The Watchman monolith silhouetted against starry skies',
        'Protected stargazing along remote Kolob Canyons',
      ],
      keyObservingSites: [
        'Watchman Campground Amphitheater',
        'Kolob Canyons Viewpoint',
        'Lava Point Overlook (2,400 m)',
        'Pa’rus Trail',
      ],
    },
    fr: {
      description:
        'Le cinquième des « Mighty 5 » de l’Utah à obtenir la certification Dark Sky. Ses colossaux monolithes de grès Navajo, tel The Watchman, se découpent sous un ciel cristallin.',
      highlights: [
        'Complète le réseau des 5 parcs nationaux Dark Sky de l’Utah',
        'Monolithe The Watchman silhouetté sous la voûte étoilée',
        'Observation protégée dans les gorges de Kolob Canyons',
      ],
      keyObservingSites: [
        'Watchman Campground Amphitheater',
        'Kolob Canyons Viewpoint',
        'Lava Point Overlook (2 400 m)',
        'Pa’rus Trail',
      ],
    },
    pt: {
      description:
        'O quinto dos «Mighty 5» do Utah a conquistar a certificação Dark Sky. As suas falésias monolíticas de arenito Navajo, como The Watchman, recortam-se sob um céu estelar imaculado.',
      highlights: [
        'Completa a rede estelar dos 5 Parques Nacionais do Utah certificados',
        'Monólito The Watchman recortado contra constelações e satélites',
        'Observação estelar protegida em Kolob Canyons',
      ],
      keyObservingSites: [
        'Watchman Campground Amphitheater',
        'Kolob Canyons Viewpoint',
        'Lava Point Overlook (2.400 m)',
        'Pa’rus Trail',
      ],
    },
    it: {
      description:
        'Il quinto dei «Mighty 5» dello Utah a ottenere la certificazione Dark Sky. Le colossali pareti di arenaria Navajo, come The Watchman, svettano sotto un cielo stellato intatto.',
      highlights: [
        'Completa la rete dei 5 Parchi Nazionali Dark Sky dello Utah',
        'Monolite The Watchman stagliato contro costellazioni e Via Lattea',
        'Osservazione protetta nei Kolob Canyons',
      ],
      keyObservingSites: [
        'Watchman Campground Amphitheater',
        'Kolob Canyons Viewpoint',
        'Lava Point Overlook (2.400 m)',
        'Pa’rus Trail',
      ],
    },
    de: {
      description:
        'Als fünfter der „Mighty 5“ Nationalparks Utahs Dark-Sky-zertifiziert. Gewaltige rote Navajo-Sandsteinwände wie The Watchman ragen unter einem unberührten Sternenhimmel auf.',
      highlights: [
        'Vervollständigt Utahs Netzwerk aus 5 zertifizierten Nationalparks',
        'Monolith The Watchman vor Sternbildern und Milchstraße',
        'Geschützte Sternbeobachtung in den Kolob Canyons',
      ],
      keyObservingSites: [
        'Watchman Campground Amphitheater',
        'Kolob Canyons Viewpoint',
        'Lava Point Overlook (2.400 m)',
        'Pa’rus Trail',
      ],
    },
  },
  'ds-capitol-reef': {
    en: {
      description:
        'Guardian of the Waterpocket Fold, a nearly 160-km-long geologic monocline. White domes and Cathedral Valley monoliths sit under an exceptionally clear, unpolluted atmosphere.',
      highlights: [
        'Temples of the Sun and Moon monoliths in Cathedral Valley',
        'Crisp desert atmospheric transparency in central Utah',
        'Weekly ranger-led telescope viewing programs',
      ],
      keyObservingSites: [
        'Panorama Point & Goosenecks Overlook',
        'Cathedral Valley',
        'Fruita Campground Area',
        'Slickrock Divide',
      ],
    },
    fr: {
      description:
        'Gardien du Waterpocket Fold, immense pli géologique long de près de 160 km. Ses dômes blancs et les monolithes de Cathedral Valley profitent d’une atmosphère pure sans pollution lumineuse.',
      highlights: [
        'Monolithes des Temples du Soleil et de la Lune à Cathedral Valley',
        'Transparence désertique exceptionnelle au cœur de l’Utah',
        'Séances hebdomadaires aux télescopes avec les rangers',
      ],
      keyObservingSites: [
        'Panorama Point & Goosenecks Overlook',
        'Cathedral Valley',
        'Fruita Campground Area',
        'Slickrock Divide',
      ],
    },
    pt: {
      description:
        'Guardião do Waterpocket Fold, uma gigantesca dobra geológica de quase 160 km. Os seus domos brancos e os monólitos de Cathedral Valley gozam de céu sem poluição luminosa.',
      highlights: [
        'Monólitos do Templo do Sol e da Lua em Cathedral Valley',
        'Transparência atmosférica desértica no coração do Utah',
        'Programas semanais com telescópios conduzidos por guardas florestais',
      ],
      keyObservingSites: [
        'Panorama Point & Goosenecks Overlook',
        'Cathedral Valley',
        'Fruita Campground Area',
        'Slickrock Divide',
      ],
    },
    it: {
      description:
        'Custode del Waterpocket Fold, una gigantesca piega geologica lunga quasi 160 km. Le sue cupole bianche e i monoliti di Cathedral Valley godono di un’atmosfera priva di luce artificiale.',
      highlights: [
        'Monoliti del Tempio del Sole e della Luna a Cathedral Valley',
        'Trasparenza atmosferica desertica nel cuore dello Utah',
        'Programmi settimanali ai telescopi con i ranger',
      ],
      keyObservingSites: [
        'Panorama Point & Goosenecks Overlook',
        'Cathedral Valley',
        'Fruita Campground Area',
        'Slickrock Divide',
      ],
    },
    de: {
      description:
        'Hüter des fast 160 km langen Waterpocket Fold. Die weißen Sandsteinkuppeln und die Monolithen des Cathedral Valley stehen unter einer kristallklaren Wüstenatmosphäre.',
      highlights: [
        'Monolithen Temple of the Sun & Moon im Cathedral Valley',
        'Klare Wüstentransparenz im Herzen Utahs',
        'Wöchentliche Teleskopprogramme mit Park-Rangern',
      ],
      keyObservingSites: [
        'Panorama Point & Goosenecks Overlook',
        'Cathedral Valley',
        'Fruita Campground Area',
        'Slickrock Divide',
      ],
    },
  },
  'ds-joshua-tree': {
    en: {
      description:
        'Where the Mojave and Colorado Deserts meet. Famous for twisted Joshua trees (Yucca brevifolia) and rounded monzogranite boulders forming surreal silhouettes beneath the Milky Way.',
      highlights: [
        'Iconic Joshua tree silhouettes under meteor showers',
        'Annual Night Sky Festival featuring hundreds of telescopes',
        'Eastern Cottonwood sector offering sublime Bortle 2 darkness',
      ],
      keyObservingSites: [
        'Cottonwood Campground & Visitor Center',
        'Keys View (1,581 m)',
        'Hidden Valley',
        'Pinto Basin',
      ],
    },
    fr: {
      description:
        'À la confluence des déserts de Mojave et du Colorado. Célèbre pour ses arbres de Josué et ses chaos granitiques formant des silhouettes magiques sous la Voie lactée.',
      highlights: [
        'Silhouettes emblématiques d’arbres de Josué sous les pluies d’étoiles filantes',
        'Night Sky Festival annuel réunissant des centaines de télescopes',
        'Secteur est (Cottonwood) offrant une superbe obscurité Bortle 2',
      ],
      keyObservingSites: [
        'Cottonwood Campground & Visitor Center',
        'Keys View (1 581 m)',
        'Hidden Valley',
        'Pinto Basin',
      ],
    },
    pt: {
      description:
        'Onde convergem os desertos de Mojave e Colorado. Célebre pelas árvores de Josué e formações graníticas arredondadas que criam silhuetas mágicas sob a Via Láctea.',
      highlights: [
        'Silhuetas icónicas de árvores de Josué sob chuvas de meteoros',
        'Night Sky Festival anual com centenas de telescópios',
        'Setor este (Cottonwood) com escuridão sublime Bortle 2',
      ],
      keyObservingSites: [
        'Cottonwood Campground & Visitor Center',
        'Keys View (1.581 m)',
        'Hidden Valley',
        'Pinto Basin',
      ],
    },
    it: {
      description:
        'Dove confluiscono i deserti del Mojave e del Colorado. Celebre per gli alberi di Giosuè e le formazioni granitiche arrotondate che creano sagome surreali sotto la Via Lattea.',
      highlights: [
        'Sagome iconiche di alberi di Giosuè sotto gli sciami meteorici',
        'Night Sky Festival annuale con centinaia di telescopi',
        'Settore orientale (Cottonwood) con buio eccellente Bortle 2',
      ],
      keyObservingSites: [
        'Cottonwood Campground & Visitor Center',
        'Keys View (1.581 m)',
        'Hidden Valley',
        'Pinto Basin',
      ],
    },
    de: {
      description:
        'Treffpunkt von Mojave- und Colorado-Wüste, berühmt für bizarre Josuabäume und abgerundete Granitfelsen als Kulisse unter der Milchstraße.',
      highlights: [
        'Ikonische Josuabaum-Silhouetten bei Meteorströmen',
        'Jährliches Night Sky Festival mit Hunderten Teleskopen',
        'Östlicher Cottonwood-Sektor mit reiner Bortle-2-Dunkelheit',
      ],
      keyObservingSites: [
        'Cottonwood Campground & Visitor Center',
        'Keys View (1.581 m)',
        'Hidden Valley',
        'Pinto Basin',
      ],
    },
  },
  'ds-great-basin': {
    en: {
      description:
        'One of the remotest parks in the contiguous U.S. Crowned by Wheeler Peak (3,982 m) and 4,000-year-old bristlecone pines, and home to the famous Great Basin Star Train.',
      highlights: [
        'Among the darkest and clearest skies in the U.S. (SQM 21.98)',
        'Permanent research astronomical observatory inside the park',
        'Historic Star Train guided by National Park astronomers',
      ],
      keyObservingSites: [
        'Wheeler Peak Overlook (3,000 m)',
        'Great Basin Observatory',
        'Mather Overlook',
        'Baker Creek',
      ],
    },
    fr: {
      description:
        'L’un des parcs les plus isolés des États-Unis continentaux. Dominé par Wheeler Peak (3 982 m) et des pins Bristlecone millénaires, il accueille le célèbre Great Basin Star Train.',
      highlights: [
        'L’un des ciels les plus noirs et transparents des États-Unis (SQM 21,98)',
        'Observatoire de recherche permanent au sein du parc',
        'Train historique Star Train animé par les astronomes du parc',
      ],
      keyObservingSites: [
        'Wheeler Peak Overlook (3 000 m)',
        'Great Basin Observatory',
        'Mather Overlook',
        'Baker Creek',
      ],
    },
    pt: {
      description:
        'Um dos parques mais remotos dos EUA continentais. Coroado pelo Wheeler Peak (3.982 m) e pinheiros milenares bristlecone, acolhe o famoso Great Basin Star Train.',
      highlights: [
        'Um dos céus mais escuros e transparentes dos EUA (SQM 21,98)',
        'Observatório astronómico de investigação permanente no parque',
        'Comboio histórico Star Train guiado por astrónomos do parque',
      ],
      keyObservingSites: [
        'Wheeler Peak Overlook (3.000 m)',
        'Great Basin Observatory',
        'Mather Overlook',
        'Baker Creek',
      ],
    },
    it: {
      description:
        'Uno dei parchi più remoti degli Stati Uniti continentali, dominato dal Wheeler Peak (3.982 m) e da pini bristlecone millenari, celebre anche per il Great Basin Star Train.',
      highlights: [
        'Tra i cieli più bui e trasparenti degli USA (SQM 21,98)',
        'Osservatorio astronomico di ricerca permanente nel parco',
        'Storico treno Star Train guidato dagli astronomi del parco',
      ],
      keyObservingSites: [
        'Wheeler Peak Overlook (3.000 m)',
        'Great Basin Observatory',
        'Mather Overlook',
        'Baker Creek',
      ],
    },
    de: {
      description:
        'Einer der abgelegensten Nationalparks der USA am Wheeler Peak (3.982 m) mit 4.000 Jahre alten Grannenkiefern und dem legendären Great Basin Star Train.',
      highlights: [
        'Einer der dunkelsten und klarsten Himmel der USA (SQM 21,98)',
        'Festes Forschungsobservatorium direkt im Park',
        'Historischer „Star Train“ begleitet von Park-Astronomen',
      ],
      keyObservingSites: [
        'Wheeler Peak Overlook (3.000 m)',
        'Great Basin Observatory',
        'Mather Overlook',
        'Baker Creek',
      ],
    },
  },
  'ds-chaco-culture': {
    en: {
      description:
        'Ancient epicenter of Ancestral Puebloan archaeoastronomy (9th–12th centuries). Great houses like Pueblo Bonito and Casa Rinconada align precisely with solstices, equinoxes, and lunar standstills.',
      highlights: [
        'Millennial solar and lunar archaeoastronomical alignments',
        'World’s first National Historical Park certified by DarkSky',
        'On-site 25-inch public observatory dome for visitors',
      ],
      keyObservingSites: [
        'Chaco Observatory',
        'Pueblo Bonito Plaza',
        'Fajada Butte',
        'Gallo Campground',
      ],
    },
    fr: {
      description:
        'Épicentre millénaire de l’archéoastronomie pueblo (IXe–XIIe s.). Les grands ensembles de Pueblo Bonito et Casa Rinconada sont alignés sur les solstices, équinoxes et cycles lunaires.',
      highlights: [
        'Alignements archéoastronomiques solaires et lunaires millénaires',
        'Premier parc historique national certifié par DarkSky au monde',
        'Observatoire public équipé d’un télescope de 25 pouces',
      ],
      keyObservingSites: [
        'Chaco Observatory',
        'Pueblo Bonito Plaza',
        'Fajada Butte',
        'Gallo Campground',
      ],
    },
    pt: {
      description:
        'Epicentro milenar da arqueoastronomia ancestral pueblo (séculos IX–XII). Grandes edifícios como Pueblo Bonito e Casa Rinconada alinham-se com solstícios, equinócios e ciclos lunares.',
      highlights: [
        'Alinhamentos arqueoastronómicos solares e lunares milenares',
        'Primeiro Parque Histórico Nacional certificado pela DarkSky no mundo',
        'Observatório público próprio com telescópio de 25 polegadas',
      ],
      keyObservingSites: [
        'Chaco Observatory',
        'Pueblo Bonito Plaza',
        'Fajada Butte',
        'Gallo Campground',
      ],
    },
    it: {
      description:
        'Epicentro millenario dell’archeoastronomia ancestrale pueblo (IX–XII sec.). Complessi come Pueblo Bonito e Casa Rinconada sono allineati a solstizi, equinozi e cicli lunari.',
      highlights: [
        'Allineamenti archeoastronomici solari e lunari millenari',
        'Primo Parco Storico Nazionale certificato da DarkSky al mondo',
        'Osservatorio pubblico interno con telescopio da 25 pollici',
      ],
      keyObservingSites: [
        'Chaco Observatory',
        'Pueblo Bonito Plaza',
        'Fajada Butte',
        'Gallo Campground',
      ],
    },
    de: {
      description:
        'Jahrtausendealtes Zentrum der Archäoastronomie der Pueblo-Kultur (9.–12. Jh.). Bauwerke wie Pueblo Bonito und Casa Rinconada sind exakt auf Sonnenwenden, Äquinoktien und Mondzyklen ausgerichtet.',
      highlights: [
        'Jahrtausendealte Sonnen- und Mondausrichtungen',
        'Weltweit erster DarkSky-zertifizierter National Historical Park',
        'Parkeigenes öffentliches 25-Zoll-Observatorium',
      ],
      keyObservingSites: [
        'Chaco Observatory',
        'Pueblo Bonito Plaza',
        'Fajada Butte',
        'Gallo Campground',
      ],
    },
  },
  'ds-cosmic-campground': {
    en: {
      description:
        'North America’s first International Dark Sky Sanctuary (2016). Tucked inside Gila National Forest, 65 km from the nearest artificial light, offering four concrete telescope pads.',
      highlights: [
        'First Dark Sky Sanctuary certified in North America',
        'Zero light pollution within a radius exceeding 65 kilometers',
        'Dedicated concrete pads for telescopes and astrophotography rigs',
      ],
      keyObservingSites: [
        'Cosmic Observation Pads',
        'Gila Wilderness Overlook',
        'Saliz Pass',
      ],
    },
    fr: {
      description:
        'Premier Sanctuaire International de Ciel Étoilé d’Amérique du Nord (2016). Niché dans la forêt nationale de Gila, à 65 km de toute source lumineuse, avec 4 plateformes bétonnées.',
      highlights: [
        'Premier Sanctuaire Dark Sky certifié en Amérique du Nord',
        'Zéro pollution lumineuse dans un rayon de plus de 65 km',
        'Plateformes fixes pour télescopes et astrophotographie',
      ],
      keyObservingSites: [
        'Cosmic Observation Pads',
        'Gila Wilderness Overlook',
        'Saliz Pass',
      ],
    },
    pt: {
      description:
        'O primeiro Santuário Internacional de Céu Escuro da América do Norte (2016). Na Floresta Nacional de Gila, a 65 km da luz artificial mais próxima, dispõe de 4 plataformas para telescópios.',
      highlights: [
        'Primeiro Santuário Dark Sky certificado na América do Norte',
        'Zero poluição luminosa num raio superior a 65 quilómetros',
        'Plataformas fixas de betão para telescópios e astrofotografia',
      ],
      keyObservingSites: [
        'Cosmic Observation Pads',
        'Gila Wilderness Overlook',
        'Saliz Pass',
      ],
    },
    it: {
      description:
        'Il primo Santuario Internazionale di Cielo Buio del Nord America (2016). Nel cuore della Gila National Forest, a 65 km dalla più vicina fonte di luce, dotato di 4 piazzole per telescopi.',
      highlights: [
        'Primo Santuario Dark Sky certificato in Nord America',
        'Zero inquinamento luminoso nel raggio di oltre 65 chilometri',
        'Piattaforme fisse in cemento per telescopi e astrofotografia',
      ],
      keyObservingSites: [
        'Cosmic Observation Pads',
        'Gila Wilderness Overlook',
        'Saliz Pass',
      ],
    },
    de: {
      description:
        'Nordamerikas erstes International Dark Sky Sanctuary (2016) im Gila National Forest, 65 km von der nächsten Lichtquelle entfernt, mit vier betonierten Teleskopplattformen.',
      highlights: [
        'Erstes zertifiziertes Dark-Sky-Schutzgebiet (Sanctuary) Nordamerikas',
        'Keine Lichtverschmutzung im Umkreis von über 65 km',
        'Feste Betonplattformen für Teleskope und Astrofotografie',
      ],
      keyObservingSites: [
        'Cosmic Observation Pads',
        'Gila Wilderness Overlook',
        'Saliz Pass',
      ],
    },
  },
  'ds-massacre-rim': {
    en: {
      description:
        'One of Earth’s most isolated, untouched landscapes in northwest Nevada. Designated a Gold-Tier Dark Sky Sanctuary in 2019, measurements reach the physical limit of natural darkness (SQM 22.00).',
      highlights: [
        'Darkness readings at the natural physical limit (SQM 22.00)',
        'Wild volcanic tablelands and roadless desert canyons',
        'Milky Way starlight bright enough to cast crisp ground shadows',
      ],
      keyObservingSites: [
        'Massacre Rim Escarpment',
        'Long Valley Viewpoint',
        'Massacre Lake Basin',
      ],
    },
    fr: {
      description:
        'L’un des territoires les plus isolés de la planète, au nord-ouest du Nevada. Classé Sanctuaire Niveau Or en 2019, il atteint la limite physique d’obscurité naturelle (SQM 22,00).',
      highlights: [
        'Mesures d’obscurité à la limite physique naturelle (SQM 22,00)',
        'Plateaux volcaniques et canyons vierges sans routes asphaltées',
        'Voie lactée projetant des ombres nettes sur le sol',
      ],
      keyObservingSites: [
        'Massacre Rim Escarpment',
        'Long Valley Viewpoint',
        'Massacre Lake Basin',
      ],
    },
    pt: {
      description:
        'Um dos territórios mais isolados e virgens do planeta, no noroeste do Nevada. Designado Santuário Nível Ouro em 2019, atinge o limiar da escuridão natural perfeita (SQM 22,00).',
      highlights: [
        'Medições de escuridão no limite físico natural (SQM 22,00)',
        'Planaltos vulcânicos e desfiladeiros sem estradas asfaltadas',
        'Via Láctea capaz de projetar sombras nítidas no solo',
      ],
      keyObservingSites: [
        'Massacre Rim Escarpment',
        'Long Valley Viewpoint',
        'Massacre Lake Basin',
      ],
    },
    it: {
      description:
        'Uno dei territori più isolati e incontaminati del pianeta nel Nevada nordoccidentale. Santuario Livello Oro dal 2019, raggiunge la soglia fisica dell’oscurità naturale (SQM 22,00).',
      highlights: [
        'Misure di buio al limite fisico naturale (SQM 22,00)',
        'Altopiani vulcanici e canyon incontaminati senza strade asfaltate',
        'Via Lattea così nitida da proiettare ombre nette sul terreno',
      ],
      keyObservingSites: [
        'Massacre Rim Escarpment',
        'Long Valley Viewpoint',
        'Massacre Lake Basin',
      ],
    },
    de: {
      description:
        'Eines der abgelegensten Gebiete der Erde im Nordwesten Nevadas. Seit 2019 Gold-Tier Sanctuary mit Werten an der natürlichen physikalischen Dunkelheitsgrenze (SQM 22,00).',
      highlights: [
        'Dunkelheitsmessungen an der natürlichen Obergrenze (SQM 22,00)',
        'Unberührte Vulkanplateaus und unbefestigte Wüstenschluchten',
        'Milchstraße wirft deutlich erkennbare Schatten auf den Boden',
      ],
      keyObservingSites: [
        'Massacre Rim Escarpment',
        'Long Valley Viewpoint',
        'Massacre Lake Basin',
      ],
    },
  },
  'ds-cherry-springs': {
    en: {
      description:
        'The world’s second International Dark Sky Park and the East Coast’s premier astronomy temple. Atop a 700-meter plateau surrounded by Susquehannock State Forest with a 360° observing field.',
      highlights: [
        'Darkest and most celebrated stargazing hub on the U.S. East Coast',
        'Astronomy Observation Field equipped with AC power pedestals',
        'Gold-Tier recognition for natural night preservation',
      ],
      keyObservingSites: [
        'Astronomy Observation Field',
        'Night Sky Public Viewing Area',
        'Susquehannock Forest Vista',
      ],
    },
    fr: {
      description:
        'Deuxième Parc International de Ciel Étoilé au monde et haut lieu astronomique de la côte Est américaine, perché sur un plateau à 700 m au cœur de la forêt de Susquehannock.',
      highlights: [
        'Site d’observation le plus sombre et prisé de la côte Est américaine',
        'Champ d’observation doté de bornes électriques pour télescopes',
        'Reconnaissance Niveau Or pour la préservation de la nuit naturelle',
      ],
      keyObservingSites: [
        'Astronomy Observation Field',
        'Night Sky Public Viewing Area',
        'Susquehannock Forest Vista',
      ],
    },
    pt: {
      description:
        'O segundo Parque Internacional de Céu Escuro do mundo e o grande templo astronómico da Costa Leste dos EUA, num planalto a 700 m rodeado pela floresta de Susquehannock.',
      highlights: [
        'Local de observação mais escuro e concorrido da Costa Leste',
        'Campo de observação equipado com tomadas elétricas para telescópios',
        'Reconhecimento Nível Ouro pela conservação da noite natural',
      ],
      keyObservingSites: [
        'Astronomy Observation Field',
        'Night Sky Public Viewing Area',
        'Susquehannock Forest Vista',
      ],
    },
    it: {
      description:
        'Il secondo Parco Internazionale di Cielo Buio al mondo e il tempio dell’astronomia della East Coast USA, su un altopiano a 700 m circondato dalla foresta di Susquehannock.',
      highlights: [
        'Il luogo di osservazione più buio e frequentato della East Coast',
        'Campo osservativo attrezzato con colonnine elettriche per telescopi',
        'Riconoscimento Livello Oro per la tutela della notte naturale',
      ],
      keyObservingSites: [
        'Astronomy Observation Field',
        'Night Sky Public Viewing Area',
        'Susquehannock Forest Vista',
      ],
    },
    de: {
      description:
        'Der weltweit zweite Dark-Sky-Park und das Astronomiezentrum der US-Ostküste – auf einem 700 m hohen Plateau im Susquehannock Forest mit 360°-Beobachtungsfeld.',
      highlights: [
        'Dunkelster und beliebtester Beobachtungsplatz der US-Ostküste',
        'Astronomy Observation Field mit Stromanschlüssen für Teleskope',
        'Gold-Tier-Auszeichnung für natürlichen Nachtschutz',
      ],
      keyObservingSites: [
        'Astronomy Observation Field',
        'Night Sky Public Viewing Area',
        'Susquehannock Forest Vista',
      ],
    },
  },
  'ds-black-canyon': {
    en: {
      description:
        'Sheer Precambrian granite cliffs plunging 800 meters to the Gunnison River. Narrow vertical walls combined with 2,500-meter elevation foster dry, low-turbulence skies.',
      highlights: [
        'Ancient rock walls of the Painted Wall beneath bright stars',
        'High Rocky Mountain elevation with minimal atmospheric moisture',
        'Annual Black Canyon Astronomy Festival',
      ],
      keyObservingSites: [
        'Chasm View',
        'Dragon Point',
        'South Rim Campground Amphitheater',
        'North Rim Overlook',
      ],
    },
    fr: {
      description:
        'Falaises vertigineuses de granit précambrien plongeant de 800 m vers la rivière Gunnison. La profondeur du canyon et ses 2 500 m d’altitude offrent un ciel pur à faible turbulence.',
      highlights: [
        'Parois millénaires du Painted Wall sous la voûte étoilée',
        'Haute altitude dans les Rocheuses à très faible humidité',
        'Festival annuel Black Canyon Astronomy Festival',
      ],
      keyObservingSites: [
        'Chasm View',
        'Dragon Point',
        'South Rim Campground Amphitheater',
        'North Rim Overlook',
      ],
    },
    pt: {
      description:
        'Falésias verticais de granito pré-câmbrico que mergulham 800 metros até ao rio Gunnison. A profundidade do desfiladeiro e os 2.500 m de altitude criam um céu limpo de baixa turbulência.',
      highlights: [
        'Paredões rochosos do Painted Wall sob o céu estrelado',
        'Elevada altitude nas Montanhas Rochosas com baixa humidade',
        'Festival anual Black Canyon Astronomy Festival',
      ],
      keyObservingSites: [
        'Chasm View',
        'Dragon Point',
        'South Rim Campground Amphitheater',
        'North Rim Overlook',
      ],
    },
    it: {
      description:
        'Pareti verticali di granito precambriano che precipitano per 800 metri verso il fiume Gunnison. L’altitudine di 2.500 metri crea un cielo limpido con turbolenza minima.',
      highlights: [
        'Pareti rocciose del Painted Wall sotto un cielo stellato',
        'Alta quota sulle Montagne Rocciose con aria secca',
        'Festival annuale Black Canyon Astronomy Festival',
      ],
      keyObservingSites: [
        'Chasm View',
        'Dragon Point',
        'South Rim Campground Amphitheater',
        'North Rim Overlook',
      ],
    },
    de: {
      description:
        'Bis zu 800 Meter senkrecht abfallende Granitwände über dem Gunnison River. Die 2.500 m Höhenlage sorgt für trockene, ruhige Luft mit hervorragender Fernsicht.',
      highlights: [
        'Jahrtausendealte Felsen der Painted Wall unter dem Sternenhimmel',
        'Große Höhe in den Rockies mit geringer Luftfeuchtigkeit',
        'Jährliches Black Canyon Astronomy Festival',
      ],
      keyObservingSites: [
        'Chasm View',
        'Dragon Point',
        'South Rim Campground Amphitheater',
        'North Rim Overlook',
      ],
    },
  },
  'ds-mesa-verde': {
    en: {
      description:
        'UNESCO World Heritage Site safeguarding extraordinary Ancestral Puebloan cliff dwellings. Protects over 5,000 archaeological sites beneath a pristine southwestern night sky.',
      highlights: [
        'Cliff Palace alcoves beneath an ancient Milky Way',
        'Deep cultural sky traditions of 26 associated Native tribes',
        'Sweeping horizons across the American Southwest Four Corners',
      ],
      keyObservingSites: [
        'Morefield Campground Amphitheater',
        'Mancos Valley Overlook',
        'Montezuma Valley Overlook',
        'Park Point (2,613 m)',
      ],
    },
    fr: {
      description:
        'Patrimoine mondial de l’UNESCO abritant d’étonnants villages troglodytes pueblos. Plus de 5 000 sites archéologiques y sont préservés sous un ciel nocturne d’une grande pureté.',
      highlights: [
        'Habitations troglodytes de Cliff Palace sous une Voie lactée séculaire',
        'Lien culturel profond des 26 tribus amérindiennes associées au cosmos',
        'Horizons infinis sur la région des Four Corners',
      ],
      keyObservingSites: [
        'Morefield Campground Amphitheater',
        'Mancos Valley Overlook',
        'Montezuma Valley Overlook',
        'Park Point (2 613 m)',
      ],
    },
    pt: {
      description:
        'Património Mundial da UNESCO e guardião das habitações escavadas nas falésias pelos ancestrais pueblo. Protege mais de 5.000 sítios arqueológicos sob um céu noturno prístino.',
      highlights: [
        'Habitações rupestres de Cliff Palace sob a Via Láctea',
        'Ligação cultural profunda de 26 tribos nativas com o cosmos',
        'Horizontes infinitos sobre a região de Four Corners',
      ],
      keyObservingSites: [
        'Morefield Campground Amphitheater',
        'Mancos Valley Overlook',
        'Montezuma Valley Overlook',
        'Park Point (2.613 m)',
      ],
    },
    it: {
      description:
        'Patrimonio UNESCO che custodisce gli straordinari villaggi rupestri degli antichi Pueblo. Tutela oltre 5.000 siti archeologici sotto un cielo notturno incontaminato.',
      highlights: [
        'Abitazioni rupestri di Cliff Palace sotto una Via Lattea millenaria',
        'Profondo legame culturale di 26 tribù native con il cosmo',
        'Orizzonti infiniti sulla regione dei Four Corners',
      ],
      keyObservingSites: [
        'Morefield Campground Amphitheater',
        'Mancos Valley Overlook',
        'Montezuma Valley Overlook',
        'Park Point (2.613 m)',
      ],
    },
    de: {
      description:
        'UNESCO-Welterbe mit den berühmten Felsenwohnungen der Pueblo-Vorfahren. Über 5.000 archäologische Stätten liegen hier unter einem unberührten Nachthimmel.',
      highlights: [
        'Felsenstadt Cliff Palace unter der Milchstraße',
        'Tiefe kosmische Traditionen von 26 indigenen Stämmen',
        'Weite Horizonte über die Four-Corners-Region',
      ],
      keyObservingSites: [
        'Morefield Campground Amphitheater',
        'Mancos Valley Overlook',
        'Montezuma Valley Overlook',
        'Park Point (2.613 m)',
      ],
    },
  },
  'ds-voyageurs': {
    en: {
      description:
        'Boreal water-based national park bordering Canada. Famous for white-pine islands, boat-access glacial lakes, and prime northern latitude for Aurora Borealis reflections.',
      highlights: [
        'Frequent Northern Lights displays during colder months',
        'Starlight mirrored across calm Rainy Lake and Kabetogama waters',
        'Remote island camping under pitch-black Bortle 1 skies',
      ],
      keyObservingSites: [
        'Rainy Lake Visitor Center',
        'Ash River Visitor Center',
        'Meadowood Day Use Area',
        'Kabetogama Lake',
      ],
    },
    fr: {
      description:
        'Parc lacustre boréal frontalier du Canada, célèbre pour ses îles de pins blancs, ses lacs glaciaires accessibles par bateau et ses aurores boréales reflétées sur l’eau.',
      highlights: [
        'Aurores boréales fréquentes durant la saison froide',
        'Reflets stellaires sur les eaux calmes des lacs Rainy et Kabetogama',
        'Camping sur des îles reculées sous une obscurité Bortle 1 absolue',
      ],
      keyObservingSites: [
        'Rainy Lake Visitor Center',
        'Ash River Visitor Center',
        'Meadowood Day Use Area',
        'Kabetogama Lake',
      ],
    },
    pt: {
      description:
        'Parque aquático boreal na fronteira com o Canadá. Famoso pelas ilhas de pinheiros-brancos, lagos glaciares acessíveis de barco e auroras boreais refletidas na água.',
      highlights: [
        'Avistamentos frequentes de auroras boreais na época fria',
        'Reflexos estelares nas águas calmas dos lagos Rainy e Kabetogama',
        'Campismo em ilhas remotas sob escuridão absoluta Bortle 1',
      ],
      keyObservingSites: [
        'Rainy Lake Visitor Center',
        'Ash River Visitor Center',
        'Meadowood Day Use Area',
        'Kabetogama Lake',
      ],
    },
    it: {
      description:
        'Parco lacustre boreale al confine con il Canada. Celebre per le isole di pini bianchi, i laghi glaciali raggiungibili in barca e l’aurora boreale riflessa sull’acqua.',
      highlights: [
        'Frequenti avvistamenti di aurore boreali nella stagione fredda',
        'Riflessi stellari sulle acque calme dei laghi Rainy e Kabetogama',
        'Campeggio su isole remote sotto un buio assoluto Bortle 1',
      ],
      keyObservingSites: [
        'Rainy Lake Visitor Center',
        'Ash River Visitor Center',
        'Meadowood Day Use Area',
        'Kabetogama Lake',
      ],
    },
    de: {
      description:
        'Borealer Wasser-Nationalpark an der kanadischen Grenze mit Kieferninseln, Gletscherseen und idealer Nordlage für sich spiegelnde Polarlichter.',
      highlights: [
        'Häufige Polarlichtsichtungen in den kühleren Monaten',
        'Sternenspiegelungen auf dem ruhigen Rainy Lake und Kabetogama Lake',
        'Inselcamping unter tiefschwarzem Bortle-1-Himmel',
      ],
      keyObservingSites: [
        'Rainy Lake Visitor Center',
        'Ash River Visitor Center',
        'Meadowood Day Use Area',
        'Kabetogama Lake',
      ],
    },
  },
  'ds-boundary-waters': {
    en: {
      description:
        'The world’s largest Dark Sky Sanctuary (4,400 km²). Over 1,100 interconnected glacial lakes with no roads or motors—traveled solely by canoe under pristine northern skies and auroras.',
      highlights: [
        'Largest certified Dark Sky Sanctuary on the planet',
        'Canoe-only wilderness completely free of noise or light pollution',
        'Premier North American theater for watching the Northern Lights',
      ],
      keyObservingSites: [
        'Gunflint Trail Outposts',
        'Basswood Lake',
        'Sawbill Canoe Access',
        'Echo Trail Overlooks',
      ],
    },
    fr: {
      description:
        'Le plus grand Sanctuaire de Cielo Étoilé du monde (4 400 km²). Plus de 1 100 lacs glaciaires sans routes ni moteurs, parcourus uniquement en canoë sous aurores boréales et ciel pur.',
      highlights: [
        'Plus grand Sanctuaire Dark Sky certifié de la planète',
        'Accès exclusif en canoë sans aucune pollution sonore ni lumineuse',
        'Théâtre boréal d’excellence pour observer les aurores en Amérique du Nord',
      ],
      keyObservingSites: [
        'Gunflint Trail Outposts',
        'Basswood Lake',
        'Sawbill Canoe Access',
        'Echo Trail Overlooks',
      ],
    },
    pt: {
      description:
        'O maior Santuário de Céu Escuro do mundo (4.400 km²). Mais de 1.100 lagos glaciares interligados sem estradas nem motores, percorridos de canoa sob céus nórdicos e auroras boreais.',
      highlights: [
        'Maior Santuário Dark Sky certificado do planeta',
        'Acesso exclusivo em canoa sem poluição sonora ou luminosa',
        'Palco boreal de excelência para observar auroras na América do Norte',
      ],
      keyObservingSites: [
        'Gunflint Trail Outposts',
        'Basswood Lake',
        'Sawbill Canoe Access',
        'Echo Trail Overlooks',
      ],
    },
    it: {
      description:
        'Il più grande Santuario di Cielo Buio al mondo (4.400 km²). Oltre 1.100 laghi glaciali senza strade né motori, navigabili solo in canoa sotto cieli boreali e aurore.',
      highlights: [
        'Il maggiore Santuario Dark Sky certificato del pianeta',
        'Accesso esclusivo in canoa senza inquinamento acustico né luminoso',
        'Palcoscenico privilegiato per osservare l’aurora boreale in Nord America',
      ],
      keyObservingSites: [
        'Gunflint Trail Outposts',
        'Basswood Lake',
        'Sawbill Canoe Access',
        'Echo Trail Overlooks',
      ],
    },
    de: {
      description:
        'Das größte Dark-Sky-Schutzgebiet der Welt (4.400 km²): über 1.100 Gletscherseen ohne Straßen und Motoren, nur per Kanu erreichbar unter reinen Polarlicht-Nächten.',
      highlights: [
        'Größtes zertifiziertes Dark Sky Sanctuary der Erde',
        'Reines Kanugebiet ohne Lärm- oder Lichtverschmutzung',
        'Erstklassige Bühne für Nordlichter in Nordamerika',
      ],
      keyObservingSites: [
        'Gunflint Trail Outposts',
        'Basswood Lake',
        'Sawbill Canoe Access',
        'Echo Trail Overlooks',
      ],
    },
  },
  'ds-waterton-glacier': {
    en: {
      description:
        'The world’s first cross-border International Dark Sky Park, uniting Glacier National Park (Montana, USA) and Waterton Lakes National Park (Alberta, Canada) across the Rockies.',
      highlights: [
        'World’s first transboundary Dark Sky Park (USA & Canada)',
        'Towering glacial peaks and the iconic Going-to-the-Sun Road',
        'Stargazing reflections over Lake McDonald and Saint Mary Lake',
      ],
      keyObservingSites: [
        'Lake McDonald Lodge Foreshore',
        'Apgar Lookout',
        'Logan Pass (2,026 m)',
        'Waterton Cameron Bay',
      ],
    },
    fr: {
      description:
        'Premier Parc International de Ciel Étoilé transfrontalier au monde, unissant Glacier National Park (Montana) et Waterton Lakes National Park (Alberta) à travers les Rocheuses.',
      highlights: [
        'Premier Parc transfrontalier Dark Sky de l’histoire (États-Unis / Canada)',
        'Sommets glaciaires majestueux et route Going-to-the-Sun',
        'Observation stellaire sur les lacs McDonald et Saint Mary',
      ],
      keyObservingSites: [
        'Lake McDonald Lodge Foreshore',
        'Apgar Lookout',
        'Logan Pass (2 026 m)',
        'Waterton Cameron Bay',
      ],
    },
    pt: {
      description:
        'O primeiro Parque Internacional de Céu Escuro transfronteiriço do mundo, unindo Glacier National Park (Montana) e Waterton Lakes National Park (Alberta) nas Montanhas Rochosas.',
      highlights: [
        'Primeiro Parque Transfronteiriço Dark Sky da história (EUA e Canadá)',
        'Cumes glaciares imponentes e a icónica Going-to-the-Sun Road',
        'Observação estelar sobre os lagos McDonald e Saint Mary',
      ],
      keyObservingSites: [
        'Lake McDonald Lodge Foreshore',
        'Apgar Lookout',
        'Logan Pass (2.026 m)',
        'Waterton Cameron Bay',
      ],
    },
    it: {
      description:
        'Il primo Parco Internazionale di Cielo Buio transfrontaliero al mondo, tra il Glacier National Park (Montana) e il Waterton Lakes National Park (Alberta) sulle Montagne Rocciose.',
      highlights: [
        'Primo Parco Transfrontaliero Dark Sky della storia (USA e Canada)',
        'Vette glaciali imponenti e la celebre Going-to-the-Sun Road',
        'Osservazione stellata sui laghi McDonald e Saint Mary',
      ],
      keyObservingSites: [
        'Lake McDonald Lodge Foreshore',
        'Apgar Lookout',
        'Logan Pass (2.026 m)',
        'Waterton Cameron Bay',
      ],
    },
    de: {
      description:
        'Der weltweit erste grenzüberschreitende Dark-Sky-Park zwischen dem Glacier National Park (Montana) und dem Waterton Lakes National Park (Alberta) in den Rocky Mountains.',
      highlights: [
        'Erster grenzüberschreitender Dark-Sky-Park der Geschichte (USA & Kanada)',
        'Mächtige Gletschergipfel und die Going-to-the-Sun Road',
        'Sternenbeobachtung am Lake McDonald und Saint Mary Lake',
      ],
      keyObservingSites: [
        'Lake McDonald Lodge Foreshore',
        'Apgar Lookout',
        'Logan Pass (2.026 m)',
        'Waterton Cameron Bay',
      ],
    },
  },
  'ds-mammoth-cave': {
    en: {
      description:
        'Home to the longest known cave system on Earth (over 680 km mapped). The park completed a comprehensive surface dark-sky lighting plan benefiting cave bats and nocturnal wildlife.',
      highlights: [
        'Combines subterranean wonders with a protected starry canopy',
        'Vital night-habitat protection for endangered cave bats',
        'Ranger-led astronomy workshops and night walks',
      ],
      keyObservingSites: [
        'Campground Amphitheater',
        'Cedar Sink Trailhead',
        'Maple Springs Day Use Area',
      ],
    },
    fr: {
      description:
        'Abrite le plus long réseau de grottes connu sur Terre (plus de 680 km explorés). Le parc protège l’obscurité en surface au bénéfice des chauves-souris cavernicoles et de la faune nocturne.',
      highlights: [
        'Alliance de merveilles souterraines et d’une voûte étoilée protégée',
        'Conservation essentielle pour les chauves-souris menacées',
        'Ateliers et balades nocturnes encadrés par les rangers',
      ],
      keyObservingSites: [
        'Campground Amphitheater',
        'Cedar Sink Trailhead',
        'Maple Springs Day Use Area',
      ],
    },
    pt: {
      description:
        'Casa do maior sistema de cavernas conhecido do planeta (mais de 680 km explorados). O parque protege a escuridão exterior para beneficiar morcegos e fauna noturna.',
      highlights: [
        'União de maravilhas subterrâneas com uma cúpula estelar protegida',
        'Conservação crucial para morcegos cavernícolas ameaçados',
        'Workshops e passeios noturnos guiados por guardas do parque',
      ],
      keyObservingSites: [
        'Campground Amphitheater',
        'Cedar Sink Trailhead',
        'Maple Springs Day Use Area',
      ],
    },
    it: {
      description:
        'Ospita il sistema di grotte più lungo conosciuto sulla Terra (oltre 680 km esplorati). Il parco tutela l’oscurità esterna a favore dei pipistrelli e della fauna notturna.',
      highlights: [
        'Unisce meraviglie sotterranee e volta celeste protetta',
        'Tutela cruciale per i pipistrelli cavernicoli minacciati',
        'Laboratori e passeggiate notturne guidate con i ranger',
      ],
      keyObservingSites: [
        'Campground Amphitheater',
        'Cedar Sink Trailhead',
        'Maple Springs Day Use Area',
      ],
    },
    de: {
      description:
        'Beherbergt das längste bekannte Höhlensystem der Erde (über 680 km). Ein strenger Lichtschutzplan über Tage schützt bedrohte Fledermäuse und Nachtlebewesen.',
      highlights: [
        'Verbindung unterirdischer Höhlenwunder mit geschütztem Sternenhimmel',
        'Wichtiger Schutz für gefährdete Höhlenfledermäuse',
        'Astronomie-Workshops und Nachtwanderungen mit Rangern',
      ],
      keyObservingSites: [
        'Campground Amphitheater',
        'Cedar Sink Trailhead',
        'Maple Springs Day Use Area',
      ],
    },
  },
  'ds-flagstaff': {
    en: {
      description:
        'The world’s FIRST International Dark Sky Community (2001). Birthplace of modern dark-sky preservation above 2,100 m and home to Lowell Observatory, where Pluto was discovered in 1930.',
      highlights: [
        'World’s first Dark Sky Community in history (designated 2001)',
        'Home to Lowell Observatory and the 24-inch Clark telescope',
        'Global pioneer in outdoor lighting ordinances since 1958',
      ],
      keyObservingSites: [
        'Lowell Observatory (Mars Hill)',
        'Buffalo Park',
        'Fort Tuthill County Park',
        'San Francisco Peaks Vista',
      ],
    },
    fr: {
      description:
        'La PREMIÈRE Communauté Internationale de Ciel Étoilé désignée au monde (2001). À plus de 2 100 m d’altitude, elle abrite l’observatoire Lowell où Pluton fut découverte en 1930.',
      highlights: [
        'Première Dark Sky Community de l’histoire mondiale (2001)',
        'Siège de l’observatoire Lowell et du réfracteur Clark de 24 pouces',
        'Pionnière mondiale des arrêtés d’éclairage dès 1958',
      ],
      keyObservingSites: [
        'Lowell Observatory (Mars Hill)',
        'Buffalo Park',
        'Fort Tuthill County Park',
        'San Francisco Peaks Vista',
      ],
    },
    pt: {
      description:
        'A PRIMEIRA Comunidade Internacional de Céu Escuro designada na história (2001). A mais de 2.100 m, acolhe o Observatório Lowell onde Plutão foi descoberto em 1930.',
      highlights: [
        'Primeira Dark Sky Community da história mundial (2001)',
        'Sede do Observatório Lowell e do telescópio Clark de 24 polegadas',
        'Pioneira mundial em regulamentos de iluminação desde 1958',
      ],
      keyObservingSites: [
        'Lowell Observatory (Mars Hill)',
        'Buffalo Park',
        'Fort Tuthill County Park',
        'San Francisco Peaks Vista',
      ],
    },
    it: {
      description:
        'La PRIMA Comunità Internazionale di Cielo Buio designata nella storia (2001). A oltre 2.100 m, ospita l’Osservatorio Lowell dove fu scoperto Plutone nel 1930.',
      highlights: [
        'La prima Dark Sky Community al mondo (designata nel 2001)',
        'Sede dell’Osservatorio Lowell e del telescopio Clark da 24 pollici',
        'Pioniera mondiale nelle ordinanze sull’illuminazione dal 1958',
      ],
      keyObservingSites: [
        'Lowell Observatory (Mars Hill)',
        'Buffalo Park',
        'Fort Tuthill County Park',
        'San Francisco Peaks Vista',
      ],
    },
    de: {
      description:
        'Die weltweit ERSTE International Dark Sky Community (2001). Auf über 2.100 m gelegen, beherbergt sie das Lowell Observatory, an dem 1930 Pluto entdeckt wurde.',
      highlights: [
        'Weltweit erste Dark Sky Community der Geschichte (2001)',
        'Standort des Lowell Observatory und des 24-Zoll-Clark-Teleskops',
        'Weltweiter Pionier für Lichtschutzverordnungen seit 1958',
      ],
      keyObservingSites: [
        'Lowell Observatory (Mars Hill)',
        'Buffalo Park',
        'Fort Tuthill County Park',
        'San Francisco Peaks Vista',
      ],
    },
  },
  'ds-sedona': {
    en: {
      description:
        'World-famous for towering red-sandstone monoliths. Sedona enforces strict full-cutoff outdoor lighting codes to preserve its dramatic desert starscape.',
      highlights: [
        'Red rock spires of Cathedral Rock and Bell Rock under the Milky Way',
        'Certified Dark Sky Community with 100% shielded lighting',
        'Outdoor astrotourism tours and desert night-sky experiences',
      ],
      keyObservingSites: [
        'Bell Rock Vista',
        'Cathedral Rock Trailhead',
        'Sedona Cultural Park',
        'Two Trees Viewing Area',
      ],
    },
    fr: {
      description:
        'Célèbre dans le monde entier pour ses cathédrales de grès rouge, la ville de Sedona applique une réglementation stricte d’éclairage plein défilement pour protéger ses nuits étoilées.',
      highlights: [
        'Monolithes rouges de Cathedral Rock et Bell Rock sous la Voie lactée',
        'Communauté certifiée avec éclairage 100 % tamisé et dirigé vers le bas',
        'Circuits d’astrotourisme et contemplation stellaire en plein air',
      ],
      keyObservingSites: [
        'Bell Rock Vista',
        'Cathedral Rock Trailhead',
        'Sedona Cultural Park',
        'Two Trees Viewing Area',
      ],
    },
    pt: {
      description:
        'Mundialmente famosa pelas catedrais de arenito vermelho. Sedona adotou normas rigorosas de iluminação de corte total para proteger o seu horizonte estelar.',
      highlights: [
        'Monólitos vermelhos de Cathedral Rock e Bell Rock sob a Via Láctea',
        'Comunidade certificada Dark Sky com iluminação 100% atenuada',
        'Passeios de astroturismo e contemplação astronómica ao ar livre',
      ],
      keyObservingSites: [
        'Bell Rock Vista',
        'Cathedral Rock Trailhead',
        'Sedona Cultural Park',
        'Two Trees Viewing Area',
      ],
    },
    it: {
      description:
        'Celebre nel mondo per le monumentali guglie di arenaria rossa, Sedona adotta rigide norme sull’illuminazione a taglio totale per tutelare il proprio orizzonte stellato.',
      highlights: [
        'Monoliti rossi di Cathedral Rock e Bell Rock sotto la Via Lattea',
        'Comunità certificata Dark Sky con illuminazione completamente schermata',
        'Tour di astroturismo e meditazione sotto le stelle',
      ],
      keyObservingSites: [
        'Bell Rock Vista',
        'Cathedral Rock Trailhead',
        'Sedona Cultural Park',
        'Two Trees Viewing Area',
      ],
    },
    de: {
      description:
        'Weltberühmt für rote Sandsteinmonolithen. Sedona schützt seinen Wüstensternenhimmel mit strengen voll abgeschirmten Beleuchtungsvorschriften.',
      highlights: [
        'Rote Felsen von Cathedral Rock und Bell Rock unter der Milchstraße',
        'Zertifizierte Dark Sky Community mit 100 % gedimmter Beleuchtung',
        'Astrotourismus-Touren unter freiem Wüstenhimmel',
      ],
      keyObservingSites: [
        'Bell Rock Vista',
        'Cathedral Rock Trailhead',
        'Sedona Cultural Park',
        'Two Trees Viewing Area',
      ],
    },
  },
  'ds-borrego-springs': {
    en: {
      description:
        'California’s first Dark Sky Community (2009). Completely surrounded by vast Anza-Borrego Desert State Park (2,400 km²), uniquely buffered from Southern California coastal city glow.',
      highlights: [
        'First Dark Sky Community in California (designated 2009)',
        'Giant metal desert sculptures by Ricardo Breceda beneath the stars',
        '100% encircled by protected Anza-Borrego Desert State Park',
      ],
      keyObservingSites: [
        'Galleta Meadows Metal Sculptures',
        'Font’s Point Overlook',
        'Christmas Circle Community Park',
        'Culp Valley Primitive Camp',
      ],
    },
    fr: {
      description:
        'Première Communauté Dark Sky de Californie (2009). Entièrement entourée par l’immense parc désertique d’Anza-Borrego (2 400 km²), isolée des lueurs de la côte californienne.',
      highlights: [
        'Première Dark Sky Community de Californie (2009)',
        'Sculptures métalliques géantes de Ricardo Breceda sous les étoiles',
        'Entourée à 100 % par le parc d’État d’Anza-Borrego',
      ],
      keyObservingSites: [
        'Galleta Meadows Metal Sculptures',
        'Font’s Point Overlook',
        'Christmas Circle Community Park',
        'Culp Valley Primitive Camp',
      ],
    },
    pt: {
      description:
        'Primeira Comunidade Dark Sky da Califórnia (2009). Totalmente rodeada pelo imenso Parque Estadual do Deserto de Anza-Borrego (2.400 km²), protegida das luzes da costa.',
      highlights: [
        'Primeira Dark Sky Community da Califórnia (2009)',
        'Esculturas metálicas gigantes de Ricardo Breceda sob o céu noturno',
        'Rodeada a 100% pelo Parque Estadual Anza-Borrego',
      ],
      keyObservingSites: [
        'Galleta Meadows Metal Sculptures',
        'Font’s Point Overlook',
        'Christmas Circle Community Park',
        'Culp Valley Primitive Camp',
      ],
    },
    it: {
      description:
        'Prima Comunità Dark Sky della California (2009). Completamente circondata dall’immenso Anza-Borrego Desert State Park (2.400 km²), schermata dalle luci costiere.',
      highlights: [
        'Prima Dark Sky Community della California (2009)',
        'Sculture metalliche giganti di Ricardo Breceda sotto le stelle',
        'Circondata al 100% dal Parco Statale Anza-Borrego',
      ],
      keyObservingSites: [
        'Galleta Meadows Metal Sculptures',
        'Font’s Point Overlook',
        'Christmas Circle Community Park',
        'Culp Valley Primitive Camp',
      ],
    },
    de: {
      description:
        'Kaliforniens erste Dark Sky Community (2009), vollständig umschlossen vom 2.400 km² großen Anza-Borrego Desert State Park und bestens vom Licht der Küste abgeschirmt.',
      highlights: [
        'Erste Dark Sky Community Kaliforniens (2009)',
        'Riesige Metallskulpturen von Ricardo Breceda unter dem Nachthimmel',
        'Komplett umgeben vom Anza-Borrego Desert State Park',
      ],
      keyObservingSites: [
        'Galleta Meadows Metal Sculptures',
        'Font’s Point Overlook',
        'Christmas Circle Community Park',
        'Culp Valley Primitive Camp',
      ],
    },
  },
  'ds-badlands': {
    en: {
      description:
        'A labyrinth of geologic spires, layered clay canyons, and mixed-grass prairie. Night skies reveal over 7,500 naked-eye stars and a Milky Way faint enough to cast ground shadows.',
      highlights: [
        'Sculpted clay pinnacles beneath a dazzling Milky Way',
        'Annual Badlands Astronomy Festival at Cedar Pass',
        'Virtually zero artificial light interference for hundreds of miles',
      ],
      keyObservingSites: [
        'Cedar Pass Amphitheater',
        'Pinnacles Overlook',
        'Big Foot Pass',
        'Hay Butte Overlook',
      ],
    },
    fr: {
      description:
        'Labyrinthe de flèches géologiques, canyons d’argile stratifiée et prairies mixtes où plus de 7 500 étoiles et une Voie lactée éclatante brillent sans aucune gêne lumineuse.',
      highlights: [
        'Pinacles d’argile sculptés sous une Voie lactée éblouissante',
        'Festival annuel Badlands Astronomy Festival à Cedar Pass',
        'Ciels quasi exempts d’interférences sur des centaines de kilomètres',
      ],
      keyObservingSites: [
        'Cedar Pass Amphitheater',
        'Pinnacles Overlook',
        'Big Foot Pass',
        'Hay Butte Overlook',
      ],
    },
    pt: {
      description:
        'Labirinto de agulhas geológicas, desfiladeiros de argila estratificada e pradarias. Os céus noturnos revelam mais de 7.500 estrelas e uma Via Láctea que projeta sombras ténues.',
      highlights: [
        'Pináculos de argila esculpidos sob uma Via Láctea deslumbrante',
        'Festival anual Badlands Astronomy Festival em Cedar Pass',
        'Céus quase sem interferência luminosa ao longo de centenas de km',
      ],
      keyObservingSites: [
        'Cedar Pass Amphitheater',
        'Pinnacles Overlook',
        'Big Foot Pass',
        'Hay Butte Overlook',
      ],
    },
    it: {
      description:
        'Labirinto di guglie geologiche, canyon argillosi stratificati e praterie. I cieli notturni rivelano oltre 7.500 stelle e una Via Lattea capace di proiettare ombre sul terreno.',
      highlights: [
        'Pinnacoli d’argilla scolpiti sotto una Via Lattea abbagliante',
        'Festival annuale Badlands Astronomy Festival a Cedar Pass',
        'Cieli quasi privi di interferenze luminose per centinaia di km',
      ],
      keyObservingSites: [
        'Cedar Pass Amphitheater',
        'Pinnacles Overlook',
        'Big Foot Pass',
        'Hay Butte Overlook',
      ],
    },
    de: {
      description:
        'Ein Labyrinth aus erodierten Tonschluchten und Prärie, unter dessen Himmel über 7.500 sichtbare Sterne leuchten und die Milchstraße schwache Schatten wirft.',
      highlights: [
        'Erodierte Felszinnen unter einer leuchtenden Milchstraße',
        'Jährliches Badlands Astronomy Festival am Cedar Pass',
        'Nahezu lichtfreie Weite über Hunderte Kilometer',
      ],
      keyObservingSites: [
        'Cedar Pass Amphitheater',
        'Pinnacles Overlook',
        'Big Foot Pass',
        'Hay Butte Overlook',
      ],
    },
  },
};
