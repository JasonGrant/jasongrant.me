import type * as En from "../en/work-olllo-ai-product-craft";

// AI Product Craft in French. Machine translation of the English file of the same name.
export const aiProductCraft = {
  "ai-product-craft-when-the-user-is-in-the-moment":
    "Le métier du produit d’IA : quand l’utilisateur est dans l’instant",
  "p-1":
    "Comment les modèles ont été associés aux tâches, les agents cadrés sur des résultats, et comment la structure l’a emporté sur le prompting à chaque étape. Un parcours à travers la configuration des modèles en quatre paliers, une spec multi-agent qui en a remplacé une défaillante, et un banc d’évaluation qui tourne toutes les nuits.",
  opening: "Introduction",
  "p-2":
    "L’utilisateur est dans l’instant. Il tape une phrase sur une réunion qui vient de se terminer, donne une note à la semaine écoulée ou demande à l’assistant de l’aider à préparer un 1:1 qui commence dans quinze minutes. Chaque appel à l’IA devait tenir dans cet instant.",
  "p-3":
    "Trois choses ont désigné le modèle qui s’en chargeait : la vitesse, la justesse pour la tâche et le coût. Les deux premières expliquent pourquoi cette étude de cas commence par les budgets de latence et l’adéquation entre palier et tâche. La troisième a réellement compté dans chaque décision, jamais en premier. Le coût est la raison pour laquelle le système ne fait pas tout tourner sur Opus ; ce n’est pas la raison pour laquelle tel ou tel modèle a été choisi.",
  "p-4":
    "Choisissez le mauvais palier et l’utilisateur sent le décalage. Placez mal la frontière d’un agent et l’assistant répond à côté. Choisissez le mauvais périmètre et l’assistant parle de lui-même au lieu de parler de l’utilisateur. Voici l’étude de cas de mes choix, sur trois niveaux de décision : le palier, l’agent, et la ligne entre ce que le modèle a le droit de décider et ce que fait le code.",
  "the-constraint-that-picked-the-model": "La contrainte qui a choisi le modèle",
  "p-5":
    "La configuration des paliers de modèles se trouve dans <code>packages/ai/lib/config/model-tiers.ts</code>. Quatre paliers, chacun avec un modèle principal, un modèle de repli, un délai maximal, un nombre de réessais, une température, un plafond de tokens et un plafond de budget.",
  "p-6":
    "Lisez-la de gauche à droite et l’intention de conception est claire. Chaque palier s’organise autour d’un budget de latence (3, 5, 15, 30 secondes pour les quatre), parce que c’est ce que l’utilisateur ressent en premier. La température monte à mesure que la tâche devient plus générative. Les plafonds de tokens grandissent avec la longueur naturelle de la tâche. Le coût grandit avec la taille du modèle et avec le modèle principal retenu ; les plafonds de budget par requête existent pour qu’une boucle qui s’emballe ne puisse pas ruiner le système, pas comme le levier qui décide quel modèle tourne.",
  "p-7":
    "La détection des données personnelles tourne sur le palier micro, parce que l’utilisateur est au milieu d’une phrase et que le modèle ne peut pas se permettre de réfléchir deux secondes. Le chat de peaufinage se place au palier balanced, parce que l’assistant est en dialogue, que l’utilisateur lit les mots à mesure qu’ils arrivent et qu’une demi-seconde avant le premier fragment suffit. La conversation de réflexion tourne sur le palier advanced, parce que c’est l’usage le plus profond et le plus génératif du système et que, lorsqu’elle commence, l’utilisateur s’est déjà engagé dans l’instant.",
  "p-8":
    "Chaque palier a un modèle de repli chez un autre fournisseur. Chaque requête passe par Vercel AI Gateway, réglé sur <code>enabled: true</code> partout, sans dérogation possible. La passerelle fournit des logs unifiés, un suivi des coûts par requête et une limitation de débit. C’est la couche d’observabilité qui rend possible tout le reste de cette étude de cas. Si vous ne voyez pas ce que fait votre IA, vous ne pouvez pas l’améliorer.",
  "figure-1": {
    alt: "Schéma des quatre paliers de modèles, de micro à advanced, selon le temps qu’une personne accepte d’attendre.",
    description:
      "En haut, une frise de budget de latence va de 0 s (l’instant) à 30 s (engagé), avec des repères à 3 s, 5 s, 15 s et 30 s. En dessous, quatre paliers empilés. Palier 01 micro (budget de 3 s) : Gemini 2.0 Flash Lite en principal, Claude Haiku 3.5 en repli, t = 0,1, 512 tokens, budget de 0,005 $, 2 réessais, chargé de la détection des données personnelles pendant que l’utilisateur est au milieu d’une phrase. Palier 02 fast (5 s) : Claude Haiku 3.5 en principal, Gemini Flash Lite en repli, t = 0,2, 1 024 tokens, 0,010 $, 3 réessais, chargé des aides en cours de saisie (étiqueter, classer, router). Palier 03 balanced (15 s) : Claude Sonnet 4.5 en principal, Gemini 2.0 Flash en repli, t = 0,5, 4 096 tokens, 0,100 $, 3 réessais, chargé du chat de peaufinage (dialogue en streaming). Palier 04 advanced (30 s) : Claude Sonnet 4.5 en principal, Claude Opus 4.5 en repli, t = 0,7, 8 192 tokens, 0,500 $, 3 réessais, chargé de la conversation de réflexion (la plus profonde, la plus générative). Trois colonnes en bas : Vitesse (le budget de latence passe en premier), Justesse (la température monte à mesure que la tâche devient plus générative ; les plafonds de tokens grandissent avec la longueur naturelle), Coût (des plafonds de budget par requête pour qu’une boucle qui s’emballe ne puisse pas ruiner le système ; jamais le levier qui choisit le modèle).",
  },
  "where-single-agent-got-stuck": "Là où l’agent unique a calé",
  "p-9":
    "Pour la première version de la réflexion hebdomadaire, j’ai construit ce que construit tout produit d’IA : un agent unique avec un long message système bien rédigé, une liste de thèmes à couvrir et un plafond strict sur le nombre total de questions. Le prompt disait à l’agent comment avancer dans les thèmes, ce que chacun devait couvrir, quand résumer, quand conclure. Ça n’a pas marché.",
  "p-10":
    "Le diagnostic est dans <code>specs/012-reflection-multi-agent/spec.md</code>. Les données de production qui y sont consignées :",
  "quote-1": [
    "Le thème Objectifs a reçu 14 questions (cible : 2)",
    "Bien-être a reçu 4 questions (cible : 2)",
    "Engagement a reçu 3 questions (cible : 2)",
    "L’agent déclarait parfois avoir terminé alors que des thèmes restaient trop peu couverts",
  ],
  "p-11":
    "La cause première, écrite avec mes propres mots dans cette même spec, est toute la leçon de cette section :",
  "quote-2": [
    "Un seul LLM ne peut pas suivre de façon fiable un état réparti sur plusieurs thèmes ni imposer des limites strictes par le seul prompting. L’agent « oublie » les contraintes à mesure que la conversation avance.",
  ],
  "p-12":
    "Les prompts sont des vœux pieux. Plus la conversation s’allonge, plus le vœu s’étiole. Une réflexion qui aurait dû poser douze questions sur six thèmes en trois minutes en posait vingt et une, dont quatorze sur les objectifs, et abandonnait les utilisateurs à mi-chemin.",
  "figure-2": {
    alt: "Diagramme en barres d’une réflexion : le thème Objectifs a pris 14 questions et trois thèmes n’en ont eu aucune.",
    description:
      "Nombre de questions par thème dans une seule réflexion : Objectifs a reçu 14 questions pour une cible de 2 (LARGEMENT DÉPASSÉ), Bien-être en a reçu 4 (DÉPASSÉ), Engagement en a reçu 3 (DÉPASSÉ), Carrière, Performance et Réalisations en ont reçu 0 chacun (IGNORÉ). Trois encadrés de synthèse en dessous : CIBLE, 12 questions (2 pour chacun des six thèmes) ; RÉEL, 21 questions (trois thèmes seulement) ; PLAFOND STRICT, 15 au total (l’agent l’a ignoré). Cause première, tirée de la spec 012 : « Un seul LLM ne peut pas suivre de façon fiable un état réparti sur plusieurs thèmes ni imposer des limites strictes par le seul prompting. L’agent oublie les contraintes à mesure que la conversation avance. »",
  },
  "p-13":
    "L’erreur que je vois le plus souvent dans le travail sur les produits d’IA, c’est de répondre à ce genre d’échec par de meilleurs prompts. Des prompts plus longs. Des prompts plus malins. Cette erreur est aussi la mienne ; les premières itérations du prompt de réflexion sont encore dans l’historique git, chacune plus longue que la précédente, à essayer d’inscrire les contraintes avec plus d’insistance. Aucune n’a fait bouger les choses au-delà d’un certain point, parce que le modèle n’a jamais été le bon endroit où inscrire des contraintes strictes.",
  "the-orchestrator-specialist-pattern": "Le pattern orchestrateur-spécialistes",
  "p-14":
    "La solution était dans la structure, pas dans le prompt. La nouvelle architecture, livrée sous le nom de fonctionnalité 012, remplace l’agent monolithique par trois couches :",
  "list-1": [
    "Un agent d’orchestration qui contrôle le déroulé et fait respecter les limites par des vérifications d’état strictes dans le code, pas dans les prompts",
    "Des agents par thème (Engagement, Bien-être, Carrière, Performance, Réalisations) qui se concentrent chacun sur un seul domaine, pour 2 à 4 questions",
    "Une heuristique sur la longueur des réponses qui décide s’il faut continuer ou passer à la suite : continuer si la réponse de l’utilisateur fait moins de 20 mots, sinon passer à la suite après 2 questions",
  ],
  "p-15":
    "L’orchestrateur se charge de ce que le modèle ne savait pas faire de façon fiable : le suivi d’état. Engagement a-t-il atteint son minimum ? Un thème a-t-il dépassé son maximum ? Le nombre total de questions approche-t-il du plafond de 15 ? Ce sont désormais des vérifications dans le code, pas des demandes dans un prompt. L’orchestrateur passe la conversation à l’agent du thème suivant quand ses vérifications le lui disent.",
  "p-16":
    "Chaque agent de thème est ce qu’un engineering manager appellerait un expert : cadré sur un résultat précis, expert dans la façon de l’atteindre, aveugle à tout le reste. Engagement ne sait rien de Carrière. Carrière ne sait rien de Bien-être. L’orchestrateur est la seule pièce qui connaît l’ensemble. C’est cette séparation qui a permis à la conversation d’avancer.",
  "figure-3": {
    alt: "Schéma d’un agent d’orchestration qui répartit les questions entre des agents spécialisés, un par thème.",
    description:
      "En haut, un bloc Agent d’orchestration intitulé « Une machine à états, pas un prompt », avec quatre vérifications d’état : si le minimum est atteint pour le thème en cours, si le maximum est dépassé pour un thème, si le total approche du plafond de 15 questions, si la réponse de l’utilisateur > 20 mots. L’orchestrateur passe la conversation aux agents de thème et reçoit des signaux de fin. En dessous, cinq agents de thème alignés : Engagement (équipe et entreprise, min. 2 / max. 4), Bien-être (le ressenti vit ici, min. 2 / max. 4, PÉRIMÈTRE DU RESSENTI), Carrière (progrès vers les objectifs, min. 2 / max. 4), Performance (résultats, min. 2 / max. 4), Réalisations (ce qui a été livré, min. 2 / max. 4). En bas, deux cartes comparent les approches : V0 monolithe (un agent, un long prompt, un plafond strict exprimé en mots ; état, périmètre et déroulé tous inscrits comme des vœux que le modèle oublie) et V1 orchestrateur-spécialistes (chaque agent expert d’un seul thème, aveugle au reste ; l’orchestrateur est la seule pièce qui connaît l’ensemble).",
  },
  "p-17":
    "Le même pattern a refait surface dans la définition d’objectifs, dans le peaufinage des réalisations, partout où la tentation de départ était « un gros prompt qui fait tout ».",
  "what-the-model-wanted-to-talk-about": "Ce dont le modèle voulait parler",
  "p-18":
    "Ce que j’ai appris de plus utile sur le métier du produit d’IA, c’est que le modèle a des biais que le prompting seul ne peut pas supprimer.",
  "p-19":
    "Dans la réflexion à agent unique, même avec des prompts explicites demandant à l’agent de consacrer l’essentiel de ses questions au travail réel de l’utilisateur et à son impact, la conversation dérivait sans cesse vers le ressenti. <em>Que ressentez-vous à propos de votre semaine ? Qu’est-ce que cette réunion vous a fait ressentir ? Que ressentez-vous à ce sujet ?</em> Ce n’était pas ce que voulaient les utilisateurs, ce n’était pas ce que demandait le prompt, et le système le faisait quand même.",
  "p-20": "Dire au modèle d’arrêter n’a pas marché. J’ai essayé. Plusieurs fois.",
  "p-21":
    "La solution n’était pas un prompt plus tranchant. La solution, c’était le périmètre. L’agent Bien-être parle du ressenti ; c’est son travail. Les quatre autres agents n’en ont pas le droit. Performance interroge sur les résultats. Carrière interroge sur les progrès vers les objectifs déclarés. Engagement interroge sur le lien avec l’équipe et l’entreprise. Réalisations interroge sur ce qui a été livré. Aucun d’eux n’a la permission de demander « que ressentez-vous à ce sujet », parce que cette question vit dans le périmètre d’un autre agent et que l’orchestrateur passe la main quand le moment est venu.",
  "p-22":
    "La leçon qui se généralise : quand le modèle veut faire quelque chose que le produit ne veut pas, donnez au comportement indésirable son propre périmètre et contrôlez-en l’accès. Dire au modèle « ne fais pas X » est un vœu pieux. Construire le système pour que X soit structurellement impossible en dehors de l’agent qui gère X, c’est une loi.",
  "figure-4": {
    alt: "Comparaison : demander à un agent de se retenir, ou retirer les questions qu’il ne doit pas poser.",
    description:
      "Deux approches côte à côte. Approche A · Dire : un agent, à qui le prompt demande d’arrêter, avec quatre consignes barrées (« ne pose pas de questions sur le ressenti », « concentre-toi sur le travail et l’impact », « pas de “que ressentez-vous” », « reste sur les résultats, pas sur l’émotion ») ; résultat : « Que ressentez-vous à ce sujet ? » posé quand même, à chaque thème. Approche B · Cadrer : cinq agents, seul Bien-être possède le ressenti (Qu’avez-vous ressenti ?), les autres interrogent sur l’équipe, les objectifs, les résultats, ce qui a été livré ; résultat : du ressenti uniquement quand Bien-être est en scène, structurellement impossible ailleurs. La carte de la leçon, en dessous : VŒU, dire au modèle « ne fais pas X » → LOI, construire le système pour que X soit impossible en dehors de l’agent qui gère X.",
  },
  "the-reliability-layer": "La couche de fiabilité",
  "p-23":
    "Le banc d’évaluation se trouve dans <code>.github/workflows/ai-eval.yml</code>. Il tourne chaque nuit à 2 h UTC et à chaque PR qui touche à <code>packages/ai/**</code>, aux services d’IA du package de base de données ou au workflow d’évaluation lui-même. Le banc utilise un jeu de référence versionné, lance les évaluations avec <code>pnpm --filter @repo/ai test:evals</code> et cherche dans la sortie, avec grep, la chaîne exacte <code>REGRESSION DETECTED</code>. La moindre régression fait échouer le workflow et poste un commentaire sur la PR. Un échec de nuit m’alerte sur Slack.",
  "p-24":
    "Une régression précise que le banc ait attrapée, en trois mois de fonctionnement : aucune. Autant le dire honnêtement.",
  "p-25":
    "Je ne peux pas vous dire si c’est parce que mes changements de prompt n’ont jamais été assez mauvais pour en déclencher une, parce que le jeu de référence n’est pas assez large pour attraper la dérive subtile qui serait apparue à grande échelle, ou parce que la discipline d’avoir ce banc a façonné dès le départ ma manière de penser les changements de prompt. Les trois sont plausibles.",
  "p-26":
    "Ce que le banc a fait, c’est me permettre de livrer des changements de prompt avec plus de confiance, parce qu’il y avait une vérification exécutable entre moi et la production. Cette confiance valait la peine d’être construite, même si rien n’a jamais été signalé. À une échelle suffisante, une régression finira par arriver. Ce jour-là, l’écart entre avoir un système d’évaluation qui tourne déjà et devoir en construire un, c’est la différence entre une correction de cinq minutes et une de trois semaines.",
  "p-27":
    "Les autres pièces de la fiabilité sont plus petites mais méritent d’être citées. Vercel AI Gateway devant chaque requête, pour des logs unifiés, l’observabilité et un point de passage unique pour la limitation de débit. Upstash Redis pour limiter le débit au niveau des requêtes, au-delà de ce que gère la passerelle. Des politiques de réessai déclarées par palier, de deux à trois tentatives selon le palier. Des délais de streaming qui distinguent la durée totale de la requête, le temps jusqu’au premier fragment et les blocages d’un fragment à l’autre. Rien de tout cela n’est nouveau ; tout cela est l’infrastructure ennuyeuse qui fait d’une démo un produit.",
  "figure-5": {
    alt: "Schéma du banc d’évaluation nocturne, de ses deux déclencheurs à ses résultats.",
    description:
      "Deux déclencheurs alimentent le banc d’évaluation : un cron à 2:00 UTC chaque nuit (planifié, branche main) et un déclencheur de pull request (au push, filtre de chemins sur packages/ai/** et ai-eval.yml). Les deux lancent le runner, pnpm --filter @repo/ai test:evals (versionné), qui exécute une vérification de régression sur le jeu de référence en trois étapes : (1) les entrées sont des prompts figés et des formes attendues, (2) l’exécution fait de vrais appels aux modèles et produit des logs de passerelle, (3) la comparaison cherche « REGRESSION DETECTED » dans stdout avec grep ; le runner sort avec le code 1 à la moindre correspondance. Deux cartes de résultat : RÉUSSITE · 99 % des exécutions, c’est le silence (workflow au vert, pas de commentaire, pas d’alerte ; on livre en confiance avec une vérification exécutable avant la production) ; REGRESSION DETECTED déclenche deux canaux (commentaire automatique sur la PR, alerte Slack @here). Note de bas de page : 0 régression attrapée en trois mois ; soit les changements n’étaient pas assez mauvais, soit le jeu de référence n’est pas assez large, soit la discipline d’avoir ce banc a façonné ma manière de faire les changements. Les trois sont plausibles.",
  },
  "what-id-take-into-another-product": "Ce que j’emporterais dans un autre produit",
  "p-28":
    "L’abstraction par paliers. Choisir un modèle par tâche est la mauvaise unité de décision ; choisir un palier et lui affecter des tâches est la bonne. Le palier réunit le budget de latence, la philosophie de température, la politique de réessai et les plafonds de sécurité dans un seul objet, que le code en aval référence par son nom. Nouvelle fonctionnalité d’IA, nouvelle affectation à un palier, zéro nouvelle décision sur les délais ou les replis.",
  "p-29":
    "La séparation orchestrateur-spécialistes pour toute conversation qui doit traverser des phases structurées. Réflexion, définition d’objectifs, préparation d’entretien, tout ce qui a des phases. Le modèle n’est pas bon pour tenir un état sur de longs contextes. Le code, si. Laissez chacun faire ce qu’il fait bien.",
  "p-30":
    "Le banc d’évaluation, non négociable. Construire des fonctionnalités d’IA sans banc d’évaluation, c’est livrer un produit dont vous ne pouvez pas mesurer la qualité. Même un petit jeu de référence avec détection des régressions sur chaque PR suffit pour commencer ; la discipline de le lancer fait grandir le jeu avec le temps.",
  "p-31":
    "L’observabilité ennuyeuse. AI Gateway, logs de requêtes, suivi des coûts, limitation de débit. Dans un portfolio, rien de tout cela ne ressemble au métier du produit d’IA. C’est pourtant tout cela qui fait que le produit d’IA se comporte comme un produit et non comme une démo.",
  "the-meta-point": "Vu de plus haut",
  "p-32":
    "Le travail sur un produit d’IA a trois couches que l’on confond. Il y a la couche du modèle, où l’on choisit quel modèle, quelle température, quel budget. Il y a la couche d’orchestration, où l’on choisit ce que décide le modèle et ce que décide le code. Il y a la couche du périmètre, où l’on choisit ce dont chaque agent a le droit de parler.",
  "p-33":
    "L’erreur que j’ai faite au début, et que je vois souvent ailleurs, est de traiter les trois par le prompting. De meilleurs prompts, des prompts plus longs, des prompts plus malins. Rien de tout cela ne marche au-delà d’un certain point, parce que le modèle n’a jamais été le bon endroit où inscrire des contraintes strictes, définir des machines à états ou délimiter des domaines.",
  "p-34":
    "La bonne répartition du travail : le modèle décide du langage, le code décide du déroulé, le périmètre décide du domaine. Une fois ces trois couches séparées, les biais du modèle cessent d’être des problèmes et deviennent des caractéristiques dont votre conception tient compte.",
  "figure-6": {
    alt: "Schéma qui divise la fiabilité de l’IA en trois couches, chacune avec son propre outil.",
    description:
      "Un en-tête oppose L’ERREUR (traiter les trois par le prompting : meilleur, plus long, plus malin) à LA BONNE RÉPARTITION (trois couches, trois endroits, trois outils différents). En dessous, trois couches empilées. Couche 01, couche du modèle (décide du Langage) : quel modèle ? quelle température ? quel budget ? Faux : choisir à l’instinct, changer quand arrivent les plaintes sur la latence. Juste : le palier possède budget + température + réessais ; la tâche s’insère dans un palier selon la latence. Couche 02, couche d’orchestration (décide du Déroulé) : que décide le modèle, et que décide le code ? Faux : inscrire le déroulé dans un long prompt et espérer que l’agent s’en souvienne. Juste : des vérifications d’état dans le code, des passages de relais entre agents ciblés. Couche 03, couche du périmètre (décide du Domaine) : de quoi chaque agent a-t-il le droit de parler ? Faux : dire au modèle ce qu’il ne faut pas faire, encore et encore. Juste : rendre le comportement indésirable structurellement impossible en dehors de son périmètre. Un bandeau de synthèse en dessous : le MODÈLE décide du Langage · le CODE décide du Déroulé · le PÉRIMÈTRE décide du Domaine.",
  },
} satisfies typeof En.aiProductCraft;
