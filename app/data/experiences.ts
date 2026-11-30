export type ExperienceCategory = 'etablissement' | 'professionnel' | 'prive' | 'artistique'
export interface Experience {
  slug: string
  title: string
  date: string
  dateLabel: string
  city: string
  category: ExperienceCategory
  status: 'reportage' | 'archive' | 'draft'
  excerpt: string
  paragraphs: string[]
  cover: string
  coverAlt: string
  illustrative?: boolean
  featured?: boolean
  gallery: { src: string; alt: string }[]
  videos: { src: string; title: string }[]
  audio?: string
  source?: string
  sourceLabel?: string
  seoTitle?: string
  seoDescription?: string
  agendaId?: string
  venue?: string
  schedule?: string
  format?: string
  contextTitle?: string
  context?: string
  youtubeId?: string
  moodImages?: {src:string;alt:string}[]
  sources?: {label:string;url:string}[]
}
export const experienceCategories: Record<ExperienceCategory,string> = {
  etablissement: 'Clubs & établissements', professionnel: 'Événements professionnels', prive: 'Événements privés', artistique: 'Collaborations artistiques'
}
// Archives des références déjà présentes sur le site. Une annonce passée ne constitue pas un reportage confirmé.
export const experiences: Experience[] = [
  {slug:'halloween-les-krapados', title:'Halloween aux Krapados', date:'2026-10-30',dateLabel:'30 octobre 2026',city:'Saint-Lyphard',category:'etablissement',status:'archive',excerpt:'Une programmation Halloween au restaurant Les Krapados.',paragraphs:['NINO ARANGIO figurait dans la programmation annoncée pour la soirée Halloween du restaurant, entre cocktails, buffet et ambiance festive.','Cette fiche présente la programmation publique ; le reportage et les photos de la prestation restent à compléter.'],cover:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745',coverAlt:'Ambiance de soirée, photographie illustrative',illustrative:true,gallery:[],videos:[],source:'https://www.jds.fr/saint-nazaire/manifestations/halloween/halloween-party-1825474_A',sourceLabel:'Voir la programmation'},
  {slug:'les-nantais-la-carriere',title:'Les Nantais — La Carrière',date:'2026-09-27',dateLabel:'27 septembre 2026',city:'Saint-Herblain',category:'etablissement',status:'archive',excerpt:'Une programmation musicale pour la clôture de saison de la guinguette.',paragraphs:['Un DJ set de NINO ARANGIO était annoncé de 16 h à 20 h pour la clôture de saison de la guinguette Les Nantais.','Les images et le récit de la prestation restent à compléter.'],cover:'https://images.unsplash.com/photo-1602212356541-b9b31ea96a42',coverAlt:'Ambiance extérieure au coucher du soleil, photographie illustrative',illustrative:true,gallery:[],videos:[],source:'https://www.bigcitynantes.fr/que-faire-a-nantes/week-end-de-cloture-de-la-guinguette-les-nantais/',sourceLabel:'Voir la programmation'},
  {slug:'kollab-db7-autos',title:'KOLLAB — Live @ DB7 Autos',date:'2021',dateLabel:'2021',city:'Guérande',category:'artistique',status:'reportage',excerpt:'Un DJ set en collaboration avec Chris Da Goya, dans un lieu insolite.',paragraphs:['Une collaboration artistique entre NINO ARANGIO et Chris Da Goya, enregistrée chez DB7 Autos à Guérande. Retrouvez le live original pour découvrir cette rencontre musicale.'],cover:'https://images.unsplash.com/photo-1571266028243-d220c6a7edbf',coverAlt:'Photographie illustrative de DJ set',illustrative:true,featured:true,gallery:[],videos:[],source:'https://www.youtube.com/watch?v=akdFLWsOG5I',sourceLabel:'Découvrir le live'}
]
const details: Record<string, Partial<Experience>> = {
  'halloween-les-krapados': {
    venue:'Les Krapados', schedule:'20 h – 1 h 30 (horaire annoncé de la soirée)', format:'Soirée Halloween · DJ set annoncé',
    contextTitle:'Une soirée costumée au restaurant', context:'La programmation du vendredi 30 octobre prévoyait un décor Halloween, des cocktails et un buffet. Le public était invité à venir déguisé. Le DJ set de NINO ARANGIO figurait au programme de cette soirée à Saint-Lyphard.',
    moodImages:[{src:'https://images.unsplash.com/photo-1514525253161-7a46d19cd819',alt:'Ambiance de concert, illustration'},{src:'https://images.unsplash.com/photo-1470337458703-46ad1756a187',alt:'Cocktails, illustration'}],
    sources:[{label:'Annonce JDS',url:'https://www.jds.fr/saint-nazaire/manifestations/halloween/halloween-party-1825474_A'},{label:'Office de tourisme La Baule–Guérande',url:'https://www.labaule-guerande.com/en/offers/halloween-party-saint-lyphard-en-6870856/'}]
  },
  'les-nantais-la-carriere': {
    venue:'Guinguette Les Nantais · Parc de la Carrière', schedule:'16 h – 20 h (DJ set annoncé)',format:'Clôture de saison · Programmation en plein air',
    contextTitle:'Un dernier week-end à la guinguette',context:'Au bord du lac de la Carrière, le week-end de clôture du 24 au 27 septembre 2026 associait musique, restauration et animations. Le programme comprenait notamment une collaboration avec Little Atlantique Brewery, un concert du duo Bonne Nuit et plusieurs rendez-vous musicaux. Le set de NINO ARANGIO était prévu le dimanche après-midi.',
    moodImages:[{src:'https://images.unsplash.com/photo-1506157786151-b8491531f063',alt:'Scène musicale en plein air, illustration'},{src:'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',alt:'Lieu de réception, illustration'}],
    sources:[{label:'Programmation officielle des Nantais',url:'https://www.lesnantais.fr/programmation'},{label:'Agenda Big City Nantes',url:'https://www.bigcitynantes.fr/que-faire-a-nantes/week-end-de-cloture-de-la-guinguette-les-nantais/'},{label:'Le lieu — Nantes Métropole',url:'https://metropole.nantes.fr/que-faire-a-nantes/les-guinguettes-enchantent-les-berges-de-la-metropole-nantaise'}]
  },
  'kollab-db7-autos': {
    venue:'DB7 Autos · Guérande',format:'Live enregistré · Collaboration avec Chris Da Goya',youtubeId:'akdFLWsOG5I',
    cover:'https://i.ytimg.com/vi/akdFLWsOG5I/hqdefault.jpg',coverAlt:'Miniature de la vidéo originale KOLLAB',illustrative:false,
    contextTitle:'La musique dans un cadre inattendu',context:'KOLLAB réunit Chris Da Goya et NINO ARANGIO pour un live filmé chez DB7 Autos à Guérande. Le lieu, associé à l’univers automobile, distingue cette collaboration des formats habituels de club. La vidéo originale permet de découvrir le set directement, sans reconstituer son déroulement.',
    sources:[{label:'Vidéo originale KOLLAB',url:'https://www.youtube.com/watch?v=akdFLWsOG5I'}]
  }
}
for (const experience of experiences) Object.assign(experience, details[experience.slug] || {})
export const publicExperiences = experiences.filter(e=>e.status !== 'draft').sort((a,b)=>b.date.localeCompare(a.date))
