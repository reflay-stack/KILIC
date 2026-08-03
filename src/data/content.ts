import { ServiceItem, ReviewItem, InterventionCity, BeforeAfterProject } from '../types';

export const COMPANY_INFO = {
  name: 'KILIC Électricité',
  owner: 'KILIC Électricité',
  tagline: 'Électricien qualifié & Dépannage d\'urgence 24h/24 et 7j/7 dans le Chablais',
  phone: '06 27 69 01 70',
  phoneFormatted: '06 27 69 01 70',
  phoneRaw: '0627690170',
  email: 'yunus.kilic@orange.fr',
  address: '19 Route de Vongy, Bâtiment 16',
  postalCode: '74200',
  city: 'Thonon-les-Bains',
  department: 'Haute-Savoie (74)',
  fullAddress: '19 Route de Vongy, Bâtiment 16, 74200 Thonon-les-Bains',
  googleMapsUrl: 'https://maps.google.com/?q=19+Route+de+Vongy+B%C3%A2timent+16+74200+Thonon-les-Bains',
  coordinates: {
    lat: 46.3621,
    lng: 6.4912,
  },
  hoursStandard: 'Lundi au Vendredi : 08h00 - 17h30',
  hoursEmergency: 'Dépannage d\'urgence : 24h/24 & 7j/7',
  siret: '877 577 718 00027',
  insurance: 'Garantie Décennale AXA Assurance France',
  norm: 'NF C 15-100 & Certification IRVE',
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'depannage-urgence',
    title: 'Dépannage & Urgence 24/7',
    shortDesc: 'Intervention rapide en moins de 30 à 45 minutes pour vos pannes, coupures et courts-circuits.',
    fullDesc: 'Une coupure de courant soudaine ? Un disjoncteur qui saute sans arrêt ou une odeur de brûlé au niveau du tableau électrique ? KILIC Électricité intervient en urgence 24h/24 et 7j/7 à Thonon-les-Bains, Évian et dans tout le Chablais. Recherche minutieuse de panne, sécurisation immédiate de l\'installation et réparation durable avec matériel conforme.',
    iconName: 'Zap',
    tag: 'Urgence 24/7',
    isEmergency: true,
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    startingPrice: 'Sur devis transparent avant intervention',
    features: [
      'Coupures générales & partielles de courant',
      'Recherche et diagnostic de panne électrique',
      'Remplacement immédiat de fusibles ou disjoncteurs défectueux',
      'Sécurisation après sinistre ou surtension',
      'Intervention rapide jour, nuit et week-end'
    ]
  },
  {
    id: 'renovation-mise-aux-normes',
    title: 'Rénovation & Mise aux normes',
    shortDesc: 'Mise en conformité NF C 15-100, remplacement de tableau électrique et rénovation totale.',
    fullDesc: 'Remettez votre logement en sécurité avec la remise aux normes NF C 15-100. Un tableau électrique obsolète augmente considérablement les risques d\'électrocution et d\'incendie. Nous remplaçons vos anciens tableaux à fusibles par des tableaux modernes équipés d\'interrupteurs différentiels 30mA, disjoncteurs magnétothermiques et mise à la terre certifiée.',
    iconName: 'ShieldCheck',
    tag: 'Conformité NF C 15-100',
    imageUrl: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80',
    startingPrice: 'Sur devis gratuit',
    features: [
      'Remplacement de tableau électrique vétuste (Schneider / Legrand)',
      'Mise en conformité NF C 15-100 & diagnostic Consuel',
      'Raccordement et contrôle de mise à la terre',
      'Rénovation électrique complète appartement & maison',
      'Reprise complète des réseaux vétustes'
    ]
  },
  {
    id: 'installation-neuf',
    title: 'Installation Électrique Neuf',
    shortDesc: 'Éclairage intérieur & extérieur, prises, réseaux VDI et solutions domotiques.',
    fullDesc: 'Vous construisez votre maison ou vous réagencez vos locaux dans le Chablais ? Nous réalisons l\'ensemble du réseau électrique neuf : tirage de câbles, pose d\'appareillage élégant, éclairage LED architectural, prises réseaux RJ45 VDI, et commande intelligente à distance pour volets et éclairages.',
    iconName: 'Home',
    tag: 'Projets Neufs',
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    startingPrice: 'Sur devis personnalisé',
    features: [
      'Étude & plan d\'implantation électrique sur-mesure',
      'Pose de spots encastrés LED et bandeaux lumineux',
      'Câblage réseau informatique RJ45 & coffret VDI',
      'Prises de courant, interrupteurs et variateurs',
      'Domotique, interphonie et contrôle d\'accès'
    ]
  },
  {
    id: 'chauffage-bornes-irve',
    title: 'Chauffage & Bornes de recharge',
    shortDesc: 'Radiateurs électriques économiques à inertie et installation de bornes IRVE pour véhicules.',
    fullDesc: 'Passez à la mobilité électrique et au confort thermique moderne ! KILIC Électricité vous installe votre borne de recharge rapide (Wallbox IRVE 7.4kW à 22kW) à domicile ou en entreprise, ainsi que des radiateurs électriques intelligents à inertie fluide ou sèche pour réduire votre facture d\'énergie.',
    iconName: 'Car',
    tag: 'Mobilité & Confort',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    startingPrice: 'Installation clé en main',
    features: [
      'Installation de bornes IRVE (Wallbox, Schneider, Hager)',
      'Dimensionnement de puissance et protection dédiée',
      'Radiateurs électriques à inertie sèche/fluide',
      'Sèche-serviettes intelligents pour salles de bains',
      'Délestage et gestion d\'énergie'
    ]
  }
];

