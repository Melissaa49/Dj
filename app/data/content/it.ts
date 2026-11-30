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
    {
      icon: 'disc',
      photo: 'club',
      title: 'Locali',
      heading: 'Dal primo drink fino agli ultimi brani in pista.',
      text: 'Bar, ristoranti, discoteche e beach club: ogni locale ha il suo pubblico e il suo ritmo. NINO ARANGIO adatta i suoi DJ set all’identità del locale e al momento della giornata. Un mix in terrazza all’ora dell’aperitivo, un’atmosfera musicale che accompagna la cena o un set club che fa salire l’energia in pista. Per una data singola o una programmazione regolare, il set si costruisce insieme a te, in base all’atmosfera che vuoi dare al locale.',
      cta: 'Programma un DJ set',
      category: 'etablissement'
    },
    {
      icon: 'sun',
      photo: 'stage',
      title: 'Eventi aziendali',
      heading: 'Un’atmosfera musicale a immagine del tuo evento.',
      text: 'Lancio di una collezione, inaugurazione, cocktail, afterwork o festa aziendale: NINO ARANGIO costruisce il suo set attorno al tuo universo e allo svolgimento dell’evento. La musica può accompagnare l’accoglienza e gli scambi, sottolineare un momento chiave come la presentazione di una collezione, per poi prendersi sempre più spazio nel corso della serata. In anticipo definite insieme i momenti salienti e l’energia da dare a ciascuno.',
      cta: 'Parliamo del tuo evento',
      category: 'professionnel'
    },
    {
      icon: 'wine',
      photo: 'private',
      title: 'Eventi privati',
      heading: 'Una serata che ti somiglia, fin nei brani.',
      text: 'Per un matrimonio, un compleanno o una festa tra amici e parenti, NINO ARANGIO prepara il suo set insieme a te. Parlate degli stili che ami, dei brani che contano per te e dei momenti che vuoi sottolineare. Dal cocktail al primo ballo, fino agli ultimi brani in pista, NINO segue il ritmo della serata e adatta la sua selezione all’energia dei tuoi ospiti.',
      cta: 'Verifica la disponibilità di Nino',
      category: 'prive'
    }
  ],

  steps: [
    { title: 'Primo contatto', text: 'Mi racconti la tua serata, la location e i tuoi desideri. Verifico la mia disponibilità per la data.' },
    { title: 'Preparazione', text: 'Definiamo insieme l’atmosfera: orari, momenti chiave, generi musicali, brani immancabili… e quelli da evitare.' },
    { title: 'Set su misura', text: 'Preparo una selezione unica, pensata per il tuo pubblico, che adatto dal vivo all’energia della pista.' },
    { title: 'La sera dell’evento', text: 'Allestimento discreto, suono curato, energia sotto controllo: a te non resta che divertirti.' }
  ],

  faq: [
    { q: 'Per quali tipi di eventi suoni?', a: 'Locali (bar, ristoranti, discoteche e beach club), eventi aziendali, matrimoni, compleanni e feste private. Ogni set è costruito per la location e per il pubblico.' },
    { q: 'Ti sposti anche fuori dalla Francia?', a: 'Sì, suono in Francia e in Sicilia, in base alla data e al luogo del tuo evento.' },
    { q: 'Con quanto anticipo bisogna prenotare?', a: 'Il prima possibile per i weekend e la stagione estiva. Se la data è vicina, scrivimi comunque: ti rispondo con le mie disponibilità.' },
    { q: 'Si può scegliere la musica?', a: 'Certo. Mi indichi l’atmosfera che desideri, i tuoi brani immancabili e quelli che non vuoi sentire; costruisco il set di conseguenza.' },
    { q: 'Come funziona la prenotazione?', a: 'Dopo un primo contatto ti invio un preventivo personalizzato. La data è confermata alla firma del preventivo e al versamento dell’acconto.' }
  ],

  eventTypes: [
    'Club / discoteca',
    'Bar',
    'Ristorante',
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
