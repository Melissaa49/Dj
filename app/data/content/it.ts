// Contenuti tradotti — ITALIANO. Stessa struttura e stesso ordine di fr.ts.

import type { SiteContent } from './fr'

const it: SiteContent = {
  tagline: 'DJ & produttore · House, afro & techno',
  description:
    'NINO ARANGIO, DJ e producer di musica house, afro e techno. Matrimoni, eventi aziendali, club e feste in Francia e in Sicilia.',
  zone: 'Francia & Sicilia',
  jobTitle: 'DJ e producer musicale',

  photoAlts: {
    hero: 'DJ alla consolle tra le luci di una serata',
    portrait: 'Fotografia illustrativa di un DJ',
    stage: 'Palco illuminato durante una serata',
    club: 'Folla che balla in un club sotto le luci',
    ibiza: 'Sagome sulla spiaggia al tramonto',
    private: 'Coppia che balla durante una festa privata'
  },

  promises: [
    'Set su misura, costruiti dal vivo',
    'Matrimoni, eventi aziendali & club',
    'Francia & Sicilia'
  ],

  events: [
    { icon: 'disc', photo: 'club', title: 'Club & discoteche', text: 'Set house, afro e techno calibrati sull’energia della pista.' },
    { icon: 'wine', photo: 'private', title: 'Matrimoni', text: 'Un’atmosfera musicale pensata per gli sposi, i loro ospiti e i momenti più importanti del ricevimento.' },
    { icon: 'sun', photo: 'stage', title: 'Eventi aziendali', text: 'Feste aziendali, ricevimenti ed eventi professionali in Francia e in Sicilia.' },
    { icon: 'disc', photo: 'ibiza', title: 'Bar & beach bar', text: 'Selezioni musicali calde, dall’aperitivo fino ai momenti più festosi.' }
  ],

  steps: [
    { title: 'Primo contatto', text: 'Mi racconti la tua serata, la location e i tuoi desideri. Verifico la mia disponibilità per la data.' },
    { title: 'Preparazione', text: 'Definiamo insieme l’atmosfera: orari, momenti chiave, generi musicali, brani immancabili… e quelli da evitare.' },
    { title: 'Set su misura', text: 'Preparo una selezione unica, pensata per il tuo pubblico, che adatto dal vivo all’energia della pista.' },
    { title: 'La sera dell’evento', text: 'Allestimento discreto, suono curato, energia sotto controllo: a te non resta che divertirti.' }
  ],

  faq: [
    { q: 'Per quali tipi di eventi suoni?', a: 'Matrimoni, eventi aziendali, club, bar, discoteche e feste private. Ogni set è costruito per la location e per il pubblico.' },
    { q: 'Ti sposti anche fuori dalla Francia?', a: 'Sì, suono in Francia e in Sicilia, in base alla data e al luogo del tuo evento.' },
    { q: 'Con quanto anticipo bisogna prenotare?', a: 'Il prima possibile per i weekend e la stagione estiva. Se la data è vicina, scrivimi comunque: ti rispondo con le mie disponibilità.' },
    { q: 'Si può scegliere la musica?', a: 'Certo. Mi indichi l’atmosfera che desideri, i tuoi brani immancabili e quelli che non vuoi sentire; costruisco il set di conseguenza.' },
    { q: 'Come funziona la prenotazione?', a: 'Dopo un primo contatto ti invio un preventivo personalizzato. La data è confermata alla firma del preventivo e al versamento dell’acconto.' }
  ],

  eventTypes: [
    'Club / discoteca',
    'Bar',
    'Beach club / rooftop',
    'Festa privata',
    'Compleanno',
    'Evento aziendale',
    'Matrimonio',
    'Altro'
  ],

  references: [
    { type: 'Programmazione · Halloween Party', text: 'DJ set annunciato per la serata di Halloween del ristorante, tra cocktail, buffet e atmosfera di festa.', link: 'Vedi la programmazione' },
    { type: 'Programmazione · Guinguette', text: 'DJ set dalle 16 alle 20 per la chiusura di stagione della guinguette all’aperto.', link: 'Vedi la programmazione' },
    { type: 'Collaborazione artistica', text: 'Un DJ set in collaborazione con Chris Da Goya, registrato in una location insolita.', link: 'Guarda il live' }
  ]
}

export default it
