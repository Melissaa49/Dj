// ─────────────────────────────────────────────────────────────
//  Toutes les infos du DJ sont ici : nom, contact, photos, mixes, FAQ…
//  Remplacer les valeurs marquées « À COMPLÉTER » avant la mise en ligne.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'NINO ARANGIO',
  // À COMPLÉTER : nom de domaine définitif
  url: 'https://www.djnino.fr',
  description:
    'NINO ARANGIO, DJ et producteur de musique house, afro et techno. Mariages, événements professionnels, clubs et soirées en France et en Sicile.',
  tagline: 'DJ & producteur · House, afro & techno',
  signature: 'NINO ARANGIO',
  // À COMPLÉTER
  email: 'contact@djnino.fr',
  phone: '06 00 00 00 00',
  phoneHref: '+33600000000',
  zone: 'France & Sicile',
  instagram: 'https://www.instagram.com/ninoarangiodj/',
  soundcloud: 'https://soundcloud.com/nino-arangio',
  spotify: 'https://open.spotify.com/search/nino%20arangio',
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
  'Mariages, événements professionnels & clubs',
  'France & Sicile'
]

export const events = [
  { icon: 'disc', photo: 'club', title: 'Clubs & discothèques', text: 'Des sets house, afro et techno adaptés à l’énergie du dancefloor.' },
  { icon: 'wine', photo: 'private', title: 'Mariages', text: 'Une ambiance musicale pensée pour les mariés, leurs invités et les moments forts de la réception.' },
  { icon: 'sun', photo: 'stage', title: 'Événements professionnels', text: 'Soirées d’entreprise, réceptions et événements professionnels en France et en Sicile.' },
  { icon: 'disc', photo: 'ibiza', title: 'Bars & beach bars', text: 'Des sélections musicales chaleureuses, du début de soirée aux moments les plus festifs.' }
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
  { title: 'Renaissance', subtitle: 'House', duration: '4:03', src: '/audio/renaissance.mp3', cover: '', url: site.appleMusic },
  { title: 'Again (Extended Version)', subtitle: 'House', duration: '5:16', src: '/audio/again-extended-mix.mp3', cover: '', url: site.youtube },
  { title: 'Your Love (Original Mix)', subtitle: 'House', duration: '2:29', src: '/audio/your-love-original-mix.mp3', cover: '', url: site.youtube },
  { title: 'Read Your Mind (Extended)', subtitle: 'House', duration: '3:39', src: '/audio/read-your-mind-extended.mp3', cover: '', url: site.youtube },
  { title: 'Remedy (Extended Instrumental)', subtitle: 'House', duration: '5:17', src: '/audio/remedy-extended-instrumental.mp3', cover: '', url: site.youtube }
]

export const faq = [
  {
    q: 'Quels types de soirées faites-vous ?',
    a: 'Mariages, événements professionnels, clubs, bars, discothèques et soirées privées. Chaque set est construit pour le lieu et le public.'
  },
  {
    q: 'Vous déplacez-vous en dehors de la France ?',
    a: 'Oui, je me produis en France et en Sicile, selon la date et le lieu de votre événement.'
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
  'Club / discothèque',
  'Bar',
  'Beach club / rooftop',
  'Soirée privée',
  'Anniversaire',
  "Événement d'entreprise",
  'Mariage',
  'Autre'
]
