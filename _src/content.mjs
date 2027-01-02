// Fonte unica dei contenuti condivisi: contatti, servizi, progetti, FAQ.
// Dopo ogni modifica: node _src/build.mjs

export const site = {
  name: 'Andrea Sironi',
  // Indirizzo pubblico in canonical, Open Graph, dati strutturati e sitemap.
  // Finché il dominio www.andreasironi.it non è acquistato e collegato, è l'indirizzo
  // di produzione Vercel. Quando il dominio è attivo: cambiarlo qui e rigenerare.
  url: 'https://andreasironi43-wq-sito-andrea-siron.vercel.app',
  role: 'Art director e marketing strategist',
  // false = nessun cliente nel sito: niente nomi, foto, casi studio, pagina Lavori.
  // Per riattivarli: true, poi togliere le righe "clienti" in .vercelignore,
  // rigenerare e pubblicare.
  showClients: false,
  email: 'andreasironi43@gmail.com',
  phone: '+393421625917',
  phoneLabel: '+39 342 162 5917',
  whatsapp: 'https://wa.me/393421625917',
  city: 'Merate',
  province: 'LC',
  region: 'Lombardia',
  education: 'NABA Milano, Art Direction & Graphic Design',
  // Dati amministrativi: lasciati vuoti finché non vengono forniti.
  // Compaiono nel footer e nella privacy solo quando sono compilati.
  vat: null,
  // Ritratto per Chi sono: nome del file in /img senza estensione (webp, 1200x1500). null = la pagina resta senza.
  portrait: null,
  // Analytics: null = nessuno strumento caricato. Vedi docs/growth-roadmap.md.
  // 'vercel' carica Vercel Web Analytics (senza cookie) solo se attivato nel progetto Vercel.
  analytics: null,
  areas: ['Merate', 'Lecco', 'Monza e Brianza', 'Como', 'Bergamo', 'Milano'],
};

export const nav = [
  { href: '/servizi/', label: 'Servizi' },
  ...(site.showClients ? [{ href: '/lavori/', label: 'Lavori' }] : []),
  { href: '/chi-sono/', label: 'Chi sono' },
  { href: '/contatti/', label: 'Contatti' },
];

