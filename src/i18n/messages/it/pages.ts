import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Testi delle quattro pagine elencate e dei dati condivisi di lavoro e scritti.
// Titoli dei post e nomi di prodotto non sono qui: restano in src/content e in lang="en".

export const site = {
  jobTitle: "Director, Product Design & Operations",
  bio: "Jason Grant è un leader del design engineering: un responsabile senior del design di prodotto che rilascia codice in produzione. Guida il design di prodotto in Hi Marley e ha fondato Hypoth, uno studio in cui ha costruito due prodotti di IA. In precedenza ha guidato team di design in Klaviyo e Vertex Pharmaceuticals, dove ha creato team di design da zero.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Design engineering",
    "Leadership del design",
    "Product design AI-native",
    "Design system",
    "Product design",
    "Prompt engineering",
    "Prototipazione",
    "Costruzione di team di design",
    "Design post-Figma",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — leader del design che porta il codice in produzione",
    description: site.bio,
    ogDescription:
      "Director, Product Design & Operations in Hi Marley. Fondatore di Hypoth, uno studio in cui ha costruito due prodotti di IA. Scrive Designing Forward su Substack.",
    twitterDescription:
      "Director, Product Design & Operations in Hi Marley. Fondatore di Hypoth, uno studio in cui ha costruito due prodotti di IA.",
  },
  experience: {
    title: "Esperienza",
    description:
      "Il percorso professionale di Jason Grant: Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. Risultati misurati e pratica di design engineering, da operatore e da fondatore.",
    ogTitle: "Esperienza — jasongrant.me",
    ogDescription: "Percorso professionale in ordine cronologico, con risultati misurati.",
  },
  writing: {
    title: "Scritti",
    description:
      "Note su leadership del design, lavoro di prodotto AI-native e mestiere post-Figma. Post scelti e archivio di Designing Forward su Substack.",
    ogTitle: "Scritti — jasongrant.me",
    ogDescription: "Post scelti e archivio di Designing Forward su Substack.",
  },
  colophon: {
    title: "Colophon",
    description:
      "Caratteri, framework, hosting e design token di jasongrant.me. Progettato da Jason Grant e costruito con Claude Code, in Next.js 15 e React 19 con CSS semplice.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Caratteri, framework, hosting e design token.",
  },
} satisfies typeof En.meta;

