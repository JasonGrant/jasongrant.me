import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose des quatre pages et des données partagées (travaux, écrits), en français.
// Les titres d’articles et les noms de produits ne sont pas ici : ils restent en anglais.

export const site = {
  jobTitle: "Directeur du design produit",
  bio: "Jason Grant est un leader du design engineering : un responsable senior du design produit qui livre du code en production. Il dirige le design produit chez Hi Marley et a fondé Hypoth, un studio de produits d’IA. Auparavant, il a dirigé des équipes de design chez Klaviyo et Vertex Pharmaceuticals, où il a bâti des organisations de design à partir de zéro.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Design engineering",
    "Leadership en design",
    "Design de produits natifs IA",
    "Design systems",
    "Design produit",
    "Prompt engineering",
    "Prototypage",
    "Constitution d’équipes de design",
    "Design post-Figma",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — un leader du design qui livre du code en production",
    description:
      "Jason Grant dirige le design produit chez Hi Marley, a fondé le studio Hypoth et livre du code en production. Il a bâti des équipes de design chez Klaviyo et Vertex.",
    ogDescription:
      "Directeur du design produit chez Hi Marley. Fondateur d’Hypoth, un studio de produits d’IA. Auteur de Designing Forward sur Substack.",
    twitterDescription:
      "Directeur du design produit chez Hi Marley. Fondateur d’Hypoth, un studio de produits d’IA.",
  },
  experience: {
    title: "Parcours",
    description:
      "Le parcours de Jason Grant, dans l’ordre chronologique : Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. Des résultats chiffrés, en poste comme en tant que fondateur.",
    ogTitle: "Parcours — jasongrant.me",
    ogDescription: "Parcours chronologique, avec des résultats chiffrés.",
  },
  writing: {
    title: "Écrits",
    description:
      "Notes sur le leadership en design, le produit natif IA et le métier post-Figma. Articles choisis et archivés de Designing Forward, sur Substack.",
    ogTitle: "Écrits — jasongrant.me",
    ogDescription: "Articles choisis et archivés de Designing Forward, sur Substack.",
  },
  colophon: {
    title: "Colophon",
    description:
      "Polices, framework, hébergement et design tokens de jasongrant.me. Fait main avec Next.js 15 et React 19, en CSS pur.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Polices, framework, hébergement et design tokens.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "Je suis un leader du design qui <em>livre du code en production</em><dot>.</dot> Je dirige le design chez Hi Marley et j’ai fondé <em>Hypoth</em><dot>,</dot> un studio de produits d’IA.",
  context:
    "Je dirige le design produit chez <marley>Hi Marley</marley>, où je rassemble le front-end sur un seul design system, conçois de bout en bout des expériences natives IA et livre du code en production aux côtés de l’ingénierie. Avant Hi Marley, j’ai dirigé des équipes de design chez <klaviyo>Klaviyo</klaviyo> et <vertex>Vertex</vertex>, où j’ai bâti des organisations de design à partir de zéro. J’ai fondé <hypoth>Hypoth</hypoth>, un petit studio de produits d’IA, où nous posons d’abord la question et livrons étroit.",
  now: [
    "je dirige le design chez <hi-marley>Hi Marley</hi-marley>",
    "je construis <wren>Wren</wren> et <olllo>Olllo</olllo> chez Hypoth",
    "j’écris <substack>Designing Forward</substack> sur Substack",
  ],
  updated: (f: Formatter) => `mis à jour en ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Travaux choisis",
  writingHeading: "Écrits choisis",
  allWriting: "Tous les écrits sur Substack",
  currentExperiments: "Expériences en cours",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Directeur du design produit",
      stage: "Insurtech · Série B",
      sentences: [
        "Je dirige le design sur toutes les surfaces produit, en rapport direct avec le CPO.",
        "J’ai instauré un modèle de fidélité du design à trois niveaux — code de production, calques Figma et site de prototypes interactifs sur Vercel — choisi selon l’intention plutôt que par défaut.",
        "J’ai fusionné quatre bibliothèques de composants héritées en un seul design system de production.",
      ],
      bullets: [
        "J’ai instauré un modèle de fidélité du design à trois niveaux (code de production, calques Figma et site de prototypes interactifs sur Vercel), choisi selon l’intention plutôt que par défaut. Il remplace les transmissions à fidélité unique par un système où chaque niveau justifie son usage.",
        "J’ai fusionné quatre bibliothèques de composants héritées en un seul design system de production, utilisé par chaque surface produit.",
        "J’ai intégré le design au flux de travail de l’ingénierie en livrant du code en production avec l’équipe, plutôt que des transmissions.",
      ],
    },
    hypoth: {
      role: "Fondateur",
      stage: "",
      sentences: [
        "Un studio de produits d’IA.",
        "Chaque produit part d’une question qui ne nous lâche pas, puis nous construisons une expérience pour la mettre à l’épreuve.",
      ],
      bullets: [
        "J’ai fondé un studio conçu comme une suite d’expériences guidées par des hypothèses. Le principe : poser d’abord la question, livrer étroit, puis publier dans tous les cas une note de suite ou un post-mortem.",
        "Deux expériences sont en cours, Wren en bêta et Olllo en idéation ; j’ai reporté une troisième (interface conversationnelle IA, H-04) jusqu’à ce que la v1 des espaces publics du studio soit verrouillée.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Directeur du design produit",
      stage: "Martech · Série D jusqu’à l’IPO",
      sentences: [
        "Seule autorité sur la qualité du design pour une organisation de 80 personnes après le départ du VP du design, et principale validation design des PRD.",
        "J’ai bâti trois équipes de design à partir de zéro (Design Systems, Content Design, Internationalisation) alors que l’organisation passait de 12 à 80 personnes, dont le design system Ascent.",
        (f: Formatter) =>
          `J’ai mené des expériences de croissance, dont un test de conversion du gratuit au payant qui a fait gagner ${f.signedPercent(0.007)} en valeur absolue sur la conversion à 28 jours, puis a été généralisé.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Après le départ du VP du design, seule autorité sur la qualité du design pour l’organisation de ${f.number(80)} personnes : unique approbateur de plus de ${f.number(160)} revues de design, tous domaines produit confondus, y compris les ventures et l’IA.`,
        (f: Formatter) =>
          `J’ai bâti trois équipes de design à partir de zéro (Design Systems, Content Design, Internationalisation), jusqu’à ${f.number(16)} contributeurs individuels et ${f.number(2)} managers, pendant que l’organisation passait de ${f.number(12)} à ${f.number(80)} personnes.`,
        (f: Formatter) =>
          `Product manager fondateur, designer et architecte du design system Ascent : environ ${f.number(1000)} design tokens, plus de ${f.number(50)} nouveaux composants, et ${f.number(2203)} des quelque ${f.number(2700)} composants de formulaire hérités remplacés.`,
        (f: Formatter) =>
          `J’ai piloté la stratégie de design de l’initiative d’internationalisation de toute l’entreprise : le français a été livré au ${f.quarter(2, 2024)} comme première langue non anglaise de la plateforme, suivi de cinq autres langues d’ici le ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `J’ai mené des expériences de croissance, dont un test de conversion du gratuit au payant qui a fait gagner ${f.signedPercent(0.007)} en valeur absolue sur la conversion à 28 jours, puis a été généralisé.`,
      ],
    },
    vertex: {
      role: "Responsable du design",
      stage: "Pharma · Cotée",
      sentences: [
        "J’ai bâti et dirigé l’équipe Experience Design à partir de zéro.",
        "J’ai créé le design system.",
        "J’ai travaillé avec la direction générale sur la consolidation des plateformes en biologie, chimie, clinique et gestion des connaissances de la direction.",
      ],
      bullets: [
        "J’ai bâti et dirigé l’équipe Experience Design à partir de zéro, au sein d’une biotech du Fortune 500.",
        "J’ai créé le premier design system de l’entreprise, en consolidant les outils de la biologie, de la chimie, de la clinique et de la gestion des connaissances de la direction.",
        "Rattaché à la direction générale, j’ai travaillé avec elle sur la stratégie de consolidation des plateformes.",
      ],
    },
  },
  present: "aujourd’hui",
  links: { ascent: "Design system Ascent" },
  experiments: {
    wren: {
      stage: "en bêta",
      description:
        "Les articles que vous enregistrez deviennent un court podcast privé, à écouter où vous voulez.",
    },
    olllo: {
      stage: "",
      description: "Un outil de suivi de carrière pour celles et ceux qui font le travail.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "your-org-chart-decides-your-speed":
      "La structure l’emporte sur la volonté. Comment la topologie des équipes fixe le plafond de vitesse du design.",
    "execution-collapsed-direction-didnt":
      "L’IA absorbe la couche de production du travail de design. Ce qu’il reste, et pourquoi cela compte plus que jamais.",
    "post-figma-design-real-ui-real-data":
      "Ce que change l’outil de design qui cesse d’être un lieu séparé du produit lui-même.",
    "design-isnt-dead-it-just-needs-to":
      "Pour séparer le design produit en une filière d’expertise et une filière de management — et pourquoi les deux doivent être senior.",
    "why-every-company-needs-a-ux-engineer":
      "Le rôle hybride qui règle le problème de la transmission : ce qu’il est, ce qu’il n’est pas, et qui recruter.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Parcours",
  lede: "Du leadership en design engineering, de poste d’opérateur en rôle de fondateur. Les résultats sont chiffrés quand c’est possible.",
  currentExperiments: "Expériences en cours :",
  forRecruiters: "Pour les recruteurs",
  resume: "↓ CV (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "Écrits",
  lede: "Notes sur le leadership en design, le produit natif IA et le métier post-Figma. Publiées sur <substack>Designing Forward</substack>.",
  selected: "Sélection",
  allPosts: "Tous les articles",
  subscribeVia: "S’abonner via",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "Colophon",
  p1: "Ce site est fait main avec Next.js 15 (App Router) et React 19, en modules CSS et propriétés CSS personnalisées. Pas de bibliothèque de design system, pas de CSS-in-JS, aucune étape de build au-delà de Next.js lui-même. Hébergé sur <vercel>Vercel</vercel>.",
  p2: "Trois polices, servies via <code>next/font/google</code> avec le seul sous-ensemble latin. <petrona>Petrona</petrona> porte l’italique d’affichage ; le texte et l’interface utilisent <funnel>Funnel Sans</funnel> ; les métadonnées et les petites étiquettes utilisent <dmmono>DM Mono</dmmono>.",
  p3: "Code source sur <github>GitHub</github>. Affichez le code source de n’importe quelle page pour voir le commentaire de crédit de build en haut de <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Hébergement",
  hostingValue: "Vercel · Analytics + Speed Insights (non bloquants)",
  styling: "Styles",
  stylingValue: "CSS Modules · tokens en propriétés personnalisées · aucun préprocesseur",
  type: "Typographie",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Couleurs",
  gates: "Contrôles qualité",
  lighthouseDesktop: "lighthouse · bureau",
  lighthouseMobile: "lighthouse · mobile",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 violation axe-core",
  gateNote:
    "Dernière vérification le 2026-05-12. Toute catégorie sous 95 ou toute violation axe grave bloque la fusion — voir <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Apparition",
  revealValue:
    "IntersectionObserver, activé par JS (les visiteurs sans JS voient le contenu immédiatement)",
  domain: "Domaine et TLS",
  domainValue:
    "jasongrant.me · DNS via <cloudflare>Cloudflare</cloudflare> · TLS via <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Newsletter",
  newsletterValue: "<substack>Designing Forward</substack> sur Substack",
  p4: "Les pages en coréen ajoutent <petrona2>Noto Serif KR</petrona2> et <funnel2>Noto Sans KR</funnel2>, chargées uniquement là.",
  bar: "Barre de configuration",
  barValue:
    "Détail, thème, langue, accessibilité, inspection, contrôles et Ask Jason, sur chaque page",
  themes: "Thèmes",
  themesValue: "Sombre, clair et contraste élevé, chacun vérifié selon WCAG 2.1 AA",
  languages: "Langues",
  languagesValue:
    "Anglais, français, allemand, espagnol, portugais, italien et coréen. Toutes sauf l’anglais sont traduites automatiquement et signalées comme telles.",
  repo: "Dépôt",
} satisfies typeof En.colophon;
