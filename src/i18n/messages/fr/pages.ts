import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose des quatre pages et des données partagées (travaux, écrits), en français.
// Les titres d’articles et les noms de produits ne sont pas ici : ils restent en anglais.

export const site = {
  jobTitle: "Directeur du design produit et des opérations",
  bio: "Jason Grant est un leader du design engineering : un responsable senior du design produit qui livre du code en production. Il dirige le design produit chez Hi Marley et a fondé Hypoth, un studio où il a construit deux produits d’IA. Auparavant, il a dirigé des équipes de design chez Klaviyo et Vertex Pharmaceuticals, où il a bâti des équipes de design à partir de zéro.",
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
      "Directeur du design produit et des opérations chez Hi Marley. Fondateur d’Hypoth, un studio où il a construit deux produits d’IA. Auteur de Designing Forward sur Substack.",
    twitterDescription:
      "Directeur du design produit et des opérations chez Hi Marley. Fondateur d’Hypoth, un studio où il a construit deux produits d’IA.",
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
      "Polices, framework, hébergement et design tokens de jasongrant.me. Conçu par Jason Grant et construit avec Claude Code, en Next.js 15 et React 19, avec du CSS pur.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Polices, framework, hébergement et design tokens.",
  },
} satisfies typeof En.meta;