// I tre percorsi: ciò che il cliente può acquistare.
export const paths = [
  {
    id: 'direzione',
    key: 'A',
    name: 'Direzione',
    title: 'Strategia e posizionamento',
    problem: 'Investi in comunicazione ma non sai dire cosa ti distingue, né cosa ti ha portato clienti.',
    who: 'Aziende che stanno per investire, cambiare offerta o ripartire dopo anni di comunicazione fatta "un po\' alla volta".',
    goal: 'Decidere cosa dire, a chi e in che ordine, prima di spendere.',
    includes: ['Analisi del settore e dei concorrenti', 'Chi sono davvero i tuoi clienti', 'Cosa ti rende diverso, in una frase', 'Priorità di canali e budget', 'Tono di voce'],
    outputs: ['Documento di analisi e direzione', 'Posizionamento messo per iscritto', 'Piano delle priorità con i tempi'],
    mode: 'Progetto di tre-sei settimane, con possibile affiancamento continuativo.',
    cta: 'Parliamo della tua direzione',
    color: 'cyan',
    short: 'Decidiamo insieme cosa dire, a chi e dove investire. Prima di spendere.',
    plain: 'È la parte che viene prima di logo, sito e social. Guardo la tua azienda da fuori, la confronto con chi hai intorno e ti dico cosa vale la pena comunicare, a chi e con quali priorità. Alla fine hai una direzione scritta, che puoi usare con me o con chiunque altro.',
    parts: [
      ['Analisi', 'Studio il tuo settore, i concorrenti e il materiale che usi oggi.'],
      ['Clienti', 'Capiamo chi ti sceglie davvero, e perché torna.'],
      ['Posizionamento', 'Una frase chiara che dice perché scegliere te e non un altro.'],
      ['Priorità', 'Quali canali usare, in che ordine e con quale budget. E quali lasciare perdere.'],
      ['Tono di voce', 'Come parli ai clienti, con esempi pronti da copiare.'],
    ],
    links: [['/servizi/strategie-marketing/', 'Come funziona la strategia']],
    time: 'Da tre a sei settimane.',
    you: 'Un\'ora per raccontarmi l\'azienda, i dati che hai già e un confronto prima di chiudere.',
    example: 'Hai un\'azienda con tre linee di prodotto e sul sito sembrano tutte uguali. Decidiamo quale portare davanti, a chi parlarne e cosa dire delle altre due. Solo dopo si tocca il sito.',
  },
  {
    id: 'identita',
    key: 'B',
    name: 'Immagine e strumenti',
    title: 'Brand, sito, foto e video',
    problem: 'Logo, sito e materiali sono stati fatti in momenti diversi da persone diverse, e si vede.',
    who: 'Attività che aprono, cambiano pelle o hanno un sito e un\'immagine che non le rappresentano più.',
    goal: 'Avere strumenti coerenti, belli e utili: che si usano davvero.',
    includes: ['Art direction e identità visiva', 'Sito web su WordPress, modificabile da te', 'Fotografia di prodotti, piatti e ambienti', 'Video brevi verticali', 'Brochure, menu e materiali stampati'],
    outputs: ['Sito online con accessi tuoi', 'Archivio foto e video pronto all\'uso', 'Materiali grafici e linee guida'],
    mode: 'Progetto definito, con inizio, fine e consegne.',
    cta: 'Raccontami cosa ti serve',
    color: 'indigo',
    short: 'Logo, sito, foto e video fatti dalla stessa mano, così sembrano la stessa azienda.',
    plain: 'È tutto quello che il cliente vede: il marchio, il sito, le foto, i video, il menu, la brochure. Puoi chiedermi un pezzo solo o rifare tutto insieme. In entrambi i casi parto da quello che hai già e tengo ciò che funziona.',
    parts: [
      ['Identità visiva', 'Logo, colori, caratteri e regole semplici per usarli sempre allo stesso modo.', '/servizi/identita-visiva/'],
      ['Sito web', 'Struttura, testi e grafica. Su WordPress, così lo aggiorni anche tu.', '/servizi/sito-web/'],
      ['Foto e video', 'Vengo da te e riprendo prodotti, ambienti e persone. I video sono brevi e verticali.', '/servizi/content-creator/'],
      ['Stampa e spazi', 'Brochure, menu, biglietti, packaging, insegne e vetrine, coerenti con tutto il resto.'],
    ],
    links: [],
    time: 'Dipende da cosa serve. Un sito richiede di solito da quattro a otto settimane, un servizio fotografico mezza giornata.',
    you: 'I materiali che hai già, e una risposta quando ti mando le proposte.',
    example: 'Hai cambiato cucina e arredo, ma online ci sono ancora le foto di cinque anni fa. Facciamo foto nuove, sistemiamo menu e sito, e chi ti cerca trova il posto com\'è adesso.',
  },
  {
    id: 'regia',
    key: 'C',
    name: 'Ogni mese',
    title: 'Marketing e comunicazione nel tempo',
    problem: 'I social li aggiorna chi ha cinque minuti, le campagne partono all\'ultimo e nessuno tiene il filo.',
    who: 'Aziende e locali senza un ufficio marketing interno, che vogliono un referente unico.',
    goal: 'Una comunicazione costante e coerente, che migliora mese dopo mese.',
    includes: ['Piano editoriale mensile condiviso', 'Gestione di Instagram e Facebook', 'Newsletter', 'Google Ads e annunci su Instagram e Facebook', 'Produzione dei contenuti', 'Lettura dei risultati e correzioni'],
    outputs: ['Calendario condiviso', 'Post, storie e campagne pubblicati', 'Report semplice di cosa ha funzionato'],
    mode: 'Collaborazione continuativa, interrompibile quando vuoi.',
    cta: 'Parliamo di una collaborazione',
    color: 'purple',
    short: 'Ogni mese seguo io social, newsletter e campagne. Tu approvi, il resto va avanti.',
    plain: 'È come avere un responsabile della comunicazione senza assumerlo. Ogni mese decido con te cosa raccontare, preparo i contenuti, li pubblico e guardo cosa ha funzionato. Tu hai una persona sola a cui scrivere.',
    parts: [
      ['Piano del mese', 'Un calendario condiviso: vedi prima cosa esce, quando e perché.'],
      ['Instagram e Facebook', 'Preparo post, storie e testi, e li pubblico. Tengo d\'occhio i messaggi.', '/servizi/social-media-manager/'],
      ['Contenuti', 'Foto, video e grafiche nuove, oppure il materiale che hai già se è utilizzabile.'],
      ['Newsletter', 'Una mail a chi ti conosce già, per farlo tornare.'],
      ['Google Ads', 'Ti fai trovare da chi cerca proprio quello che offri, nella tua zona.'],
      ['Annunci su Instagram e Facebook', 'Ti fai conoscere da chi non ti cerca ancora. Il budget lo decidiamo insieme, come per Google.'],
      ['Risultati', 'Ogni mese un riepilogo semplice: cosa ha funzionato, cosa no e cosa cambiamo.'],
    ],
    links: [],
    time: 'Mese per mese. Si può interrompere quando vuoi.',
    you: 'Un\'ora all\'inizio, poi pochi minuti per approvare il calendario.',
    example: 'Il locale è pieno nel fine settimana e vuoto il martedì. Decidiamo un motivo per venire il martedì, lo raccontiamo per qualche settimana e poi guardiamo se i coperti cambiano.',
  },
];

