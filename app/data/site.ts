// ─────────────────────────────────────────────────────────────
//  Toutes les infos du DJ sont ici : nom, contact, photos, mixes, FAQ…
//  Remplacer les valeurs marquées « À COMPLÉTER » avant la mise en ligne.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'NINO ARANGIO',
  // À COMPLÉTER : nom de domaine définitif
  url: 'https://www.djnino.fr',
  description:
    'NINO ARANGIO, DJ et producteur de house music, actif depuis 1997 entre l’Italie et la France. Découvrez ses productions, ses mixes et son univers musical.',
  tagline: 'DJ & producteur de house music — depuis 1997',
  signature: 'NINO ARANGIO',
  // À COMPLÉTER
  email: 'contact@djnino.fr',
  phone: '06 00 00 00 00',
  phoneHref: '+33600000000',
  zone: 'Nantes, La Baule, Saint-Nazaire et région',
  instagram: 'https://www.instagram.com/ninoarangiodj/',
  soundcloud: 'https://www.mixcloud.com/ninoarangiodj/', // compatibilité avec les composants existants
  mixcloud: 'https://www.mixcloud.com/ninoarangiodj/',
  youtube: 'https://www.youtube.com/channel/UCqk5V1Y7k4E2_K4wbETOt3Q',
  appleMusic: 'https://music.apple.com/us/album/renaissance-extended-single/1807298509'
}

// Photos libres de droits (licence Unsplash : usage commercial autorisé, attribution non obligatoire).
// À remplacer par les vraies photos du DJ : les déposer dans public/images/ et mettre ici '/images/nom.webp'.
const u = (id: string) => `https://images.unsplash.com/${id}`

export const photos = {
  hero: { src: u('photo-1470225620780-dba8ba36b745'), alt: 'DJ aux platines dans la lumière d’une soirée' },
  portrait: { src: u('photo-1541126274323-dbac58d14741'), alt: 'Photographie illustrative de DJ' },
  stage: { src: u('photo-1581417478175-a9ef18f210c2'), alt: 'Scène illuminée pendant une soirée' },
  club: { src: u('photo-1788344646661-faa200508f17'), alt: 'Foule qui danse en club sous les lumières' },
  ibiza: { src: u('photo-1602212356541-b9b31ea96a42'), alt: 'Silhouettes sur la plage au coucher du soleil' },
  private: { src: u('photo-1758810409996-583f3bad7d51'), alt: 'Couple qui danse lors d’une soirée privée' }
}

export const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Présentation', to: '/presentation' },
  { label: 'Expérience', to: '/experience' },
  { label: 'Mixes', to: '/mixes' },
  { label: 'Contact', to: '/contact' }
]

export const promises = [
  'Sets sur-mesure, lus en direct',
  'Clubs, rooftops & soirées privées',
  'Italie & France depuis 1997'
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
    title: 'House & sessions sunset',
    text: 'Une sélection house pour accompagner les fins de journée, les lieux de réception et les soirées en plein air.'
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
  { title: 'Renaissance (Extended)', subtitle: 'House · 2025', duration: '', src: '', cover: '', url: site.appleMusic },
  { title: 'Again (Extended Mix)', subtitle: 'House · 2025', duration: '', src: '', cover: '', url: site.youtube },
  { title: 'Your Love (Extended)', subtitle: 'House · 2025', duration: '', src: '', cover: '', url: site.youtube },
  { title: 'Read Your Mind', subtitle: 'House · 2025', duration: '', src: '', cover: '', url: site.youtube }
]

export const faq = [
  {
    q: 'Quels types de soirées faites-vous ?',
    a: 'Clubs, bars, rooftops, beach clubs, soirées privées et événements d’entreprise. Chaque set est construit pour le lieu et le public.'
  },
  {
    q: 'Vous déplacez-vous en dehors de la France ?',
    a: 'Les déplacements sont à convenir selon le lieu et la date de votre événement.'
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
