import type * as En from "../en/work-olllo-the-honest-post-mortem";

// The Honest Post-Mortem in French. Machine translation of the English file of the same name.
export const theHonestPostMortem = {
  "i-shipped-a-real-problem-and-nobody-showed-up":
    "J’ai livré un vrai problème et personne n’est venu",
  "p-1":
    "Le post-mortem d’olllo, un outil d’entretiens d’évaluation et de suivi des réalisations que j’ai construit en solo en quatre mois et arrêté en mars 2026.",
  "figure-1": {
    alt: "Courbe de la rétention de la cohorte A, en baisse semaine après semaine.",
    description:
      "Courbe de rétention de la cohorte A. La semaine zéro part de 90 %, tombe à 50 % dès la première semaine (une chute de 40 points annotée en corail), puis à 40 % la deuxième semaine, 30 % la troisième, avec une queue plate à 30 % (trois sur dix) jusqu’à la quatrième.",
  },
  opening: "Introduction",
  "p-2":
    "Les gens me disaient que c’était un vrai problème. À chaque conversation. Des entretiens d’évaluation qui semblaient arbitraires. Des 1:1 dont rien ne ressortait. La panique de 9 h du soir, quand on essaie de reconstituer six mois de travail la veille du jour où l’auto-évaluation doit être rendue.",
  "p-3":
    "J’ai construit olllo pour résoudre ça. Il fonctionne. Les gens qui l’ont essayé ont dit qu’il fonctionne. Même sans la barrière du prix, presque aucun d’eux n’est venu s’en servir régulièrement.",
  "p-4":
    "C’est le moment de l’étude de cas où j’étais censé avoir une réponse nette au pourquoi. Je n’en ai pas. Ce que j’ai, c’est une série de signaux que j’ai lus correctement, une autre à laquelle j’ai trouvé des excuses, et une décision prise en mars 2026 : arrêter de construire et commencer à écrire sur ce que j’avais appris.",
  "p-5":
    "Ce qui s’en rapproche le plus, c’est l’app de fitness ou de perte de poids. Les gens formulent clairement l’objectif. Ils vous diront, en pesant leurs mots, que la santé est importante. Ils s’inscriront. Ils ne viendront pas faire le travail, pas en nombre suffisant pour bâtir une entreprise. olllo vivait dans cette catégorie, et les signaux étaient là, dans les données, avant que je m’autorise à les lire.",
  "the-bet": "Le pari",
  "p-6":
    "L’hypothèse était simple. Si vous ne vous souvenez pas de votre travail, vous ne pouvez pas le défendre, et votre carrière avance moins vite que vos efforts ne le méritent. Le script que j’ai écrit pour la première vidéo YouTube l’expose clairement : il nomme le biais de récence, il cite Kahneman, il pose le problème comme une affaire de mémoire plutôt que de motivation. J’y croyais quand je l’ai écrit. J’y crois toujours.",
  "p-7":
    "Le pari côté utilisateurs : une saisie quotidienne avec peu de friction, renforcée par une réflexion hebdomadaire et des bilans trimestriels, s’accumulerait jusqu’à former un dossier qui rendrait les entretiens, les 1:1 et les discussions de rémunération nettement moins stressants.",
  "p-8":
    "Le pari côté business était plus étroit : qu’assez de gens ressentent ce problème assez vivement pour payer environ 8 $/mois en abonnement annuel (96 $/an avant la remise bêta) un outil qui remplacerait l’app de notes ou le Google Doc improvisé qu’ils géraient déjà mal.",
  "p-9":
    "Le premier pari voyait juste sur le problème et se trompait sur le comportement. La saisie quotidienne ne s’accumule que si l’on vient tous les jours, et la rétention de la cohorte A dit que, le plus souvent, on ne vient pas. Le second pari reposait sur le premier, et ils sont tombés ensemble.",
  "what-i-built": "Ce que j’ai construit",
  "p-10":
    "Quatre mois de travail en solo. Tous les détails d’architecture se trouvent dans <a1>Architecture en solo</a1> ; la version courte :",
  "list-1": [
    "Une app web Next.js 16 avec onboarding, réflexions, objectifs et suivi des réalisations",
    "Une app mobile React Native avec une saisie vocale qui transcrit l’audio et en extrait des entrées structurées au format STAR",
    "Une PWA pour la surface entre les deux",
    "Un flux de réflexion multi-agent qui utilise Claude Sonnet et Haiku avec des appels répartis par palier",
    "L’infrastructure dont la plupart des produits solo se passent : limitation de débit, feature flags, authentification des e-mails, gestion du consentement, boucles de parrainage, liste d’attente, accès gratuits à vie (toute l’histoire de la stack de croissance est dans <a2>Growth engineering</a2>)",
  ],
  "p-11":
    "38 branches de fonctionnalité numérotées livrées, chacune passée par un workflow speckit qui exigeait une spec, des clarifications, un plan, des tâches et une passe d’analyse avant l’implémentation. L’histoire de cette discipline se trouve dans <a3>La culture comme code</a3>.",
  "p-12": "Le produit marchait. Là-dessus, pas de débat.",
  "what-14-people-said-they-wanted": "Ce que 14 personnes ont dit vouloir",
  "p-13":
    "La liste d’attente comptait 30 personnes. Quatorze ont rempli le questionnaire, et leurs réponses se recoupaient si nettement que j’aurais dû y lire plus que je ne l’ai fait.",
  "p-14":
    "Le répondant type était un contributeur individuel senior dans une grande entreprise : des ingénieurs et des designers de niveau staff, plus un groupe de personnes en transition professionnelle. Les deux tiers avaient entendu parler d’olllo par LinkedIn ou par une recommandation directe ; presque personne n’était arrivé par une recherche ou par un canal de contenu que je n’avais pas alimenté moi-même.",
  "p-15":
    "Le problème qu’ils nommaient était réel et clairement formulé : les entretiens d’évaluation, les entretiens d’embauche et les mises à jour de CV, la planification de la semaine, et ce moment récurrent de syndrome de l’imposteur où l’on se demande « mais sur quoi est-ce que j’ai travaillé, au juste ? » Six répondants ont cité précisément les évaluations. Sept ont cité les entretiens d’embauche. Quel que soit le niveau de poste, le tableau restait le même.",
  "p-16":
    "Ce qu’ils disaient vouloir, c’était un historique propre de leurs réussites, dans lequel faire des recherches plus tard, un récit de carrière prêt pour une promotion, et des questions de réflexion hebdomadaires qui font ressortir des tendances. Le suivi des objectifs et la « saisie d’une réussite » en trente secondes étaient tous deux très bien notés. Sur les quatre scores d’intérêt par fonctionnalité, aucune ne dominait : les répondants voulaient l’ensemble, pas un morceau.",
  "p-17":
    "Ce qui les arrêterait, d’après eux : c’est la partie autour de laquelle tourne ce post-mortem. Les principaux freins, dans l’ordre : <em>trop d’effort pour tout saisir</em>, <em>je ne veux pas d’un outil de plus à entretenir</em>, <em>je ne sais pas trop quoi écrire</em>, <em>je ne penserais pas à revenir</em>. Des craintes sur la confidentialité, ici et là. <strong>Le prix ne figurait pas parmi les principaux freins. L’habitude et l’inertie, si.</strong> J’aurais dû l’entendre plus fort que je ne l’ai entendu.",
  "figure-2": {
    alt: "Diagramme en barres des sept freins cités dans le questionnaire.",
    description:
      "Diagramme en barres horizontales des sept freins du questionnaire, étiquetés HABITUDE, AUTRE ou PRIX. Trop d’effort pour tout saisir, 10 sur 14 (HABITUDE). Je ne veux pas d’un outil de plus à entretenir, 8 sur 14 (HABITUDE). Je ne sais pas trop quoi écrire, 7 sur 14 (HABITUDE). Je ne penserais pas à revenir, 7 sur 14 (HABITUDE). Craintes sur la confidentialité, 4 sur 14 (AUTRE). Pas sûr de faire confiance à l’IA, 3 sur 14 (AUTRE). Prix, 2 sur 14 (PRIX). Trois encadrés en dessous : les freins d’habitude occupent les quatre premières places sur quatre (aucun ne concerne le coût), le prix arrive dernier sur sept (retirer la barrière du prix n’a pas changé la forme de la courbe), et l’ensemble se lit comme une vitamine plutôt qu’un antidouleur : les gens ont formulé le problème, mais pas la volonté de faire le travail.",
  },
  "p-18":
    "Les réponses à la question de la baguette magique, paraphrasées : <em>« Identifier un parcours de carrière et me préparer à réussir. » « Me garder impliqué dans l’outil lui-même : trop souvent, ce sur quoi je veux travailler finit par s’essouffler. » « Me pousser à prendre l’habitude. » « M’aider à diriger mon énergie vers ce qui a le plus d’impact, pour moi, pas pour mon entreprise. »</em> Lus ensemble, ces souhaits décrivent un produit de coaching plus qu’un produit de suivi. olllo était un produit de suivi.",
  "p-19":
    "Le questionnaire donnait une lecture claire et utile. Les priorités de fonctionnalités étaient visibles. Le signal sur la volonté de s’investir l’était aussi, et il était plus mince que je ne me suis permis de le voir à l’époque.",
  "the-signals-i-saw-clearly": "Les signaux que j’ai vus clairement",
  "p-20": "Les chiffres, en mars 2026 :",
  "figure-3": {
    alt: "Funnel : 30 inscrits à la liste d’attente, 14 questionnaires, 11 comptes, 5 configurés, 3 actifs et aucun payant.",
    description:
      "Funnel des cohortes combinées en six étapes. Étape un, inscriptions à la liste d’attente : 30 sur 30 (haut de funnel). Étape deux, questionnaires remplis : 14 sur 30 (47 % conservés). Étape trois, compte créé : 11 sur 30 (37 % conservés). Étape quatre, onboarding terminé : 5 sur 30 (45 % conservés). Étape cinq, actifs à la quatrième semaine : 3 sur 30 (60 % conservés). Étape six, conversion payante : 0 sur 30 (0 % conservés). Trois encadrés en dessous découpent le funnel : haut de funnel, 30 à 14 (solide, venu d’un réseau personnel) ; activation, 11 à 5 (la moitié des comptes n’ont jamais atteint la valeur) ; habitude, 5 à 3 (sept sur dix avaient cessé leurs saisies à la quatrième semaine).",
  },
  "table-1": {
    caption: "Les signaux que j’ai vus clairement",
    header: ["Indicateur", "Valeur"],
    rows: [
      ["Inscriptions à la liste d’attente", "30"],
      ["Questionnaires remplis", "14 (47 %)"],
      [
        "Cohorte A, invitée (sans paiement, n = 10) : compte créé → onboarding terminé → actif à 1 mois",
        "9 / 5 / 3",
      ],
      [
        "Cohorte B, invitée (barrière Stripe, n = 20) : compte créé → onboarding terminé → actif à 1 mois",
        "2 / 0 / 0",
      ],
      ["Conversions payantes", "0"],
    ],
  },
  "figure-4": {
    alt: "Deux funnels côte à côte : la cohorte gratuite et celle à qui l’on demandait une carte bancaire.",
    description:
      "Funnels des cohortes côte à côte. Cohorte A (barrière du prix retirée, n = 10) à gauche : 10 invités, 9 comptes créés, 5 onboardings terminés, 3 actifs à un mois, 0 payant. Cohorte B (barrière Stripe, bêta à 48 $/an, n = 20) à droite : 20 invités, 2 comptes créés, 0 onboarding terminé, 0 actif à un mois, 0 payant. L’encadré du bas donne la lecture : 90 % de perte au champ de carte bancaire dans la cohorte B, 70 % de perte à la quatrième semaine dans la cohorte A. Le prix était l’échec visible. L’engagement était l’échec plus profond.",
  },
  "p-21":
    "La séparation en deux cohortes a servi d’expérience naturelle, et le funnel de la cohorte B (dix-huit utilisateurs sur vingt repartis au champ de carte bancaire, les deux qui ont saisi une carte n’ayant jamais terminé l’onboarding) est la réponse lisible à « les gens vont-ils payer pour ça ». <a4>Growth engineering</a4> détaille la conception des cohortes et l’instrumentation. La version utile à ce post-mortem : même sans la barrière du prix, la moitié de la cohorte A a terminé l’onboarding et trois personnes sur dix faisaient encore leur saisie chaque semaine un mois plus tard. Ce chiffre est un vrai signal d’adéquation du produit, sur un échantillon minuscule, et ce n’est pas un chiffre sur lequel un produit peut bâtir une entreprise.",
  "figure-5": {
    alt: "La carte tarifaire de la bêta, à côté de notes sur l’engagement qu’elle demandait.",
    description:
      "Composition en deux colonnes. À gauche, la carte tarifaire Starter de la bêta : « Tout ce qu’il vous faut pour suivre et faire grandir votre carrière. » 96 $/an barré, 48 $/an comme prix bêta. Essai gratuit de 60 jours, 50 % de réduction pendant 12 mois, 2 mois offerts avec l’abonnement annuel. Liste des fonctionnalités : réalisations illimitées, suivi des objectifs de carrière, réflexions hebdomadaires assistées par l’IA, génération de récits STAR, export de vos données à tout moment, support prioritaire par e-mail. En dessous, une pastille corail indique « 18 / 20 sont repartis ici. » CTA : Rejoindre la liste d’attente. À droite, trois panneaux empilés : « Ce que demandait l’engagement » (60 jours d’essai gratuit avant tout prélèvement, 50 % de réduction sur le prix public garantis pendant un an, deux mois offerts en plus sur l’annuel, résiliation à tout moment), « La lecture » en corail (le mur n’était pas le prix, c’était l’engagement) et « Barrière Stripe · Résultat » (2 cartes saisies, 0 onboarding terminé, 0 payant).",
  },
  "figure-6": {
    alt: "Courbes de la rétention des inscrits de chaque semaine.",
    description:
      "Courbe de rétention par cohorte hebdomadaire d’inscription. Cinq lignes suivent l’usage actif au fil des semaines : semaine 1 de la bêta (16 déc., 20 %), semaine 2 (23 déc., 18 %), semaine 3 (13 janv., 20 %), semaine 4 (27 janv., 20 %), semaine 5 (17 févr., 22 %). Les cinq lignes partent de 100 % à la semaine zéro, se séparent aux semaines un et deux quand les changements d’onboarding déplacent le chiffre de départ, puis convergent dans une bande ombrée « convergence » à la semaine trois. À la semaine quatre, les cinq cohortes se retrouvent toutes dans une fourchette serrée autour d’un plancher de 22 %.",
  },
  "p-22":
    "Lu sans détourner les yeux, ce funnel dit ceci : un haut de funnel solide grâce à un réseau personnel, un vrai mur à la barrière de la carte bancaire et, quand on retire la barrière, un engagement si mince que sept des dix personnes de la cohorte gratuite avaient cessé leurs saisies à la quatrième semaine. Zéro conversion payante, d’un côté comme de l’autre. Le prix était l’échec visible. L’habitude était l’échec plus profond.",
  "p-23":
    "Le signal qualitatif allait dans le même sens. Je l’ai consigné dans une note à moi-même : <em>« Les gens disent que garder la trace de leurs réalisations et préparer leurs 1:1 et leurs évaluations est un point de douleur, mais ils n’ont pas l’air prêts à s’y investir. »</em> Cette phrase est tout le post-mortem en miniature. Reconnaître sans investir, c’est la définition même d’une vitamine plutôt que d’un antidouleur : le schéma de l’app de sport, celui de l’app de perte de poids, celui de l’app de suivi nutritionnel. Les gens formulent l’objectif, s’inscrivent pour l’atteindre et ne viennent pas faire le travail avec constance. J’ai écrit cette phrase et j’ai continué à construire.",
  "the-signals-i-explained-away": "Les signaux auxquels j’ai trouvé des excuses",
  "p-24": "C’est la partie qui compte.",
  "p-25":
    "L’indicateur avec lequel je me rassurais sans cesse était le questionnaire lui-même. Quatorze personnes avaient répondu avec soin à quatorze questions ; ce n’étaient pas les réponses expédiées de gens vaguement intéressés. La profondeur et la précision avaient l’air d’un signal. L’erreur a été de traiter un problème bien formulé comme le voisin de la volonté de venir. Ce sont deux choses différentes, et le questionnaire me l’avait déjà dit. À la question <em>qu’est-ce qui vous empêcherait d’utiliser olllo régulièrement</em>, les premières réponses étaient des freins liés à l’habitude, pas au prix : trop d’effort, un outil de plus à entretenir, je ne penserais pas à revenir. Un outil qui réclame en plus une saisie quotidienne ne résout pas ces freins en étant gratuit ; il les aggrave.",
  "p-26":
    "Le schéma se voit dans l’historique git. Chaque fois que les chiffres étaient mous, j’ajoutais une fonctionnalité. La saisie vocale. La réflexion multi-agent. Des résumés plus intelligents. Des boucles de parrainage. Chacune se défendait prise isolément, et chacune était une façon de ne pas affronter le taux de base que le questionnaire avait déjà dessiné : les gens qui formulaient le plus clairement ce problème formulaient aussi, dans le même questionnaire, les raisons pour lesquelles ils ne viendraient pas le résoudre tous les jours.",
  "figure-7": {
    alt: "Chronologie de décembre 2025 à mars 2026 indiquant quand la décision aurait pu être prise.",
    description:
      "Chronologie horizontale de décembre 2025 à mars 2026, avec un diagramme en barres « Fonctionnalités livrées par semaine » au-dessus de l’axe et cinq repères numérotés en dessous. Repère 1 (S05, J’AURAIS PU TRANCHER, en corail) : signal de rétention lisible pour la première fois, onboarding de la cohorte A terminé, baisse de la deuxième semaine visible. Repère 2 (S09, J’AI CONTINUÉ À CONSTRUIRE) : saisie vocale livrée. Repère 3 (S12, J’AI CONTINUÉ À CONSTRUIRE) : réflexion multi-agent. Repère 4 (S14, J’AI CONTINUÉ À CONSTRUIRE) : boucles de parrainage. Repère 5 (S17, J’AI VRAIMENT TRANCHÉ) : arrêt, mars 2026. Une bande hachurée corail intitulée « L’ÉCART · 12 SEMAINES » s’étend du repère 1 au repère 5. Trois encadrés de synthèse en dessous : semaine 5 (le signal était lisible ici), 12 semaines (saisie vocale, réflexion multi-agent, boucles de parrainage, chacune défendable prise isolément) et semaine 17 (débrancher un produit auquel je crois encore, parce que le marché n’y croit pas).",
  },
  "p-27":
    "Il existe une version de ce produit qui aurait marché. Elle ne comprend probablement pas de saisie vocale. Elle comprend probablement une conversation que je n’ai pas eue assez souvent : <em>« Paieriez-vous X $ aujourd’hui, avant que je construise le moindre écran ? »</em> Cette conversation ne coûte rien, et elle m’aurait dit en quelques semaines ce que j’ai mis quatre mois et une expérience de cohortes à confirmer.",
  "what-id-do-differently": "Ce que je ferais autrement",
  "p-28":
    "Tester l’habitude avant l’outil. Une cohorte de dix personnes, avec un appel de quinze minutes par semaine, à qui l’on demande de consigner trois réalisations avant la fin de la première semaine avec une app de notes et rien d’autre. Si l’habitude ne prend pas chez dix personnes qui ont accepté un appel, elle ne prendra pas chez dix mille qui n’en accepteront jamais. C’est l’expérience qui ne coûte rien, qui prend deux semaines et qui vous dit si le reste vaut la peine d’être construit.",
  "p-29":
    "Prévendre avant de construire. Une landing page, un paiement Stripe, la promesse de rembourser si je ne livre pas dans les 60 jours. Si 30 personnes paient, il y a une demande. Si 3 personnes paient, je le sais avant d’écrire une ligne de code. J’avais toute l’infrastructure pour mener ce test et je l’ai mené trop tard.",
  "p-30":
    "Un ICP plus étroit. Pas « les travailleurs du savoir qui ont des entretiens d’évaluation ». C’est presque tout le monde. Plutôt quelque chose comme « les ingénieurs seniors, dans des entreprises où une promotion passe par un dossier formel, qui préparent activement un cycle dans les 90 prochains jours ». L’urgence est le filtre qui sépare l’antidouleur de la vitamine, et j’ai passé trop de temps à recruter des bêta-testeurs qui avaient le problème en principe plutôt que des gens qui l’avaient ce trimestre.",
  "p-31":
    "L’import plutôt que l’habitude. L’habitude de la saisie quotidienne est ce que le produit demande de plus lourd et ce qui tue le plus la conversion. Une version qui lirait les signaux existants de Slack, des e-mails et du calendrier et préremplirait le dossier supprimerait le démarrage à froid. L’habitude peut venir une fois que la valeur est évidente, pas avant.",
  "p-32":
    "Une expérience sur la volonté de payer, menée au premier mois, pas au quatrième. Ce qu’il y a de plus dur à oublier quand on construit en solo, c’est le coût irrécupérable d’un produit qui marche. Posez la question gênante du prix tant que le produit ne coûte pas cher à tuer.",
  "p-33":
    "Un seul événement d’activation à optimiser, pas un funnel. Pas « ils s’en sont servis la première semaine ». Quelque chose de plus net, comme « ils sont arrivés à un vrai 1:1 avec des notes générées par cet outil ». Tout le reste n’est qu’un indicateur indirect.",
  "p-34":
    "Mesurer d’abord avec des gens, ensuite avec l’instrumentation. Des appels de quinze minutes avec les dix ou vingt premiers utilisateurs vous en disent plus en une semaine qu’un système de séquences d’e-mails en trois mois. La stack de croissance aurait fini par révéler la minceur de la demande ; les appels l’auraient révélée dès la deuxième semaine. La version complète de cette leçon est dans <a5>Growth engineering</a5>.",
  "what-id-still-do-the-same": "Ce que je referais à l’identique",
  "p-35":
    "La façon de poser le problème. Le recadrage sur la mémoire et le rappel tient la route. Les trois scripts vidéo se lisent encore comme une réflexion produit affûtée, et je m’en servirais pour ouvrir n’importe quel futur pitch dans le développement de carrière.",
  "p-36":
    "Livrer en solo avec une discipline d’équipe. Speckit, le fichier de constitution, les contrôles avant fusion. Ils m’ont évité le piège classique du solo : un périmètre qui gonfle sans fin, déguisé en progrès. Détails dans <a6>La culture comme code</a6>.",
  "p-37":
    "Une stratégie de modèles par paliers, avec la latence comme premier critère. Haiku pour la classification rapide, Sonnet pour le raisonnement interactif, pas de palier unique pour enfoncer tous les clous. L’UX est restée réactive sur trente-huit fonctionnalités (et la facture mensuelle d’IA est restée raisonnable par effet de bord, mais ce n’est pas ce qui choisissait le modèle). Détails dans <a7>Le métier du produit d’IA</a7>.",
  "p-38":
    "Parier sur l’arrêt. La décision d’arrêter est l’arbitrage dont je suis le plus sûr. Débrancher un produit auquel je crois encore, parce que le marché n’y croit pas, est la compétence que je tiens le plus à voir ressortir de ce portfolio.",
  "what-im-taking-with-me": "Ce que j’emporte avec moi",
  "p-39":
    "Une base de code dont j’embaucherais l’auteur. Un ensemble de décisions produit que je peux défendre en détail. Une lecture plus fine de l’écart entre « problème intéressant » et « produit viable ».",
  "p-40":
    "Si vous lisez ceci comme un signal de recrutement : ce que je veux que vous remarquiez, ce n’est pas qu’olllo a été livré. C’est qu’il s’est arrêté.",
} satisfies typeof En.theHonestPostMortem;