// Pagina Servizi: tre porte. Il cliente riconosce la sua situazione, le voci stanno dentro.
// Ogni voce: [titolo, cosa contiene (si legge da chiusa), dettaglio (si legge aperta), pagina].
export const doors = [
  {
    id: 'direzione', img: 'strategie', quote: 'Non so da dove partire.', title: 'Direzione.', em: 'Decidiamo cosa dire.',
    text: 'Chi sei, per chi lavori, perché scegliere te. Se questo non è chiaro, nessun sito e nessun post lo risolve.',
    how: 'Progetto breve, da tre a sei settimane', keep: 'Una direzione scritta, da usare con me o con chiunque altro', cta: 'Parliamo della tua direzione',
    groups: [['', [
      ['Analisi e posizionamento', 'Settore, concorrenti, clienti', 'Studio chi hai intorno e chi ti sceglie. Ne esce una frase chiara che dice perché scegliere te e non un altro.', '/servizi/strategie-marketing/'],
      ['Nome e messaggi', 'Cosa dire per primo', 'Il nome, se serve trovarlo o cambiarlo, e le poche cose che i clienti devono ricordare di te.'],
      ['Tono di voce', 'Come parli ai clienti', 'Poche regole semplici, con esempi pronti da copiare.'],
      ['Piano di comunicazione', 'Canali, tempi, budget', 'Quali canali usare, in che ordine e con quale budget. E quali lasciare perdere.'],
    ]]],
  },
  {
    id: 'identita', img: 'identita', quote: 'Devo sistemare o rifare.', title: 'Immagine e strumenti.', em: 'Lo facciamo vedere.',
    text: 'Logo, sito, foto e stampa dicono la stessa cosa, con lo stesso stile. Così ti riconoscono ovunque ti trovino.',
    how: 'Progetto con inizio, fine e consegne scritte', keep: 'Tutto tuo: file, foto, video e accessi al sito', cta: 'Raccontami cosa ti serve',
    groups: [['', [
      ['Identità', 'Logo, linee guida, packaging', 'Logo e marchio, colori, caratteri e regole semplici per usarli sempre allo stesso modo. Anche su packaging ed etichette.', '/servizi/identita-visiva/'],
      ['Sito web', 'Grafica, testi, scheda Google', 'Su WordPress, così lo aggiorni anche tu. Comprende struttura, testi e grafica. Se servono, anche pagine per le campagne e scheda Google.', '/servizi/sito-web/'],
      ['Foto e video', 'Prodotti, ambienti, persone', 'Vengo da te e riprendo quello che fai. Foto, video brevi, video istituzionali e grafiche animate.', '/servizi/content-creator/'],
      ['Stampa e spazi', 'Brochure, menu, insegne', 'Brochure, cataloghi, menu, biglietti, insegne, vetrine e allestimenti. Scelgo i fornitori e li coordino io.'],
    ]]],
  },
  {
    id: 'regia', img: 'social', quote: 'Devo farmi trovare, sempre.', title: 'Ogni mese.', em: 'Lo facciamo sapere.',
    text: 'Social, annunci e newsletter portano fuori quello che abbiamo deciso, un pezzo alla volta. Tu approvi, io vado avanti.',
    how: 'Mese per mese, si può interrompere quando vuoi', keep: 'Un calendario condiviso e un riepilogo semplice', cta: 'Parliamo di una collaborazione',
    groups: [['La base, sempre compresa', [
      ['Piano del mese', 'Un calendario da approvare', 'Vedi prima cosa esce, quando e perché. Ti bastano pochi minuti.'],
      ['Social', 'Instagram e Facebook', 'Preparo post, storie e testi, e li pubblico. Tengo d\'occhio i messaggi.', '/servizi/social-media-manager/'],
      ['Riepilogo', 'Cosa ha funzionato', 'Ogni mese una pagina: cosa ha funzionato, cosa no e cosa cambiamo.'],
    ]], ['Si aggiunge quando serve', [
      ['Google Ads', 'Per chi ti sta cercando', 'Ti fai trovare da chi cerca proprio quello che offri, nella tua zona. Il budget lo decidiamo insieme.', '/servizi/google-ads/'],
      ['Annunci social', 'Per chi non ti conosce', 'Annunci su Instagram e Facebook, per farti conoscere da chi non ti cerca ancora.'],
      ['Newsletter', 'Per chi è già cliente', 'Una mail a chi ti conosce già, per farlo tornare.'],
      ['Eventi e lanci', 'Per un momento preciso', 'Un\'apertura, una serata, un prodotto nuovo: idea, materiali e comunicazione prima, durante e dopo.'],
    ]]],
  },
];

// Il percorso, uguale per tutti.
export const route = [
  ['Mezz\'ora insieme', 'Gratis, di persona o in videochiamata. Mi racconti il problema, ti dico cosa vedo.'],
  ['Una pagina di proposta', 'Cosa faccio, in quanto tempo, quanto costa. I costi dei fornitori sono indicati a parte.'],
  ['Un solo referente', 'Tu approvi in pochi minuti. Il resto lo seguo io, fornitori compresi.'],
  ['Un riepilogo semplice', 'A fine progetto, oppure ogni mese: cosa ha funzionato e cosa cambiamo.'],
];

// Home: la stessa lista, in una frase sola.
export const everythingShort = ['Logo', 'sito', 'testi', 'foto', 'video', 'social', 'newsletter', 'campagne', 'Google Ads', 'menu', 'brochure', 'insegne', 'packaging', 'eventi'];