export const home = {
  // [Aperçu, + Lecture, + Tout]
  headline: [
    "Je suis un leader du design qui <em>livre du code en production</em><dot>.</dot>",
    "Je dirige le design chez Hi Marley et j’ai fondé <em>Hypoth</em><dot>,</dot> où j’ai construit deux produits d’IA.",
    "J’ai bâti des équipes de design dans trois entreprises, et je fais toujours le travail.",
  ],
  context: [
    "Je fixe la direction, je dirige l’équipe et je construis le produit aux côtés de l’ingénierie.",
    "Chez <marley>Hi Marley</marley>, je reconstruis par étapes une plateforme de gestion de sinistres d’assurance et je conçois la façon dont les gestionnaires travaillent avec des agents IA. Auparavant, j’ai dirigé des équipes de design chez <klaviyo>Klaviyo</klaviyo>, où l’organisation de design est passée de 12 à 80 personnes, et chez <vertex>Vertex</vertex>, où j’ai été le premier recrutement UX.",
    "J’encadre des designers depuis 2015, avec jusqu’à 15 collaborateurs directs. De 2025 à 2026, j’ai dirigé <hypoth>Hypoth</hypoth>, où je posais d’abord la question et livrais petit. J’y ai mené deux produits d’IA jusqu’à la bêta, je les ai fermés tous les deux et j’ai publié ce que le premier m’a appris.",
  ],
  now: [
    "je dirige le design chez <hi-marley>Hi Marley</hi-marley>",
    "j’écris <substack>Designing Forward</substack> sur Substack",
    "j’ai fermé <hypoth>Hypoth</hypoth> ; les études de cas d’<olllo>Olllo</olllo> sont maintenant ici",
    "je prépare un nouvel app shell pour tous les assureurs en janvier 2027",
  ],
  updated: (f: Formatter) => `Mis à jour en ${f.monthYear(2026, 12)}`,
  workHeading: "Travaux choisis",
  writingHeading: "Écrits choisis",
  allWriting: "Tous les écrits sur Substack",
  currentExperiments: "Expériences",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Directeur du design produit et des opérations",
      stage: "Insurtech · Série B",
      skim: "Je dirige le design produit et les opérations, en rapport direct avec le CPO, et je reste le designer le plus senior à travailler encore directement sur le produit.",
      read: (f: Formatter) =>
        `La plateforme est utilisée par 13 des 30 premiers assureurs IARD et par environ ${f.number(30000)} gestionnaires et autres membres du personnel des assureurs. J’ai fixé le programme de design à partir d’un audit du premier mois, puis reconstruit le produit par étapes, des réglages à l’app shell.`,
      results: [
        (f: Formatter) =>
          `J’ai repensé l’app shell pour qu’une seule plateforme puisse accueillir des agents IA, des workflows et des partenaires. La navigation passe de ${f.percent(0.1)} de la page à ${f.percent(0.025, 1)} une fois repliée. Le déploiement auprès de tous les assureurs est prévu en janvier 2027, avec un interrupteur qui permet à chaque assureur de revenir en arrière.`,
        "J’ai conçu la façon dont les gestionnaires travaillent avec des agents IA, dans une première série de designs : lancer un agent depuis le fil du dossier, l’arrêter avec un bouton Interrompre, et signaler les dossiers qui demandent une personne.",
        "J’ai piloté le retrait de deux bibliothèques de composants héritées au profit d’un seul design system, et j’ai écrit une bonne partie du code. La migration de la boîte de réception a réduit d’un quart ce que l’application télécharge au démarrage.",
        "J’ai refondu les réglages avec des liens profonds, de la recherche et des composants de page réutilisables, et j’en ai construit une part importante moi-même. Ils ont atteint tous les clients en novembre 2025. Un an plus tard, d’autres ingénieurs avaient construit les deux tiers de leurs pages sur le même framework.",
        "J’ai fait passer le design de maquettes statiques à un prototype codé : explorer dans Figma, décider dans le prototype, finaliser les modèles éprouvés en code de production.",
        "J’ai construit le prototype de vision du forum clients de 2025, réutilisé dans plus de 12 présentations commerciales et qui a contribué à trois nouveaux clients.",
        "Je porte l’un des OKR produit de l’entreprise : la qualité avec laquelle les superviseurs de sinistres peuvent faire leur travail dans le produit.",
        "J’ai fait passer l’équipe de design de deux personnes à trois, avec une filière de design technologists à cinq niveaux.",
      ],
    },
    hypoth: {
      role: "Fondateur",
      stage: "",
      skim: "Un studio de produits d’IA, de 2025 à 2026.",
      read: "Chaque produit partait d’une question qui ne me lâchait pas, écrite avant tout code, puis livré petit pour la mettre à l’épreuve.",
      results: [
        "Chaque produit a d’abord été spécifié, puis construit avec l’IA et vérifié par rapport à la spécification.",
        "Les scripts de Wren venaient d’un pipeline d’agents IA, et un banc d’essai que j’ai construit les notait sur le ton, la fidélité et les formules toutes faites.",
        "J’ai décidé d’arrêter Olllo en mars 2026, je l’ai fermé en mai et j’ai publié pourquoi : les gens décrivaient clairement le problème et ne venaient pas faire le travail.",
        "J’ai fermé Wren en décembre 2026 parce que les comptes n’y étaient pas, arrêté ses services et supprimé ses données.",
        "J’en ai construit un troisième, une app Mac autour du terminal, jusqu’au prototype, et je me suis arrêté quand Claude Code l’a rendu superflu.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Directeur du design produit",
      stage: "Martech · Série D jusqu’à l’IPO",
      skim: (f: Formatter) =>
        `J’ai bâti trois équipes de design à partir de zéro, puis détenu l’autorité sur la qualité du design d’une organisation de ${f.number(80)} personnes.`,
      read: (f: Formatter) =>
        `J’ai recruté ${f.number(16)} designers et ${f.number(2)} managers dans Design Systems, Content Design et Internationalisation, pendant que l’organisation passait de ${f.number(12)} à ${f.number(80)} personnes. J’ai tranché en dernier ressort sur plus de ${f.number(160)} revues de design au second semestre ${f.number(2024, { useGrouping: false })}.`,
      results: [
        (f: Formatter) =>
          `Product manager fondateur, designer et architecte du design system Ascent : environ ${f.number(1000)} tokens, plus de ${f.number(50)} nouveaux composants, et ${f.percent(0.81)} d’environ ${f.number(2700)} composants de formulaire hérités remplacés.`,
        (f: Formatter) =>
          `J’ai piloté la stratégie de design de l’internationalisation, comme l’un des trois porteurs. Le français a été livré au ${f.quarter(2, 2024)}, et la France est devenue le pays à la croissance la plus rapide en nouvelles affaires, en hausse de plus de ${f.percent(0.65)} sur un trimestre. Cinq autres langues ont suivi en ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `Comme PM et designer des expériences du gratuit au payant, j’ai relevé de ${f.percent(0.14)} la conversion à ${f.number(7)} jours des nouveaux comptes avec une variante, et j’en ai retiré une autre après deux semaines, quand l’activation a baissé.`,
        (f: Formatter) =>
          `Le score d’engagement de mon organisation est passé de ${f.percent(0.83)} en ${f.number(2023, { useGrouping: false })} à ${f.percent(0.92)} à l’automne ${f.number(2024, { useGrouping: false })}, soit ${f.number(22)} points au-dessus de la moyenne de l’entreprise. Cinq ou six personnes ont répondu à chaque question.`,
        (f: Formatter) =>
          `J’ai réécrit la grille de carrière, ${f.number(22)} compétences sur cinq niveaux, et les repères de promotion que l’équipe de direction du design utilisait pour calibrer.`,
        "J’ai construit moi-même le site de documentation d’Ascent : une première version en une semaine, le site complet en deux.",
      ],
    },
    vertex: {
      role: "Directeur associé, UI/UX",
      stage: "Pharma · Cotée",
      skim: "Premier recrutement UX. J’ai bâti l’équipe Experience Design à partir de zéro.",
      read: "J’ai fondé VIA, un design system construit sur des web components, pour qu’une seule source serve les applications Angular comme Vue. J’ai travaillé avec la direction de l’informatique et de la recherche pour consolider les outils de la biologie, de la chimie et de la clinique.",
      results: [
        (f: Formatter) =>
          `J’ai géré le design comme un service interne : ${f.number(38)} services en six catégories, une norme de tests d’utilisabilité, et plus de ${f.number(100)} projets au total jusqu’au début de 2021.`,
        "J’ai mené la recherche derrière une nouvelle plateforme de criblage à haut débit, dont une semaine passée à suivre des scientifiques dans leur laboratoire, puis j’ai conçu l’application.",
        "J’ai animé un forum de design centré sur l’humain, ouvert à tous les employés.",
      ],
    },
  },
  present: "aujourd’hui",
  experiments: {
    wren: {
      stage: "fermé",
      description: "Transformait les articles enregistrés en épisodes narrés.",
    },
    olllo: {
      stage: "fermé",
      description: "Une réflexion de carrière hebdomadaire. Le post-mortem est public.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "L’IA a multiplié ce que produit chaque rôle. Sans contexte partagé, rien de tout cela n’arrive plus tôt chez les clients.",
    "scrappy-is-no-longer-faster-its-just":
      "L’IA a supprimé l’excuse pour bâcler le travail. Elle ne fournit pas la rigueur.",
    "i-shipped-a-real-problem-and-nobody":
      "Ce que la bêta d’Olllo m’a appris : on peut décrire clairement un problème et ne pas venir le résoudre.",
    "your-org-chart-decides-your-speed":
      "La structure l’emporte sur la volonté. Comment la topologie des équipes fixe le plafond de vitesse du design.",
    "execution-collapsed-direction-didnt":
      "L’IA absorbe la couche de production du travail de design. Ce qu’il reste, et pourquoi cela compte plus que jamais.",
    "experience-strategy":
      "L’IA rend les fonctionnalités faciles à copier. L’expérience qui les entoure, non.",
    "we-dont-manage-people-we-enable-them":
      "Donner aux gens les moyens d’agir, gérer les processus, concevoir des systèmes. Et les arguments contre.",
    "taming-complexity-in-your-app":
      "Pourquoi corriger les fondations d’une application avant d’y ajouter quoi que ce soit, et par où commencer.",
    "post-figma-design-real-ui-real-data":
      "Ce que change l’outil de design qui cesse d’être un lieu séparé du produit lui-même.",
    "design-isnt-dead-it-just-needs-to":
      "Pour séparer le design en deux rôles intégrés, l’un dans le produit et l’autre dans l’ingénierie.",
    "breaking-free-from-micromanagement":
      "Le micromanagement est souvent un manque de confiance. Comment les designers peuvent la gagner en communiquant vers le haut.",
    "case-study-contrast-checker":
      "Construire un seul outil qui vérifie le contraste des couleurs selon WCAG et selon la méthode plus récente APCA.",
    "why-every-company-needs-a-ux-engineer":
      "Le rôle hybride qui règle le problème de la transmission : ce qu’il est, ce qu’il n’est pas, et qui recruter.",
    "innovating-beyond-user-data-and-feedback":
      "Quand suivre ce que demandent les utilisateurs, et quand se fier à une vision de là où le produit doit aller.",
    "mastering-the-art-of-balancing-paradoxes":
      "Six paires de forces opposées que les dirigeants doivent tenir ensemble en hypercroissance.",
    "clarity-of-thought-and-clarity-of":
      "Savoir pourquoi et quoi, puis savoir comment et quand. Une bonne stratégie demande les deux.",
    "building-future-proof-component-libraries":
      "Web components ou ceux de votre framework ? Les compromis de chacun, et ce que je choisirais.",
    "unlocking-the-secret-to-becoming":
      "Pourquoi apprendre la compétence voisine de la vôtre, comme le code front-end pour un designer, fait avancer plus vite votre carrière.",
    "the-silent-saboteur-how-avoiding":
      "Ce qui arrive à une équipe quand les managers du design confient à d’autres les retours critiques qu’ils devraient donner.",
    "your-velocity-is-droppingheres-why":
      "Comment la dette de design et la dette technique ralentissent une startup, et comment la rembourser sans s’arrêter.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Parcours",
  lede: "Du leadership en design engineering, de poste d’opérateur en rôle de fondateur. Les résultats sont chiffrés quand c’est possible.",
  currentExperiments: "Expériences :",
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
  p1: "J’ai conçu ce site et je le construis avec Claude Code. Il tourne sur Next.js 15 (App Router) et React 19, avec des modules CSS et propriétés CSS personnalisées. Pas de bibliothèque de design system, pas de CSS-in-JS, aucune étape de build au-delà de Next.js lui-même. Hébergé sur <vercel>Vercel</vercel>.",
  p2: "Trois polices, servies via <code>next/font/local</code> avec le seul sous-ensemble latin. <petrona>Petrona</petrona> porte l’italique d’affichage ; le texte et l’interface utilisent <funnel>Funnel Sans</funnel> ; les métadonnées et les petites étiquettes utilisent <dmmono>DM Mono</dmmono>.",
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
