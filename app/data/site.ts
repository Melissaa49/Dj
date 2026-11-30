// ─────────────────────────────────────────────────────────────
//  Toutes les infos du DJ sont ici : nom, contact, photos, mixes, FAQ…
//  Remplacer les valeurs marquées « À COMPLÉTER » avant la mise en ligne.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'DJ Nino',
  // À COMPLÉTER : nom de domaine définitif
  url: 'https://www.djnino.fr',
  description:
    'DJ pour clubs, soirées et événements privés, en France comme à Ibiza : des sets sur mesure qui font vibrer la piste du premier au dernier morceau.',
  tagline: 'Des clubs à Ibiza, chaque soirée a sa signature',
  signature: 'Nino',
  // À COMPLÉTER
  email: 'contact@djnino.fr',
  phone: '06 00 00 00 00',
  phoneHref: '+33600000000',
  zone: 'France, Ibiza & international',
  instagram: 'https://www.instagram.com/',
  soundcloud: 'https://soundcloud.com/'
}

// Photos libres de droits (licence Unsplash : usage commercial autorisé, attribution non obligatoire).
// À remplacer par les vraies photos du DJ : les déposer dans public/images/ et mettre ici '/images/nom.webp'.
const u = (id: string) => `https://images.unsplash.com/${id}`

export const photos = {
  hero: { src: u('photo-1470225620780-dba8ba36b745'), alt: 'DJ aux platines dans la lumière d’une soirée' },
  portrait: { src: u('photo-1541126274323-dbac58d14741'), alt: 'DJ Nino à ses platines' },
  stage: { src: u('photo-1581417478175-a9ef18f210c2'), alt: 'Scène illuminée pendant une soirée' },
  club: { src: u('photo-1788344646661-faa200508f17'), alt: 'Foule qui danse en club sous les lumières' },
  ibiza: { src: u('photo-1602212356541-b9b31ea96a42'), alt: 'Silhouettes sur la plage au coucher du soleil' },
  private: { src: u('photo-1758810409996-583f3bad7d51'), alt: 'Couple qui danse lors d’une soirée privée' }
}

export const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Présentation', to: '/#presentation' },
  { label: 'Expérience', to: '/#experience' },
  { label: 'Mixes', to: '/#mixes' },
  { label: 'Contact', to: '/contact' }
]

export const promises = [
  'Sets sur-mesure, lus en direct',
  'Clubs, rooftops & soirées privées',
  'De la France à Ibiza'
]

export const events = [
  {
    icon: 'disc',
    photo: 'club',
    title: 'Clubs & nightlife',
    text: 'Résidences, guest sets, soirées à thème : une énergie maîtrisée qui monte au bon moment et une piste qui ne désemplit pas jusqu’à la fermeture.'
  },
  {
    icon: 'sun',
    photo: 'ibiza',
    title: 'Ibiza & international',
    text: 'Sunsets, pool parties, beach clubs : le son des Baléares et des nuits qui durent, en Espagne comme partout où la fête l’appelle.'
  },
  {
    icon: 'wine',
    photo: 'private',
    title: 'Soirées privées & événements',
    text: 'Anniversaires, soirées d’entreprise, lancements, réceptions : une ambiance de club pensée pour vos invités, dans le lieu de votre choix.'
  }
]

export const steps = [
  {
    title: 'Premier échange',
    text: 'Vous me présentez votre soirée, votre lieu et vos envies. Je vérifie ma disponibilité à votre date.'
  },
  {
    title: 'Préparation',
    text: 'On cale ensemble l’ambiance : horaires, temps forts, styles musicaux, morceaux incontournables… et ceux à éviter.'
  },
  {
    title: 'Set sur mesure',
    text: 'Je prépare une sélection unique, pensée pour votre public, que j’adapte en direct à l’énergie de la piste.'
  },
  {
    title: 'Le soir J',
    text: 'Installation discrète, son soigné, énergie maîtrisée : vous n’avez plus qu’à profiter.'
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
    cover: u('photo-1571266028243-d220c6a7edbf')
  },
  {
    title: 'Golden Hour',
    subtitle: 'Sunset session',
    duration: '45:10',
    src: '/audio/golden-hour.mp3',
    cover: u('photo-1544785349-c4a5301826fd')
  },
  {
    title: 'After Midnight',
    subtitle: 'Club set',
    duration: '62:05',
    src: '/audio/after-midnight.mp3',
    cover: u('photo-1526979118433-63c7344f06f1')
  }
]

export const faq = [
  {
    q: 'Quels types de soirées faites-vous ?',
    a: 'Clubs, bars, rooftops, beach clubs, soirées privées et événements d’entreprise. Chaque set est construit pour le lieu et le public.'
  },
  {
    q: 'Vous déplacez-vous en dehors de la France ?',
    a: 'Oui : Ibiza et l’international font partie de l’aventure. Les frais de déplacement sont précisés dans le devis, en toute transparence.'
  },
  {
    q: 'Combien de temps à l’avance faut-il réserver ?',
    a: 'Le plus tôt possible pour les week-ends et la saison d’été. Pour une date proche, écrivez-moi quand même : je vous réponds avec mes disponibilités.'
  },
  {
    q: 'Peut-on choisir les musiques ?',
    a: 'Bien sûr. Vous me donnez l’ambiance voulue, vos incontournables et ce que vous ne voulez pas entendre ; je construis le set autour.'
  },
  {
    q: 'Comment se passe la réservation ?',
    a: 'Après un premier échange, je vous envoie un devis personnalisé. Votre date est bloquée à la signature du devis et au versement de l’acompte.'
  }
]

export const eventTypes = [
  'Club / bar',
  'Beach club / rooftop',
  'Soirée privée',
  'Anniversaire',
  "Événement d'entreprise",
  'Mariage',
  'Autre'
]
