export interface DarkSkyZone {
  id: string;
  name: string;
  category: 'International Dark Sky Sanctuary' | 'International Dark Sky Park' | 'International Dark Sky Reserve' | 'Urban Night Sky Place' | 'Dark Sky Community';
  categoryLabel: string;
  country: string;
  continent: 'Europa' | 'América del Norte' | 'América del Sur' | 'África' | 'Asia' | 'Oceanía';
  region: string;
  bortleClass: number; // 1-3
  sqm: number;
  designationYear: number;
  areaKm2?: number;
  latitude: number;
  longitude: number;
  description: string;
  highlights: string[];
  keyObservingSites: string[];
  bestSeason: string;
  officialUrl?: string;
  imageUrl: string;
  featured?: boolean;
}

export const DARKSKY_ZONES: DarkSkyZone[] = [
  {
    "id": "ds-aiguamolls",
    "name": "Parque Natural dels Aiguamolls de l'Empordà",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "España",
    "continent": "Europa",
    "region": "Girona (Cataluña)",
    "bortleClass": 3,
    "sqm": 21.65,
    "designationYear": 2022,
    "areaKm2": 48,
    "latitude": 42.2289,
    "longitude": 3.1072,
    "description": "Humedal de renombre mundial reconocido por DarkSky International por su estricto plan de reducción y apantallamiento de iluminación costera, preservando tanto la biodiversidad de aves migratorias como el cielo nocturno.",
    "highlights": [
      "Primer Parque de Cielo Oscuro certificado en Cataluña",
      "Refugio ornitológico con más de 300 especies de aves nocturnas",
      "Ordenanza pionera de protección contra el resplandor de la Costa Brava"
    ],
    "keyObservingSites": [
      "Mirador del Cortalet (Observatorio Central)",
      "Torre Senillosa (Panorámica 360°)",
      "Itinerario de la Ribereta"
    ],
    "bestSeason": "Otoño - Invierno - Primavera",
    "officialUrl": "https://darksky.org/places/aiguamolls-de-lemporda-natural-park/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-albanya",
    "name": "Parc d'Albanyà & Alt Empordà",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "España",
    "continent": "Europa",
    "region": "Pirineo de Girona (Cataluña)",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2017,
    "areaKm2": 94,
    "latitude": 42.3045,
    "longitude": 2.7208,
    "description": "Primer enclave de la Península Ibérica en recibir el estatus Dark Sky Park por la IDA. Cuenta con un observatorio astronómico automatizado de última generación en el valle protegido del río Muga.",
    "highlights": [
      "Primer Parque Dark Sky certificado en España por la IDA",
      "Observatorio Astronómico de Albanyà con telescopio de 400 mm",
      "Valle prepirenaico aislado de cualquier contaminación lumínica urbana"
    ],
    "keyObservingSites": [
      "Observatori Astronòmic d'Albanyà",
      "Bassegoda Park Astro-Camp",
      "Mirador del Santuario de la Mare de Déu del Mont"
    ],
    "bestSeason": "Primavera - Verano - Otoño",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-aras-olmos",
    "name": "Aras de los Olmos & Alto Turia",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad Internacional de Cielo Oscuro",
    "country": "España",
    "continent": "Europa",
    "region": "Valencia / Serranía de Cuenca",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2021,
    "areaKm2": 160,
    "latitude": 39.9272,
    "longitude": -1.1342,
    "description": "Comunidad astronómica de referencia en España. Municipio que ha adaptado el 100% de su iluminación pública y alberga múltiples observatorios profesionales y amateurs a más de 1.300 metros de altitud.",
    "highlights": [
      "Albergue de los observatorios de la Universidad de Valencia",
      "Ordenanza municipal ejemplar contra la dispersión lumínica",
      "Cielo transparente con baja humedad y excelente seeing"
    ],
    "keyObservingSites": [
      "Observatorio de La Cambra",
      "Centro Astronómico del Alto Turia (CAAT)",
      "Mirador del Muela de Santa Catalina"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org",
    "imageUrl": "/images/regions/esp_valencia_default.jpg",
    "featured": true
  },
  {
    "id": "ds-alqueva",
    "name": "Dark Sky Alqueva (Transfronterizo España - Portugal)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Portugal / España",
    "continent": "Europa",
    "region": "Alentejo & Extremadura",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2011,
    "areaKm2": 3000,
    "latitude": 38.4167,
    "longitude": -7.5333,
    "description": "El primer enclave del mundo en obtener la doble certificación Starlight y DarkSky International. Un área de 3.000 km² alrededor del gran lago de Alqueva con más de 286 noches despejadas al año y nula contaminación lumínica.",
    "highlights": [
      "Primera Reserva de Cielo Oscuro transfronteriza del mundo",
      "Atmósfera con un promedio de 286 noches despejadas anuales",
      "Observaciones en catamarán silencioso en aguas del embalse"
    ],
    "keyObservingSites": [
      "Observatório Oficial Dark Sky Alqueva (Cumeada)",
      "Castelo de Monsaraz",
      "Margen fronteriza de Cheles y Olivenza (Badajoz)"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org/places/alqueva-dark-sky-reserve/",
    "imageUrl": "/images/regions/portugal_alqueva_default.jpg",
    "featured": true
  },
  {
    "id": "ds-aldeia-ruivas",
    "name": "Aldeia das Ruivas (Vale do Tua)",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad Internacional de Cielo Oscuro",
    "country": "Portugal",
    "continent": "Europa",
    "region": "Trás-os-Montes",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2023,
    "areaKm2": 12,
    "latitude": 41.3524,
    "longitude": -7.2185,
    "description": "Comunidad rural modelo en la cuenca del Duero portugués que reconvirtió el 100% de su alumbrado público a tecnología ámbar de corte total (0% de emisión superior), convirtiéndose en faro de conservación europea.",
    "highlights": [
      "Iluminación pública 100% ecológica ámbar monocromática",
      "Punto de encuentro para astrofotógrafos de la Península",
      "Rutas guiadas por los viñedos y cañones del río Tua"
    ],
    "keyObservingSites": [
      "Miradouro da Senhora da Assunção",
      "Centro Comunitário das Ruivas",
      "Margens do Rio Tua"
    ],
    "bestSeason": "Primavera y Verano",
    "officialUrl": "https://darksky.org",
    "imageUrl": "/images/regions/portugal_valedotua_default.jpg"
  },
  {
    "id": "ds-pic-du-midi",
    "name": "Pic du Midi de Bigorre Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Hautes-Pyrénées (Occitania)",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2013,
    "areaKm2": 3112,
    "latitude": 42.9369,
    "longitude": 0.1411,
    "description": "Una de las reservas astronómicas más legendarias del planeta. Situada en la alta montaña pirenaica francesa a 2.877 m de altitud, con 3.112 km² de territorio protegido que limitan al sur con el Parque Nacional de Ordesa y Monte Perdido en España.",
    "highlights": [
      "Observatorio histórico de alta montaña a 2.877 m de altitud",
      "Planeterio y museo astronómico más alto de Europa",
      "Seeing atmosférico excepcional probado desde el siglo XIX"
    ],
    "keyObservingSites": [
      "Terrasses du Pic du Midi (2.877 m)",
      "Col du Tourmalet",
      "Cirque de Gavarnie"
    ],
    "bestSeason": "Verano y Otoño",
    "officialUrl": "https://darksky.org/places/pic-du-midi-dark-sky-reserve/",
    "imageUrl": "/images/regions/france_picdumidi_default.jpg",
    "featured": true
  },
  {
    "id": "ds-cevennes",
    "name": "Cévennes National Park Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Lozère / Gard",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2018,
    "areaKm2": 3560,
    "latitude": 44.3333,
    "longitude": 3.6667,
    "description": "La Reserva Dark Sky más extensa de Europa continental (3.560 km²). Ubicada en el Macizo Central francés, protege cañones de caliza profunda y cumbres graníticas donde la Vía Láctea brilla con un relieve sobrecogedor.",
    "highlights": [
      "La mayor Reserva Dark Sky de Europa Continental",
      "Más de 250 municipios adheridos a la ordenanza de cielo puro",
      "Refugio de especies nocturnas amenazadas (murciélagos y búhos)"
    ],
    "keyObservingSites": [
      "Mont Lozère (Sommet de Finiels, 1.699 m)",
      "Col de Prat Peyrot (Mont Aigoual)",
      "Gorges du Tarn"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/cevennes-national-park-dark-sky-reserve/",
    "imageUrl": ""
  },
  {
    "id": "ds-kerry",
    "name": "Kerry International Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Irlanda",
    "continent": "Europa",
    "region": "Condado de Kerry (Península de Iveragh)",
    "bortleClass": 1,
    "sqm": 21.9,
    "designationYear": 2014,
    "areaKm2": 700,
    "latitude": 51.8333,
    "longitude": -10.1667,
    "description": "Acreditada como Nivel Oro por DarkSky International. Encajada entre los montes MacGillycuddy's Reeks y el salvaje Océano Atlántico, goza de horizontes oceánicos oscuros libres de luz artificial.",
    "highlights": [
      "Reserva Nivel Oro en el hemisferio norte",
      "Vistas hacia el horizonte atlántico completamente deshabitado",
      "Ruta costera Ring of Kerry libre de alumbrado intrusivo"
    ],
    "keyObservingSites": [
      "Ballinskelligs Castle & Beach",
      "Coomanaspig Pass",
      "Derrynane National Historic Park"
    ],
    "bestSeason": "Septiembre a Abril",
    "officialUrl": "https://darksky.org/places/kerry-dark-sky-reserve/",
    "imageUrl": "/images/regions/ireland_kerry_default.jpg"
  },
  {
    "id": "ds-exmoor",
    "name": "Exmoor National Park Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Devon & Somerset (Inglaterra)",
    "bortleClass": 3,
    "sqm": 21.72,
    "designationYear": 2011,
    "areaKm2": 692,
    "latitude": 51.1333,
    "longitude": -3.65,
    "description": "La primera Reserva Dark Sky de Europa. Famosa por sus colinas de brezales costeros y acantilados marinos, con festivales anuales de astroturismo y senderismo estelar nocturno.",
    "highlights": [
      "Primera Reserva de Cielo Oscuro designada en Europa (2011)",
      "Organización del prestigioso Exmoor Dark Skies Festival",
      "Rutas guiadas de observación de fauna nocturna y ciervos"
    ],
    "keyObservingSites": [
      "Dunkery Beacon (Punto más alto de Exmoor)",
      "Wimbleball Lake",
      "Holdstone Down"
    ],
    "bestSeason": "Otoño e Invierno",
    "officialUrl": "https://darksky.org/places/exmoor-national-park-dark-sky-reserve/",
    "imageUrl": ""
  },
  {
    "id": "ds-westhavelland",
    "name": "Westhavelland Nature Park Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Brandeburgo",
    "bortleClass": 3,
    "sqm": 21.68,
    "designationYear": 2014,
    "areaKm2": 750,
    "latitude": 52.6833,
    "longitude": 12.35,
    "description": "A tan solo 70 km al oeste de Berlín, este parque fluvial del río Havel constituye un milagro ecológico: un oasis de noche oscura en medio de la densa cuenca metropolitana de Centroeuropa.",
    "highlights": [
      "El lugar más oscuro de Alemania a corta distancia de Berlín",
      "Ecosistema fluvial protegido con rica avifauna migratoria",
      "Puntos de observación equipados con postes de soporte para telescopios"
    ],
    "keyObservingSites": [
      "Gülpe (El punto más oscuro)",
      "Parey am Havel",
      "Sternenblick Kolonie Zootzen"
    ],
    "bestSeason": "Otoño e Invierno",
    "officialUrl": "https://darksky.org",
    "imageUrl": ""
  },
  {
    "id": "ds-grand-canyon",
    "name": "Grand Canyon National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.92,
    "designationYear": 2016,
    "areaKm2": 4926,
    "latitude": 36.0544,
    "longitude": -112.1401,
    "description": "Uno de los monumentos naturales más sobrecogedores de la Tierra. El parque culminó un plan de reacondicionamiento masivo de más de 1.500 luminarias históricas para certificar sus casi 5.000 km² de cañón geológico.",
    "highlights": [
      "El Gran Cañón del Colorado bajo una Vía Láctea escultórica",
      "Grand Canyon Star Party (uno de los mayores eventos astronómicos del mundo)",
      "Cielos desérticos de alta meseta a más de 2.100 m de altitud"
    ],
    "keyObservingSites": [
      "Mather Point & Yavapai Point (South Rim)",
      "Desert View Watchtower",
      "Bright Angel Point (North Rim)"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/grand-canyon-national-park-dark-sky-park/",
    "imageUrl": "/images/regions/us_arizona_grandcanyon_default.jpg",
    "featured": true
  },
  {
    "id": "ds-death-valley",
    "name": "Death Valley National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "California / Nevada",
    "bortleClass": 1,
    "sqm": 21.96,
    "designationYear": 2013,
    "areaKm2": 13650,
    "latitude": 36.5323,
    "longitude": -116.9325,
    "description": "El mayor Parque de Cielo Oscuro de los Estados Unidos (más de 13.600 km²). Certificado como Nivel Oro por DarkSky International gracias a la ausencia casi total de humedad atmosférica y la inmensidad desértica.",
    "highlights": [
      "Nivel Oro de oscuridad con SQM cercano a 22.00",
      "Paisaje marciano de dunas y cuencas salinas bajo millones de estrellas",
      "Humedad relativa extremadamente baja que maximiza la transparencia"
    ],
    "keyObservingSites": [
      "Badwater Basin (86 metros bajo el nivel del mar)",
      "Mesquite Flat Sand Dunes",
      "Zabriskie Point"
    ],
    "bestSeason": "Noviembre a Marzo (invierno desértico suave)",
    "officialUrl": "https://darksky.org/places/death-valley-national-park-dark-sky-park/",
    "imageUrl": "/images/regions/darksky_us_deathvalley_default.jpg",
    "featured": true
  },
  {
    "id": "ds-big-bend",
    "name": "Greater Big Bend International Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas / Coahuila & Chihuahua",
    "bortleClass": 1,
    "sqm": 21.98,
    "designationYear": 2022,
    "areaKm2": 38850,
    "latitude": 29.2498,
    "longitude": -103.2502,
    "description": "La mayor Reserva de Cielo Oscuro del planeta (más de 38.800 km²), abarcando el Parque Nacional Big Bend, el Parque Estatal Big Bend Ranch, el Observatorio McDonald y áreas protegidas de México a lo largo del Río Grande.",
    "highlights": [
      "La Reserva Dark Sky más extensa del mundo (>38.000 km²)",
      "Sede del histórico Observatorio McDonald de la Universidad de Texas",
      "Cielos desérticos puros Bortle 1 sobre el cañón de Santa Elena"
    ],
    "keyObservingSites": [
      "Santa Elena Canyon",
      "Chisos Basin",
      "McDonald Observatory Visitor Center",
      "Sotol Vista Overlook"
    ],
    "bestSeason": "Otoño, Invierno y Primavera",
    "officialUrl": "https://darksky.org/places/greater-big-bend-international-dark-sky-reserve/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-natural-bridges",
    "name": "Natural Bridges National Monument Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 1,
    "sqm": 21.96,
    "designationYear": 2007,
    "areaKm2": 31,
    "latitude": 37.6014,
    "longitude": -110.0136,
    "description": "El primer Parque Internacional de Cielo Oscuro certificado en la historia mundial por DarkSky International (2007). Sus tres majestuosos puentes naturales de arenisca (Owachomo, Sipapu y Kachina) enmarcan la Vía Láctea.",
    "highlights": [
      "El primer Parque Dark Sky del mundo (designado en 2007)",
      "Puente natural Owachomo encuadrando el río de estrellas de la Vía Láctea",
      "Atmósfera de gran altitud (2.000 m) con oscuridad Bortle 1 casi perfecta"
    ],
    "keyObservingSites": [
      "Owachomo Bridge Viewpoint",
      "Sipapu Bridge Overlook",
      "Visitor Center Astronomy Patio"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/natural-bridges-national-monument-dark-sky-park/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-arches",
    "name": "Arches National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah (Moab)",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2019,
    "areaKm2": 310,
    "latitude": 38.7331,
    "longitude": -109.5925,
    "description": "Más de 2.000 arcos naturales de piedra arenisca roja esculpidos por el viento y el agua. Famoso por astrofotógrafos de todo el mundo que capturan la Vía Láctea a través del emblemático Delicate Arch y Windows Section.",
    "highlights": [
      "El icónico Delicate Arch y Double Arch bajo el arco galáctico",
      "Reconversión modélica de luminarias de parque al 100% de corte ámbar",
      "Ubicación privilegiada en la meseta del Colorado con aire seco y limpio"
    ],
    "keyObservingSites": [
      "The Windows Section & Turret Arch",
      "Delicate Arch Viewpoint",
      "Garden of Eden",
      "Panorama Point"
    ],
    "bestSeason": "Primavera y Otoño",
    "officialUrl": "https://darksky.org/places/arches-national-park-dark-sky-park/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-bryce-canyon",
    "name": "Bryce Canyon National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2019,
    "areaKm2": 145,
    "latitude": 37.593,
    "longitude": -112.1871,
    "description": "Conocido como \"el hogar del cielo nocturno\", Bryce Canyon es legendario por su festival anual de astronomía y sus más de 7.500 estrellas visibles a simple vista sobre el laberinto de anfiteatros de agujas rojas (hoodoos) a 2.700 m de altitud.",
    "highlights": [
      "Altitud de entre 2.400 y 2.700 metros sobre el nivel del mar",
      "Paisaje de hoodoos rojos esculpidos bajo una bóveda estelar sin igual",
      "Pionero en programas públicos de astronomía desde 1969"
    ],
    "keyObservingSites": [
      "Inspiration Point",
      "Sunrise Point",
      "Rainbow Point (2.778 m)",
      "Paria View"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/bryce-canyon-national-park-dark-sky-park/",
    "imageUrl": "/images/regions/us_utah_brycecanyon_default.jpg",
    "featured": true
  },
  {
    "id": "ds-canyonlands",
    "name": "Canyonlands National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah (Moab)",
    "bortleClass": 1,
    "sqm": 21.97,
    "designationYear": 2015,
    "areaKm2": 1366,
    "latitude": 38.3269,
    "longitude": -109.8783,
    "description": "Laberinto salvaje de cañones esculpidos por los ríos Colorado y Green. En la meseta \"Island in the Sky\", el arco de piedra Mesa Arch y los miradores de The Needles ofrecen horizontes de más de 160 kilómetros de pura oscuridad.",
    "highlights": [
      "Mesa Arch con vistas panorámicas abismales hacia la Vía Láctea",
      "Cielos de altísima pureza Bortle 1 en los sectores The Needles y The Maze",
      "Reconocimiento Dark Sky de nivel oro por sus horizontes vírgenes"
    ],
    "keyObservingSites": [
      "Mesa Arch",
      "Grand View Point",
      "Green River Overlook",
      "Elephant Hill"
    ],
    "bestSeason": "Primavera y Otoño",
    "officialUrl": "https://darksky.org/places/canyonlands-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-zion",
    "name": "Zion National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2021,
    "areaKm2": 593,
    "latitude": 37.2982,
    "longitude": -113.0263,
    "description": "El quinto parque de los \"Mighty 5\" de Utah en lograr la certificación Dark Sky. Sus colosales acantilados monolíticos de arenisca roja Navajo, como The Watchman y Towers of the Virgin, contrastan con un cielo estrellado impoluto.",
    "highlights": [
      "Completa la red estelar de los 5 Parques Nacionales de Utah certificados",
      "Monolito The Watchman recortado contra constelaciones y satélites",
      "Observación estelar protegida en el cañón de Kolob Canyons"
    ],
    "keyObservingSites": [
      "Watchman Campground Amphitheater",
      "Kolob Canyons Viewpoint",
      "Lava Point Overlook (2.400 m)",
      "Pa’rus Trail"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/zion-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-capitol-reef",
    "name": "Capitol Reef National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2015,
    "areaKm2": 979,
    "latitude": 38.367,
    "longitude": -111.2615,
    "description": "Custodio del Waterpocket Fold, una gigantesca deformación geológica de casi 160 kilómetros de longitud. Sus domos blancos que recuerdan al Capitolio y los monolitos de Cathedral Valley gozan de una atmósfera sin polución lumínica.",
    "highlights": [
      "Monolitos del Templo del Sol y la Luna en Cathedral Valley",
      "Transparencia atmosférica desértica en el corazón de Utah",
      "Programas semanales de telescopios con guardaparques"
    ],
    "keyObservingSites": [
      "Panorama Point & Goosenecks Overlook",
      "Cathedral Valley",
      "Fruita Campground Area",
      "Slickrock Divide"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/capitol-reef-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-joshua-tree",
    "name": "Joshua Tree National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "California (Desierto de Mojave)",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2017,
    "areaKm2": 3218,
    "latitude": 33.8734,
    "longitude": -115.901,
    "description": "Donde confluyen los desiertos de Mojave y Colorado. Célebre por los extraños árboles de Josué (Yucca brevifolia) y las formaciones de rocas redondeadas de monzogranito que crean siluetas mágicas bajo la Vía Láctea.",
    "highlights": [
      "Siluetas icónicas de árboles de Josué bajo lluvia de meteoros",
      "Festival anual Night Sky Festival con cientos de telescopios",
      "Sector este (Cottonwood) con una oscuridad sublime de Bortle 2"
    ],
    "keyObservingSites": [
      "Cottonwood Campground & Visitor Center",
      "Keys View (1.581 m)",
      "Hidden Valley",
      "Pinto Basin"
    ],
    "bestSeason": "Octubre a Mayo",
    "officialUrl": "https://darksky.org/places/joshua-tree-national-park-dark-sky-park/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-great-basin",
    "name": "Great Basin National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nevada",
    "bortleClass": 1,
    "sqm": 21.98,
    "designationYear": 2016,
    "areaKm2": 312,
    "latitude": 38.9833,
    "longitude": -114.3,
    "description": "Uno de los parques más remotos y vírgenes del territorio continental de EE.UU. Coronador del pico Wheeler Peak (3.982 m) y hogar de los pinos longevos bristlecone de más de 4.000 años, alberga el Great Basin Star Train.",
    "highlights": [
      "Uno de los cielos más oscuros y transparentes de EE.UU. (SQM 21.98)",
      "Observatorio astronómico de investigación permanente en el parque",
      "Tren histórico \"Star Train\" guiado por astrónomos del Servicio de Parques"
    ],
    "keyObservingSites": [
      "Wheeler Peak Overlook (3.000 m)",
      "Great Basin Observatory",
      "Mather Overlook",
      "Baker Creek"
    ],
    "bestSeason": "Junio a Octubre",
    "officialUrl": "https://darksky.org/places/great-basin-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-chaco-culture",
    "name": "Chaco Culture National Historical Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 1,
    "sqm": 21.96,
    "designationYear": 2013,
    "areaKm2": 137,
    "latitude": 36.06,
    "longitude": -107.97,
    "description": "Epicentro milenario de la arqueoastronomía ancestral de la cultura pueblo (siglos IX al XII). Sus grandes casas de piedra como Pueblo Bonito y Casa Rinconada se alinean con los solsticios, equinoccios y ciclos lunares mayores.",
    "highlights": [
      "Alineaciones arqueoastronómicas solares y lunares milenarias",
      "Primer Parque Histórico Nacional certificado por DarkSky en el mundo",
      "Observatorio público propio de 25 pulgadas para visitantes"
    ],
    "keyObservingSites": [
      "Chaco Observatory",
      "Pueblo Bonito Plaza",
      "Fajada Butte",
      "Gallo Campground"
    ],
    "bestSeason": "Primavera y Otoño",
    "officialUrl": "https://darksky.org/places/chaco-culture-national-historical-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-cosmic-campground",
    "name": "Cosmic Campground International Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México (Bosque Nacional Gila)",
    "bortleClass": 1,
    "sqm": 21.99,
    "designationYear": 2016,
    "areaKm2": 15,
    "latitude": 33.4795,
    "longitude": -108.9228,
    "description": "El primer Santuario Internacional de Cielo Oscuro designado en América del Norte (2016). Enclavado en el Bosque Nacional de Gila, a 65 km de la fuente lumínica artificial más cercana, dispone de 4 plataformas de hormigón para telescopios.",
    "highlights": [
      "Primer Santuario Dark Sky certificado en Norteamérica",
      "Cero contaminación lumínica en un radio de más de 65 kilómetros",
      "Plataformas fijas de observación para telescopios y astrofotografía"
    ],
    "keyObservingSites": [
      "Cosmic Observation Pads",
      "Gila Wilderness Overlook",
      "Saliz Pass"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org/places/cosmic-campground-dark-sky-sanctuary/",
    "imageUrl": ""
  },
  {
    "id": "ds-massacre-rim",
    "name": "Massacre Rim Wilderness Study Area Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nevada",
    "bortleClass": 1,
    "sqm": 22,
    "designationYear": 2019,
    "areaKm2": 412,
    "latitude": 41.7333,
    "longitude": -119.6833,
    "description": "Uno de los territorios más aislados y vírgenes del planeta, en la esquina noroeste de Nevada. Designado Santuario Dark Sky Nivel Oro en 2019, sus mediciones alcanzan el umbral de oscuridad natural perfecta (SQM 22.00).",
    "highlights": [
      "Mediciones de oscuridad en el límite físico natural (SQM 22.00)",
      "Paisaje de mesetas volcánicas y cañones vírgenes sin caminos asfaltados",
      "Vía Láctea arrojando sombras nítidas sobre el terreno"
    ],
    "keyObservingSites": [
      "Massacre Rim Escarpment",
      "Long Valley Viewpoint",
      "Massacre Lake Basin"
    ],
    "bestSeason": "Verano y Principios de Otoño",
    "officialUrl": "https://darksky.org/places/massacre-rim-wsa-dark-sky-sanctuary/",
    "imageUrl": ""
  },
  {
    "id": "ds-cherry-springs",
    "name": "Cherry Springs State Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Pensilvania (Susquehannock)",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2008,
    "areaKm2": 0.33,
    "latitude": 41.6628,
    "longitude": -77.8239,
    "description": "El segundo Parque Internacional de Cielo Oscuro del mundo y el gran templo astronómico de la Costa Este de EE.UU. Situado en lo alto de una meseta de 700 metros rodeada por el inmenso bosque de Susquehannock, con campo de observación de 360°.",
    "highlights": [
      "El lugar de observación más oscuro y concurrido de la Costa Este",
      "Astronomy Observation Field equipado con tomas eléctricas para telescopios",
      "Reconocimiento Nivel Oro por la conservación de la noche natural"
    ],
    "keyObservingSites": [
      "Astronomy Observation Field",
      "Night Sky Public Viewing Area",
      "Susquehannock Forest Vista"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/cherry-springs-state-park-dark-sky-park/",
    "imageUrl": "/images/regions/darksky_us_cherrysprings_default.jpg",
    "featured": true
  },
  {
    "id": "ds-black-canyon",
    "name": "Black Canyon of the Gunnison National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 1,
    "sqm": 21.92,
    "designationYear": 2015,
    "areaKm2": 124,
    "latitude": 38.5754,
    "longitude": -107.7416,
    "description": "Acantilados verticales de granito precámbrico que caen hasta 800 metros en picado hacia el río Gunnison. La estrechez y verticalidad del cañón, unida a la altitud de 2.500 metros, crea una atmósfera limpia de mínima turbulencia.",
    "highlights": [
      "Paredes de roca milenaria del \"Painted Wall\" bajo cielo estrellado",
      "Gran altitud en las Rocosas con baja humedad atmosférica",
      "Festival anual Black Canyon Astronomy Festival"
    ],
    "keyObservingSites": [
      "Chasm View",
      "Dragon Point",
      "South Rim Campground Amphitheater",
      "North Rim Overlook"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/black-canyon-of-the-gunnison-national-park-dark-sky-park/",
    "imageUrl": "/images/regions/darksky_us_blackcanyon_default.jpg"
  },
  {
    "id": "ds-mesa-verde",
    "name": "Mesa Verde National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 1,
    "sqm": 21.93,
    "designationYear": 2021,
    "areaKm2": 212,
    "latitude": 37.2309,
    "longitude": -108.4618,
    "description": "Patrimonio de la Humanidad por la UNESCO y centinela de las asombrosas viviendas excavadas en los acantilados por los ancestros pueblo. El parque protege más de 5.000 yacimientos arqueológicos bajo un cielo nocturno prístino.",
    "highlights": [
      "Viviendas en acantilados de Cliff Palace bajo una Vía Láctea centenaria",
      "Conexión cultural profunda de las 26 tribus nativas asociadas con el cosmos",
      "Horizontes infinitos sobre el Four Corners del sudoeste americano"
    ],
    "keyObservingSites": [
      "Morefield Campground Amphitheater",
      "Mancos Valley Overlook",
      "Montezuma Valley Overlook",
      "Park Point (2.613 m)"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/mesa-verde-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-voyageurs",
    "name": "Voyageurs National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Minnesota (Frontera con Canadá)",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2020,
    "areaKm2": 882,
    "latitude": 48.5,
    "longitude": -92.8833,
    "description": "Parque acuático boreal fronterizo con Canadá. Famoso por sus islas de bosque de pino blanco, sus lagos glaciares accesibles solo por agua y su ubicación boreal ideal para contemplar la Aurora Boreal reflejada en las aguas.",
    "highlights": [
      "Frecuentes avistamientos de auroras boreales en temporada fría",
      "Reflejos estelares sobre las aguas calmas de Rainy Lake y Kabetogama",
      "Acampada en islas remotas bajo oscuridad absoluta Bortle 1"
    ],
    "keyObservingSites": [
      "Rainy Lake Visitor Center",
      "Ash River Visitor Center",
      "Meadowood Day Use Area",
      "Kabetogama Lake"
    ],
    "bestSeason": "Todo el año (Otoño e Invierno para Auroras)",
    "officialUrl": "https://darksky.org/places/voyageurs-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-boundary-waters",
    "name": "Boundary Waters Canoe Area Wilderness Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Minnesota",
    "bortleClass": 1,
    "sqm": 21.98,
    "designationYear": 2020,
    "areaKm2": 4400,
    "latitude": 47.95,
    "longitude": -91.5,
    "description": "El Santuario de Cielo Oscuro más grande del mundo (4.400 km²). Más de 1.100 lagos glaciares conectados sin carreteras ni motores motorizados, donde se viaja solo en canoa bajo cielos nórdicos impolutos y auroras boreales.",
    "highlights": [
      "El mayor Santuario Dark Sky certificado en el planeta",
      "Acceso exclusivo en canoa sin ningún tipo de contaminación acústica o lumínica",
      "Teatro boreal por excelencia para observar la aurora boreal en Norteamérica"
    ],
    "keyObservingSites": [
      "Gunflint Trail Outposts",
      "Basswood Lake",
      "Sawbill Canoe Access",
      "Echo Trail Overlooks"
    ],
    "bestSeason": "Mayo a Octubre",
    "officialUrl": "https://darksky.org/places/boundary-waters-canoe-area-wilderness-dark-sky-sanctuary/",
    "imageUrl": ""
  },
  {
    "id": "ds-waterton-glacier",
    "name": "Waterton-Glacier International Peace Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos / Canadá",
    "continent": "América del Norte",
    "region": "Montana & Alberta",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2021,
    "areaKm2": 4572,
    "latitude": 48.7596,
    "longitude": -113.787,
    "description": "El primer Parque Internacional de Cielo Oscuro transfronterizo del mundo, uniendo el Parque Nacional Glacier (Montana, EE.UU.) y el Parque Nacional Waterton Lakes (Alberta, Canadá) a lo largo de la cordillera de las Rocosas.",
    "highlights": [
      "Primer Parque Transfronterizo Dark Sky en la historia (EE.UU. y Canadá)",
      "Cumbres glaciares imponentes y la icónica carretera Going-to-the-Sun Road",
      "Observación estelar sobre los lagos McDonald y Saint Mary"
    ],
    "keyObservingSites": [
      "Lake McDonald Lodge Foreshore",
      "Apgar Lookout",
      "Logan Pass (2.026 m)",
      "Waterton Cameron Bay"
    ],
    "bestSeason": "Junio a Septiembre",
    "officialUrl": "https://darksky.org/places/waterton-glacier-international-peace-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-mammoth-cave",
    "name": "Mammoth Cave National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Kentucky",
    "bortleClass": 3,
    "sqm": 21.65,
    "designationYear": 2021,
    "areaKm2": 214,
    "latitude": 37.1867,
    "longitude": -86.1,
    "description": "Hogar del sistema de cuevas más largo conocido del planeta (más de 680 km explorados). El parque culminó un ambicioso programa de protección de la oscuridad exterior para beneficiar a las poblaciones de murciélagos y la fauna nocturna.",
    "highlights": [
      "Unión de las maravillas subterráneas con una cúpula estelar protegida",
      "Conservación crucial para murciélagos cavernícolas amenazados",
      "Talleres y paseos nocturnos guiados con guardaparques"
    ],
    "keyObservingSites": [
      "Campground Amphitheater",
      "Cedar Sink Trailhead",
      "Maple Springs Day Use Area"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/mammoth-cave-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-flagstaff",
    "name": "Flagstaff Dark Sky Community",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 3,
    "sqm": 21.55,
    "designationYear": 2001,
    "areaKm2": 168,
    "latitude": 35.1983,
    "longitude": -111.6513,
    "description": "La PRIMERA Comunidad Internacional de Cielo Oscuro designada en la historia (2001). Cuna de la preservación celeste moderna, a más de 2.100 m de altitud, alberga el Observatorio Lowell donde se descubrió el planeta Plutón en 1930.",
    "highlights": [
      "La primera Dark Sky Community de la historia mundial (designada en 2001)",
      "Sede del Observatorio Lowell y el telescopio Clark de 24 pulgadas",
      "Pionera mundial en ordenanzas de protección de alumbrado desde 1958"
    ],
    "keyObservingSites": [
      "Lowell Observatory (Mars Hill)",
      "Buffalo Park",
      "Fort Tuthill County Park",
      "San Francisco Peaks Vista"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org/places/flagstaff-dark-sky-community/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-sedona",
    "name": "Sedona Dark Sky Community",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 3,
    "sqm": 21.5,
    "designationYear": 2014,
    "areaKm2": 49,
    "latitude": 34.8697,
    "longitude": -111.761,
    "description": "Famosa mundialmente por sus monumentales catedrales de piedra arenisca roja. La ciudad de Sedona adoptó una estricta normativa de alumbrado exterior de corte total para proteger su mágico horizonte estelar.",
    "highlights": [
      "Monolitos rojizos de Cathedral Rock y Bell Rock bajo la Vía Láctea",
      "Comunidad Dark Sky certificada con alumbrado 100% atenuado",
      "Tours de astroturismo y meditación astronómica al aire libre"
    ],
    "keyObservingSites": [
      "Bell Rock Vista",
      "Cathedral Rock Trailhead",
      "Sedona Cultural Park",
      "Two Trees Viewing Area"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org/places/sedona-dark-sky-community/",
    "imageUrl": ""
  },
  {
    "id": "ds-borrego-springs",
    "name": "Borrego Springs Dark Sky Community",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "California",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2009,
    "areaKm2": 112,
    "latitude": 33.2559,
    "longitude": -116.375,
    "description": "La primera Comunidad Dark Sky de California (2009). Completamente rodeada por el inmenso Parque Estatal del Desierto de Anza-Borrego (2.400 km²), goza de una protección natural única frente a las luces de la costa californiana.",
    "highlights": [
      "Primera Dark Sky Community de California (designada en 2009)",
      "Esculturas gigantes de metal de Ricardo Breceda bajo el cielo nocturno",
      "Rodeada al 100% por el Parque Estatal Anza-Borrego"
    ],
    "keyObservingSites": [
      "Galleta Meadows Metal Sculptures",
      "Font’s Point Overlook",
      "Christmas Circle Community Park",
      "Culp Valley Primitive Camp"
    ],
    "bestSeason": "Noviembre a Abril",
    "officialUrl": "https://darksky.org/places/borrego-springs-dark-sky-community/",
    "imageUrl": ""
  },
  {
    "id": "ds-badlands",
    "name": "Badlands National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Dakota del Sur",
    "bortleClass": 1,
    "sqm": 21.93,
    "designationYear": 2020,
    "areaKm2": 982,
    "latitude": 43.8554,
    "longitude": -102.3397,
    "description": "Laberinto de agujas geológicas, cañones de arcilla estratificada y pradera de hierba mixta. Sus cielos nocturnos permiten contemplar más de 7.500 estrellas y el relieve de la Vía Láctea arrojando sombras tenues.",
    "highlights": [
      "Pinnáculos de arcilla esculpidos bajo una Vía Láctea deslumbrante",
      "Festival anual Badlands Astronomy Festival en Cedar Pass",
      "Cielos casi sin interferencia lumínica en cientos de kilómetros"
    ],
    "keyObservingSites": [
      "Cedar Pass Amphitheater",
      "Pinnacles Overlook",
      "Big Foot Pass",
      "Hay Butte Overlook"
    ],
    "bestSeason": "Junio a Septiembre",
    "officialUrl": "https://darksky.org/places/badlands-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-rainbow-bridge",
    "name": "Rainbow Bridge National Monument Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah (Lago Powell)",
    "bortleClass": 1,
    "sqm": 21.96,
    "designationYear": 2018,
    "areaKm2": 0.65,
    "latitude": 37.0775,
    "longitude": -110.9642,
    "description": "Uno de los puentes naturales más grandes del mundo (88 m de altura). Sagrado para cinco naciones indígenas americanas (Navajo, Hopi, Kaibab Paiute, San Juan Southern Paiute y White Mesa Ute), certificado como Santuario Dark Sky en 2018.",
    "highlights": [
      "Santuario de enorme significado cultural y espiritual indígena",
      "Acceso remoto en barco a través del cañón del Lago Powell o a pie",
      "Arco de piedra natural colosal enmarcando la Vía Láctea"
    ],
    "keyObservingSites": [
      "Rainbow Bridge Trailhead Viewing Platform",
      "Forbidding Canyon Approach",
      "Bridge Canyon Overlook"
    ],
    "bestSeason": "Primavera y Otoño",
    "officialUrl": "https://darksky.org/places/rainbow-bridge-national-monument-dark-sky-sanctuary/",
    "imageUrl": ""
  },
  {
    "id": "ds-central-idaho",
    "name": "Central Idaho Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Idaho (Sawtooth Mountains)",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2017,
    "areaKm2": 3668,
    "latitude": 44.15,
    "longitude": -114.9333,
    "description": "La primera Reserva de Cielo Oscuro certificada en los Estados Unidos y clasificada como Nivel Oro. Enclavada en el corazón de las majestuosas montañas Sawtooth y los ríos salvajes de Idaho.",
    "highlights": [
      "Primera Reserva Dark Sky de EE. UU. (Nivel Oro)",
      "Cumbres nevadas alpinas y lagos glaciares cristalinos",
      "Comunidad de Ketchum y Sun Valley con normativas pioneras"
    ],
    "keyObservingSites": [
      "Redfish Lake & Stanley Basin",
      "Galena Summit Overlook (2.652 m)",
      "Sun Valley / Bald Mountain"
    ],
    "bestSeason": "Verano y Principios de Otoño",
    "officialUrl": "https://darksky.org",
    "imageUrl": ""
  },
  {
    "id": "ds-mont-megantic",
    "name": "Mont-Mégantic International Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Quebec (Cantons-de-l'Est)",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2007,
    "areaKm2": 5490,
    "latitude": 45.4556,
    "longitude": -71.1528,
    "description": "La primera Reserva Internacional de Cielo Oscuro designada en la historia por la IDA (2007). Alberga el Observatorio del Mont Mégantic y un modelo pionero de reconversión de alumbrado en 34 municipios de Quebec.",
    "highlights": [
      "La primera Reserva Dark Sky de la historia mundial (2007)",
      "Observatorio profesional con telescopio Ritchey-Chrétien de 1.6 m",
      "Centro de astrofísica ASTROLab con divulgación multimedia"
    ],
    "keyObservingSites": [
      "Sommet du Mont-Mégantic (1.105 m)",
      "Observatoire populaire de l'ASTROLab",
      "Secteur de Franceville"
    ],
    "bestSeason": "Verano y Otoño",
    "officialUrl": "https://darksky.org/places/mont-megantic-dark-sky-reserve/",
    "imageUrl": ""
  },
  {
    "id": "ds-san-pedro-martir",
    "name": "Sierra de San Pedro Mártir",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "México",
    "continent": "América del Norte",
    "region": "Baja California",
    "bortleClass": 1,
    "sqm": 21.98,
    "designationYear": 2021,
    "areaKm2": 729,
    "latitude": 31.045,
    "longitude": -115.464,
    "description": "Sede del Observatorio Astronómico Nacional de la UNAM a 2.800 m de altitud. Uno de los cuatro mejores sitios astronómicos del hemisferio norte junto con Hawái, La Palma y el suroeste de EE.UU.",
    "highlights": [
      "Más de 80% de noches despejadas al año",
      "Atmósfera laminar sin turbulencias (seeing extraordinario)",
      "Bosque de coníferas de alta montaña en la península de Baja California"
    ],
    "keyObservingSites": [
      "Observatorio Astronómico Nacional (OAN-SPM)",
      "Mirador de Picacho del Diablo",
      "Campamento Vallecitos"
    ],
    "bestSeason": "Primavera, Verano y Otoño",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-gabriela-mistral",
    "name": "Gabriela Mistral Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Chile",
    "continent": "América del Sur",
    "region": "Valle del Elqui (Región de Coquimbo)",
    "bortleClass": 1,
    "sqm": 21.98,
    "designationYear": 2015,
    "areaKm2": 360,
    "latitude": -30.25,
    "longitude": -70.7333,
    "description": "El primer Santuario Internacional de Cielo Oscuro del mundo. Alberga los telescopios de AURA, incluyendo Cerro Tololo y Gemini Sur, bajo uno de los cielos más secos y transparentes del planeta.",
    "highlights": [
      "Primer Santuario Dark Sky certificado en la historia mundial",
      "Sede de los observatorios astronómicos de vanguardia de AURA",
      "Más de 300 noches despejadas al año con atmósfera inmóvil"
    ],
    "keyObservingSites": [
      "Cerro Tololo Inter-American Observatory",
      "Cerro Pachón (Gemini Sur y Vera C. Rubin)",
      "Vicuña & Quebrada de Paihuano"
    ],
    "bestSeason": "Todo el año (especialmente Primavera y Verano austral)",
    "officialUrl": "https://darksky.org/places/gabriela-mistral-dark-sky-sanctuary/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-atacama",
    "name": "Desierto de Atacama & Valle de la Luna",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Chile",
    "continent": "América del Sur",
    "region": "Región de Antofagasta",
    "bortleClass": 1,
    "sqm": 22,
    "designationYear": 2019,
    "areaKm2": 8500,
    "latitude": -23.8634,
    "longitude": -69.1328,
    "description": "La meca indiscutible de la astronomía mundial. Con 0 mm de lluvia en décadas y altitudes de hasta 5.000 metros, el cielo nocturno permite ver las Nubes de Magallanes y la Vía Láctea arrojando sombras sobre el suelo.",
    "highlights": [
      "Oscuridad absoluta en el límite teórico (SQM 22.00)",
      "Vecindad con los observatorios ALMA, Paranal (VLT) y el futuro ELT",
      "Transparencia infrarroja y visible inigualable en la Tierra"
    ],
    "keyObservingSites": [
      "Llano de Chajnantor (Meseta de ALMA, 5.000 m)",
      "Valle de la Muerte & Cordillera de la Sal",
      "Salar de Atacama & Laguna Cejar"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-chile-paranal",
    "name": "Desierto de Atacama & Cerro Paranal (VLT)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Chile",
    "continent": "América del Sur",
    "region": "Región de Antofagasta",
    "bortleClass": 1,
    "sqm": 22,
    "designationYear": 2021,
    "areaKm2": 7200,
    "latitude": -24.6272,
    "longitude": -70.4042,
    "description": "En el corazón del desierto hiperárido de Atacama, el Cerro Paranal alberga el Very Large Telescope (VLT) de la ESO. Su atmósfera es una de las más secas e inmóviles de la Tierra con una visión inigualable del centro galáctico.",
    "highlights": [
      "Sede de los telescopios de 8.2 metros del Very Large Telescope (VLT)",
      "Cero humedad atmosférica y ausencia de turbulencia de aire",
      "Cielo de clase Bortle 1 con SQM en el límite físico de 22.00"
    ],
    "keyObservingSites": [
      "Plataforma del Telescopio VLT (Cerro Paranal)",
      "Residencia de Astrónomos ESO",
      "Valle de la Luna y Quebradas de Antofagasta"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-chile-frayjorge",
    "name": "Parque Nacional Bosque Fray Jorge",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Chile",
    "continent": "América del Sur",
    "region": "Región de Coquimbo",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2013,
    "areaKm2": 995,
    "latitude": -30.6667,
    "longitude": -71.6667,
    "description": "Primera Reserva Starlight y de Cielo Oscuro de Sudamérica. Ubicado en la confluencia entre el desierto costero y un bosque relicto valdiviano, ofrece una oscuridad estelar pristina protegida de las luces urbanas.",
    "highlights": [
      "Primera Reserva astronómica certificada de Sudamérica",
      "Fenómeno único de bosque relicto bajo cielos de máxima pureza",
      "Miradores oceánicos y senderos nocturnos guiados"
    ],
    "keyObservingSites": [
      "Sendero de Interpretación El Bosque Relicto",
      "Mirador Oceánico Altos de Talinay",
      "Centro de Información Ambiental"
    ],
    "bestSeason": "Octubre a Mayo",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-chile-llanoschalles",
    "name": "Parque Nacional Llanos de Challes",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Chile",
    "continent": "América del Sur",
    "region": "Región de Atacama",
    "bortleClass": 1,
    "sqm": 21.97,
    "designationYear": 2022,
    "areaKm2": 457,
    "latitude": -28.1667,
    "longitude": -71.05,
    "description": "Enclave costero de Atacama famoso por el desierto florido y sus noches de pureza Bortle 1. Libre de polución lumínica, permite una visión nítida de las Nubes de Magallanes y la Vía Láctea austral.",
    "highlights": [
      "Cielo oscuro absoluto en la costa del desierto de Atacama",
      "Zona de acampada con baja luminancia en Playa Blanca",
      "Observación de cielo profundo y astrofotografía de gran campo"
    ],
    "keyObservingSites": [
      "Campamento Playa Blanca",
      "Sendero Centenario",
      "Quebrada de Llanos de Challes"
    ],
    "bestSeason": "Septiembre a Abril",
    "officialUrl": "https://darksky.org",
    "imageUrl": ""
  },
  {
    "id": "ds-el-leoncito",
    "name": "Parque Nacional El Leoncito",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Argentina",
    "continent": "América del Sur",
    "region": "San Juan (Cordillera de los Andes)",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2020,
    "areaKm2": 897,
    "latitude": -31.8,
    "longitude": -69.2333,
    "description": "En el piedemonte andino de San Juan. Un paraíso de casi 900 km² protegido por ley nacional donde operan los complejos astronómicos CASLEO y CESCO gracias a más de 300 noches despejadas al año.",
    "highlights": [
      "Alberga el telescopio Jorge Sahade de 2.15 m (CASLEO)",
      "Excelente estabilidad del aire andino sin vientos turbulentos",
      "Senderismo nocturno entre guanacos y cardones gigantes"
    ],
    "keyObservingSites": [
      "Complejo Astronómico El Leoncito (CASLEO)",
      "Estación de Altura Carlos U. Cesco",
      "Barreal Blanco (Pampa del Leoncito)"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-argentina-villavicencio",
    "name": "Reserva Natural Villavicencio (Mendoza)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Argentina",
    "continent": "América del Sur",
    "region": "Mendoza (Precordillera de los Andes)",
    "bortleClass": 1,
    "sqm": 21.85,
    "designationYear": 2023,
    "areaKm2": 720,
    "latitude": -32.5292,
    "longitude": -69.0189,
    "description": "Protege más de 70.000 hectáreas de precordillera andina en Mendoza. Gracias a la barrera natural de las montañas y su plan de gestión de luminarias, ofrece un cielo diáfano de clase Bortle 1-2 ideal para el astroturismo y la ciencia.",
    "highlights": [
      "Cielos limpios de precordillera andina con más de 290 noches claras",
      "Actividades periódicas de astroturismo y cata de vinos bajo las estrellas",
      "Protección de flora y fauna nativa bajo cielos oscuros certificados"
    ],
    "keyObservingSites": [
      "Mirador del Caracol de Villavicencio",
      "Hotel Termas y Jardines Históricos",
      "Cruz de Paramillos (3.000 msnm)"
    ],
    "bestSeason": "Octubre a Mayo",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-argentina-tierradelfuego",
    "name": "Cielos Australes de Tierra del Fuego & Ushuaia",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Argentina",
    "continent": "América del Sur",
    "region": "Tierra del Fuego y Antártida",
    "bortleClass": 1,
    "sqm": 21.92,
    "designationYear": 2022,
    "areaKm2": 1200,
    "latitude": -54.8019,
    "longitude": -68.303,
    "description": "En el extremo meridional del continente americano, donde las noches de invierno se extienden hasta 17 horas de oscuridad ininterrumpida. Enclave privilegiado para avistar auroras australes y constelaciones polares del sur.",
    "highlights": [
      "Punto privilegiado para la observación de auroras australes en invierno",
      "Noches polares extensas con aire gélido sin turbulencias atmosféricas",
      "Horizontes australes limpios sobre el Canal Beagle y la cordillera fueguina"
    ],
    "keyObservingSites": [
      "Valle de Tierra Mayor y Las Cotorras",
      "Parque Nacional Tierra del Fuego (Bahía Lapataia)",
      "Paso Garibaldi y Lago Escondido"
    ],
    "bestSeason": "Mayo a Septiembre (invierno austral)",
    "officialUrl": "https://darksky.org",
    "imageUrl": ""
  },
  {
    "id": "ds-namib-rand",
    "name": "NamibRand Nature Reserve Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Namibia",
    "continent": "África",
    "region": "Desierto de Namib",
    "bortleClass": 1,
    "sqm": 22,
    "designationYear": 2012,
    "areaKm2": 2022,
    "latitude": -24.95,
    "longitude": 15.9833,
    "description": "En el desierto más antiguo del planeta. Una de las zonas más despobladas y secas de la Tierra, clasificada como Dark Sky de Nivel Oro con mediciones de SQM en el límite teórico de la oscuridad natural.",
    "highlights": [
      "Nivel Oro absoluto de DarkSky International",
      "Desierto sin contaminación lumínica en cientos de kilómetros",
      "Centro educativo Namib Desert Environmental Education Trust"
    ],
    "keyObservingSites": [
      "Sossusvlei & Deadvlei Sand Dunes",
      "Wolwedans Plateau Camp",
      "Kudu Plains"
    ],
    "bestSeason": "Mayo a Septiembre (Invierno seco)",
    "officialUrl": "https://darksky.org/places/namibrand-nature-reserve-dark-sky-reserve/",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-sutherland-karoo",
    "name": "Great Karoo & Sutherland Observatory",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Sudáfrica",
    "continent": "África",
    "region": "Northern Cape (Gran Karoo)",
    "bortleClass": 1,
    "sqm": 21.97,
    "designationYear": 2019,
    "areaKm2": 4500,
    "latitude": -32.3967,
    "longitude": 20.6617,
    "description": "La capital de la astronomía en el continente africano. En la meseta semiárida del Karoo a 1.760 m de altitud se erige el telescopio SALT (Southern African Large Telescope) con espejo de 11 metros.",
    "highlights": [
      "Sede del mayor telescopio óptico individual del hemisferio sur (SALT)",
      "Altitud de 1.760 metros con nula nubosidad e invierno helado y puro",
      "Observación de la Nebulosa de Carina y el Centro Galáctico en el cenit"
    ],
    "keyObservingSites": [
      "South African Astronomical Observatory (SAAO Plateau)",
      "Sterland Astro Land",
      "Rooi Kloof Wilderness"
    ],
    "bestSeason": "Abril a Septiembre (Invierno austral)",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-iriomote-ishigaki",
    "name": "Iriomote-Ishigaki National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Japón",
    "continent": "Asia",
    "region": "Prefectura de Okinawa (Islas Yaeyama)",
    "bortleClass": 1,
    "sqm": 21.85,
    "designationYear": 2018,
    "areaKm2": 406,
    "latitude": 24.3333,
    "longitude": 124.15,
    "description": "El primer Parque Dark Sky certificado en Japón. Gracias a su baja latitud (24°N), es uno de los pocos lugares de Japón donde se pueden contemplar 84 de las 88 constelaciones oficiales de la Unión Astronómica Internacional.",
    "highlights": [
      "Visibilidad de 84 de las 88 constelaciones celestes",
      "Primera designación oficial DarkSky en Japón",
      "Observación nocturna entre playas de coral y selva subtropical"
    ],
    "keyObservingSites": [
      "Mirador Hirakubozaki (Cabo Norte de Ishigaki)",
      "Playa de Kabira Bay",
      "Parque Natural de Iriomote"
    ],
    "bestSeason": "Todo el año",
    "officialUrl": "https://darksky.org/places/iriomote-ishigaki-national-park-dark-sky-park/",
    "imageUrl": ""
  },
  {
    "id": "ds-wadi-rum",
    "name": "Wadi Rum Protected Area",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Jordania",
    "continent": "Asia",
    "region": "Desierto de Aqaba",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2022,
    "areaKm2": 720,
    "latitude": 29.5736,
    "longitude": 35.4206,
    "description": "El Valle de la Luna jordano. Paisaje protegido por la UNESCO de monolitos de arenisca roja y cañones profundos habitados por beduinos, con una de las atmósferas más secas de Oriente Próximo.",
    "highlights": [
      "Cañones de roca rojiza y arena cobriza bajo millones de estrellas",
      "Tradición astronómica milenaria beduina de navegación celeste",
      "Campamentos ecológicos equipados con domos geodésicos transparentes"
    ],
    "keyObservingSites": [
      "Jebel Umm ad Dami (Cima más alta de Jordania, 1.854 m)",
      "Burdah Rock Bridge Camp",
      "Lawrence's Spring Canyon"
    ],
    "bestSeason": "Octubre a Abril",
    "officialUrl": "https://darksky.org",
    "imageUrl": "",
    "featured": true
  },
  {
    "id": "ds-aoraki-mackenzie",
    "name": "Aoraki Mackenzie Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Canterbury (Isla Sur)",
    "bortleClass": 1,
    "sqm": 21.97,
    "designationYear": 2012,
    "areaKm2": 4367,
    "latitude": -43.7333,
    "longitude": 170.1,
    "description": "Ubicada en la meseta de Mackenzie alrededor del monte Aoraki/Mount Cook. Famosa por sus vistas meridionales del Centro Galáctico, las Nubes de Magallanes y la Aurora Austral sobre lagos turquesa.",
    "highlights": [
      "Nubes de Magallanes y Cruz del Sur con nitidez suprema",
      "Posibilidad de fotografiar Auroras Australes sobre glaciares",
      "Sede del Observatorio Mount John de la Universidad de Canterbury"
    ],
    "keyObservingSites": [
      "Mount John Observatory & Lake Tekapo",
      "Lake Pukaki Shoreline",
      "Aoraki/Mount Cook National Park Village"
    ],
    "bestSeason": "Todo el año (Especialmente Otoño e Invierno austral)",
    "officialUrl": "https://darksky.org/places/aoraki-mackenzie-dark-sky-reserve/",
    "imageUrl": "/images/regions/darksky_nz_aoraki_default.jpg",
    "featured": true
  },
  {
    "id": "ds-warrumbungle",
    "name": "Warrumbungle National Park Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Nueva Gales del Sur",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2016,
    "areaKm2": 233,
    "latitude": -31.2833,
    "longitude": 148.9833,
    "description": "El primer Parque Dark Sky certificado en Australia. Enclavado en una cordillera volcánica escarpada que alberga el Observatorio Siding Spring, el principal observatorio óptico de investigación de Australia.",
    "highlights": [
      "Primer Parque de Cielo Oscuro certificado en el continente australiano",
      "Sede del Anglo-Australian Telescope de 3.9 metros",
      "Agujas volcánicas espectaculares (The Breadknife) bajo la Vía Láctea austral"
    ],
    "keyObservingSites": [
      "Siding Spring Observatory Visitors Centre",
      "Canyon Camp & Belougery Split Rock",
      "Whitegum Lookout"
    ],
    "bestSeason": "Marzo a Noviembre",
    "officialUrl": "https://darksky.org",
    "imageUrl": "/images/regions/australia_warrumbungle_default.jpg",
    "featured": true
  },
  {
    "id": "ds-alpes-azur-mercantour",
    "name": "Alpes Azur Mercantour",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Francia",
    "bortleClass": 2,
    "sqm": 21.51,
    "designationYear": 2019,
    "latitude": 46.2108,
    "longitude": 2.2089,
    "description": "Certificación oficial de DarkSky International en Francia (Francia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.51 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Alpes Azur Mercantour",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-naturel-r-gional-de-mille",
    "name": "Parc naturel régional de Millevaches en Limousin",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Francia",
    "bortleClass": 2,
    "sqm": 21.58,
    "designationYear": 2019,
    "latitude": 46.27,
    "longitude": 2.2465,
    "description": "Certificación oficial de DarkSky International en Francia (Francia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.58 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc naturel régional de Millevaches en Limousin",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-naturel-r-gional-du-verco",
    "name": "Parc naturel régional du Vercors",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Francia",
    "bortleClass": 2,
    "sqm": 21.67,
    "designationYear": 2017,
    "latitude": 46.2412,
    "longitude": 2.1985,
    "description": "Certificación oficial de DarkSky International en Francia (Francia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc naturel régional du Vercors",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-naturel-r-gional-du-morva",
    "name": "Parc naturel régional du Morvan",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Francia",
    "bortleClass": 2,
    "sqm": 21.87,
    "designationYear": 2018,
    "latitude": 46.226,
    "longitude": 2.1713,
    "description": "Certificación oficial de DarkSky International en Francia (Francia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc naturel régional du Morvan",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-naturel-r-gional-des-land",
    "name": "Parc naturel régional des Landes de Gascogne",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Francia",
    "continent": "Europa",
    "region": "Francia",
    "bortleClass": 2,
    "sqm": 21.5,
    "designationYear": 2017,
    "latitude": 46.2876,
    "longitude": 2.2489,
    "description": "Certificación oficial de DarkSky International en Francia (Francia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc naturel régional des Landes de Gascogne",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-naturpark-attersee-traunsee",
    "name": "Naturpark Attersee-Traunsee",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Austria",
    "continent": "Europa",
    "region": "Austria",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2011,
    "latitude": 47.541,
    "longitude": 14.5957,
    "description": "Certificación oficial de DarkSky International en Austria (Austria). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Naturpark Attersee-Traunsee",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/austria_eisenwurzen_default.jpg"
  },
  {
    "id": "ds-eisenwurzen",
    "name": "Eisenwurzen",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Austria",
    "continent": "Europa",
    "region": "Austria",
    "bortleClass": 2,
    "sqm": 21.51,
    "designationYear": 2013,
    "latitude": 47.4514,
    "longitude": 14.5925,
    "description": "Certificación oficial de DarkSky International en Austria (Austria). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.51 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Eisenwurzen",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wei-bach-nature-park",
    "name": "Weißbach Nature Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Austria",
    "continent": "Europa",
    "region": "Austria",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2023,
    "latitude": 47.509,
    "longitude": 14.6253,
    "description": "Certificación oficial de DarkSky International en Austria (Austria). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Weißbach Nature Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-rh-n",
    "name": "Rhön",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2018,
    "latitude": 51.1993,
    "longitude": 10.4795,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.82 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Rhön",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-eifel-national-park",
    "name": "Eifel National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Renania del Norte-Westfalia",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2014,
    "latitude": 50.5692,
    "longitude": 6.4408,
    "description": "Certificación oficial de DarkSky International en Alemania. Espacio de excepcional valor paisajístico y astronómico preservado en el oeste alemán mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Observatorio Astronómico de Vogelsang IP",
      "Área de observación nocturna y cielo abierto",
      "Urft Reservoir"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/germany_eifel_default.jpg",
    "featured": true
  },
  {
    "id": "ds-winkelmoosalm",
    "name": "Winkelmoosalm",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2016,
    "latitude": 51.1033,
    "longitude": 10.3755,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Winkelmoosalm",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fulda",
    "name": "Fulda",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 2,
    "sqm": 21.62,
    "designationYear": 2016,
    "latitude": 51.1673,
    "longitude": 10.4915,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fulda",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-pellworm-star-island",
    "name": "Pellworm Star Island",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 3,
    "sqm": 21.55,
    "designationYear": 2019,
    "latitude": 51.1137,
    "longitude": 10.4179,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.55 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Pellworm Star Island",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-spiekeroog-star-island",
    "name": "Spiekeroog Star Island",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 3,
    "sqm": 21.87,
    "designationYear": 2011,
    "latitude": 51.1713,
    "longitude": 10.4723,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Spiekeroog Star Island",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-eiweiler-star-village",
    "name": "Eiweiler Star Village",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 3,
    "sqm": 21.67,
    "designationYear": 2016,
    "latitude": 51.1401,
    "longitude": 10.4251,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Eiweiler Star Village",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bavarian-forest",
    "name": "Bavarian Forest",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Alemania",
    "continent": "Europa",
    "region": "Alemania",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2023,
    "latitude": 51.2001,
    "longitude": 10.4795,
    "description": "Certificación oficial de DarkSky International en Alemania (Alemania). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bavarian Forest",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-st-repark-p-tschent-putscheid",
    "name": "Stärepark Pëtschent Putscheid",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Luxemburgo",
    "continent": "Europa",
    "region": "Luxemburgo",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2019,
    "latitude": 49.7473,
    "longitude": 6.1712,
    "description": "Certificación oficial de DarkSky International en Luxemburgo (Luxemburgo). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Stärepark Pëtschent Putscheid",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-aenos-national-park",
    "name": "Parque Nacional del Monte Enos (Aenos National Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Grecia",
    "continent": "Europa",
    "region": "Cefalonia (Islas Jónicas)",
    "bortleClass": 2,
    "sqm": 21.85,
    "designationYear": 2018,
    "latitude": 39.0662,
    "longitude": 21.8219,
    "description": "Certificación oficial de DarkSky International en Grecia (Grecia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.85 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Aenos National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/greece_aenos_default.jpg"
  },
  {
    "id": "ds-hortob-gy-national-park",
    "name": "Hortobágy National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Hungría",
    "continent": "Europa",
    "region": "Hungría",
    "bortleClass": 2,
    "sqm": 21.81,
    "designationYear": 2013,
    "latitude": 47.1713,
    "longitude": 19.5057,
    "description": "Certificación oficial de DarkSky International en Hungría (Hungría). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.81 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hortobágy National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-zselic-national-landscape-prot",
    "name": "Zselic National Landscape Protection Area / Zselic Starry Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Hungría",
    "continent": "Europa",
    "region": "Hungría",
    "bortleClass": 2,
    "sqm": 21.58,
    "designationYear": 2010,
    "latitude": 47.1849,
    "longitude": 19.5489,
    "description": "Certificación oficial de DarkSky International en Hungría (Hungría). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.58 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Zselic National Landscape Protection Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-b-kk-national-park",
    "name": "Bükk National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Hungría",
    "continent": "Europa",
    "region": "Hungría",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2014,
    "latitude": 47.1033,
    "longitude": 19.5673,
    "description": "Certificación oficial de DarkSky International en Hungría (Hungría). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bükk National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sopotnia-wielka-croacia",
    "name": "Sopotnia Wielka",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Polonia",
    "continent": "Europa",
    "region": "Silesia (Beskids)",
    "bortleClass": 2,
    "sqm": 21.85,
    "designationYear": 2012,
    "latitude": 51.9674,
    "longitude": 19.1379,
    "description": "Certificación oficial de DarkSky International en Polonia (Polonia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.85 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sopotnia Wielka CROACIA",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-petrova-gora-biljeg-vrani-kame",
    "name": "Petrova Gora – Biljeg (Vrani Kamen)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Croacia",
    "continent": "Europa",
    "region": "Karlovac / Sisak-Moslavina",
    "bortleClass": 2,
    "sqm": 21.77,
    "designationYear": 2010,
    "latitude": 51.8778,
    "longitude": 19.1939,
    "description": "Certificación oficial de DarkSky International en Polonia (Polonia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Petrova Gora-Biljeg Vrani Kamen",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-de-boschplaat-lauwersmeer-nati",
    "name": "Parque Nacional Lauwersmeer (Lauwersmeer National Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Países Bajos",
    "continent": "Europa",
    "region": "Frisia / Groningen",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2016,
    "latitude": 53.3775,
    "longitude": 6.2356,
    "description": "Certificación oficial de DarkSky International en Países Bajos. Parque nacional de humedales y costas abiertas junto al Mar de Frisia con cielos nocturnos excepcionales libres de contaminación lumínica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y plataformas de observación sobre las marismas del norte"
    ],
    "keyObservingSites": [
      "Hemelplatform Lauwersmeer",
      "Activiteitencentrum Lauwersnest",
      "Vlinderbalg"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/netherlands_lauwersmeer_default.jpg",
    "featured": true
  },
  {
    "id": "ds-de-boschplaat",
    "name": "De Boschplaat (Terschelling)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Países Bajos",
    "continent": "Europa",
    "region": "Frisia (Terschelling)",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2015,
    "latitude": 53.4419,
    "longitude": 5.4581,
    "description": "Primer Parque Internacional de Cielo Oscuro de los Países Bajos en el extremo oriental de la isla de Terschelling frente al Mar de Wadden.",
    "highlights": [
      "Primer Parque Dark Sky de los Países Bajos (2015)",
      "Horizontes insulares abiertos frente al Mar del Norte",
      "Reserva natural protegida sin alumbrado artificial"
    ],
    "keyObservingSites": [
      "Strandovergang Oosterend",
      "Drenkelingenhuisje",
      "Groede"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-mayo-dark-sky-park",
    "name": "Mayo Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Irlanda",
    "continent": "Europa",
    "region": "Irlanda",
    "bortleClass": 2,
    "sqm": 21.71,
    "designationYear": 2017,
    "latitude": 53.1016,
    "longitude": -7.6641,
    "description": "Certificación oficial de DarkSky International en Irlanda (Irlanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Mayo Dark Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-vre-pasvik-national-park",
    "name": "Øvre Pasvik National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Noruega",
    "continent": "Europa",
    "region": "Noruega",
    "bortleClass": 2,
    "sqm": 21.83,
    "designationYear": 2017,
    "latitude": 60.4056,
    "longitude": 8.4713,
    "description": "Certificación oficial de DarkSky International en Noruega (Noruega). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.83 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Øvre Pasvik National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-syrj-vaara-dark-sky-park",
    "name": "Syrjävaara Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Finlandia",
    "continent": "Europa",
    "region": "Finlandia",
    "bortleClass": 2,
    "sqm": 21.9,
    "designationYear": 2018,
    "latitude": 61.9801,
    "longitude": 25.7034,
    "description": "Certificación oficial de DarkSky International en Finlandia (Finlandia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.9 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Syrjävaara Dark Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-m-n-nyord",
    "name": "Møn & Nyord",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2015,
    "latitude": 56.3367,
    "longitude": 9.5202,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Møn & Nyord",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/denmark_mon_nyord_default.jpg",
    "featured": true
  },
  {
    "id": "ds-dark-sky-park-bulbjerg",
    "name": "Dark Sky Park Bulbjerg",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2016,
    "latitude": 56.2271,
    "longitude": 9.5698,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Dark Sky Park Bulbjerg",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-mand",
    "name": "Mandø",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2016,
    "latitude": 56.2655,
    "longitude": 9.5618,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.82 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Mandø",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-island-of-anholt",
    "name": "Island of Anholt",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 3,
    "sqm": 21.52,
    "designationYear": 2010,
    "latitude": 56.2303,
    "longitude": 9.5322,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.52 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Island of Anholt",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kyritz-ruppiner-heath",
    "name": "Kyritz-Ruppiner Heath",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 2,
    "sqm": 21.67,
    "designationYear": 2013,
    "latitude": 56.2695,
    "longitude": 9.4242,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kyritz-Ruppiner Heath",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-nossentiner-schwinzer-heide-na",
    "name": "Nossentiner/Schwinzer Heide Nature Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Dinamarca",
    "continent": "Europa",
    "region": "Dinamarca",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2022,
    "latitude": 56.3375,
    "longitude": 9.441,
    "description": "Certificación oficial de DarkSky International en Dinamarca (Dinamarca). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.82 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Nossentiner",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-gantrisch-dark-sky-zone",
    "name": "Parque Natural Gantrisch (Gantrisch Dark Sky Zone)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Suiza",
    "continent": "Europa",
    "region": "Berna (Prealpes Berneses)",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2010,
    "latitude": 46.823,
    "longitude": 8.2283,
    "description": "Certificación oficial de DarkSky International en Suiza (Suiza). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Gantrisch Dark Sky Zone",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/switzerland_gantrisch_default.jpg"
  },
  {
    "id": "ds-northumberland-national-park-k",
    "name": "Northumberland National Park + Kielder Water & Forest Park (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2010,
    "latitude": 52.3075,
    "longitude": -1.1103,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Northumberland National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/uk_england_northumberland_default.jpg",
    "featured": true
  },
  {
    "id": "ds-bodmin-moor",
    "name": "Bodmin Moor",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2010,
    "latitude": 52.3187,
    "longitude": -1.2239,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bodmin Moor",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cranborne-chase",
    "name": "Cranborne Chase",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2016,
    "latitude": 52.4115,
    "longitude": -1.1399,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cranborne Chase",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-north-york-moors-national-park",
    "name": "North York Moors National Park (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.6,
    "designationYear": 2022,
    "latitude": 52.3795,
    "longitude": -1.1279,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.6 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de North York Moors National Park (Zona de auroras ocasionales)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-yorkshire-dales-national-park",
    "name": "Yorkshire Dales National Park (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2015,
    "latitude": 52.3323,
    "longitude": -1.1831,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Yorkshire Dales National Park (Zona de auroras ocasionales)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-west-penwith",
    "name": "West Penwith",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2010,
    "latitude": 52.3187,
    "longitude": -1.1047,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de West Penwith",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-thorington-street-suffolk",
    "name": "Thorington Street, Suffolk",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Inglaterra",
    "bortleClass": 2,
    "sqm": 21.71,
    "designationYear": 2013,
    "latitude": 52.3723,
    "longitude": -1.1303,
    "description": "Certificación oficial de DarkSky International en Inglaterra (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Thorington Street, Suffolk",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bannau-brycheiniog-brecon-beac",
    "name": "Bannau Brycheiniog / Brecon Beacons National Park (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2013,
    "latitude": 51.8837,
    "longitude": -3.4368,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Primera Reserva Internacional de Cielo Oscuro de Gales con crestas glaciares y cielos limpios.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bannau Brycheiniog",
      "Usk Reservoir",
      "Llangorse Lake"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/uk_wales_brecon_default.jpg",
    "featured": true
  },
  {
    "id": "ds-eryri-snowdonia-national-park",
    "name": "Eryri / Snowdonia National Park (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2020,
    "latitude": 52.1371,
    "longitude": -3.8613,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.88 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Eryri",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-elan-valley-estate",
    "name": "Elan Valley Estate",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2023,
    "latitude": 52.1635,
    "longitude": -3.8349,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Elan Valley Estate",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-presteigne-norton",
    "name": "Presteigne & Norton",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 2,
    "sqm": 21.58,
    "designationYear": 2016,
    "latitude": 52.1451,
    "longitude": -3.7605,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.58 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Presteigne & Norton",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-gower-national-landscape",
    "name": "Gower National Landscape (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2017,
    "latitude": 52.0819,
    "longitude": -3.7981,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Gower National Landscape (Zona de auroras ocasionales)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-ynys-enlli-bardsey-island",
    "name": "Ynys Enlli / Bardsey Island (Zona de auroras ocasionales)",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Gales",
    "bortleClass": 3,
    "sqm": 21.62,
    "designationYear": 2011,
    "latitude": 52.1363,
    "longitude": -3.8205,
    "description": "Certificación oficial de DarkSky International en Gales (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Ynys Enlli",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-galloway-forest-park",
    "name": "Galloway Forest Park (Zona de auroras)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2009,
    "latitude": 55.0833,
    "longitude": -4.5167,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Primer Parque Internacional de Cielo Oscuro del Reino Unido con extensos bosques y lagos en el suroeste escocés.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Kirroughtree Visitor Centre",
      "Clatteringshaws Loch",
      "Glentrool"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/uk_scotland_galloway_default.jpg",
    "featured": true
  },
  {
    "id": "ds-coll",
    "name": "Coll (Zona de auroras)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2011,
    "latitude": 56.5491,
    "longitude": -4.1866,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Coll (Zona de auroras)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-moffat",
    "name": "Moffat (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.93,
    "designationYear": 2019,
    "latitude": 56.5251,
    "longitude": -4.2738,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.93 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Moffat (Zona de auroras ocasionales)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-north-ronaldsay",
    "name": "North Ronaldsay (Zona de auroras)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2019,
    "latitude": 56.5587,
    "longitude": -4.1458,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de North Ronaldsay (Zona de auroras)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-isle-of-rum",
    "name": "Isle of Rum (Zona de auroras)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.73,
    "designationYear": 2013,
    "latitude": 56.4163,
    "longitude": -4.2026,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.73 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Isle of Rum (Zona de auroras)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-orkney",
    "name": "Orkney (Zona de auroras)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Escocia",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2023,
    "latitude": 56.4547,
    "longitude": -4.133,
    "description": "Certificación oficial de DarkSky International en Escocia (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Orkney (Zona de auroras)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-om-dark-sky-park-observatory-d",
    "name": "OM Dark Sky Park & Observatory / Davagh Forest (Zona de auroras ocasionales)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Irlanda del Norte",
    "bortleClass": 2,
    "sqm": 21.92,
    "designationYear": 2018,
    "latitude": 54.8533,
    "longitude": -6.4547,
    "description": "Certificación oficial de DarkSky International en Irlanda del Norte (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.92 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de OM Dark Sky Park & Observatory",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sark-la-primera-isla-del-mundo",
    "name": "Sark: la primera isla del mundo declarada comunidad cielo oscuro",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Reino Unido",
    "continent": "Europa",
    "region": "Islas del Canal",
    "bortleClass": 2,
    "sqm": 21.66,
    "designationYear": 2015,
    "latitude": 49.4311,
    "longitude": -2.3827,
    "description": "Certificación oficial de DarkSky International en Islas del Canal (Reino Unido). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.66 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sark: la primera isla del mundo declarada comunidad cielo oscuro",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-pipe-spring-national-monument",
    "name": "Pipe Spring National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2022,
    "latitude": 34.0489,
    "longitude": -111.0161,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Pipe Spring National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-chiricahua-national-monument",
    "name": "Chiricahua National Monument.",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2010,
    "latitude": 34.0313,
    "longitude": -111.0593,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Chiricahua National Monument.",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-grand-canyon-parashant-nationa",
    "name": "Grand Canyon-Parashant National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2010,
    "latitude": 33.9737,
    "longitude": -111.1345,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Grand Canyon-Parashant National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-oracle-state-park",
    "name": "Oracle State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.51,
    "designationYear": 2017,
    "latitude": 34.1217,
    "longitude": -111.0153,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.51 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Oracle State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sedona-1",
    "name": "Sedona",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2018,
    "latitude": 33.9977,
    "longitude": -111.1065,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sedona",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-camp-verde",
    "name": "Camp Verde",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2019,
    "latitude": 34.0625,
    "longitude": -111.1697,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Camp Verde",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fountain-hills",
    "name": "Fountain Hills",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.87,
    "designationYear": 2014,
    "latitude": 34.0473,
    "longitude": -111.0353,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fountain Hills",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kartchner-caverns-state-park",
    "name": "Kartchner Caverns State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2011,
    "latitude": 34.0657,
    "longitude": -111.0297,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kartchner Caverns State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-petrified-forest-national-park",
    "name": "Petrified Forest National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2015,
    "latitude": 34.0913,
    "longitude": -111.0433,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.88 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Petrified Forest National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-tumac-cori-national-historical",
    "name": "Tumacácori National Historical Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arizona",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2010,
    "latitude": 34.0457,
    "longitude": -111.0945,
    "description": "Certificación oficial de DarkSky International en Arizona (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.84 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Tumacácori National Historical Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-anza-borrego-desert-state-park",
    "name": "Anza-Borrego Desert State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "California",
    "bortleClass": 2,
    "sqm": 21.63,
    "designationYear": 2011,
    "latitude": 36.7807,
    "longitude": -119.4771,
    "description": "Certificación oficial de DarkSky International en California (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.63 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Anza-Borrego Desert State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-great-sand-dunes-national-park",
    "name": "Great Sand Dunes National Park & Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.87,
    "designationYear": 2018,
    "latitude": 39.5245,
    "longitude": -105.7093,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Great Sand Dunes National Park & Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-slumgullion-center",
    "name": "Slumgullion Center",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.71,
    "designationYear": 2010,
    "latitude": 39.5789,
    "longitude": -105.7349,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Slumgullion Center",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-crestone",
    "name": "Crestone.",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2019,
    "latitude": 39.5493,
    "longitude": -105.7829,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Crestone.",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-hovenweep-national-monument",
    "name": "Hovenweep National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.55,
    "designationYear": 2018,
    "latitude": 39.6061,
    "longitude": -105.7877,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.55 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hovenweep National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-westcliffe-and-silver-cliff",
    "name": "Westcliffe and Silver Cliff",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2020,
    "latitude": 39.5325,
    "longitude": -105.7085,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Westcliffe and Silver Cliff",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-norwood",
    "name": "Norwood",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Colorado",
    "bortleClass": 2,
    "sqm": 21.73,
    "designationYear": 2010,
    "latitude": 39.6125,
    "longitude": -105.7861,
    "description": "Certificación oficial de DarkSky International en Colorado (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.73 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Norwood",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wood-river-valley",
    "name": "Wood River Valley",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Idaho",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2012,
    "latitude": 44.1146,
    "longitude": -114.69,
    "description": "Certificación oficial de DarkSky International en Idaho (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wood River Valley",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-craters-of-the-moon-national-m",
    "name": "Craters of the Moon National Monument and Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Idaho",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2017,
    "latitude": 44.1154,
    "longitude": -114.71,
    "description": "Certificación oficial de DarkSky International en Idaho (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Craters of the Moon National Monument and Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-ketchum",
    "name": "Ketchum",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Idaho",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2019,
    "latitude": 44.0802,
    "longitude": -114.6996,
    "description": "Certificación oficial de DarkSky International en Idaho (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Ketchum",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-rocks-national-reserve",
    "name": "City of Rocks National Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Idaho",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2010,
    "latitude": 44.1098,
    "longitude": -114.6708,
    "description": "Certificación oficial de DarkSky International en Idaho (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Rocks National Reserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-weber-county-north-fork-park",
    "name": "Weber County North Fork Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2016,
    "latitude": 39.2458,
    "longitude": -111.0545,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.84 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Weber County North Fork Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-dead-horse-point-state-park",
    "name": "Dead Horse Point State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.79,
    "designationYear": 2018,
    "latitude": 39.3882,
    "longitude": -111.0153,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.79 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Dead Horse Point State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-goblin-valley-state-park",
    "name": "Goblin Valley State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2011,
    "latitude": 39.245,
    "longitude": -111.0937,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Goblin Valley State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-antelope-island-state-park",
    "name": "Antelope Island State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2014,
    "latitude": 39.3578,
    "longitude": -111.0249,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Antelope Island State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cedar-breaks-national-monument",
    "name": "Cedar Breaks National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.55,
    "designationYear": 2010,
    "latitude": 39.361,
    "longitude": -111.0833,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.55 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cedar Breaks National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-steinaker-state-park",
    "name": "Steinaker State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2013,
    "latitude": 39.3058,
    "longitude": -111.0985,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Steinaker State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-torrey",
    "name": "Torrey",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.51,
    "designationYear": 2019,
    "latitude": 39.3202,
    "longitude": -111.0945,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.51 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Torrey",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-timpanogos-cave-national-monum",
    "name": "Timpanogos Cave National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.77,
    "designationYear": 2017,
    "latitude": 39.3666,
    "longitude": -111.0425,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Timpanogos Cave National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bluff",
    "name": "Bluff",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.5,
    "designationYear": 2017,
    "latitude": 39.333,
    "longitude": -111.0313,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bluff",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-the-city-of-moab",
    "name": "The City of Moab",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 3,
    "sqm": 21.64,
    "designationYear": 2022,
    "latitude": 39.2938,
    "longitude": -111.1409,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de The City of Moab",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-town-of-castle-valley",
    "name": "Town of Castle Valley",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 3,
    "sqm": 21.71,
    "designationYear": 2018,
    "latitude": 39.3338,
    "longitude": -111.0497,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Town of Castle Valley",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-springdale",
    "name": "Springdale",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.81,
    "designationYear": 2013,
    "latitude": 39.2722,
    "longitude": -111.1673,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.81 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Springdale",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-snow-canyon-state-park",
    "name": "Snow Canyon State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Utah",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2018,
    "latitude": 39.385,
    "longitude": -111.0577,
    "description": "Certificación oficial de DarkSky International en Utah (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Snow Canyon State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-devil-s-sinkhole-state-natural",
    "name": "Devil's Sinkhole State Natural Area.",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2018,
    "latitude": 31.9926,
    "longitude": -99.8362,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Devil's Sinkhole State Natural Area.",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-big-bend-national-park",
    "name": "Big Bend National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2021,
    "latitude": 32.0078,
    "longitude": -99.8314,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Big Bend National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-copper-breaks-state-park",
    "name": "Copper Breaks State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2012,
    "latitude": 32.0278,
    "longitude": -99.8674,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Copper Breaks State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-dripping-springs",
    "name": "Dripping Springs",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.58,
    "designationYear": 2015,
    "latitude": 31.9022,
    "longitude": -99.9794,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.58 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Dripping Springs",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-enchanted-rock-state-natural-a",
    "name": "Enchanted Rock State Natural Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2012,
    "latitude": 31.9318,
    "longitude": -99.9714,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Enchanted Rock State Natural Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-horseshoe-bay",
    "name": "Horseshoe Bay",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.93,
    "designationYear": 2012,
    "latitude": 31.983,
    "longitude": -99.937,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.93 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Horseshoe Bay",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-big-bend-ranch-state-park",
    "name": "Big Bend Ranch State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.52,
    "designationYear": 2018,
    "latitude": 31.9942,
    "longitude": -99.9346,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.52 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Big Bend Ranch State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-devils-river-state-natural-are",
    "name": "Devils River State Natural Area - Del Norte Unit",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2018,
    "latitude": 32.0086,
    "longitude": -99.8514,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Devils River State Natural Area - Del Norte Unit",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sierra-la-rana-development-alp",
    "name": "Sierra La Rana Development - Alpine",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2014,
    "latitude": 31.943,
    "longitude": -99.869,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sierra La Rana Development - Alpine",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lost-creek-development-austin",
    "name": "Lost Creek Development - Austin",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2012,
    "latitude": 31.919,
    "longitude": -99.8762,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lost Creek Development - Austin",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-u-bar-u-camp-retreat-center",
    "name": "U Bar U Camp & Retreat Center",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.5,
    "designationYear": 2022,
    "latitude": 31.9526,
    "longitude": -99.8466,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de U Bar U Camp & Retreat Center",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-south-llano-river-state-park",
    "name": "South Llano River State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.83,
    "designationYear": 2016,
    "latitude": 31.9542,
    "longitude": -99.9058,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.83 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de South Llano River State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-river-hills-neighborhood-westl",
    "name": "River Hills Neighborhood - Westlake",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2013,
    "latitude": 31.9726,
    "longitude": -99.9402,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de River Hills Neighborhood - Westlake",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wimberley-valley",
    "name": "Wimberley Valley",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2017,
    "latitude": 31.9902,
    "longitude": -99.857,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wimberley Valley",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lakewood-village",
    "name": "Lakewood Village",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 3,
    "sqm": 21.53,
    "designationYear": 2020,
    "latitude": 31.9142,
    "longitude": -99.9354,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lakewood Village",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-fredericksburg",
    "name": "City of Fredericksburg",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 3,
    "sqm": 21.62,
    "designationYear": 2016,
    "latitude": 32.0022,
    "longitude": -99.933,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Fredericksburg",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-milton-reimers-ranch-park",
    "name": "Milton Reimers Ranch Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.72,
    "designationYear": 2014,
    "latitude": 32.0262,
    "longitude": -99.8466,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.72 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Milton Reimers Ranch Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lyndon-b-johnson-national-hist",
    "name": "Lyndon B. Johnson National Historical Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.67,
    "designationYear": 2017,
    "latitude": 31.899,
    "longitude": -99.9402,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lyndon B. Johnson National Historical Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-black-gap-wildlife-management-",
    "name": "Black Gap Wildlife Management Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.55,
    "designationYear": 2011,
    "latitude": 31.9006,
    "longitude": -99.9194,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.55 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Black Gap Wildlife Management Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-blanco",
    "name": "City of Blanco",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 3,
    "sqm": 21.79,
    "designationYear": 2015,
    "latitude": 32.0158,
    "longitude": -99.869,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.79 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Blanco",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-bee-cave",
    "name": "City of Bee Cave",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 3,
    "sqm": 21.85,
    "designationYear": 2017,
    "latitude": 31.9806,
    "longitude": -99.957,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.85 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Bee Cave",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-jonestown",
    "name": "City of Jonestown",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 3,
    "sqm": 21.61,
    "designationYear": 2017,
    "latitude": 31.9598,
    "longitude": -99.8658,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Jonestown",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-shield-ranch-barton-creek",
    "name": "Shield Ranch Barton Creek",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2013,
    "latitude": 32.035,
    "longitude": -99.8258,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Shield Ranch Barton Creek",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-liberty-hill",
    "name": "Liberty Hill",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2012,
    "latitude": 31.9446,
    "longitude": -99.849,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Liberty Hill",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-caprock-canyons-state-park-and",
    "name": "Caprock Canyons State Park and Trailway",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Texas",
    "bortleClass": 2,
    "sqm": 21.67,
    "designationYear": 2013,
    "latitude": 31.891,
    "longitude": -99.8234,
    "description": "Certificación oficial de DarkSky International en Texas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Caprock Canyons State Park and Trailway",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-the-headlands",
    "name": "The Headlands",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.81,
    "designationYear": 2023,
    "latitude": 44.306,
    "longitude": -85.5656,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.81 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de The Headlands",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-dr-t-k-lawless-park",
    "name": "Dr. T.K. Lawless Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.69,
    "designationYear": 2022,
    "latitude": 44.39,
    "longitude": -85.564,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.69 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Dr. T.K. Lawless Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-port-crescent-state-park",
    "name": "Port Crescent State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.93,
    "designationYear": 2015,
    "latitude": 44.3892,
    "longitude": -85.6432,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.93 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Port Crescent State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lake-hudson-recreation-area",
    "name": "Lake Hudson Recreation Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2011,
    "latitude": 44.3684,
    "longitude": -85.6688,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lake Hudson Recreation Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-beaver-island",
    "name": "Beaver Island",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 3,
    "sqm": 21.53,
    "designationYear": 2012,
    "latitude": 44.3212,
    "longitude": -85.5608,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Beaver Island",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-keweenaw-dark-sky-park",
    "name": "Keweenaw Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2014,
    "latitude": 44.246,
    "longitude": -85.62,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Keweenaw Dark Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-north-manitou-light-station",
    "name": "North Manitou Light Station",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Míchigan",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2014,
    "latitude": 44.3324,
    "longitude": -85.6776,
    "description": "Certificación oficial de DarkSky International en Michigan (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de North Manitou Light Station",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-glacier-national-park",
    "name": "Glacier National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Montana",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2017,
    "latitude": 46.9301,
    "longitude": -110.3298,
    "description": "Certificación oficial de DarkSky International en Montana (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.78 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Glacier National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_us_glacier_default.jpg"
  },
  {
    "id": "ds-medicine-line-dark-sky-sanctua",
    "name": "Medicine Line Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Montana",
    "bortleClass": 1,
    "sqm": 21.91,
    "designationYear": 2011,
    "latitude": 46.8069,
    "longitude": -110.401,
    "description": "Certificación oficial de DarkSky International en Montana (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Medicine Line Dark Sky Sanctuary",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-thompson-chain-of-lakes",
    "name": "Thompson Chain of Lakes",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Montana",
    "bortleClass": 2,
    "sqm": 21.79,
    "designationYear": 2014,
    "latitude": 46.8365,
    "longitude": -110.2946,
    "description": "Certificación oficial de DarkSky International en Montana (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.79 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Thompson Chain of Lakes",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-el-vado-lake-state-park",
    "name": "El Vado Lake State Park.",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2023,
    "latitude": 34.5879,
    "longitude": -105.8533,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de El Vado Lake State Park.",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wheeler-peak-wilderness",
    "name": "Wheeler Peak Wilderness",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2015,
    "latitude": 34.5447,
    "longitude": -105.8629,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wheeler Peak Wilderness",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-clayton-lake-state-park",
    "name": "Clayton Lake State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2018,
    "latitude": 34.4591,
    "longitude": -105.9061,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Clayton Lake State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-valles-caldera-national-preser",
    "name": "Valles Caldera National Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.58,
    "designationYear": 2021,
    "latitude": 34.5783,
    "longitude": -105.9341,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.58 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Valles Caldera National Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-gila-cliff-dwellings-national-",
    "name": "Gila Cliff Dwellings National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2015,
    "latitude": 34.5927,
    "longitude": -105.8517,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Gila Cliff Dwellings National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-capulin-volcano-national-monum",
    "name": "Capulin Volcano National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.71,
    "designationYear": 2011,
    "latitude": 34.5847,
    "longitude": -105.8341,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Capulin Volcano National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bluebird-park",
    "name": "Bluebird Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2019,
    "latitude": 34.4551,
    "longitude": -105.8885,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bluebird Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-ute-lake-state-park",
    "name": "Ute Lake State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2018,
    "latitude": 34.5903,
    "longitude": -105.8317,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Ute Lake State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fort-union-national-monument",
    "name": "Fort Union National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.74,
    "designationYear": 2021,
    "latitude": 34.5127,
    "longitude": -105.8741,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.74 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fort Union National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-salinas-pueblo-missions-nation",
    "name": "Salinas Pueblo Missions National Monument",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 3,
    "sqm": 21.54,
    "designationYear": 2012,
    "latitude": 34.5871,
    "longitude": -105.8325,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Salinas Pueblo Missions National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bosque-del-apache-national-wil",
    "name": "Bosque del Apache National Wildlife Refuge",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nuevo México",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2020,
    "latitude": 34.5007,
    "longitude": -105.7957,
    "description": "Certificación oficial de DarkSky International en New Mexico (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bosque del Apache National Wildlife Refuge",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-mayland-earth-to-sky-park",
    "name": "Mayland Earth-to-Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Carolina del Norte",
    "bortleClass": 2,
    "sqm": 21.93,
    "designationYear": 2022,
    "latitude": 35.798,
    "longitude": -79.0081,
    "description": "Certificación oficial de DarkSky International en North Carolina (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.93 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Mayland Earth-to-Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cape-lookout-national-seashore",
    "name": "Cape Lookout National Seashore",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Carolina del Norte",
    "bortleClass": 2,
    "sqm": 21.59,
    "designationYear": 2020,
    "latitude": 35.7484,
    "longitude": -79.0041,
    "description": "Certificación oficial de DarkSky International en North Carolina (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.59 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cape Lookout National Seashore",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-pari",
    "name": "PARI (Pisgah Astronomical Research Institute)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Carolina del Norte",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2023,
    "latitude": 35.7684,
    "longitude": -78.9769,
    "description": "Certificación oficial de DarkSky International en North Carolina (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de PARI (Pisgah Astronomical Research Institute)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-prineville-reservoir-state-par",
    "name": "Prineville Reservoir State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2016,
    "latitude": 43.7673,
    "longitude": -120.6238,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Prineville Reservoir State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sunriver",
    "name": "Sunriver",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 2,
    "sqm": 21.9,
    "designationYear": 2010,
    "latitude": 43.7401,
    "longitude": -120.5702,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.9 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sunriver",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-oregon-outback-international-d",
    "name": "Oregon Outback International Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 1,
    "sqm": 21.59,
    "designationYear": 2012,
    "latitude": 43.7689,
    "longitude": -120.563,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.59 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Oregon Outback International Dark Sky Sanctuary",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cottonwood-canyon-state-park",
    "name": "Cottonwood Canyon State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2019,
    "latitude": 43.7249,
    "longitude": -120.5558,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cottonwood Canyon State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-oregon-caves-national-monument",
    "name": "Oregon Caves National Monument & Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2013,
    "latitude": 43.7425,
    "longitude": -120.6302,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Oregon Caves National Monument & Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-sisters",
    "name": "City of Sisters",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 3,
    "sqm": 21.53,
    "designationYear": 2023,
    "latitude": 43.7937,
    "longitude": -120.479,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Sisters",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-antelope",
    "name": "City of Antelope",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oregón",
    "bortleClass": 3,
    "sqm": 21.8,
    "designationYear": 2016,
    "latitude": 43.8281,
    "longitude": -120.527,
    "description": "Certificación oficial de DarkSky International en Oregon (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Antelope",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-katahdin-woods-and-waters-nati",
    "name": "Katahdin Woods and Waters National Monument",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Maine",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2020,
    "latitude": 45.2218,
    "longitude": -69.3751,
    "description": "Certificación oficial de DarkSky International en Maine (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Katahdin Woods and Waters National Monument",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_us_katahdin_default.jpg"
  },
  {
    "id": "ds-appalachian-mountain-club-main",
    "name": "Appalachian Mountain Club Maine Woods Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Maine",
    "bortleClass": 1,
    "sqm": 21.57,
    "designationYear": 2011,
    "latitude": 45.2754,
    "longitude": -69.3991,
    "description": "Certificación oficial de DarkSky International en Maine (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Appalachian Mountain Club Maine Woods Sanctuary",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sun-lakes-dry-falls-state-park",
    "name": "Sun Lakes-Dry Falls State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Washington",
    "bortleClass": 2,
    "sqm": 21.93,
    "designationYear": 2019,
    "latitude": 47.8175,
    "longitude": -120.7625,
    "description": "Certificación oficial de DarkSky International en Washington (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.93 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sun Lakes-Dry Falls State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-goldendale-observatory-state-p",
    "name": "Goldendale Observatory State Park Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Washington",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2016,
    "latitude": 47.7943,
    "longitude": -120.7097,
    "description": "Certificación oficial de DarkSky International en Washington (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Goldendale Observatory State Park Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-okanogan-wenatchee-national-fo",
    "name": "Okanogan-Wenatchee National Forest",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Washington",
    "bortleClass": 2,
    "sqm": 21.5,
    "designationYear": 2012,
    "latitude": 47.7511,
    "longitude": -120.7777,
    "description": "Certificación oficial de DarkSky International en Washington (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Okanogan-Wenatchee National Forest",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-black-mesa-state-park",
    "name": "Black Mesa State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Oklahoma",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2020,
    "latitude": 35.4244,
    "longitude": -97.4684,
    "description": "Certificación oficial de DarkSky International en Oklahoma (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Black Mesa State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-tonopah-historic-mining-park",
    "name": "Tonopah Historic Mining Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nevada",
    "bortleClass": 2,
    "sqm": 21.63,
    "designationYear": 2012,
    "latitude": 38.865,
    "longitude": -116.3434,
    "description": "Certificación oficial de DarkSky International en Nevada (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.63 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Tonopah Historic Mining Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-nevada-state-railroad-museum-e",
    "name": "Nevada State Railroad Museum - Ely Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nevada",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2018,
    "latitude": 38.865,
    "longitude": -116.3434,
    "description": "Certificación oficial de DarkSky International en Nevada (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.88 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Nevada State Railroad Museum - Ely Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kissimmee-prairie-preserve-sta",
    "name": "Kissimmee Prairie Preserve State Park",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Florida",
    "bortleClass": 2,
    "sqm": 21.73,
    "designationYear": 2018,
    "latitude": 27.6712,
    "longitude": -81.5934,
    "description": "Certificación oficial de DarkSky International en Florida (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.73 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kissimmee Prairie Preserve State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-big-cypress-national-preserve",
    "name": "Big Cypress National Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Florida",
    "bortleClass": 2,
    "sqm": 21.92,
    "designationYear": 2015,
    "latitude": 27.5872,
    "longitude": -81.5566,
    "description": "Certificación oficial de DarkSky International en Florida (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.92 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Big Cypress National Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-city-of-groveland",
    "name": "City of Groveland",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Florida",
    "bortleClass": 3,
    "sqm": 21.77,
    "designationYear": 2012,
    "latitude": 27.6472,
    "longitude": -81.4822,
    "description": "Certificación oficial de DarkSky International en Florida (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de City of Groveland",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lostmans-river",
    "name": "Lostmans River",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Florida",
    "bortleClass": 2,
    "sqm": 21.87,
    "designationYear": 2021,
    "latitude": 27.6432,
    "longitude": -81.4822,
    "description": "Certificación oficial de DarkSky International en Florida (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lostmans River",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-stephen-c-foster-state-park",
    "name": "Stephen C. Foster State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Georgia",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2012,
    "latitude": 32.1432,
    "longitude": -82.9657,
    "description": "Certificación oficial de DarkSky International en Georgia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.88 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Stephen C. Foster State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-okefenokee-national-wildlife-r",
    "name": "Okefenokee National Wildlife Refuge",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Georgia",
    "bortleClass": 2,
    "sqm": 21.52,
    "designationYear": 2012,
    "latitude": 32.132,
    "longitude": -82.9689,
    "description": "Certificación oficial de DarkSky International en Georgia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.52 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Okefenokee National Wildlife Refuge",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-okefenokee-swamp-park",
    "name": "Okefenokee Swamp Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Georgia",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2020,
    "latitude": 32.1112,
    "longitude": -82.9337,
    "description": "Certificación oficial de DarkSky International en Georgia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Okefenokee Swamp Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-gunflint-trail",
    "name": "Gunflint Trail",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Minnesota",
    "bortleClass": 2,
    "sqm": 21.51,
    "designationYear": 2019,
    "latitude": 46.7128,
    "longitude": -94.7315,
    "description": "Certificación oficial de DarkSky International en Minnesota (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.51 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Gunflint Trail",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-staunton-river-state-park",
    "name": "Staunton River State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Virginia",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2021,
    "latitude": 37.3636,
    "longitude": -78.6153,
    "description": "Certificación oficial de DarkSky International en Virginia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Staunton River State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-sky-meadows-state-park",
    "name": "Sky Meadows State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Virginia",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2010,
    "latitude": 37.3836,
    "longitude": -78.7097,
    "description": "Certificación oficial de DarkSky International en Virginia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Sky Meadows State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-natural-bridge-state-park",
    "name": "Natural Bridge State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Virginia",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2013,
    "latitude": 37.3684,
    "longitude": -78.7129,
    "description": "Certificación oficial de DarkSky International en Virginia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.84 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Natural Bridge State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-james-river-state-park",
    "name": "James River State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Virginia",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2013,
    "latitude": 37.3556,
    "longitude": -78.6585,
    "description": "Certificación oficial de DarkSky International en Virginia (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.65 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de James River State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-obed-wild-and-scenic-river",
    "name": "Obed Wild and Scenic River",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Tennessee",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2020,
    "latitude": 35.4951,
    "longitude": -86.606,
    "description": "Certificación oficial de DarkSky International en Tennessee (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Obed Wild and Scenic River",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-pickett-ccc-memorial-state-par",
    "name": "Pickett CCC Memorial State Park and Pogue Creek Canyon State Natural Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Tennessee",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2022,
    "latitude": 35.5447,
    "longitude": -86.6332,
    "description": "Certificación oficial de DarkSky International en Tennessee (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.84 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Pickett CCC Memorial State Park and Pogue Creek Canyon State Natural Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-beverly-shores",
    "name": "Beverly Shores",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Indiana",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2015,
    "latitude": 40.2712,
    "longitude": -86.1141,
    "description": "Certificación oficial de DarkSky International en Indiana (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Beverly Shores",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-homer-glen",
    "name": "Homer Glen",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Illinois",
    "bortleClass": 2,
    "sqm": 21.83,
    "designationYear": 2011,
    "latitude": 40.6227,
    "longitude": -89.4225,
    "description": "Certificación oficial de DarkSky International en Illinois (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.83 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Homer Glen",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-middle-fork-river-forest-prese",
    "name": "Middle Fork River Forest Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Illinois",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2022,
    "latitude": 40.6331,
    "longitude": -89.4001,
    "description": "Certificación oficial de DarkSky International en Illinois (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Middle Fork River Forest Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-hawthorn-woods",
    "name": "Hawthorn Woods",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Illinois",
    "bortleClass": 2,
    "sqm": 21.59,
    "designationYear": 2011,
    "latitude": 40.7123,
    "longitude": -89.4185,
    "description": "Certificación oficial de DarkSky International en Illinois (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.59 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hawthorn Woods",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-palos-preserves",
    "name": "Palos Preserves",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Illinois",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2012,
    "latitude": 40.6539,
    "longitude": -89.3337,
    "description": "Certificación oficial de DarkSky International en Illinois (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Palos Preserves",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-buffalo-national-river",
    "name": "Buffalo National River",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Arkansas",
    "bortleClass": 2,
    "sqm": 21.69,
    "designationYear": 2021,
    "latitude": 35.2402,
    "longitude": -91.8806,
    "description": "Certificación oficial de DarkSky International en Arkansas (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.69 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Buffalo National River",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-newport-state-park",
    "name": "Newport State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Wisconsin",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2010,
    "latitude": 43.7556,
    "longitude": -88.7959,
    "description": "Certificación oficial de DarkSky International en Wisconsin (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Newport State Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-geauga-observatory-park",
    "name": "Geauga Observatory Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Ohio",
    "bortleClass": 2,
    "sqm": 21.63,
    "designationYear": 2010,
    "latitude": 40.4237,
    "longitude": -82.8455,
    "description": "Certificación oficial de DarkSky International en Ohio (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.63 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Geauga Observatory Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fry-family-park",
    "name": "Fry Family Park (Urban Night Sky Place)",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Ohio",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2012,
    "latitude": 40.4541,
    "longitude": -82.9167,
    "description": "Certificación oficial de DarkSky International en Ohio (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fry Family Park (Urban Night Sky Place)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-hawaii-volcanoes-national-park",
    "name": "Hawaii Volcanoes National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Hawái",
    "bortleClass": 2,
    "sqm": 21.88,
    "designationYear": 2013,
    "latitude": 19.8704,
    "longitude": -155.5716,
    "description": "Certificación oficial de DarkSky International en Hawái (Estados Unidos). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.88 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hawaii Volcanoes National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-national-de-la-mauricie",
    "name": "Parc national de la Mauricie",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Quebec",
    "bortleClass": 2,
    "sqm": 21.77,
    "designationYear": 2021,
    "latitude": 40.0216,
    "longitude": -0.0544,
    "description": "Certificación oficial de DarkSky International en Canadá (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc national de la Mauricie",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wood-buffalo-national-park",
    "name": "Wood Buffalo National Park (El parque de cielo oscuro más grande del mundo, compartido con los Territorios del Noroeste)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Territorios del Noroeste",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2022,
    "latitude": 54.0021,
    "longitude": -116.6173,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wood Buffalo National Park (El parque de cielo oscuro más grande del mundo, compartido con los Territorios del Noroeste)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_canada_woodbuffalo_default.jpg"
  },
  {
    "id": "ds-jasper-national-park",
    "name": "Jasper National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.69,
    "designationYear": 2013,
    "latitude": 53.8701,
    "longitude": -116.6325,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.69 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Jasper National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-elk-island-national-park",
    "name": "Elk Island National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.63,
    "designationYear": 2017,
    "latitude": 53.9437,
    "longitude": -116.5525,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.63 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Elk Island National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cypress-hills-interprovincial-",
    "name": "Cypress Hills Interprovincial Park (Compartido con Saskatchewan)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2020,
    "latitude": 53.9605,
    "longitude": -116.6077,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cypress Hills Interprovincial Park (Compartido con Saskatchewan)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-beaver-hills-dark-sky-preserve",
    "name": "Beaver Hills Dark Sky Preserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.77,
    "designationYear": 2012,
    "latitude": 53.9749,
    "longitude": -116.6253,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Beaver Hills Dark Sky Preserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lakeland-provincial-park",
    "name": "Lakeland Provincial Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2013,
    "latitude": 54.0045,
    "longitude": -116.4989,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lakeland Provincial Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-columbia-brit-nica",
    "name": "Columbia Británica (British Columbia)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Columbia Británica",
    "bortleClass": 2,
    "sqm": 21.63,
    "designationYear": 2015,
    "latitude": 53.8829,
    "longitude": -116.5509,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.63 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Columbia Británica (British Columbia)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-mcdonald-park",
    "name": "McDonald Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Columbia Británica",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2022,
    "latitude": 53.9445,
    "longitude": -116.5133,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de McDonald Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-cattle-point",
    "name": "Cattle Point (Urban Star Park)",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Columbia Británica",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2022,
    "latitude": 53.9701,
    "longitude": -116.5677,
    "description": "Certificación oficial de DarkSky International en Alberta (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Cattle Point (Urban Star Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-grasslands-national-park",
    "name": "Grasslands National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Saskatchewan",
    "bortleClass": 2,
    "sqm": 21.52,
    "designationYear": 2018,
    "latitude": 52.9063,
    "longitude": -106.4013,
    "description": "Certificación oficial de DarkSky International en Saskatchewan (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.52 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Grasslands National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fort-walsh-national-historic-s",
    "name": "Fort Walsh National Historic Site",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Saskatchewan",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2012,
    "latitude": 52.9527,
    "longitude": -106.5069,
    "description": "Certificación oficial de DarkSky International en Saskatchewan (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fort Walsh National Historic Site",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-torrance-barrens-dark-sky-pres",
    "name": "Torrance Barrens Dark-Sky Preserve (El primer área protegida de cielo oscuro de Canadá)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 2,
    "sqm": 21.67,
    "designationYear": 2011,
    "latitude": 51.2402,
    "longitude": -85.2504,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Torrance Barrens Dark-Sky Preserve (El primer área protegida de cielo oscuro de Canadá)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bruce-peninsula-national-park-",
    "name": "Bruce Peninsula National Park & Fathom Five National Marine Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2021,
    "latitude": 51.253,
    "longitude": -85.344,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bruce Peninsula National Park & Fathom Five National Marine Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-point-pelee-national-park",
    "name": "Point Pelee National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2017,
    "latitude": 51.1826,
    "longitude": -85.3624,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Point Pelee National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-north-frontenac-township",
    "name": "North Frontenac Township",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 3,
    "sqm": 21.8,
    "designationYear": 2021,
    "latitude": 51.2898,
    "longitude": -85.2744,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de North Frontenac Township",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-gordons-park",
    "name": "Gordons Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 2,
    "sqm": 21.62,
    "designationYear": 2020,
    "latitude": 51.1802,
    "longitude": -85.3616,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Gordons Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bluewater-outdoor-education-ce",
    "name": "Bluewater Outdoor Education Centre",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2018,
    "latitude": 51.2714,
    "longitude": -85.3184,
    "description": "Certificación oficial de DarkSky International en Ontario (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bluewater Outdoor Education Centre",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-national-du-mont-m-gantic",
    "name": "Parc national du Mont-Mégantic (Reserva de Cielo Oscuro)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Quebec",
    "bortleClass": 2,
    "sqm": 21.91,
    "designationYear": 2015,
    "latitude": 52.9407,
    "longitude": -73.5067,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.91 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc national du Mont-Mégantic (Reserva de Cielo Oscuro)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parc-national-du-mont-tremblan",
    "name": "Parc national du Mont-Tremblant (International Dark Sky Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Quebec",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2017,
    "latitude": 52.9247,
    "longitude": -73.5747,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parc national du Mont-Tremblant (International Dark Sky Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-parque-nacional-de-la-mauricie",
    "name": "Parque Nacional de la Mauricie (Mauricie National Park) Dark Sky",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Quebec",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2015,
    "latitude": 52.9983,
    "longitude": -73.4747,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.78 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parque Nacional de la Mauricie (Mauricie National Park) Dark Sky",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-nuevo-brunswick",
    "name": "Nuevo Brunswick (New Brunswick)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nuevo Brunswick",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2014,
    "latitude": 52.9239,
    "longitude": -73.5731,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Nuevo Brunswick (New Brunswick)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-fundy-national-park",
    "name": "Fundy National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nuevo Brunswick",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2018,
    "latitude": 53.0007,
    "longitude": -73.4731,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Fundy National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kouchibouguac-national-park",
    "name": "Kouchibouguac National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nuevo Brunswick",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2019,
    "latitude": 52.8959,
    "longitude": -73.5211,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kouchibouguac National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-mount-carleton-provincial-park",
    "name": "Mount Carleton Provincial Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nuevo Brunswick",
    "bortleClass": 2,
    "sqm": 21.71,
    "designationYear": 2010,
    "latitude": 52.8951,
    "longitude": -73.5219,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.71 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Mount Carleton Provincial Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-irving-nature-park-urban-star-",
    "name": "Irving Nature Park Urban Star Park",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nuevo Brunswick",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2018,
    "latitude": 52.8711,
    "longitude": -73.6067,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Irving Nature Park Urban Star Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-nueva-escocia",
    "name": "Nueva Escocia (Nova Scotia)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nueva Escocia",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2020,
    "latitude": 53.0151,
    "longitude": -73.5891,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Nueva Escocia (Nova Scotia)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kejimkujik-national-park-and-n",
    "name": "Kejimkujik National Park and National Historic Site",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Nueva Escocia",
    "bortleClass": 2,
    "sqm": 21.81,
    "designationYear": 2013,
    "latitude": 52.8991,
    "longitude": -73.6011,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.81 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kejimkujik National Park and National Historic Site",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-terranova-y-labrador",
    "name": "Terranova y Labrador (Newfoundland and Labrador)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Terranova y Labrador",
    "bortleClass": 2,
    "sqm": 21.94,
    "designationYear": 2010,
    "latitude": 52.9911,
    "longitude": -73.4947,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.94 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Terranova y Labrador (Newfoundland and Labrador)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-terra-nova-national-park",
    "name": "Terra Nova National Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Terranova y Labrador",
    "bortleClass": 2,
    "sqm": 21.9,
    "designationYear": 2010,
    "latitude": 53.0039,
    "longitude": -73.4715,
    "description": "Certificación oficial de DarkSky International en Quebec (Canadá). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.9 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Terra Nova National Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-desengano-state-park",
    "name": "Parque Estadual do Desengano",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Brasil",
    "continent": "América del Sur",
    "region": "Río de Janeiro",
    "bortleClass": 2,
    "sqm": 21.53,
    "designationYear": 2019,
    "latitude": -22.8404,
    "longitude": -43.2145,
    "description": "Certificación oficial de DarkSky International en Brasil (Brasil). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.53 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Desengano State Park (Río de Janeiro - el primer International Dark Sky Park de Latinoamérica).",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_brazil_desengano_default.jpg"
  },
  {
    "id": "ds-parque-ecol-gico-joya-la-barre",
    "name": "Parque Ecológico Joya-La Barreta (Urban Night Sky Place - Querétaro)",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "México",
    "continent": "América del Norte",
    "region": "México",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2018,
    "latitude": 23.6457,
    "longitude": -102.4896,
    "description": "Certificación oficial de DarkSky International en México (México). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Parque Ecológico Joya-La Barreta (Urban Night Sky Place - Querétaro)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-rancho-la-concepci-n",
    "name": "Rancho La Concepción (DarkSky Approved Lodging - Baja California)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "México",
    "continent": "América del Norte",
    "region": "México",
    "bortleClass": 2,
    "sqm": 21.5,
    "designationYear": 2011,
    "latitude": 23.5825,
    "longitude": -102.568,
    "description": "Certificación oficial de DarkSky International en México (México). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Rancho La Concepción (DarkSky Approved Lodging - Baja California)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-bisei",
    "name": "Bisei (Okayama)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Japón",
    "continent": "Asia",
    "region": "Japón",
    "bortleClass": 2,
    "sqm": 21.62,
    "designationYear": 2022,
    "latitude": 36.1632,
    "longitude": 138.1825,
    "description": "Certificación oficial de DarkSky International en Japón (Japón). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Bisei (Okayama)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kozushima",
    "name": "Kozushima (Tokio)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Japón",
    "continent": "Asia",
    "region": "Japón",
    "bortleClass": 2,
    "sqm": 21.87,
    "designationYear": 2016,
    "latitude": 36.1952,
    "longitude": 138.2505,
    "description": "Certificación oficial de DarkSky International en Japón (Japón). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.87 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kozushima (Tokio)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-iriomote-ishigaki-national-par",
    "name": "Iriomote-Ishigaki National Park (Okinawa)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Japón",
    "continent": "Asia",
    "region": "Japón",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2017,
    "latitude": 36.18,
    "longitude": 138.1849,
    "description": "Certificación oficial de DarkSky International en Japón (Japón). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Iriomote-Ishigaki National Park (Okinawa)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-minami-rokuroshi",
    "name": "Minami-Rokuroshi (Fukui)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Japón",
    "continent": "Asia",
    "region": "Japón",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2023,
    "latitude": 36.1336,
    "longitude": 138.1945,
    "description": "Certificación oficial de DarkSky International en Japón (Japón). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Minami-Rokuroshi (Fukui)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-xichong",
    "name": "Xichong (Shenzhen)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "China",
    "continent": "Asia",
    "region": "China",
    "bortleClass": 2,
    "sqm": 21.61,
    "designationYear": 2020,
    "latitude": 35.8089,
    "longitude": 104.1618,
    "description": "Certificación oficial de DarkSky International en China (China). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.61 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Xichong (Shenzhen)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-huanglong-national-scenic-area",
    "name": "Huanglong National Scenic Area (Xueshanliang, Sichuan)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "China",
    "continent": "Asia",
    "region": "China",
    "bortleClass": 2,
    "sqm": 21.64,
    "designationYear": 2016,
    "latitude": 35.9289,
    "longitude": 104.2122,
    "description": "Certificación oficial de DarkSky International en China (China). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.64 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Huanglong National Scenic Area (Xueshanliang, Sichuan)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_asia_china_huanglong_default.jpg"
  },
  {
    "id": "ds-saihan-wula-dark-sky-conservat",
    "name": "Saihan Wula Dark Sky Conservation Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "China",
    "continent": "Asia",
    "region": "China",
    "bortleClass": 2,
    "sqm": 21.62,
    "designationYear": 2016,
    "latitude": 35.8601,
    "longitude": 104.2522,
    "description": "Certificación oficial de DarkSky International en China (China). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.62 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Saihan Wula Dark Sky Conservation Area",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-chaka-salt-lake",
    "name": "Chaka Salt Lake",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "China",
    "continent": "Asia",
    "region": "China",
    "bortleClass": 2,
    "sqm": 21.54,
    "designationYear": 2011,
    "latitude": 35.9409,
    "longitude": 104.2546,
    "description": "Certificación oficial de DarkSky International en China (China). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.54 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Chaka Salt Lake",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-zhangwu",
    "name": "Zhangwu (Urban Night Sky Place)",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "China",
    "continent": "Asia",
    "region": "China",
    "bortleClass": 2,
    "sqm": 21.56,
    "designationYear": 2015,
    "latitude": 35.8945,
    "longitude": 104.2642,
    "description": "Certificación oficial de DarkSky International en China (China). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.56 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Zhangwu (Urban Night Sky Place)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-hehuan-mountain",
    "name": "Hehuan Mountain (Taroko National Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Taiwán",
    "continent": "Asia",
    "region": "Taiwán",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2017,
    "latitude": 23.6634,
    "longitude": 120.8909,
    "description": "Certificación oficial de DarkSky International en Taiwán (Taiwán). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hehuan Mountain (Taroko National Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-hanle-dark-sky-reserve",
    "name": "Hanle Dark Sky Reserve (Ladakh)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "India",
    "continent": "Asia",
    "region": "India",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2019,
    "latitude": 20.6681,
    "longitude": 78.9429,
    "description": "Certificación oficial de DarkSky International en India (India). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.78 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Hanle Dark Sky Reserve (Ladakh)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-yeongyang-firefly-ecological-p",
    "name": "Yeongyang Firefly Ecological Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Corea del Sur",
    "continent": "Asia",
    "region": "Corea del Sur",
    "bortleClass": 2,
    "sqm": 21.92,
    "designationYear": 2014,
    "latitude": 35.9494,
    "longitude": 127.7181,
    "description": "Certificación oficial de DarkSky International en Corea del Sur (Corea del Sur). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.92 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Yeongyang Firefly Ecological Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": "/images/regions/darksky_asia_koreasouth_yeongyang_default.jpg"
  },
  {
    "id": "ds-warrumbungle-national-park",
    "name": "Warrumbungle National Park (International Dark Sky Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2023,
    "latitude": -25.3328,
    "longitude": 133.8383,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Warrumbungle National Park (International Dark Sky Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-river-murray-international-dar",
    "name": "River Murray International Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 2,
    "sqm": 21.57,
    "designationYear": 2011,
    "latitude": -25.328,
    "longitude": 133.7015,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.57 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de River Murray International Dark Sky Reserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-arkaroola-wilderness-sanctuary",
    "name": "Arkaroola Wilderness Sanctuary (International Dark Sky Sanctuary)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 1,
    "sqm": 21.86,
    "designationYear": 2012,
    "latitude": -25.2216,
    "longitude": 133.7879,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.86 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Arkaroola Wilderness Sanctuary (International Dark Sky Sanctuary)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-the-jump-up-australian-age-of-",
    "name": "The Jump-Up / Australian Age of Dinosaurs (International Dark Sky Sanctuary - Queensland)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 1,
    "sqm": 21.89,
    "designationYear": 2023,
    "latitude": -25.2352,
    "longitude": 133.7679,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de The Jump-Up",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-winton",
    "name": "Winton (Dark Sky Community - Queensland)",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 3,
    "sqm": 21.66,
    "designationYear": 2021,
    "latitude": -25.2416,
    "longitude": 133.7047,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.66 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Winton (Dark Sky Community - Queensland)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-carrickalinga",
    "name": "Carrickalinga (Dark Sky Community - Australia del Sur)",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 3,
    "sqm": 21.67,
    "designationYear": 2022,
    "latitude": -25.2008,
    "longitude": 133.7359,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.67 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Carrickalinga (Dark Sky Community - Australia del Sur)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-palm-beach-headland",
    "name": "Palm Beach Headland (Urban Night Sky Place - Nueva Gales del Sur)",
    "category": "Urban Night Sky Place",
    "categoryLabel": "Espacio Urbano de Cielo Oscuro",
    "country": "Australia",
    "continent": "Oceanía",
    "region": "Australia",
    "bortleClass": 2,
    "sqm": 21.89,
    "designationYear": 2018,
    "latitude": -25.3096,
    "longitude": 133.7055,
    "description": "Certificación oficial de DarkSky International en Australia (Australia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.89 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Palm Beach Headland (Urban Night Sky Place - Nueva Gales del Sur)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-aoraki-mackenzie-international",
    "name": "Aoraki Mackenzie International Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.74,
    "designationYear": 2023,
    "latitude": -40.9638,
    "longitude": 174.8492,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.74 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Aoraki Mackenzie International Dark Sky Reserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-aotea-great-barrier-island",
    "name": "Aotea / Great Barrier Island (International Dark Sky Sanctuary)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 1,
    "sqm": 21.5,
    "designationYear": 2018,
    "latitude": -40.9646,
    "longitude": 174.9092,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.5 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Aotea",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-rakiura-stewart-island",
    "name": "Rakiura / Stewart Island (International Dark Sky Sanctuary)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 1,
    "sqm": 21.9,
    "designationYear": 2017,
    "latitude": -40.9766,
    "longitude": 174.906,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.9 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Rakiura",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kaik-ura-dark-sky-sanctuary",
    "name": "Kaikōura Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 1,
    "sqm": 21.77,
    "designationYear": 2012,
    "latitude": -40.859,
    "longitude": 174.9364,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.77 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kaikōura Dark Sky Sanctuary",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-t-huna-glenorchy-dark-sky-sanc",
    "name": "Tāhuna Glenorchy Dark Sky Sanctuary",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 1,
    "sqm": 21.75,
    "designationYear": 2021,
    "latitude": -40.9686,
    "longitude": 174.8876,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Tāhuna Glenorchy Dark Sky Sanctuary",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wairarapa-dark-sky-reserve",
    "name": "Wairarapa Dark Sky Reserve",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.68,
    "designationYear": 2021,
    "latitude": -40.935,
    "longitude": 174.8964,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.68 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wairarapa Dark Sky Reserve",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-wai-iti-dark-sky-park",
    "name": "Wai-iti Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.73,
    "designationYear": 2019,
    "latitude": -40.8822,
    "longitude": 174.9308,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.73 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Wai-iti Dark Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-oxford-forest-conservation-are",
    "name": "Oxford Forest Conservation Area (International Dark Sky Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.7,
    "designationYear": 2013,
    "latitude": -40.9446,
    "longitude": 174.894,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.7 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Oxford Forest Conservation Area (International Dark Sky Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-kawarau-gibbston-dark-sky-park",
    "name": "Kawarau Gibbston Dark Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.69,
    "designationYear": 2015,
    "latitude": -40.8694,
    "longitude": 174.8948,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.69 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Kawarau Gibbston Dark Sky Park",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-naseby",
    "name": "Naseby (International Dark Sky Community)",
    "category": "Dark Sky Community",
    "categoryLabel": "Comunidad de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 3,
    "sqm": 21.83,
    "designationYear": 2019,
    "latitude": -40.8982,
    "longitude": 174.9468,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 3 y SQM de 21.83 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Naseby (International Dark Sky Community)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-islas-del-pac-fico-territorios",
    "name": "Islas del Pacífico / Territorios Insulares",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2012,
    "latitude": -40.9102,
    "longitude": 174.8436,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.82 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Islas del Pacífico",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-niue",
    "name": "Niue (Primer país entero en ser certificado como International Dark Sky Nation)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2021,
    "latitude": -40.8806,
    "longitude": 174.9308,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.75 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Niue (Primer país entero en ser certificado como International Dark Sky Nation)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-islas-pitcairn",
    "name": "Islas Pitcairn (Territorio Británico de Ultramar - International Dark Sky Sanctuary)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Nueva Zelanda",
    "continent": "Oceanía",
    "region": "Nueva Zelanda",
    "bortleClass": 1,
    "sqm": 21.8,
    "designationYear": 2022,
    "latitude": -40.9486,
    "longitude": 174.8724,
    "description": "Certificación oficial de DarkSky International en Nueva Zelanda (Nueva Zelanda). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.8 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Islas Pitcairn (Territorio Británico de Ultramar - International Dark Sky Sanctuary)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-ae-hai-kalahari-heritage-park",
    "name": "!Ae!Hai Kalahari Heritage Park (International Dark Sky Sanctuary)",
    "category": "International Dark Sky Sanctuary",
    "categoryLabel": "Santuario Internacional de Cielo Oscuro",
    "country": "Sudáfrica",
    "continent": "África",
    "region": "Sudáfrica",
    "bortleClass": 1,
    "sqm": 21.76,
    "designationYear": 2018,
    "latitude": -30.5227,
    "longitude": 22.8671,
    "description": "Certificación oficial de DarkSky International en Sudáfrica (Sudáfrica). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 1 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de !Ae!Hai Kalahari Heritage Park (International Dark Sky Sanctuary)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-lapalala-wilderness-nature-res",
    "name": "Lapalala Wilderness Nature Reserve (International Dark Sky Park)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Sudáfrica",
    "continent": "África",
    "region": "Sudáfrica",
    "bortleClass": 2,
    "sqm": 21.92,
    "designationYear": 2023,
    "latitude": -30.6131,
    "longitude": 22.9031,
    "description": "Certificación oficial de DarkSky International en Sudáfrica (Sudáfrica). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.92 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de Lapalala Wilderness Nature Reserve (International Dark Sky Park)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-namibrand-nature-reserve",
    "name": "NamibRand Nature Reserve (International Dark Sky Reserve)",
    "category": "International Dark Sky Reserve",
    "categoryLabel": "Reserva Internacional de Cielo Oscuro",
    "country": "Namibia",
    "continent": "África",
    "region": "Namibia",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2021,
    "latitude": -22.9568,
    "longitude": 18.4712,
    "description": "Certificación oficial de DarkSky International en Namibia (Namibia). Espacio de excepcional valor paisajístico y astronómico preservado mediante estrictos estándares de control lumínico y programas de divulgación astronómica.",
    "highlights": [
      "Cielo de alta pureza con escala Bortle 2 y SQM de 21.76 mag/arcsec²",
      "Plan de conservación y alumbrado apantallado certificado por DarkSky International",
      "Miradores y zonas habilitadas para la astrofotografía y observación visual del cielo profundo"
    ],
    "keyObservingSites": [
      "Mirador astronómico principal de NamibRand Nature Reserve (International Dark Sky Reserve)",
      "Área de observación nocturna y cielo abierto",
      "Punto panorámico de alta cota"
    ],
    "bestSeason": "Todo el año (noches de luna nueva)",
    "imageUrl": ""
  },
  {
    "id": "ds-jizera-dark-sky-park",
    "name": "Jizera Dark-Sky Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "República Checa",
    "continent": "Europa",
    "region": "Montes Jizera (Liberec)",
    "bortleClass": 2,
    "sqm": 21.65,
    "designationYear": 2009,
    "areaKm2": 75,
    "latitude": 50.8333,
    "longitude": 15.35,
    "description": "Primer parque transfronterizo de cielo oscuro del mundo entre la República Checa y Polonia, situado en la meseta alta de Jizerka.",
    "highlights": [
      "Pionero transfronterizo en Europa Central",
      "Meseta abierta de Jizerka con baja humedad nocturna",
      "Observaciones públicas y rutas nocturnas reguladas"
    ],
    "keyObservingSites": [
      "Jizerka (Estacionamiento Bukovec)",
      "Orle (Sector transfronterizo)"
    ],
    "bestSeason": "Mayo - Octubre / Invierno despejado",
    "officialUrl": "https://www.izera-darksky.eu/",
    "imageUrl": ""
  },
  {
    "id": "ds-poloniny-national-park",
    "name": "Parque Nacional de Poloniny (Poloniny Dark-Sky Park)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Eslovaquia",
    "continent": "Europa",
    "region": "Prešov (Cárpatos Orientales)",
    "bortleClass": 2,
    "sqm": 21.78,
    "designationYear": 2010,
    "areaKm2": 485,
    "latitude": 49.0467,
    "longitude": 22.4267,
    "description": "El cielo más oscuro de Eslovaquia, protegido en los bosques primarios de hayas de los Cárpatos junto al Observatorio de Kolonica.",
    "highlights": [
      "Observatorio Astronómico en el Parque de Cielo Oscuro de Kolonica",
      "Baja densidad urbana en la frontera tríplice con Polonia y Ucrania",
      "Vía Láctea nítida sobre prados subalpinos (poloniny)"
    ],
    "keyObservingSites": [
      "Observatorio de Kolonica",
      "Runina",
      "Nová Sedlica"
    ],
    "bestSeason": "Mayo - Octubre",
    "imageUrl": ""
  },
  {
    "id": "ds-bieszczady-starry-sky-park",
    "name": "Parque de Cielo Estrellado de Bieszczady (Park Gwiezdnego Nieba)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Polonia",
    "continent": "Europa",
    "region": "Subcarpacia (Cárpatos Polacos)",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2013,
    "areaKm2": 1138,
    "latitude": 49.1833,
    "longitude": 22.7167,
    "description": "Extensa reserva carpática de cielos vírgenes en el sudeste de Polonia contigua al Parque de Poloniny, con las cimas de Połonina Wetlińska libres de luz urbana.",
    "highlights": [
      "Una de las áreas menos pobladas y más oscuras de Europa Central",
      "Conexión ecológica nocturna con Poloniny (Eslovaquia)",
      "Miradores panorámicos de alta montaña carpática"
    ],
    "keyObservingSites": [
      "Lutowiska (Mirador astronómico)",
      "Przełęcz Wyżna",
      "Wołosate"
    ],
    "bestSeason": "Mayo - Octubre",
    "imageUrl": ""
  },
  {
    "id": "ds-alpe-di-siusi",
    "name": "Alpe di Siusi (Seiser Alm) · Dolomitas",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Italia",
    "continent": "Europa",
    "region": "Tirol del Sur (Alto Adigio)",
    "bortleClass": 2,
    "sqm": 21.76,
    "designationYear": 2024,
    "areaKm2": 56,
    "latitude": 46.5419,
    "longitude": 11.6169,
    "description": "La mayor pradera alpina de alta cota de Europa (~2.000 m), rodeada por las cumbres dolomíticas del Sassolungo y Sciliar bajo cielos alpinos limpios.",
    "highlights": [
      "Altiplano alpino a más de 1.800–2.200 m de altitud",
      "Regulación estricta de iluminación en refugios y aldeas del Tirol del Sur",
      "Horizonte majestuoso sobre los Dolomitas Patrimonio Mundial"
    ],
    "keyObservingSites": [
      "Compatsch",
      "Altopiano di Spitzbühl",
      "Planetario Alto Adige (San Valentino in Campo)"
    ],
    "bestSeason": "Junio - Octubre / Invierno alpino",
    "imageUrl": "/images/regions/italy_alpe_di_siusi_default.jpg",
    "featured": true
  },
  {
    "id": "ds-thousand-hills-state-park",
    "name": "Thousand Hills State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Misuri",
    "bortleClass": 3,
    "sqm": 21.52,
    "designationYear": 2024,
    "latitude": 40.1819,
    "longitude": -92.6461,
    "description": "Parque estatal junto al lago Forest en el norte de Misuri certificado por DarkSky International gracias a su reconversión lumínica integral.",
    "highlights": [
      "Cielos oscuros protegidos en el Medio Oeste estadounidense",
      "Observación estelar sobre el lago Forest",
      "Programas educativos nocturnos para visitantes"
    ],
    "keyObservingSites": [
      "Point Lookout Trail",
      "Forest Lake Overlook"
    ],
    "bestSeason": "Abril - Octubre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-merritt-reservoir",
    "name": "Merritt Reservoir State Recreation Area",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Nebraska (Sandhills)",
    "bortleClass": 1,
    "sqm": 21.94,
    "designationYear": 2022,
    "latitude": 42.6331,
    "longitude": -100.8758,
    "description": "Uno de los cielos más oscuros de las Grandes Llanuras en los Sandhills de Nebraska, sede de la famosa Nebraska Star Party.",
    "highlights": [
      "Sede anual de la Nebraska Star Party",
      "Cielo Bortle 1 con horizonte de pradera completamente plano",
      "Cero ciudades en decenas de kilómetros a la redonda"
    ],
    "keyObservingSites": [
      "Snake Campground Observing Field",
      "Boardman Bay"
    ],
    "bestSeason": "Mayo - Octubre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-watoga-state-park",
    "name": "Watoga State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Virginia Occidental",
    "bortleClass": 2,
    "sqm": 21.84,
    "designationYear": 2021,
    "latitude": 38.1061,
    "longitude": -80.1453,
    "description": "El mayor parque estatal de Virginia Occidental y enclave oscuro pionero en los Apalaches, junto a Calvin Price State Forest.",
    "highlights": [
      "Primer Parque Internacional de Cielo Oscuro de Virginia Occidental",
      "Valles boscosos de los Apalaches alejados de la costa este",
      "Cabañas históricas con iluminación cálida apantallada"
    ],
    "keyObservingSites": [
      "Anne Bailey Lookout Tower",
      "Beaver Creek Campground"
    ],
    "bestSeason": "Abril - Noviembre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-sinks-canyon-state-park",
    "name": "Sinks Canyon State Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Estados Unidos",
    "continent": "América del Norte",
    "region": "Wyoming",
    "bortleClass": 2,
    "sqm": 21.86,
    "designationYear": 2023,
    "latitude": 42.7478,
    "longitude": -108.8136,
    "description": "Cañón glaciar en la vertiente oriental de las montañas Wind River, con atmósfera seca de montaña y cielos despejados sobre Wyoming.",
    "highlights": [
      "Aire limpio y seco de las Rocosas en Wyoming",
      "Paredes de granito y caliza que bloquean cualquier brillo remoto",
      "Infraestructura estatal con iluminación 100 % DarkSky"
    ],
    "keyObservingSites": [
      "The Rise Overlook",
      "Popo Agie Falls Trailhead"
    ],
    "bestSeason": "Mayo - Octubre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-waterton-lakes-canada",
    "name": "Parque Nacional de los Lagos Waterton (Waterton-Glacier)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Alberta",
    "bortleClass": 2,
    "sqm": 21.85,
    "designationYear": 2017,
    "areaKm2": 505,
    "latitude": 49.0545,
    "longitude": -113.9145,
    "description": "Sector canadiense del primer Parque Internacional de la Paz y Cielo Oscuro transfronterizo entre Alberta (Canadá) y Montana (EE.UU.).",
    "highlights": [
      "Certificación transfronteriza conjunta con Glacier National Park",
      "Cumbres rocosas reflejadas en lagos glaciares oscuros",
      "Protección luminosa integral del poblado alpino de Waterton"
    ],
    "keyObservingSites": [
      "Cameron Bay",
      "Red Rock Canyon",
      "Prince of Wales Overlook"
    ],
    "bestSeason": "Junio - Octubre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-spruce-woods-provincial-park",
    "name": "Spruce Woods Provincial Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Manitoba",
    "bortleClass": 2,
    "sqm": 21.8,
    "designationYear": 2021,
    "latitude": 49.6625,
    "longitude": -99.2814,
    "description": "Dunas interiores y praderas de Manitoba preservadas como cielo nocturno oscuro, ideales tanto para Vía Láctea como para auroras boreales en invierno.",
    "highlights": [
      "Dunas abiertas Spirit Sands con horizonte despejado al norte",
      "Escenario frecuente de auroras boreales en Manitoba",
      "Certificación oficial RASC Dark-Sky Preserve"
    ],
    "keyObservingSites": [
      "Spirit Sands Trailhead",
      "Kiche Manitou Campground"
    ],
    "bestSeason": "Todo el año (Agosto - Marzo para auroras)",
    "imageUrl": ""
  },
  {
    "id": "ds-quetico-provincial-park",
    "name": "Quetico Provincial Park",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Canadá",
    "continent": "América del Norte",
    "region": "Ontario",
    "bortleClass": 1,
    "sqm": 21.95,
    "designationYear": 2021,
    "areaKm2": 4760,
    "latitude": 48.6667,
    "longitude": -91.4167,
    "description": "Reserva virgen de miles de lagos contigua a Boundary Waters, con oscuridad absoluta Bortle 1 reconocida por DarkSky International.",
    "highlights": [
      "Contiguo al Santuario de Boundary Waters en Norteamérica",
      "Cielo Bortle 1 sin accesos motorizados en el interior",
      "Excelente visibilidad del cinturón auroral y la Vía Láctea"
    ],
    "keyObservingSites": [
      "Dawson Trail Campground",
      "French Lake"
    ],
    "bestSeason": "Mayo - Octubre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-joyas-de-la-brisa",
    "name": "Joyas de la Brisa (DarkSky)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "México",
    "continent": "América del Norte",
    "region": "Nuevo León",
    "bortleClass": 2,
    "sqm": 21.75,
    "designationYear": 2023,
    "latitude": 25.15,
    "longitude": -100.1833,
    "description": "Área de conservación en la Sierra Madre Oriental de Nuevo León reconocida internacionalmente por la calidad de sus cielos de montaña y conservación ecológica.",
    "highlights": [
      "Cielos oscuros en la Sierra Madre Oriental",
      "Ecosistemas de bosque de niebla y alta montaña mexicana",
      "Compromiso comunitario de iluminación cero intrusiva"
    ],
    "keyObservingSites": [
      "Mirador Sierra de Rayones",
      "Sendero Astronómico Joyas de la Brisa"
    ],
    "bestSeason": "Octubre - Abril",
    "imageUrl": ""
  },
  {
    "id": "ds-el-pinacate",
    "name": "Reserva de la Biosfera El Pinacate y Gran Desierto de Altar",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "México",
    "continent": "América del Norte",
    "region": "Sonora",
    "bortleClass": 1,
    "sqm": 21.92,
    "designationYear": 2023,
    "areaKm2": 7145,
    "latitude": 31.7717,
    "longitude": -113.4978,
    "description": "Campo volcánico y dunas gigantes Patrimonio Mundial en el desierto de Sonora con noches secas y horizonte 360° totalmente virgen.",
    "highlights": [
      "Cráteres volcánicos maar gigantes bajo un cielo Bortle 1",
      "Clima árido extremo con altísima tasa anual de noches despejadas",
      "Patrimonio Mundial de la UNESCO con conservación nocturna"
    ],
    "keyObservingSites": [
      "Cráter El Elegante",
      "Estación Biológica Schuk Toak"
    ],
    "bestSeason": "Octubre - Mayo",
    "imageUrl": ""
  },
  {
    "id": "ds-alula-manara-algharameel",
    "name": "AlUla Manara y AlGharameel Nature Reserves",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Arabia Saudita",
    "continent": "Asia",
    "region": "Provincia de Medina (AlUla)",
    "bortleClass": 1,
    "sqm": 21.9,
    "designationYear": 2024,
    "areaKm2": 2400,
    "latitude": 26.65,
    "longitude": 37.9167,
    "description": "Primer Parque Internacional de Cielo Oscuro certificado en el Golfo Pérsico y península arábiga: pilares de arenisca milenarios en el desierto de AlGharameel.",
    "highlights": [
      "Primer parque certificado DarkSky en Arabia Saudita y el Golfo",
      "Monolitos de arenisca oscura en AlGharameel ideales para astrofotografía",
      "Observatorio astronómico AlUla Manara en desarrollo como polo mundial"
    ],
    "keyObservingSites": [
      "AlGharameel Dark Sky Pillar Zone",
      "Observatorio AlUla Manara"
    ],
    "bestSeason": "Octubre - Abril",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  },
  {
    "id": "ds-crater-ramon",
    "name": "Reserva Natural del Cráter Ramón (Makhtesh Ramon)",
    "category": "International Dark Sky Park",
    "categoryLabel": "Parque Internacional de Cielo Oscuro",
    "country": "Israel",
    "continent": "Asia",
    "region": "Desierto del Néguev",
    "bortleClass": 2,
    "sqm": 21.82,
    "designationYear": 2017,
    "areaKm2": 1100,
    "latitude": 30.5833,
    "longitude": 34.8167,
    "description": "Primer Parque Internacional de Cielo Oscuro de Oriente Medio: un gigantesco circo de erosión geológica de 40 km en el corazón árido del Néguev.",
    "highlights": [
      "Primer Dark Sky Park de Oriente Medio (2017)",
      "Paredes naturales del makhtesh que bloquean la luz de la costa",
      "Más de 300 noches despejadas al año cerca del Observatorio Wise"
    ],
    "keyObservingSites": [
      "Be’erot Camp",
      "Khan Be’erot",
      "Mirador de Mitzpe Ramon"
    ],
    "bestSeason": "Abril - Noviembre",
    "officialUrl": "https://darksky.org/",
    "imageUrl": ""
  }
];
