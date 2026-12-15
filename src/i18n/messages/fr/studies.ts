import type * as En from "../en/studies";

// Texte des études de cas en français. Même structure que l’anglais : mêmes clés, mêmes
// longueurs de listes, même ordre. Les écrans produit recréés restent en anglais.
export const studies = {
  internationalization: {
    title: "L’internationalisation chez Klaviyo",
    description:
      "Comment une initiative de design system a repéré un produit sur le point d’être livré cassé en allemand, et les réglages, formats et flux de traduction qui en sont nés.",
    role: "Stratégie de design, Design Lead, design en pratique, responsable d’équipe, porteur d’initiative d’entreprise (l’un des trois)",
    timelineLabel: "Décembre 2022 à octobre 2024",
    milestones: [
      "Lancement officiel et préparation du design system à l’i18n",
      "Choix du prestataire, frameworks, outils et recrutement",
      "Soutien transverse de l’ingénierie pour le lancement du français",
      "Cinq langues de plus : allemand, portugais, coréen, espagnol, italien",
      "Des clients qui localisent pour leurs propres clients",
    ],
    blocks: {
      overview: {
        heading: "Vue d’ensemble",
        body: [
          "Le travail est allé d’un premier audit, en décembre 2022, à sept langues disponibles en octobre 2024.",
          [
            "C’était une attente informelle d’",
            { term: "i18n" },
            " dans l’entreprise avant de devenir une initiative officielle au quatrième trimestre 2023. Par anticipation, l’équipe du design system avait déjà commencé à orienter le travail sur les composants vers la ",
            { term: "globalization" },
            ", pour que le produit ne parte pas de zéro le jour où l’initiative deviendrait officielle.",
          ],
          "Une fois l’initiative officielle, j’ai pris en charge la définition de ce que l’internationalisation signifierait pour l’équipe de design : quels modèles devaient changer, quelles règles n’existaient pas encore, et comment le travail de design serait évalué sur ce point à l’avenir.",
        ],
      },
      "pre-ipo-audit": {
        heading: "Audit avant l’IPO",
        body: [
          "Avant l’IPO, la direction voulait un état des lieux clair de l’avancement du produit. L’audit a été étendu à toutes les surfaces publiques, sur quatre fronts : la performance (scores Lighthouse), l’adoption du design system, l’internationalisation et l’accessibilité.",
          "Il a porté sur 175 pages de l’application. Les sites marketing et support n’ont été notés que sur l’accessibilité. Le tableau ci-dessous a la même forme que l’original, avec des pages et des valeurs inventées.",
          "J’ai publié les résultats sous forme de tableau de bord. L’internationalisation était l’un des quatre fronts, et l’audit a montré à quel point le produit supposait encore une seule langue et un seul pays.",
          [
            "La suite de cette étude présente ce qui en est sorti : les règles adoptées par l’équipe (fondées sur des normes réelles et publiées ; essayez les démos ci-dessous), et les réglages et le flux de ",
            { term: "translation" },
            " dont le produit avait besoin pour agir réellement selon une ",
            { term: "locale" },
            " choisie.",
          ],
        ],
        midFigure:
          "Un tableau d’audit recréé, avec dix pages inventées. Chaque ligne donne la part de composants du design system, le nombre de problèmes d’espacement de droite à gauche, si du texte était coupé en allemand, le nombre de problèmes d’accessibilité et un score de performance.",
      },
      kickoff: {
        heading: "Le premier audit",
        body: [
          "J’ai commencé par le produit seul. J’ai basculé l’interface en allemand par traduction automatique et testé l’expérience moi-même pour repérer où elle commençait à se casser.",
          "L’audit a fait remonter des problèmes tout de suite. Des boutons tronqués au milieu d’un mot. Des menus déroulants intégrés dans des phrases, qui se retrouvaient isolés quand la phrase changeait d’ordre. Des nombres qui gardaient le format américain, quelle que soit la langue.",
        ],
      },
      "text-expansion-demo": {
        intro: [
          "La première source de nouveaux bugs, de loin. L’allemand seul peut être plus long de 80 % ou plus que la chaîne anglaise d’origine. Une traduction tronquée n’est pas seulement laide : elle peut dire autre chose sans que personne ne le remarque.",
        ],
        staticCaption:
          "La paire de chaînes anglais/allemand s’affiche en pleine largeur, sans troncature, à côté du tableau des paliers d’expansion du W3C.",
      },
      "word-order-demo": {
        intro: [
          "Intégrer un contrôle interactif dans une phrase suppose que l’ordre des mots ne change jamais. Or il change constamment d’une langue à l’autre.",
        ],
        staticCaption:
          "La phrase anglaise avec son contrôle intégré s’affiche correctement ; le modèle corrigé figure juste en dessous.",
      },
      "formatting-demo": {
        intro: [
          [
            "Les nombres, les pourcentages et les devises ne se traduisent pas seulement : ils se reformatent selon la ",
            { term: "locale" },
            ". Ce tableau est en direct : il appelle l’API de formatage de votre propre navigateur, la même que celle du produit.",
          ],
        ],
        staticCaption:
          "Le tableau affiche des valeurs anglaises (en-US) déjà formatées pour le nombre, le pourcentage, la devise et la devise compacte.",
      },
      "flags-demo": {
        intro: [
          "Un drapeau représente un pays. Il n’a jamais représenté une langue de façon fiable, et confondre les deux pose de vrais problèmes.",
        ],
        staticCaption:
          "L’exemple avec drapeaux de pays et la liste de langues corrigée, en texte seul, s’affichent de façon statique.",
      },
      "design-work-intro": {
        heading: "Conceptions de la phase 1",
        navLabel: "Conceptions de la phase 1",
        body: [
          [
            "Les règles règlent les problèmes à l’intérieur de chaque composant. La première construction structurelle a été le modèle de ",
            { term: "locale" },
            " lui-même : où vit un réglage de langue et à qui il s’applique. Deux niveaux, une valeur par défaut de l’organisation et un réglage personnel qui la remplace, chacun avec un aperçu en direct avant tout enregistrement.",
          ],
        ],
      },
      "org-settings-segment": {
        title: "Réglages de l’organisation",
        steps: [
          {
            caption:
              "La langue de l’entreprise définit la valeur par défaut de chaque nouveau collègue qui rejoint ce compte.",
            narrationText:
              "La langue de l’entreprise définit la valeur par défaut de chaque nouveau collègue qui rejoint ce compte.",
          },
          {
            caption:
              "Passer au français change ce que voit par défaut chaque nouvelle inscription, pas seulement cet utilisateur.",
            narrationText:
              "Passer au français change ce que voit par défaut chaque nouvelle inscription, pas seulement cet utilisateur.",
          },
          {
            caption:
              "Le format de l’entreprise est distinct : il détermine comment chaque rapport affiche les nombres, les dates et les devises.",
            narrationText:
              "Le format de l’entreprise est distinct : il détermine comment chaque rapport affiche les nombres, les dates et les devises.",
          },
          {
            caption:
              "Avec la France, tous les rapports du compte passent aux conventions de format françaises.",
            narrationText:
              "Avec la France, tous les rapports du compte passent aux conventions de format françaises.",
          },
          {
            caption: "L’aperçu se met à jour aussitôt, avant que quiconque valide le changement.",
            narrationText:
              "L’aperçu se met à jour aussitôt, avant que quiconque valide le changement.",
          },
          {
            caption:
              "Encore une chose distincte : dans quelles langues le contenu peut-il être traduit ?",
            narrationText:
              "Encore une chose distincte : dans quelles langues le contenu peut-il être traduit ?",
          },
          {
            caption:
              "Le français et l’allemand sont sélectionnés ici ; ce sont les seules langues que le flux d’e-mails proposera plus loin dans cette étude.",
            narrationText:
              "Le français et l’allemand sont sélectionnés ici ; ce sont les seules langues que le flux d’e-mails proposera plus loin dans cette étude.",
          },
          {
            caption: "Enregistrer applique chaque changement à toute l’organisation.",
            narrationText: "Enregistrer applique chaque changement à toute l’organisation.",
          },
          {
            caption:
              "Enregistré. L’organisation est désormais en français par défaut, avec le format de la France.",
            narrationText:
              "Enregistré. L’organisation est désormais en français par défaut, avec le format de la France.",
          },
        ],
      },
      "personal-settings-segment": {
        title: "Réglages personnels",
        steps: [
          {
            caption:
              "Les réglages personnels remplacent la valeur par défaut de l’entreprise, mais seulement pour ce compte.",
            narrationText:
              "Les réglages personnels remplacent la valeur par défaut de l’entreprise, mais seulement pour ce compte.",
          },
          {
            caption:
              "Ce collègue préfère l’allemand. Personne d’autre dans l’équipe n’est concerné.",
            narrationText:
              "Ce collègue préfère l’allemand. Personne d’autre dans l’équipe n’est concerné.",
          },
          {
            caption:
              "Son format personnel suit la même logique : conventions allemandes pour la date, les nombres et la devise.",
            narrationText:
              "Son format personnel suit la même logique : conventions allemandes pour la date, les nombres et la devise.",
          },
          {
            caption:
              "L’aperçu reflète son choix personnel, indépendamment de la valeur par défaut de l’organisation définie à l’instant.",
            narrationText:
              "L’aperçu reflète son choix personnel, indépendamment de la valeur par défaut de l’organisation définie à l’instant.",
          },
          {
            caption:
              "Enregistré. Ce compte lit désormais l’allemand tandis que le reste de l’organisation reste en français par défaut.",
            narrationText:
              "Enregistré. Ce compte lit désormais l’allemand tandis que le reste de l’organisation reste en français par défaut.",
          },
        ],
      },
      "phase-1-impact": {
        heading: "Impact de la phase 1",
        navLabel: "Impact de la phase 1",
        body: [
          [
            "Le français a été livré en premier, seul, au deuxième trimestre 2024, première langue non anglaise jamais proposée par la plateforme. Il reposait directement sur le modèle ci-dessus : une valeur par défaut de l’organisation, des réglages personnels, et un formatage qui suivait la ",
            { term: "locale" },
            " plutôt que la chaîne d’origine.",
          ],
          "La réponse a été immédiate. Lors de sa conférence de résultats du deuxième trimestre 2024, Klaviyo a cité la France comme son pays à la croissance la plus rapide en nouvelles affaires ce trimestre-là, et relié cette tendance au lancement en français. Le même trimestre, l’offre SMS s’est étendue à d’autres pays.",
        ],
        calloutFigure: "65%",
        calloutText:
          "de croissance trimestrielle des nouvelles affaires en France, le trimestre où le produit en français a été livré.",
        calloutSource: "Conférence de résultats de Klaviyo, T2 2024",
      },
      "phase-2-designs": {
        heading: "Conceptions de la phase 2",
        navLabel: "Conceptions de la phase 2",
        body: [
          "Le français validé, le travail s’est étendu sur deux fronts. Cinq langues de plus, l’allemand, le portugais, le coréen, l’espagnol et l’italien, ont été déployées ensemble pour atteindre sept en octobre 2024.",
          [
            "Le problème de design le plus vaste était le second front : permettre aux clients de localiser leur propre contenu pour leurs propres publics, et pas seulement l’interface de l’application. Le cas le plus net est l’e-mail, où un marketeur rédige une campagne pour une liste multilingue et doit garder chaque ",
            { term: "translation" },
            " synchronisée avec la source au fil de ses changements. Le flux ci-dessous le parcourt, du choix des langues jusqu’à la détection d’une traduction périmée.",
          ],
        ],
      },
      "email-flow": {
        heading: "Flux de traduction d’e-mails",
      },
      impact: {
        heading: "Impact global",
        navLabel: "Impact global",
        body: [
          "L’internationalisation a été livrée comme une fondation, pas comme une fonctionnalité, et les résultats se sont cumulés à partir de là.",
          [
            "Le chiffre d’affaires hors Amériques est passé d’environ 31 % du total de Klaviyo avant son introduction en Bourse à 35 % en 2025. En novembre 2024, ",
            {
              href: "https://www.fool.com/earnings/call-transcripts/2024/11/07/klaviyo-kvyo-q3-2024-earnings-call-transcript/",
              text: "la directrice financière a décrit les langues locales",
            },
            " comme « un levier important pour amener plus d’entreprises sur notre plateforme ».",
          ],
          [
            "La France, l’Allemagne et l’Espagne ont chacune plus que doublé leurs nouvelles affaires d’une année sur l’autre au ",
            {
              href: "https://finance.yahoo.com/news/klaviyo-inc-kvyo-q1-2025-072159084.html",
              text: "premier trimestre 2025",
            },
            ". Ces résultats sont venus après mon départ et appartiennent à toute l’entreprise.",
          ],
          "Sept langues étaient disponibles en octobre 2024. Les équipes étaient nouvelles aussi : Design Systems, Content Design et Internationalisation ont toutes été bâties à partir de zéro sur cette période, avec le design system Ascent où vivent les règles ci-dessus.",
        ],
        calloutFigure: "~42%",
        calloutText:
          "de croissance annuelle du chiffre d’affaires international en 2025, plus rapide que l’ensemble de l’activité.",
        calloutSource: "Conférence de résultats de Klaviyo, T4 2025",
      },
    },
  },
  "app-shell": {
    title: "L’évolution de l’app shell chez Hi Marley",
    description:
      "Comment une plateforme d’assurance enfermée dans des accordéons a gagné un nouvel app shell, avec un rail de navigation repliable et une barre de détails repensée, sans bousculer les repères des utilisateurs en entreprise.",
    role: "Design Lead",
    timelineLabel: "T3 2026",
    milestones: [
      "Cadre de réglages et standardisation de la bibliothèque de composants",
      "Pages de liste",
      "Conception des fils de conversation",
      "App shell",
    ],
    blocks: {
      overview: {
        heading: "Vue d’ensemble",
        body: [
          "Le panneau à côté de chaque sinistre était un accordéon, et chaque nouvelle capacité prenait de la place aux détails du sinistre lui-même. J’ai repensé l’app shell pour qu’une seule plateforme puisse accueillir des agents IA, des workflows et des partenaires.",
          "L’argument en faveur du changement n’était pas visuel. L’ancien shell limitait la croissance possible du produit.",
          "J’ai conçu et spécifié le shell, construit un prototype codé de l’ensemble, et planifié son déploiement et sa mesure. Des équipes d’ingénierie distinctes l’ont construit.",
        ],
      },
      "context-strip": {
        staticDescription:
          "Une séquence en quatre étapes du T4 2025 au T3 2026 : réglages et standardisation de la bibliothèque de composants (deux bibliothèques héritées retirées au profit d’un seul design system), puis pages de liste, puis conception des fils de conversation, puis app shell, dans un ordre voulu allant des zones les moins utilisées de l’application vers les plus critiques, pour valider l’approche là où le risque était le plus faible avant de toucher au cœur.",
      },
      "state-early-2025": {
        heading: "L’état de Hi Marley début 2025",
        navLabel: "Début 2025",
        body: [
          "Début 2025, le produit était une plateforme de messagerie pour les sinistres : les gestionnaires y échangent par SMS avec les assurés, pour éviter des appels et améliorer l’expérience des assurés grâce à des réponses plus rapides.",
        ],
      },
      "shell-before": {
        caption: "Le shell début 2025, de vrais écrans d’un compte de démonstration interne.",
        staticDescription:
          "Cinq vrais écrans de l’app shell de Hi Marley tel qu’il était début 2025, parcourus avec des boutons Précédent/Suivant : la boîte de réception et l’onglet Détails ; l’onglet Détails en mode édition ; l’onglet Gérer, avec les participants et la visibilité du dossier ; la section Médias, avec un seul message vocal et sa transcription par IA ; et la fenêtre Créer un dossier, qui s’ouvre en dialogue au-dessus de tout le shell. Sur les cinq, le panneau de droite ne propose que deux onglets, Détails et Gérer, et tous les autres types d’information se disputent le même espace.",
      },
      problem: {
        heading: "Le problème : la limite de l’accordéon",
        body: [
          [
            "Le panneau de droite de la boîte de réception reposait sur un accordéon. Chaque nouvelle capacité voulue par la plateforme ",
            {
              em: "(assistants IA, intégrations partenaires, workflows, fonctionnalités entreprise)",
            },
            " exigeait une section d’accordéon de plus, et chaque ajout prenait de la hauteur aux données. Sur les petits écrans, les en-têtes pouvaient remplir le panneau et ne rien laisser aux données elles-mêmes, sans solution de repli.",
          ],
          "L’accordéon était le besoin principal, mais le shell avait aussi accumulé de la dette. L’espace réservé en haut et à gauche de chaque page était en grande partie inutilisé.",
        ],
        list: [
          "Environ 10 % de la page est consacré à la navigation à 1800 × 1169, une proportion qui augmente sur les écrans plus petits.",
          "La plupart des utilisateurs n’ont que 2 ou 3 options de navigation, ce qui laisse beaucoup d’espace inutilisé.",
          "Les appels à l’action (CTA) globaux côtoyaient ceux propres à un dossier.",
          "Le logo avait l’air cliquable mais ne faisait rien.",
          "Les icônes avaient fini par ne plus être cohérentes d’un endroit à l’autre de l’application.",
          "Les libellés n’auraient pas résisté à la traduction à mesure que le produit s’ouvrait au Canada.",
        ],
        subheading: "Problème secondaire",
        midFigure:
          "Un schéma de page avec la barre du haut et le rail de gauche grisés, montrant que la navigation occupait environ 10 % de la page, mesurée à 1800×1169.",
        sideFigure:
          "Une illustration annotée du panneau de droite avant : Détails et Gérer comme les deux onglets du shell, de vraies lignes de section (FNOL, Médias, Notes) empilées en dessous, et une bande grisée montrant l’espace réellement disponible quand une catégorie est ouverte : 62 %, pour 5 catégories. Un contrôle segmenté (JavaScript requis) permet de passer le nombre de catégories à 7, 8 ou 9, et la part disponible baisse à chaque fois : 40 %, 30 %, 19 %.",
      },
      "options-explored": {
        heading: "Options étudiées",
        navLabel: "Options étudiées",
        body: [],
      },
      "options-explored-figure": {
        staticDescription:
          "Trois options étudiées, chacune avec une description, une liste d’avantages, une liste d’inconvénients, une grille de cinq critères de réussite et un schéma. Accordéon défilant : avantages, familier, changement d’ingénierie minimal, toutes les catégories visibles ; inconvénients, déplier/replier décale le contenu, actions mêlées au contenu ; ne remplit que « toutes les catégories visibles ». Boutons de navigation verticaux : avantages, pleine hauteur du panneau, aucun décalage de mise en page, libellés clairs ; inconvénients, les libellés concurrencent le contenu quand les catégories se multiplient, pas d’endroit séparé pour les actions ; remplit « aucun décalage de mise en page », « toutes les catégories visibles » et « pleine hauteur du panneau ». Menu déroulant au niveau du titre : avantages, interface minimale, fonctionne avec n’importe quel nombre, un seul contrôle à apprendre ; inconvénients, masque la liste complète des catégories, pastilles invisibles tant qu’il n’est pas ouvert ; remplit « aucun décalage de mise en page », « actions séparées », « tient au-delà de 20 catégories » et « pleine hauteur du panneau ». Aucune des trois ne remplissait tous les critères.",
      },
      "design-handoff": {
        heading: "Transmission du design",
        navLabel: "Transmission du design",
        body: [
          "Il s’agissait d’une transmission complète : des équipes d’ingénierie distinctes ont construit l’essentiel du shell à partir d’une spécification écrite. Ce qui suit est cette spécification : structure, états et tokens exacts sur lesquels l’ingénierie s’est appuyée. L’accessibilité étant un point faible de l’application, des descriptions supplémentaires ont été fournies pour guider le code et garantir la conformité WCAG.",
        ],
      },
      "design-handoff-figure": {
        staticDescription:
          "Sept vraies exportations de la spécification du design system du shell, parcourues avec des boutons Précédent/Suivant. Structure du volet Détails : la structure des repères ARIA du volet, la région étiquetée, le titre en région live, la liste d’onglets verticale reliée aux panneaux masqués/visibles. Éléments du volet Détails : chaque mesure de l’en-tête et de la liste d’onglets rattachée à un design token, plus les états de base, survol et actif d’un élément de la liste d’onglets. Navigation avant et après : l’ancienne colonne de navigation à gauche à côté de la nouvelle barre latérale repliable, avec des repères numérotés correspondants jusqu’au menu du profil et à la superposition du Resource Center. Conteneurs de navigation : les largeurs replié et déplié de la barre latérale, ses trois zones verticales (haut, centre, bas) et le nom de classe de conteneur de chacune. Zone du haut : le logo, le bouton de création, l’élément de navigation et le groupe de navigation, chacun replié, déplié, au survol et actif, avec le balisage et les notes ARIA. Zone du centre : les six états du déclencheur de repli/dépli, plus le balisage du bouton. Zone du bas : l’interrupteur de son, le déclencheur d’aide et celui du profil utilisateur, chacun replié et déplié avec survol, plus le balisage de la navigation secondaire.",
      },
      solution: {
        heading: "La solution",
        body: [],
      },
      "shell-after": {
        caption:
          "Le nouveau shell, sur un vrai écran d’un compte de démonstration interne. Son déploiement auprès de tous les assureurs est prévu en janvier 2027.",
        staticDescription:
          "Un vrai écran du nouveau shell de Hi Marley : le rail de navigation de l’application, à gauche, replié en icônes, une boîte de réception et un fil de dossier au centre, et à droite une bande verticale d’icônes de sections à côté d’un seul panneau Détails pleine hauteur (Informations client, Détails du dossier et Détails du sinistre), avec de l’air et une zone d’actions communes en bas.",
      },
      risk: {
        heading: "Maîtriser le risque",
        body: [
          "Le plus difficile dans un changement de shell n’est pas le design ; c’est de le livrer à des utilisateurs en entreprise qui savent par cœur où tout se trouve. Les changements ont donc été classés selon la perturbation de la mémoire positionnelle : le coût cognitif de déplacer ce que la main d’un utilisateur connaît déjà.",
          "Les déplacements les plus risqués sont celui de Créer un dossier et celui des actions du dossier, parce que les gens cherchent les deux sans regarder.",
          "Pour suivre de près ces déplacements les plus risqués, des rapports Pendo et Datadog ont été mis en place avant la livraison, en comparant les analyses d’avant le changement aux attentes d’après, afin qu’une régression soit visible tout de suite plutôt qu’après les plaintes d’assez nombreux assureurs.",
        ],
      },
      "risk-tiers": {
        staticDescription:
          "Trois niveaux de risque, classés selon la perturbation de la mémoire positionnelle. Élevé : les déplacements que les utilisateurs ont dans les doigts (Créer un dossier et actions du dossier), traités avec soin et absorbés par une livraison réservée en interne. Moyen : des regroupements qui réunissent des zones sans déplacer leurs déclencheurs. Faible : des remplacements de composants qui gardent le même emplacement et le même parcours.",
      },
      outcome: {
        heading: "Résultat",
        body: [
          "La navigation passe d’environ 10 % de la page à 2,5 % une fois repliée. Le nouveau shell sera déployé auprès de tous les assureurs en janvier 2027, avec un interrupteur que les administrateurs de chaque assureur peuvent rebasculer.",
          "Le shell n’a jamais été un but en soi ; il se tenait entre la plateforme et son expansion : agents IA, workflows, partenaires du réseau. Aucun d’eux ne tenait dans un accordéon.",
          "Le niveau d’exigence pour le déploiement est volontairement défensif : aucune baisse de la vitesse ni de la réussite des tâches pour les utilisateurs existants pendant la transition.",
          "Ce niveau est un objectif, pas encore un résultat. Les données d’avant et d’après viendront du déploiement lui-même.",
          "La première étape a déjà des résultats. Un an après le lancement des nouveaux réglages, d’autres ingénieurs avaient construit les deux tiers des pages de réglages sur le même framework. Le passage de la boîte de réception à la nouvelle bibliothèque de composants a réduit le téléchargement au démarrage de l’application de 449 Ko à 335 Ko, compressés.",
          "La suppression des anciennes bibliothèques et de l’ancien code des réglages a retiré environ 250 Ko de code compressé, soit plus d’un dixième du code de l’application. Cela s’inscrivait dans une accélération plus large : le téléchargement au démarrage est passé de 4,0 Mo à 0,6 Mo entre mai 2025 et décembre 2026. Les changements de polices et de bibliothèques de composants en représentent environ 1,6 Mo, et le travail de l’ingénierie sur le temps de chargement l’essentiel du reste.",
          "Dans le test Lighthouse de l’équipe en juillet 2025, le contenu principal de la boîte de réception s’est chargé en 1,9 seconde, contre 5,4 auparavant. Ce gain vient du projet de l’ingénierie sur le temps de chargement, qui comprenait l’allègement de l’ancienne bibliothèque de composants.",
        ],
      },
    },
  },
} satisfies typeof En.studies;

