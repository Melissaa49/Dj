// ─────────────────────────────────────────────────────────────
//  Infos du DJ qui ne changent pas selon la langue : nom, contact, liens, photos, mixes.
//  Les textes traduits sont dans :
//    - i18n/locales/{fr,en,it}.json   → textes d'interface (boutons, titres, formulaire…)
//    - app/data/content/{fr,en,it}.ts → contenus (prestations, déroulé, FAQ, références…)
//  Remplacer les valeurs marquées « À COMPLÉTER » avant la mise en ligne.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'NINO ARANGIO',
  // À COMPLÉTER : nom de domaine définitif
  url: 'https://www.djnino.fr',
  // Description par défaut (FR) utilisée par la config SEO globale.
  description:
    'NINO ARANGIO, DJ et producteur de musique house, afro et techno. Mariages, événements professionnels, clubs et soirées en France et en Sicile.',
  signature: 'NINO ARANGIO',
  // À COMPLÉTER
  email: 'contact@djnino.fr',
  phone: '06 00 00 00 00',
  phoneHref: '+33600000000',
  instagram: 'https://www.instagram.com/ninoarangiodj/',
  soundcloud: 'https://soundcloud.com/nino-arangio',
  spotify: 'https://open.spotify.com/search/nino%20arangio',
  mixcloud: 'https://www.mixcloud.com/ninoarangiodj/',
  youtube: 'https://www.youtube.com/channel/UCqk5V1Y7k4E2_K4wbETOt3Q',
  appleMusic: 'https://music.apple.com/us/album/renaissance-extended-single/1807298509'
}

// Photos libres de droits (licence Unsplash : usage commercial autorisé, attribution non obligatoire).
// À remplacer par les vraies photos du DJ : les déposer dans public/images/ et mettre ici '/images/nom.webp'.
// Les textes alternatifs (alt) sont traduits dans app/data/content/*.ts (photoAlts).
const u = (id: string) => `https://images.unsplash.com/${id}`

export const photos = {
  hero: u('photo-1470225620780-dba8ba36b745'),
  portrait: u('photo-1541126274323-dbac58d14741'),
  stage: u('photo-1581417478175-a9ef18f210c2'),
  club: u('photo-1788344646661-faa200508f17'),
  ibiza: u('photo-1602212356541-b9b31ea96a42'),
  private: u('photo-1758810409996-583f3bad7d51')
}

export type PhotoKey = keyof typeof photos

// Libellés traduits dans i18n/locales/*.json (nav.home, nav.presentation…)
export const navLinks = [
  { key: 'home', to: '/' },
  { key: 'presentation', to: '/presentation' },
  { key: 'experience', to: '/experience' },
  { key: 'mixes', to: '/mixes' },
  { key: 'contact', to: '/contact' }
] as const

// Déposer les fichiers audio dans public/audio/ (mp3).
export const mixes = [
  { title: 'Renaissance', subtitle: 'House', duration: '4:03', src: '/audio/renaissance.mp3', cover: '', url: site.appleMusic },
  { title: 'Again (Extended Version)', subtitle: 'House', duration: '5:16', src: '/audio/again-extended-mix.mp3', cover: '', url: site.youtube },
  { title: 'Your Love (Original Mix)', subtitle: 'House', duration: '2:29', src: '/audio/your-love-original-mix.mp3', cover: '', url: site.youtube },
  { title: 'Read Your Mind (Extended)', subtitle: 'House', duration: '3:39', src: '/audio/read-your-mind-extended.mp3', cover: '', url: site.youtube },
  { title: 'Remedy (Extended Instrumental)', subtitle: 'House', duration: '5:17', src: '/audio/remedy-extended-instrumental.mp3', cover: '', url: site.youtube }
]

// Références (page Expérience) : infos fixes. Textes traduits dans content/*.ts (references, même ordre).
export const references = [
  { title: 'Les Krapados', place: 'Saint-Lyphard', date: '2026-10-30', image: 'photo-1470225620780-dba8ba36b745', source: 'https://www.jds.fr/saint-nazaire/manifestations/halloween/halloween-party-1825474_A' },
  { title: 'Les Nantais – La Carrière', place: 'Saint-Herblain', date: '2026-09-27', image: 'photo-1602212356541-b9b31ea96a42', source: 'https://www.bigcitynantes.fr/que-faire-a-nantes/week-end-de-cloture-de-la-guinguette-les-nantais/' },
  { title: 'KOLLAB – Live @ DB7 Autos', place: 'Guérande', date: '2021', image: 'photo-1571266028243-d220c6a7edbf', source: 'https://www.youtube.com/watch?v=akdFLWsOG5I' }
]
