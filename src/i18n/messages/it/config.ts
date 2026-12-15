import type * as En from "../en/config";

// La barra di configurazione, la barra in basso e i loro pannelli. Solo stringhe, con
// segnaposto {name}.
export const config = {
  title: "Configura",
  intro: "Ogni controllo qui è lavoro che faccio. Premi i per vedere dove l’ho fatto.",
  hide: "Nascondi",
  show: "Mostra la barra di configurazione",
  configure: "Configura",
  close: "Chiudi",
  off: "Off",
  on: "On",
  rows: {
    depth: "Profondità",
    theme: "Tema",
    language: "Lingua",
    accessibility: "Accessibilità",
    inspect: "Ispeziona",
    gates: "Controlli",
    ask: "Chiedi a Jason",
  },
  info: {
    label: "Dove l’ho usato: {row}",
    public: "pubblico",
    unlisted: "non in elenco, per ora",
    whereLabel: "Dove l’ho usato",
    moreLabel: "Approfondisci",
  },
  depth: {
    stops: ["Scorri", "Leggi", "Tutto"],
    hints: [
      "Il titolo e i risultati chiave",
      "Quanto basta per capire se dovremmo parlarci",
      "Ogni dettaglio, per guardare da vicino",
    ],
    readout: "{words} parole · {time}",
  },
  theme: { dark: "Scuro", light: "Chiaro", contrast: "Alto contrasto" },
  popovers: {
    depth: {
      heading: "Raccontare una storia alla lunghezza che il lettore ha a disposizione.",
      where:
        "Questo sito. Ogni pagina si apre con il risultato e permette di scendere di un livello alla volta.",
      more: [{ kind: "work", id: "internationalization" }],
    },
    theme: {
      heading: "Architettura dei token: un’unica fonte di verità, molte superfici.",
      where:
        "Klaviyo: Ascent, circa 1.000 design token. Hypoth: un solo design system per web e nativo.",
      more: [
        { kind: "work", id: "olllo/design-system-across-web-and-native" },
        { kind: "work", id: "ascent-design-system" },
      ],
    },
    language: {
      heading: "Progettare un prodotto che funzioni in ogni lingua in cui viene distribuito.",
      where:
        "Klaviyo. Come uno dei tre responsabili, ho guidato la strategia di design per il lancio che ha portato il prodotto dal solo inglese a sette lingue, e ho costruito da zero il team di design per l’internazionalizzazione. L’elenco qui contiene quelle sette.",
      more: [{ kind: "work", id: "internationalization" }],
    },
    accessibility: {
      heading: "Progettare per chi legge, vede e naviga in modo diverso.",
      where: "Questo sito. Un rilascio esce solo quando axe non segnala violazioni.",
      more: [
        {
          kind: "link",
          label: "Caso di studio: Contrast Checker",
          href: "https://mrjasongrant.substack.com/p/case-study-contrast-checker",
        },
      ],
    },
    inspect: {
      heading: "Design system: componenti, token e le regole che li legano.",
      where:
        "Klaviyo: PM fondatore, designer e architetto di sistema del design system Ascent, circa 1.000 token e più di 50 nuovi componenti. Hi Marley: due librerie di componenti legacy ritirate su un unico design system.",
      more: [
        { kind: "work", id: "ascent-design-system" },
        { kind: "work", id: "app-shell" },
      ],
    },
    gates: {
      heading: "Trattare la qualità ingegneristica come una regola di rilascio.",
      where:
        "Questo sito. Un rilascio deve ottenere 95+ su Lighthouse in ogni pagina principale e superare axe con zero violazioni.",
      more: [
        { kind: "link", label: "Colophon", href: "/colophon", local: true },
        { kind: "work", id: "olllo/architecture-and-technology" },
      ],
    },
    ask: {
      heading: "Costruire un’interfaccia IA e controllare che cosa può dire.",
      where:
        "Hypoth. Ho progettato e sviluppato due prodotti di IA e li ho portati entrambi in beta.",
      more: [{ kind: "work", id: "olllo/ai-product-craft" }],
    },
  },
  dock: {
    tablist: "Strumenti aperti",
    minimize: "Riduci",
    expand: "Espandi",
    closeTab: "Chiudi {name}",
  },
  language: {
    tab: "Lingua",
    control: "Lingua",
    columns: {
      language: "Lingua",
      number: "Numero",
      percent: "Percentuale",
      plural: "Plurale",
      date: "Data",
      range: "Intervallo",
      list: "Elenco",
      compact: "Compatto",
      currency: "Valuta",
    },
    pluralSample: "{n} elementi",
    pluralOne: "{n} elemento",
    pluralOther: "{n} elementi",
    listSample: ["design", "codice", "scrittura"],
  },
  a11y: {
    tab: "Accessibilità",
    simulation: "Simulazione",
    whatIDid: "Cosa ho fatto",
    modes: {
      cvd: "Visione dei colori",
      zoom: "Zoom al 200%",
      contrast: "Più contrasto",
      kbd: "Tastiera",
      sr: "Screen reader",
    },
    cvd: {
      protan: "Protanopia",
      deutan: "Deuteranopia",
      tritan: "Tritanopia",
      mono: "Acromatopsia",
      label: "Tipo di visione dei colori",
    },
    narration: {
      cvd: "Così appare la pagina con i colori che scegli, per vedere quali indizi funzionano ancora.",
      zoom: "La colonna della pagina al doppio della dimensione, come la leggerebbe chi usa lo zoom.",
      contrast:
        "La pagina nel tema ad alto contrasto, come la vedrebbe chi ha bisogno di una separazione più netta.",
      kbd: "L’ordine con cui la tastiera attraversa la pagina, numerato. Niente qui richiede il mouse.",
      sr: "La pagina come te la restituisce uno screen reader: punti di riferimento, titoli, elenchi e link, una tappa alla volta.",
    },
    did: {
      cvd: "Nessun significato è affidato al solo colore: ogni stato dice a parole che cos’è.",
      zoom: "Il layout si riduce a una colonna e nulla viene tagliato o si sovrappone.",
      contrast:
        "Ogni coppia di testo supera 4,5:1 in tutti e tre i temi; il tema ad alto contrasto supera 15:1.",
      kbd: "Ogni controllo è raggiungibile in un ordine sensato, con un indicatore di focus visibile.",
      sr: "Punti di riferimento, titoli e nomi dei link sono elementi veri, quindi la pagina si legge in ordine.",
    },
    previous: "Precedente",
    next: "Successivo",
    stopOf: "Tappa {n} di {total}",
    caption: "Didascalia",
    nextHeading: "Titolo successivo",
    nextLink: "Link successivo",
    speak: "Leggi ad alta voce",
    noStops: "Niente da leggere in questa pagina.",
    focusStop: "Focus {n}",
    roles: {
      banner: "banner",
      navigation: "navigazione",
      main: "principale",
      contentinfo: "piè di pagina",
      heading: "titolo di livello {n}",
      list: "elenco, {n} voci",
      link: "link",
      button: "pulsante",
      text: "testo",
    },
  },
  inspect: {
    tab: "Ispeziona",
    empty: "Seleziona un componente nella pagina per vedere di cosa è fatto.",
    file: "File",
    props: "Props",
    size: "Dimensione",
    type: "Carattere",
    color: "Colore",
    spacing: "Spaziatura",
    grid: "Mostra la griglia",
    gridShown: "Griglia visibile",
    gridHidden: "Griglia nascosta",
    none: "nessuno",
    tagFor: "Ispeziona {name}",
  },
  gates: {
    tab: "Controlli",
    live: "Controlli su questa pagina",
    run: "Esegui i controlli",
    running: "Controllo {n} di {total}",
    idle: "Risultati in tempo reale. Eseguili per vedere ogni controllo.",
    done: "{pass} di {total} superati in {time}",
    pass: "ok",
    fail: "fallito",
    pending: "in attesa",
    checks: {
      cls: "Spostamento del layout dal caricamento",
      contrast: "Contrasto minimo del testo",
      size: "Testo più piccolo",
      headings: "Titoli in ordine",
      links: "Link con nome",
      lang: "Lingua dichiarata",
    },
    thresholds: {
      cls: "0.000",
      contrast: "4,5:1 o più",
      size: "13 px o più",
      headings: "Un solo h1, nessun salto",
      links: "Ogni link",
      lang: "Corrisponde alla pagina",
    },
    yes: "Sì",
    no: "No",
    outOf: "{n} di {total}",
    releaseRule:
      "Ogni rilascio deve ottenere almeno 95 su Lighthouse (90 per le prestazioni dei casi di studio) e superare axe senza violazioni.",
    latestOk: "Ultima esecuzione superata",
    latestFail: "Ultima esecuzione non superata",
    viewRun: "Vedi l’esecuzione",
  },
  ask: {
    summaryOn: "On",
    summaryOff: "Off",
  },
  status: {
    summaryGates: "{pass} di {total} ok",
  },
} satisfies typeof En.config;