// Tre modi di iniziare.
export const models = [
  { n: '01', title: 'Prima lettura', text: 'Mezz\'ora, di persona o in videochiamata. Mi racconti l\'azienda e il problema; io ti dico cosa vedo e cosa farei. Non si paga e non impegna.' },
  { n: '02', title: 'Progetto definito', text: 'Un lavoro con inizio, fine e consegne scritte: un posizionamento, un sito, un servizio fotografico, un\'identità.' },
  { n: '03', title: 'Collaborazione continuativa', text: 'Divento il referente della tua comunicazione: decido con te le priorità e seguo la produzione mese per mese.' },
];

export const method = [
  { n: '01', title: 'Analisi', text: 'Settore, concorrenti, pubblico, obiettivi. E i numeri che hai già.' },
  { n: '02', title: 'Strategia', text: 'Posizionamento, messaggi chiave, priorità. Messi per iscritto.' },
  { n: '03', title: 'Identità', text: 'Linguaggio visivo e verbale: come appari e come parli.' },
  { n: '04', title: 'Produzione', text: 'Sito, foto, video, contenuti, materiali e campagne.' },
  { n: '05', title: 'Ottimizzazione', text: 'Si guarda cosa funziona e si corregge. La strategia si aggiorna.' },
];

// Servizi con pagina SEO dedicata.
export const services = {
  'google-ads': {
    path: 'regia',
    seoTitle: 'Google Ads per aziende e locali in Brianza | Andrea Sironi',
    description: 'Campagne Google Ads per aziende, ristoranti e hotel tra Lecco, Monza e Milano: annunci nella tua zona, pagina di arrivo, budget deciso insieme e riepilogo chiaro.',
    h1: 'Google Ads',
    when: [
      'Chi cerca quello che vendi trova prima i tuoi concorrenti',
      'Hai già provato gli annunci, ma non sai dire cosa ti hanno portato',
      'Hai un servizio da spingere adesso, non fra sei mesi',
    ],
    items: [
      ['Parole giuste', 'Quelle che scrive chi vuole comprare, non chi è solo curioso.'],
      ['Zona', 'L\'annuncio esce dove lavori davvero.'],
      ['Testi', 'Scritti da me, chiari su cosa offri e a chi.'],
      ['Pagina di arrivo', 'Chi clicca trova subito quello che cercava e come contattarti.'],
      ['Misurazione', 'Telefonate, moduli e prenotazioni: contiamo quelli, non i clic.'],
      ['Correzioni', 'Spengo quello che non porta niente e sposto il budget su quello che funziona.'],
    ],
    steps: [
      ['Guardo cosa cercano', 'Quante persone cercano quello che offri nella tua zona, e chi trovano oggi.'],
      ['Decidiamo il budget', 'Ti dico da quanto ha senso partire. Se non conviene, ti dico anche quello.'],
      ['Preparo e accendo', 'Annunci, pagina di arrivo e misurazione. Li vedi prima che partano.'],
      ['Controllo e correggo', 'Ogni mese un riepilogo semplice: quanto hai speso e cosa è arrivato.'],
    ],
    out: 'Il budget degli annunci. Lo paghi direttamente a Google, separato dal mio compenso.',
    outputs: ['Annunci attivi nella tua zona', 'Una pagina fatta per chi clicca', 'Un riepilogo ogni mese'],
    faq: [
      ['Quanto devo spendere?', 'Dipende da quante persone cercano quello che offri e da quanti altri fanno annunci. Te lo dico dopo aver guardato i dati della tua zona. Il budget lo decidi tu e si può cambiare quando vuoi.'],
      ['Mi garantisci il primo posto?', 'No, e nessuno può farlo: la posizione la decide Google a ogni ricerca. Posso fare in modo che l\'annuncio sia pertinente e che i soldi vadano dove rendono.'],
      ['Quando si vede qualcosa?', 'I primi segnali arrivano in poche settimane. Serve un po\' di tempo per capire quali ricerche portano clienti veri.'],
      ['Posso fermarmi?', 'Sì, quando vuoi. Gli annunci si spengono in un momento.'],
    ],
  },
  'strategie-marketing': {
    img: 'rigato-strategie',
    role: 'Marketing strategist',
    path: 'direzione',
    seoTitle: 'Consulente marketing e posizionamento in Brianza | Andrea Sironi',
    description: 'Strategia di marketing e posizionamento per PMI, ristoranti e hotel tra Lecco, Monza e Milano: analisi, differenziazione, priorità di investimento.',
    h1: 'Strategie di marketing',
    lead: 'Prima si capisce. Poi si spende.',
    intro: 'Guardo com\'è messo il tuo settore, chi sono i concorrenti e chi sono davvero i tuoi clienti. Da lì capiamo cosa ti rende diverso e dove conviene investire — e, altrettanto importante, dove non conviene.',
    when: [
      'Investi in comunicazione ma non sai dire cosa ti ha portato',
      'Ti confondono con gli altri e l\'unica leva che ti resta è lo sconto',
      'Stai per lanciare un\'offerta nuova e vuoi partire nella direzione giusta',
    ],
    items: [
      ['Analisi del settore', 'Chi c\'è già, come comunica, quali spazi ha lasciato liberi.'],
      ['Chi sono i tuoi clienti', 'Non "tutti": chi paga davvero e perché torna.'],
      ['Cosa ti rende diverso', 'La ragione per cui scegliere te, detta in una frase.'],
      ['Dove investire', 'Quali canali, in che ordine, con quale budget.'],
      ['Come parlare', 'Le parole che usi e quelle che non userai mai.'],
      ['Affiancamento', 'Un interlocutore quando c\'è da decidere qualcosa.'],
    ],
    steps: [
      ['Mi racconti l\'azienda', 'Un\'ora insieme. Cosa vendi, a chi, cosa hai già provato e cosa non ti torna.'],
      ['Studio la situazione', 'Guardo settore, concorrenti, sito, social e i numeri che hai già.'],
      ['Ne parliamo', 'Ti mostro cosa ho visto e le strade possibili. Scegliamo insieme quale prendere.'],
      ['Lo metto per iscritto', 'Ricevi posizionamento, messaggi e priorità in un documento che si legge e si usa.'],
    ],
    out: 'La realizzazione. Sito, foto, identità e campagne sono lavori separati, ognuno con la sua proposta. Il documento è tuo e puoi darlo anche ad altri fornitori.',
    outputs: ['Documento con analisi e direzione', 'Posizionamento messo per iscritto', 'Piano delle priorità con i tempi', 'Confronto periodico, se serve'],
    proof: 'carlambroeus',
    faq: [
      ['Quanto dura?', 'Il lavoro di analisi richiede di solito tra le tre e le sei settimane. L\'affiancamento continuativo si concorda insieme e si può interrompere quando vuoi.'],
      ['Serve anche se ho già un logo e un sito?', 'Spesso serve proprio allora. Logo e sito sono strumenti: senza una direzione restano oggetti curati che non portano clienti.'],
      ['Vale anche per un\'attività piccola?', 'Soprattutto. Chi ha un budget limitato non può permettersi di sbagliare direzione.'],
      ['Segui aziende fuori Lombardia?', 'Sì. Analisi e posizionamento si fanno soprattutto a tavolino e in videochiamata: seguo aziende in tutto il Nord Italia.'],
    ],
  },
  'identita-visiva': {
    img: 'rigato-identita',
    path: 'identita',
    seoTitle: 'Logo e identità visiva per aziende e locali | Lecco, Monza, Brianza',
    description: 'Logo, colori, caratteri e materiali coordinati per PMI, ristoranti e hotel in Brianza: un\'immagine riconoscibile, con regole semplici per usarla.',
    h1: 'Identità visiva',
    lead: 'Un logo da solo non basta.',
    intro: 'L\'identità visiva è ciò che ti fa riconoscere prima ancora di leggere il nome: logo, colori, caratteri, stile delle immagini. La disegno partendo da chi sei e da come lavori, poi la applico alle cose che usi ogni giorno.',
    when: [
      'Insegna, sito e biglietti sembrano di aziende diverse',
      'Il logo è di vent\'anni fa, o lo ha fatto un conoscente in fretta',
      'Apri un\'attività e devi presentarti bene dal primo giorno',
    ],
    items: [
      ['Logo', 'Disegnato da zero, oppure sistemato se quello che hai è già conosciuto.'],
      ['Colori e caratteri', 'Pochi, scelti per funzionare su carta, schermo e insegna.'],
      ['Stile delle immagini', 'Come devono essere foto e grafiche per sembrare tue.'],
      ['Materiali', 'Biglietti, menu, brochure, cartelli, modelli per i social.'],
      ['Regole d\'uso', 'Poche pagine chiare, da dare a chiunque lavori con il tuo marchio.'],
    ],
    steps: [
      ['Capisco chi sei', 'Ne parliamo, guardo cosa usi oggi e cosa fanno gli altri intorno a te.'],
      ['Ti propongo una strada', 'Vedi il marchio applicato a cose vere: un\'insegna, un menu, un profilo. Non solo su fondo bianco.'],
      ['Lo correggiamo insieme', 'Mi dici cosa ti convince e cosa no, e si arriva alla versione finale.'],
      ['Ti consegno tutto', 'File pronti per stampa, web e social, con le regole per usarli.'],
    ],
    out: 'I costi di stampa e produzione, come insegne o packaging: li trovi a parte nella proposta. Se vuoi, al fornitore penso io.',
    outputs: ['Logo in tutti i formati', 'Colori e caratteri definiti', 'Materiali grafici concordati', 'Linee guida da condividere'],
    proof: 'p-stop',
    faq: [
      ['Ho già un logo: va rifatto?', 'Non sempre. Se i clienti lo riconoscono, spesso conviene sistemarlo e costruirci attorno il resto. Te lo dico dopo averlo visto.'],
      ['Quanto tempo serve?', 'Dipende da quanti materiali servono oltre al logo. I tempi li trovi scritti nella proposta, prima di iniziare.'],
      ['Posso chiedere solo il logo?', 'Sì. Ti consegno comunque colori e caratteri, perché senza quelli un logo viene usato ogni volta in modo diverso.'],
      ['I file sono miei?', 'Sì. Li ricevi nei formati per la stampa e per il web, e li puoi dare a qualsiasi fornitore.'],
    ],
  },
  'sito-web': {
    img: 'rigato-sito',
    path: 'identita',
    seoTitle: 'Realizzazione siti web per aziende e locali | Lecco, Monza, Brianza',
    description: 'Siti web su WordPress per ristoranti, hotel e PMI in Brianza: struttura, testi, immagini, prenotazioni e SEO di base. Modificabili da te.',
    h1: 'Sito web',
    lead: 'Non un volantino online. Un sito che lavora.',
    intro: 'Progetto e realizzo il sito da capo: come è organizzato, cosa c\'è scritto, come si arriva a prenotare o a chiamarti. Lo costruisco su WordPress, così resta modificabile anche da te.',
    when: [
      'Il sito è fermo da anni e le informazioni non sono più quelle',
      'Da telefono si legge male e nessuno riesce a prenotare',
      'Chi ti cerca su Google non ti trova, o trova un\'immagine che non ti somiglia',
    ],
    items: [
      ['Struttura e contenuti', 'Quali pagine servono davvero, e cosa ci va dentro.'],
      ['Testi', 'Scritti da me sul tuo posizionamento, non copiati dal vecchio sito.'],
      ['Design e immagini', 'Costruito attorno alle tue foto, non a un modello preconfezionato.'],
      ['Prenotazioni e contatti', 'Collegamento ai sistemi che già usi per tavoli, camere o preventivi.'],
      ['Visibilità su Google', 'Titoli, descrizioni e struttura impostati bene fin da subito.'],
      ['Formazione', 'Ti mostro come aggiornarlo, finché non sei autonomo.'],
    ],
    steps: [
      ['Decidiamo a cosa serve', 'Prenotazioni, telefonate, preventivi: il sito si costruisce attorno a quello che deve farti arrivare.'],
      ['Scrivo struttura e testi', 'Quali pagine, cosa c\'è dentro e in che ordine. Li approvi prima della grafica.'],
      ['Disegno e costruisco', 'Prima la versione da telefono, poi il computer. La vedi e la correggiamo insieme.'],
      ['Va online e impari a usarlo', 'Controllo finale, pubblicazione e una sessione per aggiornarlo da solo.'],
    ],
    out: 'Dominio, hosting ed eventuali licenze: li paghi direttamente al fornitore e restano intestati a te.',
    outputs: ['Sito online e funzionante', 'Testi e immagini a posto', 'Accessi e password intestati a te', 'Una sessione di formazione'],
    proof: 'carlambroeus',
    faq: [
      ['In quanto tempo è pronto?', 'Di norma tra le quattro e le otto settimane, a seconda di quante pagine servono e di quanto velocemente arrivano i materiali.'],
      ['Posso modificarlo da solo?', 'Sì, ed è il punto. Uso WordPress con Elementor: cambi testi, prezzi e foto senza chiamare nessuno.'],
      ['E se ho già un sito?', 'Si valuta insieme: a volte conviene rifarlo, a volte basta sistemare quello che c\'è. Te lo dico dopo averlo guardato.'],
      ['Lo realizzi anche fuori Lombardia?', 'Sì. Testi, struttura e sviluppo si seguono interamente a distanza.'],
    ],
  },
  'content-creator': {
    img: 'rigato-foto',
    role: 'Content creator',
    path: 'identita',
    seoTitle: 'Foto e video per ristoranti, hotel e aziende | Content creator in Brianza',
    description: 'Fotografia e video brevi per locali, hotel e aziende tra Lecco, Monza e Milano: piatti, ambienti, persone ed eventi, pronti per social, sito e menu.',
    h1: 'Foto e video',
    lead: 'Il tuo posto merita di essere visto com\'è.',
    intro: 'Vengo sul posto e produco il materiale: piatti, ambienti, dettagli, persone al lavoro. Foto e video pensati per essere usati davvero — sui social, sul sito, sul menu — e coerenti con l\'identità del brand.',
    when: [
      'Le foto le fa chi ha tempo, con il telefono, quando capita',
      'Dal vivo il locale colpisce, in fotografia no',
      'Ogni volta che serve un\'immagine devi cercarla e non la trovi',
    ],
    items: [
      ['Piatti e prodotti', 'Ripresi nel loro ambiente, non su fondo bianco.'],
      ['Ambienti', 'Gli spazi come li vede chi entra, con la luce giusta.'],
      ['Video brevi', 'Reel e formati verticali per social e sito.'],
      ['Persone e dietro le quinte', 'Chi c\'è dietro il lavoro: è quello che si ricorda.'],
      ['Eventi', 'Prima, durante e dopo la serata.'],
      ['Archivio ordinato', 'Tutto il materiale consegnato pronto all\'uso, catalogato.'],
    ],
    steps: [
      ['Decidiamo cosa serve', 'Dove finiranno le immagini: sito, social, menu, stampa. Da lì nasce l\'elenco degli scatti.'],
      ['Vengo da te', 'Di solito mezza giornata. Non serve chiudere: ci organizziamo sugli orari tranquilli.'],
      ['Scelgo e sistemo', 'Seleziono le migliori, le ritocco e monto i video brevi.'],
      ['Ti consegno l\'archivio', 'Tutto ordinato per argomento, nei formati per web e stampa.'],
    ],
    out: 'La trasferta fuori zona, se serve: la trovi scritta nel preventivo.',
    outputs: ['Servizio fotografico sul posto', 'Foto ritoccate e pronte all\'uso', 'Video brevi in formato verticale', 'Archivio consultabile nel tempo'],
    proof: 'brut-merate',
    faq: [
      ['Quanto dura un servizio?', 'Di solito mezza giornata sul posto. Per attività grandi o con più ambienti può servire una giornata intera.'],
      ['Devo chiudere durante le riprese?', 'No. Si lavora negli orari morti o durante il servizio, a seconda di cosa serve raccontare.'],
      ['Le foto restano mie?', 'Sì, le puoi usare su qualsiasi canale. Te le consegno anche nei formati per la stampa.'],
      ['Vieni anche fuori dalla Brianza?', 'Sì, per servizi di una giornata mi sposto nel Nord Italia. La trasferta si quantifica nel preventivo.'],
    ],
  },
  'social-media-manager': {
    img: 'rigato-social',
    path: 'regia',
    seoTitle: 'Social media manager per ristoranti e aziende | Lecco, Monza, Brianza',
    description: 'Gestione di Instagram e Facebook per ristoranti, hotel e PMI in Brianza: piano editoriale, contenuti, testi, campagne Meta e report. Seguito da una sola persona.',
    h1: 'Social media manager',
    lead: 'I social non sono un secondo lavoro. Sono il mio.',
    intro: 'Gestisco Instagram e Facebook della tua attività: decido con te cosa pubblicare e quando, scrivo i testi, preparo i contenuti e tengo d\'occhio i messaggi. Con un filo logico, legato agli obiettivi, non a caso quando c\'è tempo.',
    when: [
      'Pubblichi quando ti ricordi, e si vede',
      'Non sai se quello che fai porta clienti oppure no',
      'I messaggi restano senza risposta per giorni',
    ],
    items: [
      ['Piano dei contenuti', 'Cosa esce, quando e perché. Deciso prima, non la sera stessa.'],
      ['Format ricorrenti', 'Schemi riconoscibili che rendono il profilo tuo a colpo d\'occhio.'],
      ['Testi e didascalie', 'Scritti con la tua voce, non con quella di tutti gli altri.'],
      ['Pubblicazione', 'I post escono agli orari giusti anche quando sei in servizio.'],
      ['Messaggi', 'Chi scrive trova qualcuno, non il vuoto.'],
      ['Campagne a pagamento', 'Quando serve spingere, con un budget deciso insieme.'],
    ],
    steps: [
      ['Si parte dagli obiettivi', 'Cosa deve succedere: più prenotazioni, più richieste, più persone che ti riconoscono.'],
      ['Ogni mese, il calendario', 'Lo preparo io. Lo vedi in anticipo e dici la tua prima che esca qualcosa.'],
      ['Produco e pubblico', 'Testi, foto, video e storie escono nei giorni decisi, anche quando sei in servizio.'],
      ['Guardiamo cosa è successo', 'Un riepilogo semplice, e il mese dopo si corregge.'],
    ],
    out: 'Il budget delle campagne a pagamento, che resta separato dal mio compenso.',
    outputs: ['Calendario mensile condiviso', 'Post e storie pubblicati', 'Report semplice di cosa ha funzionato'],
    proof: 'p-stop',
    faq: [
      ['Ogni quanto pubblichi?', 'Dipende dall\'attività: di solito tra due e quattro contenuti alla settimana, più le storie. Meglio pochi contenuti buoni che tanti riempitivi.'],
      ['Le foto le fai tu?', 'Posso occuparmene io, oppure lavorare con il materiale che hai già, se è utilizzabile.'],
      ['Posso vedere prima cosa esce?', 'Sì. Il calendario è condiviso: vedi tutto in anticipo e puoi dire la tua prima della pubblicazione.'],
      ['Segui attività fuori Lombardia?', 'Sì. La gestione social si fa quasi tutta a distanza. Un paio di incontri di persona all\'inizio aiutano, ma non sono indispensabili.'],
    ],
  },
};