export const INTERVENTION_CITIES: InterventionCity[] = [
  { name: 'Thonon-les-Bains', postalCode: '74200', distanceKm: 0, estTimeMin: 15, isMain: true },
  { name: 'Évian-les-Bains', postalCode: '74500', distanceKm: 9.5, estTimeMin: 15, isMain: true },
  { name: 'Publier', postalCode: '74500', distanceKm: 6.2, estTimeMin: 10, isMain: true },
  { name: 'Sciez', postalCode: '74140', distanceKm: 11.0, estTimeMin: 15, isMain: true },
  { name: 'Douvaine', postalCode: '74140', distanceKm: 18.5, estTimeMin: 22, isMain: true },
  { name: 'Lugrin', postalCode: '74500', distanceKm: 14.2, estTimeMin: 20, isMain: true },
  { name: 'Bons-en-Chablais', postalCode: '74890', distanceKm: 16.8, estTimeMin: 20, isMain: true },
  { name: 'Anthy-sur-Léman', postalCode: '74200', distanceKm: 4.8, estTimeMin: 10 },
  { name: 'Margencel', postalCode: '74200', distanceKm: 5.5, estTimeMin: 10 },
  { name: 'Allinges', postalCode: '74200', distanceKm: 6.0, estTimeMin: 10 },
  { name: 'Neuvecelle', postalCode: '74500', distanceKm: 10.5, estTimeMin: 15 },
  { name: 'Grand Genève (Zone Haute-Savoie)', postalCode: '74000', distanceKm: 25.0, estTimeMin: 30, isMain: true },
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Mathieu D.',
    location: 'Thonon-les-Bains',
    rating: 5,
    date: 'Il y a 2 semaines',
    serviceType: 'Dépannage Urgence 24/7',
    comment: 'Appelé un dimanche soir à 21h suite à une coupure totale du disjoncteur principal. M. KILIC est arrivé en 25 minutes, a rapidement trouvé le court-circuit dans une prise extérieure et a rétabli l\'électricité proprement. Tarif très honnête et annoncé avant le déplacement. Un artisan de confiance !',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'SOPHIE & MARC V.',
    location: 'Évian-les-Bains',
    rating: 5,
    date: 'Il y a 1 mois',
    serviceType: 'Remplacement Tableau Électrique',
    comment: 'Remplacement complet d\'un ancien tableau à plomb par un tableau Schneider NF C 15-100 tout neuf. Travail d\'une propreté remarquable, étiquetage clair de chaque disjoncteur. Devis respecté au centime près. Nous recommandons KILIC Électricité sans hésiter.',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'PASCAL M.',
    location: 'Publier',
    rating: 5,
    date: 'Il y a 1 mois',
    serviceType: 'Installation Borne de Recharge IRVE',
    comment: 'Pose d\'une borne Wallbox 7.4kW dans notre garage pour notre véhicule électrique. De bons conseils sur le choix du matériel, câblage impeccable et passage de Consuel sans souci. Très sympathique et professionnel.',
    verified: true
  }
];