export const home = {
  headline: [
    "Sono un leader del design che <em>porta il codice in produzione</em><dot>.</dot>",
    "Guido il design in Hi Marley e ho fondato <em>Hypoth</em><dot>,</dot> dove ho costruito due prodotti di IA.",
    "Ho costruito team di design in tre aziende e il lavoro lo faccio ancora in prima persona.",
  ],
  context: [
    "Definisco la direzione, guido il team e costruisco il prodotto insieme all’ingegneria.",
    "A <marley>Hi Marley</marley> sto ricostruendo per tappe una piattaforma per i sinistri assicurativi e progetto il modo in cui i periti lavorano con gli agenti IA. Prima ho guidato team di design a <klaviyo>Klaviyo</klaviyo>, dove l’organizzazione di design è passata da 12 a 80 persone, e a <vertex>Vertex</vertex>, dove sono stato il primo assunto in UX.",
    "Gestisco designer dal 2015, con fino a 15 riporti diretti. Dal 2025 al 2026 ho guidato <hypoth>Hypoth</hypoth>, dove scrivevo prima la domanda e rilasciavo in piccolo. Ho portato due prodotti di IA in beta, li ho chiusi entrambi e ho pubblicato ciò che il primo mi ha insegnato.",
  ],
  now: [
    "guido il design in <hi-marley>Hi Marley</hi-marley>",
    "scrivo <substack>Designing Forward</substack> su Substack",
    "ho chiuso <hypoth>Hypoth</hypoth>; i casi di studio di <olllo>Olllo</olllo> ora sono qui",
    "preparo un nuovo app shell per tutte le compagnie a gennaio 2027",
  ],
  updated: (f: Formatter) => `Aggiornato ${f.monthYear(2026, 12)}`,
  workHeading: "Lavori scelti",
  writingHeading: "Scritti scelti",
  allWriting: "Tutti gli scritti su Substack",
  currentExperiments: "Esperimenti",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Director, Product Design & Operations",
      stage: "Insurtech · Series B",
      skim: "Guido il product design e le operations, riportando al CPO, e resto il designer più senior che lavora direttamente sul prodotto.",
      read: (f: Formatter) =>
        `La piattaforma è usata da 13 dei 30 maggiori assicuratori property and casualty e da circa ${f.number(30000)} periti e altro personale degli assicuratori. Ho definito l’agenda del design a partire da un audit nel primo mese, poi ho ricostruito il prodotto per tappe, dalle impostazioni alla shell applicativa.`,
      results: [
        (f: Formatter) =>
          `Ho ridisegnato la shell applicativa perché una sola piattaforma possa accogliere agenti IA, workflow e partner. La navigazione passa dal ${f.percent(0.1)} della pagina al ${f.percent(0.025, 1)} quando è compressa. Viene rilasciata a tutti gli assicuratori a gennaio 2027, con un interruttore che ogni assicuratore può riportare indietro.`,
        "Ho progettato il modo in cui i liquidatori lavorano con agenti IA, in una prima serie di design: avviare un agente dal thread del sinistro, un pulsante Interrompi che lo ferma e avvisi per i casi che richiedono una persona.",
        "Ho guidato il ritiro di due librerie di componenti legacy su un unico design system e ho scritto buona parte del codice. Spostare la posta in arrivo ha ridotto di un quarto ciò che l’app scarica all’avvio.",
        "Ho rifatto le impostazioni con link diretti, ricerca e componenti di pagina riutilizzabili, e ne ho costruito io stesso una parte significativa. Sono arrivate a tutti i clienti a novembre 2025. Un anno dopo, altri ingegneri avevano costruito due terzi delle loro pagine sullo stesso framework.",
        "Ho spostato il design dai mockup statici a un prototipo in codice: si esplora in Figma, si decide nel prototipo e si rifiniscono in codice di produzione i pattern collaudati.",
        "Ho costruito il prototipo di visione per il forum clienti del 2025, riutilizzato in più di 12 presentazioni commerciali e che ha contribuito a tre nuovi clienti.",
        "Sono responsabile di uno degli OKR di prodotto dell’azienda: quanto bene i supervisori dei sinistri riescono a fare il loro lavoro nel prodotto.",
        "Ho fatto crescere il team di design da due persone a tre, con un percorso a cinque livelli per design technologist.",
      ],
    },
    hypoth: {
      role: "Fondatore",
      stage: "",
      skim: "Uno studio per prodotti di IA, dal 2025 al 2026.",
      read: "Ognuno è nato da una domanda a cui non riuscivo a smettere di pensare, scritta prima di qualsiasi codice, poi rilasciato in piccolo per metterla alla prova.",
      results: [
        "Ogni prodotto è stato prima specificato, poi costruito con l’IA e verificato rispetto alla specifica.",
        "I copioni di Wren venivano da una catena di agenti IA, e un benchmark che ho costruito li valutava per tono, fedeltà e frasi fatte.",
        "Ho deciso di fermare Olllo a marzo 2026, l’ho chiuso a maggio e ho pubblicato il perché: le persone descrivevano bene il problema e poi non si presentavano a fare il lavoro.",
        "Ho chiuso Wren a dicembre 2026 perché i conti non tornavano, spento i servizi e cancellato i dati.",
        "Ne ho costruito un terzo, un’app per Mac sul terminale, fino al prototipo, e mi sono fermato quando Claude Code l’ha reso superfluo.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D fino all’IPO",
      skim: (f: Formatter) =>
        `Ho costruito da zero tre team di design, poi ho tenuto l’autorità sulla qualità del design in un’organizzazione di ${f.number(80)} persone.`,
      read: (f: Formatter) =>
        `Ho assunto ${f.number(16)} designer e ${f.number(2)} manager in Design Systems, Content Design e Internazionalizzazione mentre l’organizzazione cresceva da ${f.number(12)} a ${f.number(80)} persone. Ho preso la decisione finale su più di ${f.number(160)} revisioni di design nella seconda metà del ${f.number(2024, { useGrouping: false })}.`,
      results: [
        (f: Formatter) =>
          `Product manager, designer e architetto fondatore del design system Ascent: circa ${f.number(1000)} token, oltre ${f.number(50)} componenti nuovi e il ${f.percent(0.81)} di circa ${f.number(2700)} componenti di form legacy sostituito.`,
        (f: Formatter) =>
          `Ho guidato la strategia di design dell’internazionalizzazione come uno dei tre responsabili. Il francese è uscito nel ${f.quarter(2, 2024)}, e la Francia è diventata il paese a più rapida crescita per nuovo business, con un aumento di oltre il ${f.percent(0.65)} in un trimestre. Altre cinque lingue sono seguite a ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `Come PM e designer degli esperimenti da gratuito a pagamento, ho aumentato del ${f.percent(0.14)} la conversione a ${f.number(7)} giorni dei nuovi account con una variante, e ne ho ritirata un’altra dopo due settimane perché l’attivazione era calata.`,
        (f: Formatter) =>
          `Il punteggio di coinvolgimento della mia organizzazione è salito dal ${f.percent(0.83)} nel ${f.number(2023, { useGrouping: false })} al ${f.percent(0.92)} nell’autunno ${f.number(2024, { useGrouping: false })}, ${f.number(22)} punti sopra la media aziendale. A ogni domanda hanno risposto cinque o sei persone.`,
        (f: Formatter) =>
          `Ho riscritto la scala delle carriere, ${f.number(22)} competenze su cinque livelli, e le indicazioni per le promozioni che il team di leadership del design usava per calibrare.`,
        "Ho costruito io il sito di documentazione di Ascent: una prima versione in una settimana, il sito completo in due.",
      ],
    },
    vertex: {
      role: "Associate Director, UI/UX",
      stage: "Farmaceutico · Quotata",
      skim: "Primo assunto in UX. Ho costruito da zero il team di Experience Design.",
      read: "Ho fondato VIA, un design system basato su web component, così che una sola fonte servisse le app Angular e Vue. Ho lavorato con la direzione IT e della ricerca per consolidare gli strumenti di biologia, chimica e clinica.",
      results: [
        (f: Formatter) =>
          `Ho gestito il design come servizio interno: ${f.number(38)} servizi in sei categorie, uno standard per i test di usabilità e più di ${f.number(100)} progetti entro l’inizio del 2021.`,
        "Ho guidato la ricerca dietro una nuova piattaforma di screening ad alta capacità, compresa una settimana ad affiancare gli scienziati nel loro laboratorio, poi ho progettato l’app.",
        "Ho tenuto un forum di human-centered design aperto a tutti i dipendenti.",
      ],
    },
  },
  present: "presente",
  experiments: {
    wren: {
      stage: "chiuso",
      description: "Trasformava gli articoli salvati in episodi narrati.",
    },
    olllo: {
      stage: "chiuso",
      description: "Una riflessione settimanale sulla carriera. Il post-mortem è pubblico.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "L’IA ha moltiplicato ciò che ogni ruolo produce. Senza un contesto condiviso, niente di tutto questo arriva prima ai clienti.",
    "scrappy-is-no-longer-faster-its-just":
      "L’IA ha tolto la scusa per tagliare gli angoli. Non porta con sé la disciplina.",
    "i-shipped-a-real-problem-and-nobody":
      "Cosa mi ha insegnato la beta di Olllo: le persone possono descrivere un problema con chiarezza e comunque non presentarsi a risolverlo.",
    "your-org-chart-decides-your-speed":
      "La struttura batte la forza di volontà. Come la topologia del team fissa il limite alla velocità con cui il design può rilasciare.",
    "execution-collapsed-direction-didnt":
      "L’IA sta assorbendo il livello di produzione del lavoro di design. Cosa resta, e perché conta più che mai.",
    "experience-strategy":
      "L’IA rende le funzioni facili da copiare. L’esperienza che le circonda è ciò che i concorrenti non possono copiare.",
    "we-dont-manage-people-we-enable-them":
      "Mettere le persone in condizione di lavorare, gestire il processo, progettare i sistemi. E le obiezioni a questo approccio.",
    "taming-complexity-in-your-app":
      "Perché sistemare le fondamenta di un’app prima di aggiungervi altro, e da dove cominciare.",
    "post-figma-design-real-ui-real-data":
      "Cosa significa quando lo strumento di design smette di essere un luogo separato dal prodotto stesso.",
    "design-isnt-dead-it-just-needs-to":
      "Perché dividere il design in due ruoli integrati, uno nel prodotto e uno nell’ingegneria.",
    "breaking-free-from-micromanagement":
      "Il micromanagement è spesso mancanza di fiducia. Come i designer possono guadagnarla comunicando verso l’alto.",
    "case-study-contrast-checker":
      "Costruire un unico strumento che controlla il contrasto dei colori sia con WCAG sia con il più recente metodo APCA.",
    "why-every-company-needs-a-ux-engineer":
      "Il ruolo ibrido che risolve il problema delle consegne: cos’è, cosa non è e chi assumere.",
    "innovating-beyond-user-data-and-feedback":
      "Quando seguire ciò che chiedono gli utenti e quando fidarsi di una visione di dove dovrebbe andare il prodotto.",
    "mastering-the-art-of-balancing-paradoxes":
      "Sei coppie di forze opposte che i leader devono tenere insieme durante l’ipercrescita.",
    "clarity-of-thought-and-clarity-of":
      "Sapere perché e che cosa, poi sapere come e quando. Una buona strategia richiede entrambe.",
    "building-future-proof-component-libraries":
      "Web component o quelli del tuo framework? I compromessi di ciascuno e quale sceglierei.",
    "unlocking-the-secret-to-becoming":
      "Perché imparare la competenza accanto alla tua, come il codice front-end per un designer, fa avanzare la carriera più in fretta.",
    "the-silent-saboteur-how-avoiding":
      "Cosa succede a un team quando i design manager scaricano su altri il feedback critico che dovrebbero dare.",
    "your-velocity-is-droppingheres-why":
      "Come il debito di design e il debito tecnico rallentano una startup, e come ripagarli senza fermarsi.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Esperienza",
  lede: "Leadership di design engineering lungo una carriera da operatore e da fondatore. I risultati sono misurati dove possibile.",
  currentExperiments: "Esperimenti:",
  forRecruiters: "Per i recruiter",
  resume: "↓ CV (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "Scritti",
  lede: "Note su leadership del design, lavoro di prodotto AI-native e mestiere post-Figma. Pubblicate su <substack>Designing Forward</substack>.",
  selected: "Scelti",
  allPosts: "Tutti i post",
  subscribeVia: "Iscriviti via",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "Colophon",
  p1: "Ho progettato io questo sito e lo costruisco con Claude Code. Funziona su Next.js 15 (App Router) e React 19, con moduli CSS semplici e proprietà personalizzate CSS. Nessuna libreria di design system, nessun CSS-in-JS, nessun passaggio di build oltre a Next.js stesso. Ospitato su <vercel>Vercel</vercel>.",
  p2: "Tre caratteri, serviti con <code>next/font/local</code> solo nel sottoinsieme latino. <petrona>Petrona</petrona> porta il corsivo dei titoli; testo e interfaccia usano <funnel>Funnel Sans</funnel>; metadati ed etichette piccole usano <dmmono>DM Mono</dmmono>.",
  p3: "Codice su <github>GitHub</github>. Vedi il sorgente di qualsiasi pagina per il commento con i crediti in cima a <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Hosting",
  hostingValue: "Vercel · Analytics + Speed Insights (non bloccanti)",
  styling: "Stili",
  stylingValue: "CSS Modules · token con proprietà personalizzate · nessun preprocessore",
  type: "Caratteri",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Colori",
  gates: "Controlli di qualità",
  lighthouseDesktop: "lighthouse · desktop",
  lighthouseMobile: "lighthouse · mobile",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 violazioni axe-core",
  gateNote:
    "Ultima verifica 2026-05-12. Categorie sotto 95 o qualsiasi violazione axe grave bloccano il merge — vedi <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Comparsa",
  revealValue: "IntersectionObserver, JS facoltativo (senza JS il contenuto è visibile subito)",
  domain: "Dominio e TLS",
  domainValue:
    "jasongrant.me · DNS tramite <cloudflare>Cloudflare</cloudflare> · TLS tramite <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Newsletter",
  newsletterValue: "<substack>Designing Forward</substack> su Substack",
  p4: "Le pagine in coreano aggiungono <petrona2>Noto Serif KR</petrona2> e <funnel2>Noto Sans KR</funnel2>, caricati solo lì.",
  bar: "Barra di configurazione",
  barValue:
    "Livello di dettaglio, tema, lingua, accessibilità, ispezione, controlli e Ask Jason, in ogni pagina",
  themes: "Temi",
  themesValue: "Scuro, chiaro e alto contrasto, ciascuno verificato con WCAG 2.1 AA",
  languages: "Lingue",
  languagesValue:
    "Inglese, francese, tedesco, spagnolo, portoghese, italiano e coreano. Tutte tranne l’inglese sono traduzioni automatiche e indicate come tali.",
  repo: "Repo",
} satisfies typeof En.colophon;
