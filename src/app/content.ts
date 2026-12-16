export interface Target {
  icon: 'person' | 'house' | 'key';
  title: string;
  text: string;
}

export interface Step {
  label: string;
  title: string;
  text: string;
  tone: 'sky' | 'olive' | 'gold';
}

export interface BusinessBlock {
  label: string;
  text: string;
}

export interface Phase {
  phase: string;
  title: string;
  text: string;
}

export const NAV = [
  { id: 'problema', label: 'Problema' },
  { id: 'flusso', label: 'Flusso' },
  { id: 'concept', label: 'Concept' },
  { id: 'business', label: 'Business' },
  { id: 'roadmap', label: 'Roadmap' },
];

export const HERO = {
  eyebrow: 'AID · Laboratorio di Innovazione',
  title: ['Immaginare', 'gli spazi prima', 'di arredarli'],
  subtitle: "Virtual staging professionale con elementi d'arredo reali e acquistabili",
  meta: 'Progetto di business concept · Dicembre 2026',
};

export const PROBLEM = {
  eyebrow: '01 · Il problema e la risposta',
  title: 'Una stanza vuota è difficile da valutare',
  targets: [
    {
      icon: 'person',
      title: 'Privati',
      text: 'Acquisti incerti e fatica a percepire volumi, ingombri e stili reali prima del rogito o del trasloco.',
    },
    {
      icon: 'house',
      title: 'Agenzie',
      text: 'Annunci con vani spogli che ricevono meno visite e restano sul mercato per mesi.',
    },
    {
      icon: 'key',
      title: 'Property manager',
      text: 'Necessità di allestire affitti brevi e medi con arredi pronti, senza costi di prova fisica.',
    },
  ] as Target[],
  note: 'Ipotesi di target a pari priorità: validazione congiunta per verificare il segmento più reattivo.',
  highlight: {
    figure: '3 Target',
    title: "Valutazione prima dell'acquisto.",
    text: 'Aiutare a decidere prima di spendere, affittare o commercializzare.',
  },
};

export const FLOW = {
  eyebrow: '02 · Flusso di servizio',
  title: 'Dalla planimetria alla proposta di arredo',
  steps: [
    {
      label: '1 · Input iniziale',
      title: 'Dati e preferenze',
      text: "Il cliente carica planimetria catastale o quotata, fotografie dell'immobile, quote essenziali e indicazioni su stile o budget desiderato.",
      tone: 'sky',
    },
    {
      label: '2 · Elaborazione e verifica',
      title: 'Ricostruzione e selezione',
      text: "Il team modella l'ambiente, calibra le prospettive e abbina arredi reali a catalogo, verificando ingombri e aperture effettive.",
      tone: 'olive',
    },
    {
      label: '3 · Output finale',
      title: 'Render e scheda arredi',
      text: "Consegna di viste fotorealistiche comparative, confronto tra alternative e distinta con link per l'acquisto diretto dei prodotti.",
      tone: 'gold',
    },
  ] as Step[],
  constraint:
    'la coerenza dimensionale tra foto, planimetrie e ingombri reali è un requisito critico da validare sistematicamente, non una garanzia automatica.',
};

export const SHOWCASE = {
  eyebrow: 'Il concept in movimento',
  title: 'Dalla mappa alla stanza arredata',
  text: "Si sceglie l'immobile, si esplorano gli ambienti vuoti e AID li trasforma in spazi arredati con prodotti reali.",
  video: 'video/aid-concept.mp4',
  poster: 'video/aid-concept-poster.webp',
  label:
    "Animazione: un immobile selezionato su una mappa, le sue stanze vuote e poi un soggiorno che si arreda con divano, tappeto e mobile TV.",
};

export const BUSINESS = {
  eyebrow: '03 · Modello di business',
  title: 'Come potrebbe funzionare il business',
  blocks: [
    {
      label: 'Flussi di ricavo ipotizzati',
      text: 'Servizio a singolo ambiente, pacchetti multi-stanza o abbonamenti B2B; potenziali commissioni di affiliazione da brand di arredo, da verificare con i partner.',
    },
    {
      label: 'Canali di acquisizione',
      text: 'Social e contenuti visivi prima/dopo per il target retail; contatti diretti, demo gratuite e convenzioni pilota per agenzie immobiliari e property manager.',
    },
    {
      label: 'Posizionamento competitivo',
      text: 'Homestyler punta sul fai-da-te 3D; il virtual staging AI puro genera immagini suggestive ma generiche. AID unisce cura specialistica e prodotti realmente acquistabili.',
    },
  ] as BusinessBlock[],
  comparison: [
    { name: 'Homestyler', trait: 'Fai-da-te 3D', specialist: false, buyable: false },
    { name: 'Virtual staging AI', trait: 'Immagini suggestive ma generiche', specialist: false, buyable: false },
    { name: 'AID', trait: 'Cura specialistica + arredi reali', specialist: true, buyable: true },
  ],
  sources:
    'Fonti: BibLus-ACCA (29 maggio 2025); Homestyler.com (consultazione dicembre 2026). Dati di settore preliminari.',
};

export const ROADMAP = {
  eyebrow: '04 · Roadmap e confronto',
  title: 'Prima validare, poi crescere',
  phases: [
    {
      phase: 'Fase 1',
      title: 'Validazione',
      text: 'Realizzare 10 casi studio campione; verificare tempi di resa, affidabilità dimensionale e precisione del catalogo.',
    },
    {
      phase: 'Fase 2',
      title: 'Pilota sul campo',
      text: "Testare l'offerta con primi clienti reali nei tre segmenti per misurare disponibilità a pagare e tempi di conversione.",
    },
    {
      phase: 'Fase 3',
      title: 'Consolidamento',
      text: 'Standardizzare i flussi di lavoro, formalizzare partnership commerciali e valutare automazioni mirate del processo.',
    },
  ] as Phase[],
  question: {
    title: 'Domanda per la classe: quale ipotesi testereste per prima?',
    options: [
      'La disponibilità a pagare del privato',
      "L'impatto sui tempi di vendita per le agenzie",
      'La fattibilità tecnica degli ingombri',
    ],
  },
};
