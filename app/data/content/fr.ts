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
    { icon: 'disc', photo: 'club', title: 'Clubs & discothèques', text: 'Des sets house, afro et techno adaptés à l’énergie du dancefloor.' },
    { icon: 'wine', photo: 'private', title: 'Mariages', text: 'Une ambiance musicale pensée pour les mariés, leurs invités et les moments forts de la réception.' },
    { icon: 'sun', photo: 'stage', title: 'Événements professionnels', text: 'Soirées d’entreprise, réceptions et événements professionnels en France et en Sicile.' },
    { icon: 'disc', photo: 'ibiza', title: 'Bars & beach bars', text: 'Des sélections musicales chaleureuses, du début de soirée aux moments les plus festifs.' }
  ] as { icon: 'disc' | 'wine' | 'sun', photo: PhotoKey, title: string, text: string }[],

  steps: [
    { title: 'Premier échange', text: 'Vous me présentez votre soirée, votre lieu et vos envies. Je vérifie ma disponibilité à votre date.' },
    { title: 'Préparation', text: 'On cale ensemble l’ambiance : horaires, temps forts, styles musicaux, morceaux incontournables… et ceux à éviter.' },
    { title: 'Set sur mesure', text: 'Je prépare une sélection unique, pensée pour votre public, que j’adapte en direct à l’énergie de la piste.' },
    { title: 'Le soir J', text: 'Installation discrète, son soigné, énergie maîtrisée : vous n’avez plus qu’à profiter.' }
  ],

  faq: [
    { q: 'Quels types de soirées faites-vous ?', a: 'Mariages, événements professionnels, clubs, bars, discothèques et soirées privées. Chaque set est construit pour le lieu et le public.' },
    { q: 'Vous déplacez-vous en dehors de la France ?', a: 'Oui, je me produis en France et en Sicile, selon la date et le lieu de votre événement.' },
    { q: 'Combien de temps à l’avance faut-il réserver ?', a: 'Le plus tôt possible pour les week-ends et la saison d’été. Pour une date proche, écrivez-moi quand même : je vous réponds avec mes disponibilités.' },
    { q: 'Peut-on choisir les musiques ?', a: 'Bien sûr. Vous me donnez l’ambiance voulue, vos incontournables et ce que vous ne voulez pas entendre ; je construis le set autour.' },
    { q: 'Comment se passe la réservation ?', a: 'Après un premier échange, je vous envoie un devis personnalisé. Votre date est bloquée à la signature du devis et au versement de l’acompte.' }
  ],

  // Le libellé FR est celui envoyé dans l'e-mail de réservation, quelle que soit la langue du visiteur.
  eventTypes: [
    'Club / discothèque',
    'Bar',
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
