// Contenus traduits — FRANÇAIS (langue de référence).
// en.ts et it.ts doivent garder exactement la même structure (même nombre d'éléments, même ordre).

import type { PhotoKey } from '../site'

const fr = {
  tagline: 'DJ & producteur · House, afro & techno',
  description:
    'NINO ARANGIO, DJ et producteur de musique house, afro et techno. Mariages, événements professionnels, clubs et soirées en France et en Sicile.',
  zone: 'France & Sicile',
  jobTitle: 'DJ et producteur de musique',

  photoAlts: {
    hero: 'DJ aux platines dans la lumière d’une soirée',
    portrait: 'Photographie illustrative de DJ',
    stage: 'Scène illuminée pendant une soirée',
    club: 'Foule qui danse en club sous les lumières',
    ibiza: 'Silhouettes sur la plage au coucher du soleil',
    private: 'Couple qui danse lors d’une soirée privée'
  } as Record<PhotoKey, string>,

  promises: [
    'Sets sur-mesure, lus en direct',
    'Mariages, événements professionnels & clubs',
    'France & Sicile'
  ],

  events: [
    {
      icon: 'disc',
      photo: 'club',
      title: 'Établissements',
      heading: 'Du premier verre aux derniers morceaux sur la piste.',
      text: 'Bars, restaurants, discothèques et beach clubs, chaque lieu a son public et son rythme. NINO ARANGIO adapte ses DJ sets à l’identité de l’établissement et au moment de la journée. Un mix en terrasse à l’heure de l’apéritif, une ambiance musicale qui accompagne le dîner ou un set club qui fait monter l’énergie sur la piste. Pour une date ponctuelle ou une programmation régulière, le set se construit avec vous, selon l’ambiance que vous souhaitez donner au lieu.',
      cta: 'Programmer un DJ set',
      category: 'etablissement'
    },
    {
      icon: 'sun',
      photo: 'stage',
      title: 'Événements professionnels',
      heading: 'Une ambiance musicale à l’image de votre événement.',
      text: 'Lancement de collection, inauguration, cocktail, afterwork ou soirée d’entreprise, NINO ARANGIO construit son set autour de votre univers et du déroulé de l’événement. La musique peut accompagner l’accueil et les échanges, marquer un moment fort comme la présentation d’une collection, puis prendre davantage de place au fil de la soirée. En amont, vous définissez ensemble les temps forts et l’énergie que vous voulez donner à chacun.',
      cta: 'Parler de votre événement',
      category: 'professionnel'
    },
    {
      icon: 'wine',
      photo: 'private',
      title: 'Événements privés',
      heading: 'Une soirée qui vous ressemble, jusque dans les morceaux.',
      text: 'Pour un mariage, un anniversaire ou une fête entre proches, NINO ARANGIO prépare son set avec vous. Vous échangez sur les styles que vous aimez, les morceaux qui comptent pour vous et les moments que vous souhaitez marquer. Du cocktail à l’ouverture de bal, jusqu’aux derniers titres sur la piste, NINO suit le rythme de la soirée et adapte sa sélection à l’énergie de vos invités.',
      cta: 'Vérifier la disponibilité de Nino',
      category: 'prive'
    }
  ] as { icon: 'disc' | 'wine' | 'sun', photo: PhotoKey, title: string, heading: string, text: string, cta: string, category: 'etablissement' | 'professionnel' | 'prive' }[],

  steps: [
    { title: 'Premier échange', text: 'Vous me présentez votre soirée, votre lieu et vos envies. Je vérifie ma disponibilité à votre date.' },
    { title: 'Préparation', text: 'On cale ensemble l’ambiance : horaires, temps forts, styles musicaux, morceaux incontournables… et ceux à éviter.' },
    { title: 'Set sur mesure', text: 'Je prépare une sélection unique, pensée pour votre public, que j’adapte en direct à l’énergie de la piste.' },
    { title: 'Le soir J', text: 'Installation discrète, son soigné, énergie maîtrisée : vous n’avez plus qu’à profiter.' }
  ],

  faq: [
    { q: 'Quels types de soirées faites-vous ?', a: 'Établissements (bars, restaurants, discothèques et beach clubs), événements professionnels, mariages, anniversaires et fêtes privées. Chaque set est construit pour le lieu et le public.' },
    { q: 'Vous déplacez-vous en dehors de la France ?', a: 'Oui, je me produis en France et en Sicile, selon la date et le lieu de votre événement.' },
    { q: 'Combien de temps à l’avance faut-il réserver ?', a: 'Le plus tôt possible pour les week-ends et la saison d’été. Pour une date proche, écrivez-moi quand même : je vous réponds avec mes disponibilités.' },
    { q: 'Peut-on choisir les musiques ?', a: 'Bien sûr. Vous me donnez l’ambiance voulue, vos incontournables et ce que vous ne voulez pas entendre ; je construis le set autour.' },
    { q: 'Comment se passe la réservation ?', a: 'Après un premier échange, je vous envoie un devis personnalisé. Votre date est bloquée à la signature du devis et au versement de l’acompte.' }
  ],

  // Le libellé FR est celui envoyé dans l'e-mail de réservation, quelle que soit la langue du visiteur.
  eventTypes: [
    'Club / discothèque',
    'Bar',
    'Restaurant',
    'Beach club / rooftop',
    'Soirée privée',
    'Anniversaire',
    'Événement d’entreprise',
    'Mariage',
    'Autre'
  ],

  // Même ordre que `references` dans site.ts
  references: [
    { type: 'Programmation · Halloween Party', text: 'DJ set annoncé pour la soirée Halloween du restaurant, entre cocktails, buffet et ambiance festive.', link: 'Voir la programmation' },
    { type: 'Programmation · Guinguette', text: 'DJ set programmé de 16 h à 20 h pour la clôture de saison de la guinguette.', link: 'Voir la programmation' },
    { type: 'Collaboration artistique', text: 'Un DJ set en collaboration avec Chris Da Goya, enregistré dans un lieu insolite.', link: 'Découvrir le live' }
  ]
}

export type SiteContent = typeof fr
export default fr
