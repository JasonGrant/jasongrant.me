import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Testi delle quattro pagine elencate e dei dati condivisi di lavoro e scritti.
// Titoli dei post e nomi di prodotto non sono qui: restano in src/content e in lang="en".

export const site = {
  jobTitle: "Director, Product Design & Operations",
  bio: "Jason Grant è un leader di design engineering: un senior product design leader che porta il codice in produzione. Guida il product design di Hi Marley e ha fondato Hypoth, uno studio di prodotti AI. In precedenza ha guidato team di design a Klaviyo e Vertex Pharmaceuticals, dove ha costruito da zero i team di design.",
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
      "Director, Product Design & Operations a Hi Marley. Fondatore di Hypoth, studio di prodotti AI. Scrive Designing Forward su Substack.",
    twitterDescription:
      "Director, Product Design & Operations a Hi Marley. Fondatore di Hypoth, studio di prodotti AI.",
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
    "Guido il design a Hi Marley e ho fondato <em>Hypoth</em><dot>,</dot> uno studio di prodotti AI.",
    "Ho costruito team di design in tre aziende e il lavoro lo faccio ancora in prima persona.",
  ],
  context: [
    "Definisco la direzione, guido il team e costruisco il prodotto insieme all’ingegneria.",
    "A <marley>Hi Marley</marley> sto ricostruendo per tappe una piattaforma per i sinistri assicurativi e progetto il modo in cui i periti lavorano con gli agenti AI. Prima ho guidato team di design a <klaviyo>Klaviyo</klaviyo>, dove l’organizzazione di design è passata da 12 a 80 persone, e a <vertex>Vertex</vertex>, dove sono stato il primo assunto in UX.",
    "Gestisco designer dal 2015, con fino a 15 persone in riporto diretto. Fuori dal lavoro dirigo <hypoth>Hypoth</hypoth>, dove scrivo prima la domanda e rilascio in piccolo: un’app è in beta e un’altra l’ho chiusa con un post-mortem pubblico.",
  ],
  now: [
    "guido il design @ <hi-marley>Hi Marley</hi-marley>",
    "costruisco <wren>Wren</wren> @ Hypoth",
    "scrivo <substack>Designing Forward</substack> su Substack",
    "preparo una nuova shell applicativa per tutti gli assicuratori a gennaio 2027",
    "ho chiuso <olllo>Olllo</olllo> e ho pubblicato il perché",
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
          `Ho ridisegnato la shell applicativa perché una sola piattaforma possa accogliere agenti AI, workflow e partner. La navigazione passa dal ${f.percent(0.1)} della pagina al ${f.percent(0.025, 1)} quando è compressa. Viene rilasciata a tutti gli assicuratori a gennaio 2027, con un interruttore che ogni assicuratore può riportare indietro.`,
        "Ho progettato un’AI di cui i periti restano responsabili: delega dal thread della pratica, un’interruzione con un clic e riconsegna a una persona delle pratiche che lo richiedono.",
        "Ho guidato il ritiro di due librerie di componenti legacy su un unico design system e ho scritto buona parte del codice.",
        "Ho ricostruito le impostazioni con link diretti, ricerca e componenti di pagina riutilizzabili, e ne ho realizzato io la maggior parte. Sono arrivate a tutti i clienti a novembre 2025.",
        "Ho spostato il design dai mockup statici a un prototipo in codice: si esplora in Figma, si decide nel prototipo e si rifiniscono in codice di produzione i pattern collaudati.",
        "Ho costruito un prototipo di visione a un anno per il forum clienti 2025, riutilizzato in oltre 12 presentazioni commerciali e che ha contribuito a tre nuovi clienti.",
        "Ho portato il design da un designer a tre, con una scala a cinque livelli per i design technologist.",
      ],
    },
    hypoth: {
      role: "Fondatore",
      stage: "",
      skim: "Uno studio di prodotti AI.",
      read: "Ognuno parte da una domanda a cui non smetto di pensare, scritta prima di qualsiasi codice, poi esce in piccolo per metterla alla prova.",
      results: [
        "Ogni prodotto viene prima specificato, poi costruito con l’AI e verificato rispetto alla specifica.",
        "Gli episodi di Wren nascono da una pipeline multi-agente e vengono controllati da un giudice AI prima che qualcuno li ascolti.",
        "Un terzo esperimento, un’app per Mac sul terminale, è in sviluppo iniziale.",
        "Ho chiuso Olllo a maggio 2026 e ho pubblicato il perché: le persone descrivevano il problema con chiarezza e poi non si presentavano a fare il lavoro.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D fino all’IPO",
      skim: (f: Formatter) =>
        `Ho costruito da zero tre team di design, poi ho tenuto l’autorità sulla qualità del design in un’organizzazione di ${f.number(80)} persone.`,
      read: (f: Formatter) =>
        `Ho assunto ${f.number(16)} designer e ${f.number(2)} manager in Design Systems, Content Design e Internazionalizzazione mentre l’organizzazione cresceva da ${f.number(12)} a ${f.number(80)}. Dopo l’uscita del VP of Design, ho avuto l’ultima parola su più di ${f.number(160)} design review in sei mesi.`,
      results: [
        (f: Formatter) =>
          `Product manager, designer e architetto fondatore del design system Ascent: circa ${f.number(1000)} token, oltre ${f.number(50)} componenti nuovi e il ${f.percent(0.81)} di circa ${f.number(2700)} componenti di form legacy sostituito.`,
        (f: Formatter) =>
          `Ho guidato la strategia di design per l’internazionalizzazione come uno dei tre responsabili. Il francese è uscito nel ${f.quarter(2, 2024)} e la Francia è diventata il paese in più rapida crescita per il nuovo business, con un aumento di oltre il ${f.percent(0.65)} in un trimestre. Altre cinque lingue sono arrivate entro il ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `Come PM e designer degli esperimenti da gratuito a pagamento, ho aumentato del ${f.percent(0.14)} la conversione a ${f.number(7)} giorni dei nuovi account con una variante, e ne ho ritirata un’altra dopo due settimane perché l’attivazione era calata.`,
        (f: Formatter) =>
          `Il punteggio di engagement della mia organizzazione è salito da ${f.percent(0.83)} a ${f.percent(0.92)}, ${f.number(22)} punti sopra la media aziendale.`,
        (f: Formatter) =>
          `Ho riscritto la scala delle carriere, ${f.number(22)} competenze su cinque livelli, e le indicazioni per le promozioni che il team di leadership del design usava per calibrare.`,
        "Ho costruito io il sito di documentazione di Ascent: una prima versione in una settimana, il sito completo in due.",
      ],
    },
    vertex: {
      role: "Head of Design",
      stage: "Farmaceutico · Quotata",
      skim: "Primo assunto in UX. Ho costruito da zero il team di Experience Design.",
      read: "Ho fondato VIA, il primo design system dell’azienda, su web component, così che un’unica fonte servisse sia le app Angular sia quelle Vue. Ho lavorato con IT e la leadership della ricerca per consolidare gli strumenti di biologia, chimica e clinica.",
      results: [
        (f: Formatter) =>
          `Ho gestito il design come servizio interno: ${f.number(38)} servizi in sei categorie, uno standard per i test di usabilità e più di ${f.number(100)} progetti entro l’inizio del 2021.`,
        (f: Formatter) =>
          `Ho guidato la ricerca per una nuova piattaforma di screening ad alta produttività, con ${f.number(20)} persone intervistate in tre sedi e una settimana a seguire gli scienziati in laboratorio, poi ho progettato l’app.`,
        "Ho tenuto un forum di human-centered design aperto a tutti i dipendenti.",
      ],
    },
  },
  present: "presente",
  links: { ascent: "Design system Ascent" },
  experiments: {
    wren: {
      stage: "in beta",
      description:
        "Trasforma gli articoli che salvi in episodi narrati, su iOS, Android e CarPlay.",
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
      "L’AI ha moltiplicato ciò che ogni ruolo produce. Senza un contesto condiviso, niente di tutto questo arriva prima ai clienti.",
    "scrappy-is-no-longer-faster-its-just":
      "L’AI ha tolto la scusa per tagliare gli angoli. Non porta con sé la disciplina.",
    "i-shipped-a-real-problem-and-nobody":
      "Cosa mi ha insegnato la beta di Olllo: le persone possono descrivere un problema con chiarezza e comunque non presentarsi a risolverlo.",
    "your-org-chart-decides-your-speed":
      "La struttura batte la forza di volontà. Come la topologia del team fissa il limite alla velocità con cui il design può rilasciare.",
    "execution-collapsed-direction-didnt":
      "L’AI sta assorbendo il livello di produzione del lavoro di design. Cosa resta, e perché conta più che mai.",
    "experience-strategy":
      "L’AI rende le funzioni facili da copiare. L’esperienza che le circonda è ciò che i concorrenti non possono copiare.",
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
  p2: "Tre caratteri, serviti con <code>next/font/google</code> solo nel sottoinsieme latino. <petrona>Petrona</petrona> porta il corsivo dei titoli; testo e interfaccia usano <funnel>Funnel Sans</funnel>; metadati ed etichette piccole usano <dmmono>DM Mono</dmmono>.",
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