export const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  {
    id: 'proj-tableau',
    title: 'Rénovation & Mise aux normes d\'un Tableau Électrique',
    category: 'Rénovation NF C 15-100',
    location: 'Thonon-les-Bains (74200)',
    description: 'Remplacement d\'un ancien coffret en bois à fusibles par un tableau Schneider Resi9 avec protection 30mA, parafoudre et repérage couleur.',
    beforeImg: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=1000&q=80',
    afterImg: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80',
    beforeLabel: 'Avant : Ancien tableau vétuste dangereux',
    afterLabel: 'Après : Tableau Schneider 100% conforme NF C 15-100',
    highlights: ['Protection differentielle 30mA', 'Parafoudre intégré', 'Garantie Décennale']
  },
  {
    id: 'proj-eclairage',
    title: 'Mise en valeur d\'un salon avec spots LED & Suspensions',
    category: 'Installation Neuf',
    location: 'Évian-les-Bains (74500)',
    description: 'Création d\'un faux plafond avec éclairage LED encastré dimmable et intégration d\'interrupteurs tactiles design.',
    beforeImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    beforeLabel: 'Avant : Éclairage unique faiblard',
    afterLabel: 'Après : Ambiance lumineuse moderne LED dimmable',
    highlights: ['Consommation divisée par 5', 'Variateurs de lumière', 'Garantie matériel']
  }
];

export const SEO_KEYWORDS = [
  'Électricien Thonon-les-Bains',
  'Dépannage électrique Chablais',
  'Rénovation électrique 74200',
  'Mise aux normes NF C 15-100 Thonon',
  'Électricien urgence Évian-les-Bains',
  'Tableau électrique Thonon',
  'Borne de recharge IRVE Haute-Savoie',
  'Dépannage court-circuit 24/7'
];

export function getStructuredDataSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    'name': COMPANY_INFO.name,
    'description': 'Service d\'électricité générale, rénovation aux normes NF C 15-100 et dépannage d\'urgence 24/7 à Thonon-les-Bains et dans le Chablais.',
    'url': 'https://kilicelectricite.fr',
    'telephone': COMPANY_INFO.phoneRaw,
    'vatID': 'FR87757771800027',
    'iso6523Code': '87757771800027',
    'priceRange': '€€',
    'image': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': COMPANY_INFO.address,
      'addressLocality': COMPANY_INFO.city,
      'postalCode': COMPANY_INFO.postalCode,
      'addressCountry': 'FR',
      'addressRegion': 'Haute-Savoie'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': COMPANY_INFO.coordinates.lat,
      'longitude': COMPANY_INFO.coordinates.lng
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '08:00',
        'closes': '17:30'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59',
        'description': 'Service d\'urgence 24h/24 et 7j/7'
      }
    ],
    'areaServed': INTERVENTION_CITIES.map(c => ({
      '@type': 'City',
      'name': c.name,
      'postalCode': c.postalCode
    })),
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '5.0',
      'reviewCount': '84'
    }
  };
}
