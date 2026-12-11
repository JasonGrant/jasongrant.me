import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Testi delle quattro pagine elencate e dei dati condivisi di lavoro e scritti.
// Titoli dei post e nomi di prodotto non sono qui: restano in src/content e in lang="en".

export const site = {
  jobTitle: "Director of Product Design",
  bio: "Jason Grant è un leader di design engineering: un senior product design leader che porta il codice in produzione. Guida il product design di Hi Marley e ha fondato Hypoth, uno studio di prodotti AI. In precedenza ha guidato team di design a Klaviyo e Vertex Pharmaceuticals, dove ha costruito da zero le organizzazioni di design.",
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
      "Director of Product Design a Hi Marley. Fondatore di Hypoth, studio di prodotti AI. Scrive Designing Forward su Substack.",
    twitterDescription:
      "Director of Product Design a Hi Marley. Fondatore di Hypoth, studio di prodotti AI.",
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
      "Caratteri, framework, hosting e design token di jasongrant.me. Fatto a mano in Next.js 15 + React 19 con CSS semplice.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Caratteri, framework, hosting e design token.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "Sono un leader del design che <em>porta il codice in produzione</em><dot>.</dot> Guido il design a Hi Marley e ho fondato <em>Hypoth</em><dot>,</dot> uno studio di prodotti AI.",
  context:
    "Guido il product design di <marley>Hi Marley</marley>, dove sto portando il front-end su un unico design system, progetto esperienze AI-native dall’inizio alla fine e porto codice in produzione accanto all’ingegneria. Prima di Hi Marley ho guidato team di design a <klaviyo>Klaviyo</klaviyo> e <vertex>Vertex</vertex>, costruendo da zero le organizzazioni di design in entrambe. Ho fondato <hypoth>Hypoth</hypoth>, un piccolo studio di prodotti AI, dove scriviamo prima la domanda e rilasciamo in piccolo.",
  now: [
    "guido il design @ <hi-marley>Hi Marley</hi-marley>",
    "costruisco <wren>Wren</wren> e <olllo>Olllo</olllo> @ Hypoth",
    "scrivo <substack>Designing Forward</substack> su Substack",
  ],
  updated: (f: Formatter) => `aggiornato ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Lavori scelti",
  writingHeading: "Scritti scelti",
  allWriting: "Tutti gli scritti su Substack",
  currentExperiments: "Esperimenti in corso",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Director of Product Design",
      stage: "Insurtech · Series B",
      sentences: [
        "Guido il design su ogni superficie di prodotto, riportando al CPO.",
        "Ho introdotto un modello di fedeltà del design a tre livelli — codice di produzione, overlay in Figma e un sito di prototipi interattivi su Vercel — scelto per intenzione e non per abitudine.",
        "Ho riunito quattro librerie di componenti legacy in un unico design system di produzione.",
      ],
      bullets: [
        "Ho introdotto un modello di fedeltà del design a tre livelli (codice di produzione, overlay in Figma e un sito di prototipi interattivi su Vercel) scelto per intenzione e non per abitudine. Ho sostituito i passaggi di consegna a fedeltà unica con un sistema in cui ogni livello si guadagna il suo uso.",
        "Ho riunito quattro librerie di componenti legacy in un unico design system di produzione, usato da ogni superficie di prodotto.",
        "Ho integrato il design nel flusso di lavoro dell’ingegneria, portando codice in produzione insieme al team invece di consegnare specifiche.",
      ],
    },
    hypoth: {
      role: "Fondatore",
      stage: "",
      sentences: [
        "Uno studio di prodotti AI.",
        "Partiamo sempre da una domanda a cui non smettiamo di pensare, poi costruiamo un esperimento per metterla alla prova.",
      ],
      bullets: [
        "Ho fondato uno studio pensato come una sequenza di esperimenti guidati da ipotesi. Lo schema: scrivere prima la domanda, rilasciare in piccolo, pubblicare in ogni caso una nota di continuazione o un post-mortem.",
        "Al momento porta avanti due esperimenti, in beta (Wren) e in ideazione (Olllo); ha rimandato un terzo (interfaccia conversazionale AI, H-04) finché la prima versione delle proprietà pubbliche dello studio non è definita.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D fino all’IPO",
      sentences: [
        "Dopo l’uscita del VP of Design, ho tenuto da solo l’autorità sulla qualità del design in un’organizzazione di 80 persone, e sono stato tra i principali approvatori di design dei PRD.",
        "Ho costruito da zero tre team di design (Design Systems, Content Design, Internazionalizzazione) mentre l’organizzazione passava da 12 a 80 persone, incluso il design system Ascent.",
        (f: Formatter) =>
          `Ho condotto esperimenti di crescita, tra cui un test di conversione da gratuito a pagamento che ha portato la conversione a 28 giorni a ${f.signedPercent(0.007)} in valore assoluto ed è andato in disponibilità generale.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Dopo l’uscita del VP of Design, ho tenuto da solo l’autorità sulla qualità del design in un’organizzazione di ${f.number(80)} persone: unico approvatore di oltre ${f.number(160)} design review in tutte le aree di prodotto, comprese le nuove iniziative e l’AI.`,
        (f: Formatter) =>
          `Ho costruito da zero tre team di design (Design Systems, Content Design, Internazionalizzazione), portando il gruppo a ${f.number(16)} IC e ${f.number(2)} manager mentre l’organizzazione di design cresceva da ${f.number(12)} a ${f.number(80)} persone.`,
        (f: Formatter) =>
          `Fondatore come PM, designer e architetto di sistema del design system Ascent: circa ${f.number(1000)} design token, oltre ${f.number(50)} componenti del tutto nuovi e ${f.number(2203)} dei circa ${f.number(2700)} componenti di form legacy sostituiti.`,
        (f: Formatter) =>
          `Ho guidato la strategia di design dell’iniziativa aziendale di internazionalizzazione: il francese è uscito nel ${f.quarter(2, 2024)} come prima lingua non inglese della piattaforma, seguito da altre cinque lingue entro il ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `Ho condotto esperimenti di crescita, tra cui un test di conversione da gratuito a pagamento che ha portato la conversione a 28 giorni a ${f.signedPercent(0.007)} in valore assoluto ed è andato in disponibilità generale.`,
      ],
    },
    vertex: {
      role: "Head of Design",
      stage: "Farmaceutico · Quotata",
      sentences: [
        "Ho costruito e guidato da zero il team di Experience Design.",
        "Ho creato il design system.",
        "Mi sono confrontato con il C-level sul consolidamento delle piattaforme di biologia, chimica, clinica e gestione della conoscenza executive.",
      ],
      bullets: [
        "Ho costruito e guidato da zero il team di Experience Design in un’azienda biotech da Fortune 500.",
        "Ho creato il primo design system dell’azienda, consolidando gli strumenti di biologia, chimica, clinica e gestione della conoscenza executive.",
        "Ho riportato al C-level e collaborato con lui sulla strategia di consolidamento delle piattaforme.",
      ],
    },
  },
  present: "presente",
  links: { ascent: "Design system Ascent" },
  experiments: {
    wren: {
      stage: "in beta",
      description:
        "Gli articoli che salvi diventano un breve podcast privato da ascoltare ovunque.",
    },
    olllo: {
      stage: "",
      description: "Un tracker di crescita professionale per chi fa il lavoro.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "your-org-chart-decides-your-speed":
      "La struttura batte la forza di volontà. Come la topologia del team fissa il limite alla velocità con cui il design può rilasciare.",
    "execution-collapsed-direction-didnt":
      "L’AI sta assorbendo il livello di produzione del lavoro di design. Cosa resta, e perché conta più che mai.",
    "post-figma-design-real-ui-real-data":
      "Cosa significa quando lo strumento di design smette di essere un luogo separato dal prodotto stesso.",
    "design-isnt-dead-it-just-needs-to":
      "Perché dividere il product design in un percorso di mestiere e uno di leadership — e perché entrambi devono essere senior.",
    "why-every-company-needs-a-ux-engineer":
      "Il ruolo ibrido che risolve il problema delle consegne: cos’è, cosa non è e chi assumere.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Esperienza",
  lede: "Leadership di design engineering lungo una carriera da operatore e da fondatore. I risultati sono misurati dove possibile.",
  currentExperiments: "Esperimenti in corso:",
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
  p1: "Questo sito è fatto a mano in Next.js 15 (App Router) e React 19, con moduli CSS semplici e proprietà personalizzate CSS. Nessuna libreria di design system, nessun CSS-in-JS, nessun passaggio di build oltre a Next.js stesso. Ospitato su <vercel>Vercel</vercel>.",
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
