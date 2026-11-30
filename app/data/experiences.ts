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
export const publicExperiences = experiences.filter(e=>e.status !== 'draft').sort((a,b)=>b.date.localeCompare(a.date))
