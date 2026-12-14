import type * as En from "../en/work-olllo-architecture-and-technology";

// Architecture & Technology in French. Machine translation of the English file of the same name.
export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages": "Architecture en solo : neuf apps, vingt packages",
  "p-1":
    "Un parcours du monorepo d’olllo : ce qui a été construit, ce qui a tenu, et ce que je reverrais avec quatre mois de recul.",
  "figure-1": {
    alt: "Carte du monorepo d’Olllo : neuf apps posées sur des packages partagés, en quatre familles.",
    description:
      "Le monorepo d’olllo d’un coup d’œil : neuf surfaces déployées (app, api, web, mobile, email, workflows, docs, storybook, studio) posées sur vingt packages partagés regroupés en quatre familles : fondations (typescript-config, next-config, database, design-system), domaines produit (ai, chatbot, email, payments, notifications), transverses (auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability) et opérationnels (analytics, seo, workflow-utils).",
  },
  opening: "Introduction",
  "p-2":
    "L’architecture pour une personne est un autre problème que l’architecture pour plusieurs. La réponse d’une équipe de dix est de concevoir pour les passages de relais, le parallélisme et la charge des relecteurs. La réponse d’une équipe d’une personne doit viser quelqu’un d’autre : le vous du futur, qui héritera de chaque décision dans trois mois sans se rappeler pourquoi.",
  "p-3":
    "Le monorepo d’olllo est la version de cette idée que j’ai livrée. Neuf apps, vingt packages, trente-huit fonctionnalités numérotées en quatre mois. Pour l’essentiel, je le reconstruirais de la même façon. Pour une partie, non. Cette étude de cas est la version honnête des deux.",
  "the-shape": "La forme",
  "p-4":
    "Le dépôt est un workspace Turborepo au-dessus de pnpm. La séparation entre apps et packages en est l’épine dorsale : les apps sont des surfaces déployées, les packages sont des bibliothèques que deux apps ou plus se partagent.",
  "p-5": "Les apps :",
  "list-1": [
    "<code>app</code> : le produit authentifié où vivent les utilisateurs, Next.js 16 sur l’App Router, 112 routes d’API",
    "<code>api</code> : la surface webhooks + crons + administration, déployée séparément de <code>app</code> (j’y reviens plus bas)",
    "<code>web</code> : le site marketing",
    "<code>mobile</code> : le client iOS/Android (Expo SDK 54)",
    "<code>email</code> : l’app de prévisualisation React Email",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code> : l’outillage interne",
    "<code>workflows</code> : les tâches de fond, déployées comme un service séparé",
  ],
  "p-6": "Les packages, regroupés selon ce qu’ils font :",
  "list-2": [
    "Fondations : <code>typescript-config</code>, <code>next-config</code>, <code>database</code> (Prisma), <code>design-system</code> (basé sur shadcn/ui, avec les réserves exposées dans <a1>La cohérence multiplateforme</a1>)",
    "Domaines produit : <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "Transverses : <code>auth</code> (Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code> (sortants, basés sur Svix), <code>observability</code> (Sentry + Logtail)",
    "Opérationnels : <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "C’est plus de surfaces qu’un produit solo habituel. La forme est voulue : chaque app est un déploiement séparé avec ses propres préoccupations, chaque package est une frontière que je savais vouloir remplacer ou faire monter en charge séparément.",
  "figure-2": {
    alt: "Grille montrant quels packages partagés utilise chacune des neuf apps.",
    description:
      "Une grille de dépendances : chaque ligne est un package (typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils), chaque colonne est une app (app, api, web, mobile, email, workflows, docs, story, studio). Les cases pleines montrent quelle app utilise quel package. Les barres du bas donnent le nombre de packages utilisés par app : app en utilise 18, api 14, web 8, mobile 9, email 4, workflows 7, docs 3, story 2, studio 1.",
  },
  "decisions-that-held-up": "Les décisions qui ont tenu",
  "p-8": "Quatre choix d’architecture que je défendrais dans un entretien hostile.",
  "splitting-apps-api-from-apps-app": "Séparer <code>apps/api</code> de <code>apps/app</code>",
  "p-9":
    "<code>apps/api</code> est un déploiement Next.js à part, sur son propre port (3002 en développement). Il ne sert que les webhooks entrants (authentification Clerk, paiements Stripe, e-mails Resend), les endpoints cron (keep-alive, séquences d’e-mails) et une API d’administration légère. Les routes destinées aux utilisateurs se trouvent dans <code>apps/app</code>, qui compte 112 routes d’API pour les fonctionnalités du produit.",
  "p-10":
    "Les raisons sont pratiques. Les webhooks demandent une vérification de signature et pas de session Clerk ; les routes du produit demandent exactement l’inverse. La protection BotID vit sur <code>api</code>, pas sur <code>app</code>. Un handler Stripe capricieux ne doit pas pouvoir faire tomber l’app des utilisateurs. La charge des webhooks est externe et arrive par à-coups ; celle du produit est régulière et authentifiée. Aucune de ces considérations n’est décisive à elle seule ; c’est leur combinaison qui a fait que la séparation valait la peine d’être maintenue.",
  "p-11":
    "Le coût, c’est une app Next.js de plus à déployer et un développement local un peu plus compliqué (la CLI Stripe redirige vers le port 3002, l’app tourne sur le port 3000). Le bénéfice, c’est que je n’ai jamais eu à me demander « ce middleware doit-il tourner sur le webhook ? » ou « et si ce cron affamait le produit ? ».",
  "figure-3": {
    alt: "Deux panneaux comparant l’app API et l’app principale, et les raisons de leur séparation.",
    description:
      "Deux panneaux empilés. En haut : apps/api sur le port 3002, sans session Clerk, avec protection BotID et vérification de signature ; les routes entrantes sont des webhooks (Stripe, Clerk, Resend, Knock, tous à signature vérifiée), des crons (keep-alive toutes les 5 min, séquences toutes les heures) et une surface d’administration légère. En bas : apps/app sur le port 3000, session Clerk obligatoire, surface produit authentifiée ; les routes entrantes sont (authenticated)/dashboard, /reflections, /accomplishments, plus /api/* (×112), toutes protégées par Clerk + RLS. Sous les deux : les packages partagés @repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications, plus Vercel Postgres. Quatre points mis en avant : (01) Posture d’authentification : signatures de webhooks et sessions Clerk sont des opposés exacts. (02) Rayon d’impact : un handler Stripe capricieux ne peut pas faire tomber le produit. (03) Profil de charge : les webhooks sont externes et par à-coups ; le produit est régulier et authentifié. (04) BotID : il vit sur api, pas sur app. Un seul endroit où l’imposer.",
    caption:
      "Les quatre raisons qui justifient de maintenir la séparation, côte à côte. La posture d’authentification et le profil de charge divergent nettement de part et d’autre de la frontière ; le rayon d’impact et l’application de BotID ne fonctionnent que parce que la frontière existe.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint": "Vercel AI Gateway comme point de passage unique",
  "p-12":
    "Chaque requête d’IA du système passe par Vercel AI Gateway. La configuration dans <code>packages/ai/lib/config/model-tiers.ts</code> déclare <code>enabled: true</code>, et aucune dérogation n’est possible. <a2>Le métier du produit d’IA</a2> traite la conception de l’IA en détail ; côté architecture, la passerelle est la décision qui a le plus de conséquences sur toute la surface d’IA.",
  "p-13":
    "Une seule surface d’observabilité. Une seule frontière de limitation de débit. Une seule couche de suivi des coûts. Un seul endroit où changer de fournisseur en dessous. Quand Anthropic sort un modèle plus rapide, l’échange est un changement de configuration. Quand je veux savoir ce que le système a dépensé en IA hier, la réponse tient sur un écran. Quand j’ajoute une fonctionnalité d’IA, rien du travail d’observabilité n’est à refaire.",
  "figure-4": {
    alt: "Schéma de six appelants passant par une seule passerelle d’IA vers les fournisseurs de modèles.",
    description:
      "Six appelants passent par une seule passerelle : réflexion multi-agent (apps/app, authentifié), peaufinage des réalisations (apps/app, chat), voix → extraction STAR (apps/app, pipeline), chatbot d’onboarding (apps/app, @repo/chatbot), résumés en tâche de fond (apps/workflows), personnalisation des séquences (apps/api, cron). Tous entrent dans le Vercel AI Gateway de @repo/ai, qui fournit l’observabilité (un panneau), la limitation de débit (une frontière), le suivi des coûts (une couche) et le changement de fournisseur (un changement de configuration). Trois fournisseurs derrière : Claude Haiku 3.5 (rapide/bon marché), Claude Sonnet 4.5 (palier par défaut), Claude Opus 4.5 (raisonnement approfondi).",
  },
  "single-postgres-single-prisma-schema": "Un seul Postgres + un seul schéma Prisma",
  "p-14":
    "La couche de données est une seule instance Vercel Postgres avec un seul schéma Prisma qui couvre tout : données utilisateur, consentement marketing, abonnements, réalisations, réflexions, objectifs, contacts, événements de notification. Pas de base marketing séparée, pas de base d’authentification séparée, pas de base d’analytics séparée.",
  "p-15":
    "La tentation de séparer était toujours là. Chaque domaine donne l’impression de mériter son propre schéma. Si je n’ai pas séparé, c’est que les données ont besoin de jointures. Le consentement marketing est lié au statut de facturation. La fin de l’onboarding est liée au rythme des réflexions. L’éligibilité aux notifications est liée à l’état des feature flags. Séparer la base aurait produit du travail de synchronisation sans vrai gain d’isolation : la même logique de JOIN, simplement étalée entre plusieurs services et sans doute implémentée sous la forme d’un bus d’événements maison que personne n’avait demandé.",
  "p-16":
    "Une équipe finirait par être à l’étroit dans ce choix par défaut. Un produit solo n’a jamais atteint la taille où les limites se voient.",
  "the-four-layer-component-hierarchy": "La hiérarchie de composants en quatre couches",
  "p-17": "Les composants vivent dans l’un de quatre endroits, inscrits dans la constitution :",
  "list-3": [
    "<code>packages/design-system/components/</code> : primitives d’interface, sans logique métier (base shadcn/ui + wrappers de formulaire)",
    "<code>apps/app/components/{domain}/</code> : utilisés par deux fonctionnalités ou plus",
    "<code>apps/app/app/(authenticated)/_components/</code> : shell de mise en page (barre latérale, en-tête, navigation)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code> : composants de route de fonctionnalité",
  ],
  "p-18":
    "L’arbre de décision tient sur une page de la constitution. Nouveau composant, une seule question : où vit-il ? La réponse est déterminée, pas négociée. Il existe un chemin de promotion quand un composant passe de la route de fonctionnalité au partage dans l’app, puis au design system.",
  "p-19":
    "Voici pourquoi cela a tenu : en solo, la tentation est de juger chaque composant digne d’entrer dans le design system parce qu’on l’a vu deux fois. La hiérarchie oblige à attendre le troisième usage, le moment où l’abstraction est vraiment sûre. La plupart des composants restent dans des dossiers <code>_components</code>, et c’est exactement là qu’ils doivent être.",
  "figure-5": {
    alt: "Schéma des quatre couches de composants, des primitives du design system aux composants de fonctionnalité.",
    description:
      "Quatre couches empilées de la hiérarchie de composants : couche 04, composants de route de fonctionnalité (assemblages uniques limités à une route, dans apps/app/app/(features)/.../components/) ; couche 03, composants du shell de mise en page (habillage de page, navigation, structures de route, dans apps/app/components/layout/) ; couche 02, composants partagés de l’app (primitives composées réutilisées d’une fonctionnalité à l’autre, dans apps/app/components/shared/) ; couche 01, primitives du design system (shadcn/ui, plus de 50 composants détenus dans le dépôt, dans packages/design-system/components/ui/).",
    caption:
      "Quatre couches, un arbre de décision. Nouveau composant ? Une seule question : où vit-il ? La réponse est déterminée, pas négociée.",
  },
  "decisions-id-reconsider": "Les décisions que je reverrais",
  "expo-for-mobile": "Expo pour le mobile",
  "p-20":
    "L’app mobile tourne sur Expo SDK 54. Je n’utiliserais pas Expo si je commençais aujourd’hui.",
  "p-21":
    "Le raisonnement vient de l’expérience directe. Depuis l’arrêt d’olllo, j’ai passé du temps en développement iOS purement natif, et maîtriser le build, déboguer entre le simulateur et un appareil physique, livrer des changements, tout cela est nettement mieux sans la couche de traduction. La promesse d’Expo est « écrivez du JavaScript, livrez sur deux plateformes ». La promesse est réelle. Le coût l’est aussi : quand quelque chose casse, le champ de la question « est-ce un bug JS, un bug du SDK Expo, un bug du bundler Metro, un problème de configuration iOS-Expo ou un vrai bug natif ? » est large. En natif, le champ est plus étroit, les outils sont plus affûtés, et le débogueur ne vous ment pas sur ce qui se trouve sur l’appareil.",
  "p-22":
    "Pour un produit solo qui vise réellement iOS et Android dès le premier jour, Expo reste défendable. Pour un produit solo dont iOS est la surface principale (et c’est ce qu’est devenu le mobile d’olllo une fois que les données d’usage ont montré où étaient vraiment les utilisateurs), j’écrirais du Swift.",
  "the-half-built-analytics-abstraction": "L’abstraction d’analytics construite à moitié",
  "p-23":
    "<code>packages/analytics</code> porte un nom qui promet l’interchangeabilité. Le code appelant importe <code>analytics</code> depuis <code>@repo/analytics</code> plutôt que depuis <code>posthog-js</code>, exactement ce qu’il faudrait si l’on devait un jour changer de fournisseur. La frontière se trouve au chemin d’import.",
  "p-24":
    "Les méthodes en dessous ne sont pas abstraites. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code> sont des noms de méthodes PostHog. Le package réexporte directement posthog-js sous un identifiant renommé. La variante côté serveur instancie <code>new PostHog(...)</code>, et le shim inactif utilisé en développement imite l’interface de PostHog.",
  "p-25":
    "Maintenant que je quitte PostHog (l’interface est plus difficile à utiliser que je ne m’y attendais, l’intégration Slack est superficielle, les vues que je veux sont plus faciles à construire moi-même), l’inachèvement se voit. Deux voies possibles :",
  "list-4": [
    "Construire la couche d’analytics maison en reprenant l’API des méthodes de PostHog. L’échange du package se limite à un fichier.",
    "Mettre à jour tout le code appelant vers une nouvelle API. La forme du package change aussi.",
  ],
  "p-26":
    "Les deux marchent. La leçon, c’est qu’une demi-abstraction est pire qu’une absence d’abstraction sur un point précis : elle vous fait croire que l’échange coûte moins cher qu’en réalité. Une frontière de package dont le nom promet l’interchangeabilité ressemble à une interface ; ce n’en est pas une tant que les méthodes en dessous ne sont pas enveloppées elles aussi.",
  "p-27":
    "Si c’était à refaire, j’irais soit jusqu’au bout (une interface capture/identify générique, avec PostHog enveloppé à l’intérieur), soit nulle part (le code appelant importe directement <code>posthog-js</code>, avec un coût de migration unique le jour où l’échange arrive enfin). La voie du milieu est celle qui coûte cher.",
  "bought-vs-built": "Acheté ou construit",
  "p-28": "Ce que j’ai acheté :",
  "list-5": [
    "Clerk (authentification, sessions, connexion via les réseaux sociaux, gestion des organisations, webhooks)",
    "Stripe (abonnements, facturation, portail client)",
    "Resend (e-mails transactionnels + marketing)",
    "Knock (routage des notifications multicanal, préférences utilisateur)",
    "Vercel (hébergement, runtime edge, AI Gateway)",
    "Anthropic via la passerelle (modèles Claude)",
    "Sentry (suivi des erreurs)",
    "Logtail (logs structurés)",
    "Upstash Redis (limitation de débit)",
    "Sanity (CMS des textes marketing)",
  ],
  "p-29": "Ce que j’ai construit :",
  "list-6": [
    "Le flux de réflexion multi-agent (voir <a3>Le métier du produit d’IA</a3>)",
    "Le chat de peaufinage des réalisations",
    "Le système de liste d’attente + invitations + accès gratuits à vie (voir <a4>Growth engineering</a4>)",
    "Le consentement aux e-mails marketing + désabonnement par jeton (voir <a5>Growth engineering</a5>)",
    "Le pipeline de saisie vocale (audio enregistré, transcrit, puis extrait sous forme d’entrée au format STAR)",
  ],
  "p-30":
    "Le partage est en gros le suivant : j’ai acheté toutes les briques standard et construit toutes les surfaces du produit. L’instinct était bon dans presque tous les cas. L’authentification, les paiements et l’envoi d’e-mails sont tous des briques standard. La conversation de réflexion, c’est le produit, et seule une construction sur mesure pouvait la faire fonctionner.",
  "p-31":
    "Avec le recul, deux choix de prestataires ont une autre allure que celle que je leur prêtais en les faisant.",
  "p-32":
    "PostHog contre une couche d’analytics maison. Le produit était plus difficile à utiliser et à intégrer que je ne m’y attendais, surtout pour la personnalisation des graphiques et les alertes Slack. J’ai commencé à construire dans l’app des analytics légers, taillés pour les indicateurs dont olllo avait vraiment besoin, et cela s’est révélé étonnamment peu coûteux. Il y a peut-être une complexité qui m’échappe et que PostHog gère gratuitement : outils de funnel, calculs de rétention par cohorte, relecture de sessions. La version maison restera-t-elle simple à mesure que j’ajoute des cas d’usage ? C’est la question ouverte.",
  "p-33":
    "Knock s’est révélé plus étroit que ce pour quoi je l’avais acheté. J’avais choisi Knock pour router des notifications multicanal entre e-mail, app et push, avec des préférences utilisateur et une API d’historique des envois. En pratique, je ne m’en suis servi que pour gérer des planifications. Garder un style d’e-mail cohérent dans tout olllo imposait de produire le rendu des templates dans mon propre package <code>@repo/email</code> et de les envoyer par Resend ; le vrai déroulé est donc : Knock déclenche un webhook planifié, <code>apps/api</code> écoute, le package e-mail fait le rendu, Resend envoie. La promesse de Knock comme expéditeur multicanal n’a pas survécu au besoin concret d’un design d’e-mail cohérent. Avec le recul, j’envisagerais de remplacer la dépendance à Knock par un cron et ma propre planification, puisque la valeur que j’en tirais était la planification, pas l’envoi multicanal.",
  "p-34":
    "Le reste de la stack achetée a été rentable sans réserve. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash et Sanity se sont tous comportés comme annoncé et m’ont fait gagner un temps de développement appréciable dès le premier jour.",
  "figure-6": {
    alt: "Tableau de ce qui a été acheté, de ce qui a été construit, et pourquoi.",
    description:
      "Trois sections. ACHETÉ · BRIQUE STANDARD (tout ce pour quoi je n’avais pas besoin d’être un artisan) : Clerk (authentification, sessions, organisations), Stripe (abonnements, facturation), Resend (envoi d’e-mails), Vercel (hébergement, edge, passerelle), Anthropic (Claude via la passerelle), Sentry (suivi des erreurs), Logtail (logs structurés), Upstash (Redis, limitation de débit), Sanity (CMS marketing), tous marqués « comme annoncé ». ACHETÉ · À REVOIR (les deux qui n’ont pas survécu au contact du design) : PostHog (analytics ; utilisabilité, expérience et effort loin de l’idéal), Knock (notifications multicanal ; périmètre utilisé plus étroit, planification seulement, que j’aurais pu construire). CONSTRUIT · PRODUIT (les cinq surfaces où une construction sur mesure était la seule voie) : flux de réflexion multi-agent (le cœur conversationnel), chat de peaufinage des réalisations (la surface d’édition), système de liste d’attente + invitations + accès à vie (déploiement maîtrisé), consentement marketing + désabonnement par jeton (conformité, premier jour), pipeline voix → extraction STAR (de l’enregistrement audio à l’entrée).",
  },
  "why-solo": "Pourquoi en solo",
  "p-35": "La réponse honnête à « pourquoi en solo » n’est pas « je préfère travailler seul ».",
  "p-36":
    "J’ai commencé olllo en binôme et, au bout d’un mois environ, l’autre personne n’était plus disponible. J’avais alors deux options : faire une pause et trouver un autre binôme, ou absorber le second poste et continuer. Les décisions d’architecture décrites plus haut découlent pour la plupart du choix de continuer.",
  "p-37":
    "Une version d’olllo construite à deux serait sans doute différente. Une partie de la discipline structurelle que je me suis imposée (la constitution, les contrôles de spec, la hiérarchie en quatre couches) existe parce qu’une équipe d’une personne ne peut pas compter sur la revue pour faire respecter le bon goût, et qu’il faut donc le codifier. Avec un deuxième ingénieur, une plus grande part de cette discipline aurait pu rester informelle. Avec un troisième ou un quatrième, davantage de frontières entre packages auraient suivi les responsabilités plutôt que le couplage.",
  "p-38":
    "L’architecture est ce qu’elle est en partie à cause de qui l’a construite. Cela mérite d’être dit tout haut, plutôt que de prétendre que la structure a toujours été le plan.",
  "what-id-take-into-another-product": "Ce que j’emporterais dans un autre produit",
  "p-39":
    "La séparation apps + packages, avec Turborepo comme colonne vertébrale et un workspace pnpm. Le choix par défaut universel pour tout produit plus complexe qu’une seule app Next.js.",
  "p-40":
    "L’isolation du déploiement des webhooks et des crons. Tout ce qui tourne au rythme de quelqu’un d’autre (Stripe, Clerk, Resend, cron) a sa place dans son propre déploiement, avec sa propre posture d’authentification. Le premier jour, cela ne vous paraîtra pas nécessaire. Au troisième mois, cela vous paraîtra évident.",
  "p-41":
    "La hiérarchie de composants en quatre couches, codifiée dans une constitution. Peu coûteuse à faire respecter, chère à rattraper après coup, transposable à une équipe sans modification.",
  "p-42":
    "Le pattern AI Gateway. Quel que soit le fournisseur choisi, faites tout passer par un seul point de passage, obtenez l’observabilité gratuitement, traitez les changements de modèle comme de la configuration plutôt que comme des refactorisations.",
  "p-43":
    "La base de données unique par défaut. Séparez quand vous avez une raison. Ne séparez pas parce que les domaines semblent différents.",
  "p-44":
    "Ce que je ne reprendrais pas : Expo, la couche d’analytics abstraite à moitié, et la façon dont j’ai intégré Knock sans vérifier que la promesse d’envoi multicanal survivrait à mes propres contraintes de design.",
  "the-meta-point": "Vu de plus haut",
  "p-45":
    "Le but de l’architecture, quand on construit seul avec l’IA, n’est pas d’avoir l’air d’un ingénieur senior. C’est de prendre des décisions dont les effets se cumulent, de tracer des frontières que le vous du futur reconnaîtra, et de se passer des abstractions flatteuses le premier jour et coûteuses le quatre-vingt-dixième.",
  "p-46":
    "L’essentiel de ce que j’ai construit avait la bonne forme. Les pièces que je changerais sont celles où j’ai tracé une ligne sans finir de la faire respecter. Un package nommé <code>@repo/analytics</code> qui expose la surface des méthodes de PostHog est malhonnête, d’une façon minime mais lourde de conséquences. Le vous du futur croira le nom du package et découvrira le coût au moment précis où l’échange devait être bon marché.",
  "p-47":
    "Le goût de l’architecture que je veux garder ne fait pas de sentiment là-dessus. Soit la frontière est l’interface, soit la frontière n’est qu’un dossier. Les deux conviennent. Ce qu’il faut éviter, c’est la frontière qui se fait passer pour une interface sans en être une.",
} satisfies typeof En.architectureAndTechnology;
