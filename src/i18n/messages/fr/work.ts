import type * as En from "../en/work";

// The Work section in French: index, studio page, olllo and Wren pages, entry titles and
// results. Machine translation of en/work.ts.
export const workSection = {
  entries: {
    "hi-marley": {
      title: "Hi Marley",
      result:
        "Reconstruire par étapes une plateforme de gestion des sinistres : explorer dans Figma, décider dans un prototype codé, finaliser les modèles éprouvés en code de production.",
    },
    klaviyo: {
      title: "Klaviyo",
      result:
        "Quatre ans à diriger le design pendant que l’organisation passait de 12 à 80 personnes : les systèmes, les revues et les pratiques d’équipe qui ont tenu la qualité, et les expériences et les langues qui ont fait avancer l’activité.",
    },
    hypoth: {
      title: "Hypoth",
      result:
        "Mon studio de produits d’IA. J’en ai mené deux jusqu’à la bêta, je les ai fermés tous les deux et j’ai publié ce que le premier m’a appris.",
    },
    olllo: {
      title: "olllo",
      result:
        "Une réflexion de carrière hebdomadaire. Trente personnes ont rejoint la liste d’attente, trois s’en servaient encore au bout d’un mois, et personne n’a payé.",
    },
    wren: {
      title: "Wren",
      result:
        "Des articles enregistrés, transformés en un épisode narré, chaque semaine ou à la demande.",
    },
    wayshell: {
      title: "Wayshell",
      result:
        "Une app Mac native qui rendait Claude Code lisible pour les product managers et les designers. Je l’ai construite jusqu’à un prototype fonctionnel, sans la publier.",
    },
    "olllo/the-honest-post-mortem": {
      title: "Le post-mortem sans fard",
      result:
        "J’ai livré un produit dont les gens confirmaient qu’il répondait à un vrai problème. Même sans la barrière du prix, presque aucun d’eux n’est venu s’en servir. Voici ce qui m’a échappé entre vouloir une chose et la faire.",
    },
    "olllo/culture-as-code": {
      title: "La culture comme code · Speckit et application des règles",
      result:
        "J’ai construit les garde-fous dont une équipe de 10 aurait besoin, pour une équipe de 1, parce que c’est quand on livre en solo que la discipline fait le plus vite boule de neige.",
    },
    "olllo/ai-product-craft": {
      title: "Le métier du produit d’IA",
      result:
        "Les fonctionnalités d’IA ne sont agréables que si le modèle, la latence, la fiabilité et l’UX sont conçus ensemble, et non empilés.",
    },
    "olllo/architecture-and-technology": {
      title: "Architecture et technologie",
      result:
        "Un Turborepo construit en solo, avec 38 fonctionnalités livrées sur le web, le mobile natif et la PWA, tient sur une poignée de décisions structurantes.",
    },
    "olllo/growth-engineering-experiments": {
      title: "Expériences de growth engineering",
      result:
        "J’ai construit la stack de croissance (liste d’attente, questionnaires, séquences d’e-mails, accès gratuits à vie) et même la cohorte gratuite n’est pas venue. Voici l’histoire de l’instrumentation.",
    },
    "olllo/design-system-across-web-and-native": {
      title: "Un design system pour le web et le natif",
      result:
        "Garder une PWA, une app web Next.js et une app native Expo visuellement cohérentes sans équipe de design est un problème de système, pas un problème de composants.",
    },
    internationalization: {
      title: "L’internationalisation chez Klaviyo",
      result:
        "Klaviyo est passé de l’anglais seul à sept langues en octobre 2024. Le français est sorti en premier, au deuxième trimestre 2024. Ce trimestre-là, la France a été le pays à la croissance la plus rapide en nouvelles affaires, en hausse de plus de 65 % par rapport au trimestre précédent, et le directeur financier a relié cette tendance au lancement en français.",
      why: "Klaviyo est entré en bourse en septembre 2023 avec un produit uniquement en anglais, alors qu’environ 31 % de son chiffre d’affaires était international.",
      part: "J’ai dirigé la stratégie de design, comme l’un des trois porteurs de l’initiative. J’ai mené l’audit de préparation, inscrit les règles de langue dans le design system, conçu les réglages de langue et supervisé le design du flux de traduction des e-mails. J’ai aussi spécifié le formatage des nombres que les ingénieurs ont construit.",
    },
    "ascent-design-system": {
      title: "Le design system Ascent",
      result:
        "En juillet 2023, au bout de deux ans, Ascent avait remplacé 81 % d’environ 2 700 composants de formulaire hérités chez Klaviyo. Il a manqué son objectif plus large : 90 % de tout le travail construit avec le système avant la fin de 2022.",
      why: "Des années de croissance avaient laissé une dette sur la technique, l’utilisabilité et la cohérence. On voyait qui avait conçu chaque partie de l’app.",
      part: "J’en ai été le product manager fondateur, le designer et l’architecte. J’ai recruté à partir de zéro les deux équipes qui le portaient et construit moi-même le site de documentation.",
    },
    "design-quality-at-scale": {
      title: "La qualité du design à grande échelle",
      result:
        "Au second semestre 2024, j’ai tranché en dernier ressort sur plus de 160 revues de design chez Klaviyo. Le produit, le design et l’ingénierie m’ont dit se sentir mieux soutenus. Personne n’a mesuré si le produit s’était amélioré.",
      why: "L’organisation de design est passée de 12 à 80 personnes. Les designs avaient commencé à refléter l’organigramme, ce qui laissait l’app avec des patterns incohérents.",
      part: "J’étais responsable de la qualité du design et j’ai reconstruit trois fois le processus de revue. Une personne de l’équipe, lead designer, faisait les revues avec moi, et la décision finale me revenait.",
    },
    "free-to-paid-experiments": {
      title: "Expériences du gratuit au payant",
      result:
        "Une expérience a relevé de 14 % la conversion à 7 jours du gratuit au payant pour les nouveaux comptes, de 3,95 % à 4,50 %. J’ai mis fin à l’autre au bout de deux semaines environ, parce qu’elle faisait baisser l’activation.",
      why: "Augmenter la conversion du gratuit au payant était une priorité majeure de l’équipe Performance Marketing de Klaviyo en 2024, et les expériences précédentes ne l’avaient pas fait bouger.",
      part: "J’étais le product manager et le designer. J’ai écrit les PRD, conçu chaque expérience et mené le travail avec une personne en stage d’ingénierie, dans la nouvelle équipe Web Experience, dont j’avais aidé à défendre la création.",
    },
    "people-systems": {
      title: "Des dispositifs RH pour une organisation de design en croissance",
      result:
        "L’engagement dans mon organisation chez Klaviyo est passé de 83 % en septembre 2023 à 92 % à l’automne 2024, soit 22 points au-dessus de la moyenne de l’entreprise. Cinq ou six personnes ont répondu à chaque question, alors j’y vois un signal et rien de plus.",
      why: "L’enquête de septembre 2023 avait signalé un problème d’équité dans les entretiens d’évaluation, et la grille de carrière avait des zones grises auxquelles designers et managers se heurtaient sans cesse.",
      part: "J’ai écrit la grille de carrière, les tableaux de suivi qui l’accompagnaient et les repères de promotion dont l’équipe de direction du design s’est servie pour calibrer.",
    },
    "fidelity-by-intent": {
      title: "La fidélité selon l’intention",
      result:
        "De nouveaux réglages, construits sur la structure d’un prototype codé, sont arrivés chez tous les clients de Hi Marley en novembre 2025. Un an plus tard, d’autres ingénieurs avaient construit les deux tiers des pages de réglages sur le même framework. La façon de travailler qui les a produits n’a pas encore de résultat mesuré.",
      why: "Avec des livraisons Figma statiques, les ingénieurs traduisaient des images et les parties prenantes réagissaient à des captures d’écran. Rien ne pouvait montrer un vrai parcours, avec ses données et ses états.",
      part: "J’ai défini le modèle, construit le prototype et écrit moi-même une part importante du front-end des réglages.",
    },
    "call-voicemail-cards": {
      title: "De la dispersion à une seule carte vocale partagée",
      result:
        "La carte d’appel que j’ai conçue et construite a été livrée chez Hi Marley en novembre 2026, et une deuxième équipe a commencé à utiliser le composant. Le premier assureur doit l’activer en décembre. Personne n’a encore mesuré son effet.",
      why: "Les gestionnaires de sinistres avaient besoin d’ouvrir un appel dans un dossier et d’en voir le résumé, la transcription et l’enregistrement. La conversation affichait déjà les contenus vocaux de quatre façons différentes.",
      part: "J’ai conçu la famille de cartes et construit le composant moi-même. La fonction d’appel, ses données et l’intégration téléphonique relèvent d’autres équipes.",
    },
    "app-shell": {
      title: "L’évolution de l’app shell chez Hi Marley",
      result: "Un app shell repensé, avec de la place pour ce que la plateforme fera ensuite.",
    },
  },

  groups: {
    "hi-marley": "Hi Marley",
    klaviyo: "Klaviyo",
    vertex: "Vertex",
    hypoth: "Studio",
  },

  labels: {
    breadcrumb: "Fil d’Ariane",
    figureDescription: "Description de la figure",
    viewFullSize: "Voir en taille réelle",
    transcript: "Transcription",
    firstPublished: "Première publication sur {place}, le {date}.",
    table: "Tableau : {caption}",
    code: "Exemple de code",
    recreated: "Recréé pour cette étude.",
    startHere: "Commencez ici",
    period: "{from} à {to}",
    screensNote: "Les images de cette page contiennent du texte en anglais.",
    allStudies: "Les {count} études de cas chez {company}",
    moreFrom: "Autres études chez {company}",
  },

  studio: {
    headline: "Un studio pour les questions qui ne me lâchaient pas.",
    intro: [
      "Hypoth était mon studio de produits d’IA, de juin 2025 à décembre 2026. Chaque produit mettait à l’épreuve une question écrite. J’en ai conçu et développé deux jusqu’à la bêta, je les ai fermés tous les deux et j’ai publié ce que le premier m’a appris.",
      "Les produits d’IA intéressants ne viendront pas de gens qui devinent ce que l’IA sait bien faire. Ils viendront de gens qui posent des questions précises et acceptent de se tromper en public.",
    ],
    experimentsHeading: "Expériences",
    experiments: {
      olllo: {
        code: "H-01",
        name: "olllo",
        question:
          "Une réflexion hebdomadaire peut-elle faire plus pour une carrière qu’un entretien annuel ?",
        status: "Fermé",
        note: "",
      },
      wren: {
        code: "H-02",
        name: "Wren",
        question:
          "La liste « à lire plus tard » que vous n’ouvrez jamais peut-elle devenir le podcast que vous finissez vraiment ?",
        status: "Fermé",
        note: "Je l’ai fermé parce que les comptes n’y étaient pas. Personne n’avait payé, chaque utilisateur gratuit coûtait de l’argent tous les mois, et je ne croyais pas que les gens accepteraient un prix qui couvre ce coût.",
      },
      wayshell: {
        code: "H-03",
        name: "Wayshell",
        question: "L’app la plus intimidante de votre Mac peut-elle devenir la plus utile ?",
        status: "Prototype, non publié",
        note: "Pendant que je le construisais, Claude Code devenait la surface unique pour les modifications, l’usage et le terminal que Wayshell voulait être. L’idée n’avait plus rien de distinctif, alors je me suis arrêté.",
      },
    },
    principlesHeading: "Principes",
    principles: [
      {
        title: "J’écrivais d’abord la question.",
        body: "Chaque expérience commençait par une phrase écrite, assez engagée pour être confrontée à un seuil défini. Si je n’arrivais pas à l’écrire, je ne construisais pas.",
      },
      {
        title: "Je livrais ciblé.",
        body: "Une hypothèse par produit. Des convictions fortes sur le public visé et sur ce que voulait dire réussir. Pas de plateforme, pas de suite.",
      },
      {
        title: "Je publiais le résultat.",
        body: "Que l’hypothèse tienne ou non, j’écrivais ce qui s’était passé. Le post-mortem sans fard faisait partie du travail, ce n’était pas une note de bas de page.",
      },
    ],
    modelHeading: "Comment ça marchait",
    model: [
      {
        title: "L’hypothèse d’abord, le code ensuite.",
        body: "La phrase figurait en haut du dépôt, au-dessus de tout le code.",
      },
      {
        title: "Petit, avec la discipline de dix personnes.",
        body: "Contrôles de spec. Contrôles de documentation. Contrôles de test. Un fichier de constitution appliqué à chaque changement.",
      },
      {
        title: "Une expérience limitée dans le temps, avec un seuil fixé d’avance.",
        body: "Chaque expérience recevait une durée et un seuil de réussite définis avant la première ligne de code. Au terme de cette durée, la question avait sa réponse : continuer ou fermer.",
      },
      {
        title: "Des post-mortems publics, pas des récits de pivot.",
        body: "Si l’hypothèse ne tenait pas, la page le disait, en détail, chiffres à l’appui.",
      },
    ],
  },

  olllo: {
    headline:
      "Une réflexion hebdomadaire peut-elle faire plus pour une carrière qu’un entretien annuel ?",
    intro: [
      "Pas sous la forme d’un produit auquel les gens revenaient. Trente personnes ont rejoint la liste d’attente. Sur les vingt à qui l’on demandait une carte bancaire, deux ont créé un compte et aucune n’a terminé la configuration. Sur les dix invitées sans paiement, neuf ont créé un compte, cinq ont terminé la configuration et trois s’en servaient encore un mois plus tard. Personne n’a payé.",
      "J’ai décidé d’arrêter en mars 2026, j’ai fermé olllo aux utilisateurs en mai et j’ai publié six études de cas sur ce que cette construction m’a appris.",
    ],
    didHeading: "Ce que faisait olllo",
    did: [
      {
        title: "Saisir le travail à chaud.",
        body: "Les gens consignaient réussites, leçons et notes brutes sur le moment. Il n’y avait pas de série quotidienne à briser.",
      },
      {
        title: "Demander cinq minutes le vendredi.",
        body: "Trois courtes questions, et la semaine était consignée. Le rituel était assez court pour être tenu.",
      },
      {
        title: "Restituer le temps long.",
        body: "Les vues trimestrielles et annuelles se composaient d’elles-mêmes à partir de ce que les gens écrivaient.",
      },
      {
        title: "Rester privé par défaut.",
        body: "Rien ne sortait d’olllo, sauf si la personne choisissait de l’envoyer.",
      },
    ],
    videoHeading: "olllo à l’usage",
    videoTitle: "Une visite guidée d’olllo",
    studiesHeading: "Six études de cas",
    studiesIntro:
      "Six regards sur la même construction. Chaque étude se lit seule. Peu de temps ? Lisez d’abord Le post-mortem sans fard.",
    screensHeading: "Dans l’app",
    screens: {
      "weekly-reflection":
        "Une réflexion hebdomadaire terminée dans olllo, avec les réussites liées à un objectif, les autres réussites et les difficultés.",
      "star-accomplishment":
        "olllo transforme un court échange sur un bug de connexion corrigé en un récit situation, tâche, action et résultat.",
      "career-goals":
        "olllo rédige un objectif de carrière à six mois, avec des signes de progrès et des critères de réussite.",
    },
    slidesHeading: "La campagne",
    slidesIntro:
      "Un échantillon des slides que j’ai publiées sur LinkedIn pendant que la liste d’attente était ouverte, pas dans leur ordre d’origine.",
    slides: {
      mission:
        "Notre mission : aider chaque professionnel à progresser avec clarté, confiance et soutien.",
      "big-growth": "Les grands progrès viennent de petits moments.",
      "42-percent":
        "Les personnes qui notent leurs objectifs par écrit déclarent un taux de réussite supérieur de 42 %.",
      "your-work":
        "Votre travail. Votre histoire. Vos données. olllo est conçu pour les salariés, pas pour leurs managers.",
      "quarter-ends": "Vous perdez vos moyens à l’heure de l’entretien ? olllo est fait pour vous.",
      "pop-quiz": "L’entretien annuel ne devrait pas ressembler à une interro surprise.",
      "tip-reflect-weekly":
        "Conseil : faites le point chaque semaine, pas chaque année. Prenez cinq minutes tous les vendredis pour réfléchir.",
      "good-manager": "Un bon manager vous aide à suivre vos progrès. Un excellent système aussi.",
      "employee-first-1": "Vos données. Votre histoire.",
      "employee-first-2":
        "olllo pense d’abord au salarié : votre progression vous suit tout au long de votre carrière.",
      "founder-1": "Pourquoi je construis olllo, avec une photo de Jason Grant.",
      "founder-2":
        "Je voyais sans cesse les réussites de mes collègues s’éparpiller entre les outils, les semaines se confondre et la saison des entretiens virer à la panique.",
      "founder-3":
        "Je voulais créer quelque chose qui ressemble à un manager qui vous soutient, sous la forme d’une habitude hebdomadaire.",
      "olllo-map-1": "olllo est une carte toute simple.",
      "olllo-map-2": "Origine : d’où vous êtes parti.",
      "olllo-map-3":
        "Écouter, apprendre, s’élever : comment vous progressez, semaine après semaine.",
      "olllo-map-4": "Arrivée : où vous allez.",
      "olllo-map-5":
        "Parce que le progrès, ce n’est pas un grand moment, ce sont les semaines entre deux.",
      "visible-goals-1": "Rendez vos objectifs visibles.",
      "visible-goals-2":
        "Avec olllo, vous saisissez l’objectif en quelques secondes, notez les progrès au fur et à mesure et faites le point chaque semaine.",
      "visible-goals-3":
        "Parce que les objectifs n’échouent pas par manque d’ambition. Ils échouent quand ils sont invisibles.",
      fades: "olllo vous aide à garder la trace de votre impact, avant qu’il ne s’efface.",
    },
  },

  wayshell: {
    headline: "L’app la plus intimidante de votre Mac peut-elle devenir la plus utile ?",
    intro: [
      "Je ne l’ai jamais su. J’ai construit Wayshell jusqu’à un prototype fonctionnel en juin 2026, et son plan de validation n’a jamais été mené.",
      "C’était une app Mac native qui rendait Claude Code lisible pour les product managers et les designers : un vrai terminal en dessous, un produit qu’on pouvait lire au-dessus. Elle faisait tourner Claude Code lui-même, avec leur propre compte Claude.",
      "Pendant que je le construisais, Claude Code devenait la surface unique pour les modifications, l’usage et le terminal que Wayshell voulait être. L’idée n’avait plus rien de distinctif, alors je me suis arrêté.",
    ],
    didHeading: "Ce qu’elle faisait",
    did: [
      {
        title: "En place en quelques minutes.",
        body: "Une app Mac signée à télécharger. Vous connectiez votre propre compte Claude et obteniez un premier résultat utile dans un projet d’exemple, sans rien d’autre à installer.",
      },
      {
        title: "Toujours orienté, toujours en sécurité.",
        body: "Elle montrait toujours le dossier et la branche où vous étiez, interceptait une commande destructrice avant son exécution, offrait une sortie qui marchait toujours et protégeait votre travail quand quelque chose échouait.",
      },
      {
        title: "Elle s’expliquait.",
        body: "Un panneau d’aide décrivait les commandes en mots simples. Les erreurs disaient ce qui s’était passé et quoi faire ensuite. Vous pouviez écrire à Claude comme à une personne et reprendre d’anciennes conversations.",
      },
      {
        title: "Elle montrait ce que faisait Claude.",
        body: "Ce sur quoi il travaillait à l’instant, une façon sûre de l’arrêter, un avant-après de chaque fichier modifié, si une action en attente était sans risque, et ce qu’il restait de votre usage.",
      },
    ],
    screensHeading: "L’app",
    screens: {
      workspace:
        "Wayshell ouvert sur son propre dépôt : l’arborescence des fichiers, un avant-après de CLAUDE.md depuis le début de la conversation, et le panneau d’aide qui décrit des commandes comme ls et cd en mots simples.",
    },
  },

  wren: {
    headline:
      "La liste « à lire plus tard » que vous n’ouvrez jamais peut-elle devenir le podcast que vous finissez vraiment ?",
    intro: [
      "Pour les personnes qui l’ont essayé, oui. Wren a tourné en bêta privée à partir d’avril 2026, avec 22 testeurs et au moins 98 épisodes, et je l’ai fermé en décembre.",
      "Il transformait les articles qu’une personne avait enregistrés en un épisode narré, chaque semaine ou à la demande. Des testeurs ont dit qu’il donnait l’impression d’avoir vidé la pile.",
      "Je l’ai fermé parce que les comptes n’y étaient pas. Personne n’avait payé, chaque utilisateur gratuit coûtait de l’argent tous les mois, et je ne croyais pas que les gens accepteraient un prix qui couvre ce coût.",
    ],
    didHeading: "Comment ça marchait",
    did: [
      {
        title: "Enregistrer.",
        body: "Les gens enregistraient tout ce qui méritait d’être lu, des essais aux newsletters, depuis la feuille de partage de l’iPhone, par e-mail ou avec une extension Chrome.",
      },
      {
        title: "Attendre.",
        body: "Wren transformait la liste en un script modelé sur ce qu’ils avaient enregistré, puis en faisait la narration.",
      },
      {
        title: "Écouter.",
        body: "L’épisode était prêt pour une promenade ou un trajet.",
      },
    ],
    tonesHeading: "Quatre tons, neuf voix",
    tones: [
      { title: "Default", body: "Équilibré, sur le ton de la conversation." },
      {
        title: "Casual & Witty",
        body: "Un ami au sourire en coin. Apartés pince-sans-rire, légère irrévérence.",
      },
      {
        title: "Direct & Sharp",
        body: "Des mots simples. Des phrases courtes. L’essentiel d’abord.",
      },
      { title: "Energetic", body: "Des verbes vifs et un rythme rapide. Jamais haletant." },
    ],
    voices:
      "Le ton changeait la façon dont le script était écrit. La voix changeait qui le lisait : Alloy, Ash, Coral, Echo, Fable, Nova, Onyx, Sage ou Shimmer. Les sujets sensibles gardaient un registre sobre, quel que soit le ton choisi.",
    pipelineHeading: "La fabrication d’un épisode",
    pipeline: [
      { title: "Trier", body: "Chaque article allait dans un thème." },
      {
        title: "Planifier",
        body: "Les articles devenaient des chapitres, chacun avec un budget de mots.",
      },
      { title: "Écrire", body: "Un chapitre à la fois, à partir de ses propres articles." },
      {
        title: "Assembler",
        body: "Les raccords étaient retravaillés et les faits répétés supprimés.",
      },
      {
        title: "Ouvrir",
        body: "L’introduction venait en dernier, pour pouvoir dire ce que l’épisode contenait vraiment.",
      },
      {
        title: "Vérifier",
        body: "Le script était passé au crible pour repérer les formules toutes faites de l’IA et les abréviations que la voix lirait mal.",
      },
      { title: "Narrer", body: "Un modèle vocal lisait le script terminé." },
    ],
    screensHeading: "L’app",
    screens: {
      "queue-empty":
        "La file d’attente vide de Wren, avec trois façons d’enregistrer : l’e-mail, la feuille de partage et Chrome.",
      player:
        "Le lecteur de Wren, avec deux épisodes dans les couleurs de leur thème. Les titres sont masqués.",
      tone: "Le réglage du ton, avec Casual & Witty sélectionné.",
      voice: "Le réglage de la voix, avec Nova sélectionnée parmi neuf voix.",
      "format-time": "Le réglage du format : un seul épisode d’une durée choisie, ou un par thème.",
    },
    dataHeading: "Ce que sont devenues les données",
    data: "Les services de Wren sont arrêtés. Chaque compte, chaque article enregistré et chaque épisode a été supprimé. Rien sur cette page ne collecte quoi que ce soit.",
  },
} satisfies typeof En.workSection;
