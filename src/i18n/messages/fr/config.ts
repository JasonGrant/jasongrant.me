import type * as En from "../en/config";

// La barre de configuration, la barre du bas et leurs panneaux (français).
export const config = {
  title: "Configurer",
  intro:
    "Chaque contrôle ici est du travail que j’ai fait. Appuyez sur i pour voir où je l’ai fait.",
  hide: "Masquer",
  show: "Afficher la barre de configuration",
  configure: "Configurer",
  close: "Fermer",
  off: "Désactivé",
  on: "Activé",
  rows: {
    depth: "Détail",
    theme: "Thème",
    language: "Langue",
    accessibility: "Accessibilité",
    inspect: "Inspecter",
    gates: "Contrôles",
    ask: "Demander à Jason",
  },
  info: {
    label: "Où je m’en suis servi : {row}",
    public: "public",
    unlisted: "non listé aujourd’hui",
    moves: "migre vers hypoth.ai",
    whereLabel: "Où je l’ai utilisé",
    moreLabel: "En savoir plus",
  },
  depth: {
    stops: ["Survoler", "Lire", "Tout"],
    hints: [
      "Le titre et les résultats clés",
      "Assez pour savoir si nous devrions parler",
      "Chaque détail, pour y regarder de près",
    ],
    readout: "{words} mots · {time}",
  },
  theme: { dark: "Sombre", light: "Clair", contrast: "Contraste élevé" },
  popovers: {
    depth: {
      heading: "Raconter une même histoire à la longueur dont le lecteur dispose.",
      where:
        "Ce site. Chaque page s’ouvre sur le résultat et permet de descendre d’un niveau à la fois.",
      more: [{ kind: "unlisted", label: "L’internationalisation chez Klaviyo" }],
    },
    theme: {
      heading: "Architecture de tokens : une seule source de vérité, plusieurs surfaces.",
      where:
        "Klaviyo : Ascent, environ 1 000 design tokens. Hypoth : un seul design system pour le web et le natif.",
      more: [
        {
          kind: "link",
          label: "Un design system pour le web et le natif",
          href: "https://hypoth.ai/",
          moves: true,
        },
        {
          kind: "link",
          label: "Design system Ascent",
          href: "https://www.ascentdesignsystem.com/",
        },
      ],
    },
    language: {
      heading: "Concevoir un produit pour qu’il fonctionne dans chaque langue où il est livré.",
      where:
        "Klaviyo. L’un des trois porteurs de l’initiative, j’ai dirigé la stratégie de design du lancement qui a fait passer le produit de l’anglais seul à sept langues en moins d’un an, et j’ai monté l’équipe de design de l’internationalisation à partir de zéro. La liste ici reprend ces sept langues.",
      more: [{ kind: "unlisted", label: "L’internationalisation chez Klaviyo" }],
    },
    accessibility: {
      heading: "Concevoir pour les personnes qui lisent, voient et naviguent autrement.",
      where: "Ce site. Une version n’est livrée que si axe ne signale aucune violation.",
      more: [
        {
          kind: "link",
          label: "Étude de cas : Contrast Checker",
          href: "https://mrjasongrant.substack.com/p/case-study-contrast-checker",
        },
      ],
    },
    inspect: {
      heading: "Design systems : composants, tokens et règles qui les relient.",
      where:
        "Klaviyo : PM fondateur, designer et architecte de systèmes du design system Ascent, environ 1 000 tokens et plus de 50 nouveaux composants. Hi Marley : deux bibliothèques de composants héritées retirées au profit d’un seul design system.",
      more: [
        {
          kind: "link",
          label: "Design system Ascent",
          href: "https://www.ascentdesignsystem.com/",
        },
        { kind: "unlisted", label: "L’évolution de l’app shell" },
      ],
    },
    gates: {
      heading: "Tenir la qualité d’ingénierie comme règle de mise en production.",
      where:
        "Ce site. Une version doit obtenir 95 ou plus à Lighthouse sur chaque page principale et zéro violation avec axe.",
      more: [
        { kind: "link", label: "Colophon", href: "/colophon", local: true },
        {
          kind: "link",
          label: "Architecture et technologie",
          href: "https://hypoth.ai/",
          moves: true,
        },
      ],
    },
    ask: {
      heading: "Construire une interface d’IA et contrôler ce qu’elle dira.",
      where: "Hypoth. J’ai construit seul deux produits d’IA et les ai menés jusqu’à la bêta.",
      more: [
        { kind: "link", label: "L’art des produits d’IA", href: "https://hypoth.ai/", moves: true },
      ],
    },
  },
  dock: {
    tablist: "Outils ouverts",
    minimize: "Réduire",
    expand: "Agrandir",
    closeTab: "Fermer {name}",
  },
  language: {
    tab: "Langue",
    control: "Langue",
    columns: {
      language: "Langue",
      number: "Nombre",
      percent: "Pourcentage",
      plural: "Pluriel",
      date: "Date",
      range: "Période",
      list: "Liste",
      compact: "Compact",
      currency: "Devise",
    },
    pluralSample: "{n} éléments",
    pluralOne: "{n} élément",
    pluralOther: "{n} éléments",
    listSample: ["Design", "code", "écriture"],
  },
  a11y: {
    tab: "Accessibilité",
    simulation: "Simulation",
    whatIDid: "Ce que j’ai fait",
    modes: {
      cvd: "Vision des couleurs",
      zoom: "Zoom 200 %",
      contrast: "Plus de contraste",
      kbd: "Clavier",
      sr: "Lecteur d’écran",
    },
    cvd: {
      protan: "Protanopie",
      deutan: "Deutéranopie",
      tritan: "Tritanopie",
      mono: "Achromatopsie",
      label: "Type de vision des couleurs",
    },
    narration: {
      cvd: "Voici la page avec les couleurs que vous choisissez, pour voir quels repères restent lisibles.",
      zoom: "La colonne de la page à deux fois sa taille, telle que la lit une personne qui zoome.",
      contrast:
        "La page dans le thème à contraste élevé, telle que la voit une personne qui a besoin d’une séparation plus forte.",
      kbd: "L’ordre dans lequel le clavier parcourt la page, numéroté. Rien ici n’exige une souris.",
      sr: "La page telle qu’un lecteur d’écran vous la donne : repères, titres, listes et liens, une étape à la fois.",
    },
    did: {
      cvd: "Aucun sens ne repose sur la seule couleur : chaque statut s’énonce en toutes lettres.",
      zoom: "La mise en page se réduit à une colonne, sans rien tronquer ni superposer.",
      contrast:
        "Chaque paire de textes dépasse 4,5:1 dans les trois thèmes ; le thème à contraste élevé dépasse 15:1.",
      kbd: "Chaque contrôle est atteignable dans un ordre logique, avec un anneau de focus visible.",
      sr: "Repères, titres et noms de liens sont de vrais éléments : la page se lit dans l’ordre.",
    },
    previous: "Précédent",
    next: "Suivant",
    stopOf: "Étape {n} sur {total}",
    caption: "Légende",
    nextHeading: "Titre suivant",
    nextLink: "Lien suivant",
    speak: "Lire à voix haute",
    noStops: "Rien à lire sur cette page.",
    focusStop: "Focus {n}",
    roles: {
      banner: "bannière",
      navigation: "navigation",
      main: "principal",
      contentinfo: "pied de page",
      heading: "titre de niveau {n}",
      list: "liste, {n} éléments",
      link: "lien",
      button: "bouton",
      text: "texte",
    },
  },
  inspect: {
    tab: "Inspecter",
    empty: "Sélectionnez un composant de la page pour voir de quoi il est fait.",
    file: "Fichier",
    props: "Props",
    size: "Taille",
    type: "Type",
    color: "Couleur",
    spacing: "Espacement",
    grid: "Afficher la grille",
    gridShown: "Grille affichée",
    gridHidden: "Grille masquée",
    none: "aucun",
    tagFor: "Inspecter {name}",
  },
  gates: {
    tab: "Contrôles",
    live: "Vérifications sur cette page",
    run: "Lancer les contrôles",
    running: "Vérification {n} sur {total}",
    idle: "Résultats en direct. Lancez-les pour suivre chaque vérification.",
    done: "{pass} sur {total} réussis en {time}",
    pass: "réussi",
    fail: "échec",
    pending: "en attente",
    checks: {
      cls: "Décalage de mise en page depuis le chargement",
      contrast: "Contraste de texte le plus faible",
      size: "Plus petit texte",
      headings: "Titres dans l’ordre",
      links: "Liens avec un nom",
      lang: "Langue déclarée",
    },
    thresholds: {
      cls: "0,000",
      contrast: "4,5:1 ou plus",
      size: "13 px ou plus",
      headings: "Un seul h1, aucun saut",
      links: "Tous les liens",
      lang: "Correspond à la page",
    },
    yes: "Oui",
    no: "Non",
    outOf: "{n} sur {total}",
    releaseRule:
      "Chaque mise en production doit obtenir au moins 95 sur Lighthouse (90 en performance pour les études de cas) et passer axe sans aucune violation.",
    latestOk: "Dernière exécution réussie",
    latestFail: "Dernière exécution non réussie",
    viewRun: "Voir l’exécution",
  },
  ask: {
    summaryOn: "Activé",
    summaryOff: "Désactivé",
  },
  status: {
    summaryGates: "{pass} sur {total} réussis",
  },
} satisfies typeof En.config;