// Progetti. "case: true" = caso studio con pagina dedicata.
// Gli altri sono schede essenziali: solo ciò che è documentato.
export const projects = [
  {
    slug: 'carlambroeus',
    case: true,
    name: 'Locanda Moderna Carlambroeus',
    short: 'Carlambroeus',
    sector: 'Ospitalità',
    place: 'Montevecchia (LC)',
    period: '2025 — in corso',
    role: 'Strategia, direzione creativa, contenuti',
    services: ['direzione', 'identita', 'regia'],
    line: 'Da destinazione gastronomica a rifugio tra le colline: il riposizionamento di una locanda.',
    img: '/img/indexhtml-01-555be03776',
    imgAlt: 'Erba e muschio in primo piano: l\'immagine guida del racconto della Locanda Carlambroeus',
    w: 880, h: 1100,
  },
  {
    slug: 'brut-merate',
    case: true,
    name: 'BRUT Merate',
    short: 'BRUT',
    sector: 'Ristorazione',
    place: 'Merate (LC)',
    period: 'Progetto continuativo',
    role: 'Direzione creativa e comunicazione',
    services: ['identita', 'regia'],
    line: 'Un universo riconoscibile tra cucina, vino e musica, fino al format evento BRUTLAND.',
    img: '/img/indexhtml-03-ed362df92f',
    imgAlt: 'Il bancone di BRUT sotto i lampadari di cristallo, con le bottiglie sugli scaffali',
    w: 880, h: 1100,
  },
  {
    slug: 'p-stop',
    case: true,
    name: 'P.Stop',
    short: 'P.Stop',
    sector: 'Bar e ristorazione',
    place: null,
    period: 'Progetto continuativo',
    role: 'Art direction e contenuti',
    services: ['identita', 'regia'],
    line: 'Un bar con quattro momenti della giornata e un solo profilo: il sistema dei format.',
    img: '/img/indexhtml-02-db955eec7e',
    imgAlt: 'Il dehors di P.Stop: tavoli, sedie gialle e una botte di legno in luce naturale',
    w: 880, h: 1100,
  },
  {
    slug: 'al-sil',
    name: 'AL.SIL.',
    sector: 'Industria',
    kind: 'Brochure aziendale',
    text: 'Brochure pieghevole per un\'azienda di pretrattamento e verniciatura a polvere su alluminio: il processo tecnico — powder coating, doppia mano in linea, test in nebbia salina, controllo qualità — organizzato in una lettura chiara per i clienti industriali.',
    img: '/img/indexhtml-04-3d91c219c8',
    imgAlt: 'Brochure pieghevole AL.SIL. su fondo nero, con le sezioni Powder Coating System, Controllo qualità e Test in nebbia salina',
    w: 880, h: 1100,
  },
  {
    slug: 'flytech',
    name: 'Flytech',
    sector: 'Tecnologia',
    kind: 'Logo e identità',
    text: 'Marchio e logotipo per una realtà tecnologica: un simbolo geometrico e un lettering largo e tecnico su un blu saturo.',
    img: '/img/indexhtml-05-a7a4baa865',
    imgAlt: 'Logo Flytech bianco su fondo blu: simbolo geometrico a quattro bracci e logotipo',
    w: 880, h: 1100,
  },
  {
    slug: 'blackmood',
    name: 'BlackMood',
    sector: 'Eventi',
    kind: 'Art direction evento',
    text: 'Locandina per "Smile", festa privata open air ad Arcore: un\'immagine scultorea in nero lucido su fondo chiaro, con tipografia ridotta all\'essenziale.',
    img: '/img/indexhtml-06-f74fc4e774',
    imgAlt: 'Locandina Smile di BlackMood: mani nere lucide che emergono da una corona liquida su fondo bianco',
    w: 880, h: 1100,
  },
  {
    slug: 'ipm-multiservice',
    name: 'IPM Multiservice',
    sector: 'Servizi industriali',
    kind: 'Prototipo di redesign del sito',
    text: 'Prototipo ad alta fedeltà del nuovo sito per un\'impresa di pulizie industriali e multiservizi di Paderno d\'Adda: analisi, architettura, testi e design system. Non ancora pubblicato come sito ufficiale.',
    img: '/img/ipm-multiservice-prototipo',
    imgAlt: 'Homepage del prototipo di redesign del sito IPM Multiservice',
    w: 1200, h: 1500,
    href: '/ipm-multiservice/',
    hrefLabel: 'Apri il prototipo',
  },
];

