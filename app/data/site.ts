// ─────────────────────────────────────────────────────────────
//  Toutes les infos du DJ sont ici : nom, contact, mixes, FAQ…
//  Remplacer les valeurs marquées « À COMPLÉTER » avant la mise en ligne.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'DJ M.',
  // À COMPLÉTER : nom de domaine définitif
  url: 'https://www.dj-m.fr',
  description:
    "DJ pour mariages et événements privés : sélection musicale sur mesure, accompagnement personnalisé et ambiance élégante pour vos moments d'exception.",
  tagline: "L'art musical de vos moments d'exception",
  signature: 'DJ M.',
  // À COMPLÉTER
  email: 'contact@dj-m.fr',
  phone: '06 00 00 00 00',
  phoneHref: '+33600000000',
  zone: 'Partout en France',
  instagram: 'https://www.instagram.com/',
  soundcloud: 'https://soundcloud.com/'
}

export const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Présentation', to: '/#presentation' },
  { label: 'Expérience', to: '/#experience' },
  { label: 'Mixes', to: '/#mixes' },
  { label: 'Contact', to: '/contact' }
]

export const promises = [
  'Sélection musicale sur-mesure',
  'Accompagnement personnalisé',
  'Ambiance élégante & mémorable'
]

export const events = [
  {
    icon: 'heart',
    title: 'Mariages',
    text: "De la cérémonie au dernier slow, une bande-son pensée pour votre histoire : cocktail feutré, entrée des mariés, ouverture de bal et piste qui ne désemplit pas."
  },
  {
    icon: 'wine',
    title: 'Soirées privées',
    text: 'Anniversaires, fiançailles, réceptions à domicile ou en château : une atmosphère sur mesure qui suit le rythme de vos invités, du dîner jusqu’au bout de la nuit.'
  },
  {
    icon: 'briefcase',
    title: "Événements d'entreprise",
    text: 'Soirées de gala, séminaires, inaugurations : un habillage musical raffiné qui sert votre image et rassemble vos équipes.'
  }
]

export const steps = [
  {
    title: 'Premier échange',
    text: 'Vous me présentez votre événement, votre lieu et vos envies. Je vérifie ma disponibilité à votre date.'
  },
  {
    title: 'Rendez-vous de préparation',
    text: "On construit ensemble le déroulé : moments clés, styles musicaux, morceaux incontournables… et ceux à éviter."
  },
  {
    title: 'Sélection sur mesure',
    text: 'Je prépare une sélection unique, pensée pour vos invités, que j’adapte en direct à l’énergie de la salle.'
  },
  {
    title: 'Le jour J',
    text: 'Installation discrète, son soigné et ambiance maîtrisée : vous n’avez plus qu’à profiter.'
  }
]

// Déposer les fichiers audio dans public/audio/ (mp3).
// Si un fichier est absent, le lecteur affiche « Extrait bientôt disponible ».
export const mixes = [
  {
    title: 'Sunset Vibes',
    subtitle: 'Signature mix',
    duration: '58:24',
    src: '/audio/sunset-vibes.mp3',
    cover: '/images/mix-sunset.webp'
  },
  {
    title: 'Golden Hour',
    subtitle: 'Cocktail & dîner',
    duration: '45:10',
    src: '/audio/golden-hour.mp3',
    cover: '/images/mix-golden.webp'
  },
  {
    title: 'After Midnight',
    subtitle: 'Dancefloor',
    duration: '62:05',
    src: '/audio/after-midnight.mp3',
    cover: '/images/mix-midnight.webp'
  }
]

export const faq = [
  {
    q: 'Combien de temps à l’avance faut-il réserver ?',
    a: 'Pour un mariage, idéalement 6 à 12 mois avant la date, surtout entre mai et septembre. Pour une soirée privée, quelques semaines suffisent souvent : n’hésitez pas à me demander mes disponibilités.'
  },
  {
    q: 'Peut-on choisir les musiques ?',
    a: 'Bien sûr. Vous me transmettez vos morceaux incontournables et ceux à éviter ; je construis le reste de la sélection autour de vos goûts et de ceux de vos invités.'
  },
  {
    q: 'Vous déplacez-vous en dehors de votre région ?',
    a: 'Oui, je me déplace partout en France. Les frais de déplacement sont précisés dans le devis, en toute transparence.'
  },
  {
    q: 'Quel matériel apportez-vous ?',
    a: 'Le matériel est adapté à la taille de votre réception et au lieu. Tout est détaillé ensemble lors du rendez-vous de préparation.'
  },
  {
    q: 'Comment se passe la réservation ?',
    a: 'Après notre premier échange, je vous envoie un devis personnalisé. Votre date est bloquée à la signature du devis et au versement de l’acompte.'
  }
]

export const eventTypes = [
  'Mariage',
  'Soirée privée',
  'Anniversaire',
  "Événement d'entreprise",
  'Autre'
]