export const glossary = {
  i18n: {
    label: "internationalisation (i18n)",
    definition:
      "Concevoir et construire un produit pour qu’il PUISSE être adapté à différentes langues et régions sans travail d’ingénierie supplémentaire. Le socle, pas la traduction elle-même.",
  },
  l10n: {
    label: "localisation (l10n)",
    definition:
      "Adapter un produit internationalisé à une locale précise : traduire le texte, ajuster les formats et respecter les conventions culturelles de ce marché.",
  },
  globalization: {
    label: "globalisation",
    definition:
      "La capacité plus large d’opérer à la fois dans plusieurs langues, devises et régions. L’internationalisation et la localisation en sont les deux moitiés.",
  },
  translation: {
    label: "traduction",
    definition:
      "Convertir un texte écrit d’une langue à une autre, avec le plus de précision possible.",
  },
  locale: {
    label: "locale",
    definition:
      "Une combinaison précise langue-plus-région (par ex. fr-CA est le français tel qu’on l’emploie au Canada). Langues et pays ne se correspondent pas un à un.",
  },
} satisfies typeof En.glossary;

export const study = {
  caseStudy: "Étude de cas",
  company: "Entreprise",
  role: "Rôle",
  timeline: "Chronologie",
  timelineLabel: "Chronologie du projet",
  timelineRange: "{from} à {to}",
  seeItBreak: "Voir ce qui casse",
  textExpansion: "Expansion du texte",
  wordOrder: "Ordre des mots",
  formatting: "Formatage",
  culturalElements: "Éléments culturels",
  needsScripting: "(la version interactive nécessite JavaScript.)",
  screensNote: "Les écrans produit de cette étude sont présentés en anglais.",
  player: {
    prev: "◁ Préc.",
    next: "Suiv. ▷",
    pause: "❚❚ Pause",
    play: "▷ Lancer la présentation",
    restart: "↻ Recommencer",
    stop: "◻ Arrêter",
    transcript: "Transcription",
    stepThrough: "Pas à pas",
    playing: "Lecture",
    paused: "En pause",
    complete: "Terminé",
    interactive: "Interactif",
    live: "{status} (étape {n} sur {total}) : {caption}",
  },
} satisfies typeof En.study;