export const faqGeneral = [
  ['Quanto costa?', 'Dipende da cosa serve: un posizionamento, un sito o la gestione di un anno sono lavori diversi. Dopo la prima conversazione ricevi una proposta scritta con attività, tempi e costo. Il budget per le campagne a pagamento resta separato dal mio compenso.'],
  ['Devo firmare un contratto lungo?', 'No. Si può partire da un lavoro singolo, con inizio e fine. Le collaborazioni continuative si fanno quando conviene a entrambi e si possono interrompere.'],
  ['In quanto tempo si vedono i risultati?', 'Le campagne a pagamento danno segnali in qualche settimana. Farsi riconoscere richiede mesi. Prima di iniziare decidiamo insieme cosa misurare.'],
  ['Lavori da solo?', 'Strategia, direzione creativa e contenuti li seguo io. Quando serve uno specialista, come uno stampatore, un allestitore o uno sviluppatore, lo scelgo e lo coordino io. Lo sai prima di iniziare, e continui a parlare solo con me.'],
  ['Lavori solo con ristoranti e hotel?', 'È il settore in cui ho lavorato di più, non l\'unico. Ho lavorato anche con aziende industriali e tecnologiche. Serve avere qualcosa da dire e la voglia di dirlo bene.'],
  ['Devo seguire tutto io?', 'No. Ti servono un\'ora all\'inizio per raccontarmi l\'azienda e pochi minuti per approvare. Il resto lo seguo io.'],
];
