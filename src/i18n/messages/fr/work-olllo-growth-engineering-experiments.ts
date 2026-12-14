import type * as En from "../en/work-olllo-growth-engineering-experiments";

// Growth Engineering Experiments in French. Machine translation of the English file of the
// same name.
export const growthEngineeringExperiments = {
  "growth-infrastructure-cannot-manufacture-habit":
    "L’infrastructure de croissance ne peut pas fabriquer l’habitude",
  "p-1":
    "L’étude de cas de ce que j’ai appris en essayant. Quatre mois de growth engineering : liste d’attente, questionnaires, séquences d’e-mails, consentement et accès gratuits à vie. Ce que chaque pièce était censée faire, ce que chaque pièce a vraiment fait, et la leçon que j’emporterais dans le prochain produit.",
  opening: "Introduction",
  "p-2":
    "Voici la jumelle du post-mortem. <a1>Le post-mortem</a1> raconte l’histoire du comportement : les gens ont reconnu le problème, ont dit qu’il était réel et, même sans la barrière du prix, ne sont pas venus avec constance. Cette étude de cas est la partie où j’ai essayé de corriger cela avec de l’infrastructure, et où j’ai découvert que l’infrastructure n’est pas le levier.",
  "p-3":
    "Voilà la thèse en une phrase : l’infrastructure de croissance ne peut pas fabriquer l’habitude. Si l’habitude est là, l’infrastructure l’amplifie. Si l’habitude est mince, l’infrastructure mesure cette minceur avec une très grande précision. Les expériences de prix sont l’échec visible dans ce cadre. Le comportement est l’échec plus profond.",
  "p-4": "J’ai construit beaucoup d’infrastructure.",
  "the-shape-of-the-growth-stack": "La forme de la stack de croissance",
  "p-5": "Cinq couches, chacune avec un rôle.",
  "list-1": [
    "<strong>Haut de funnel</strong> : une liste d’attente sur le site marketing, alimentée par des posts LinkedIn, avec un court questionnaire pour qualifier l’intention. Admettre les utilisateurs par vagues.",
    "<strong>Activation</strong> : des conseils en séquence, des rappels d’onboarding et des relances sur les progrès, envoyés pour faire revenir les gens au deuxième, au troisième et au septième jour.",
    "<strong>Viralité</strong> : des codes de parrainage avec une prolongation pour les deux parties, échafaudés dans le parcours de facturation mais jamais déployés auprès des utilisateurs.",
    "<strong>Capital sympathie</strong> : des accès gratuits à vie pour les premiers utilisateurs restés impliqués malgré les défauts de jeunesse. La gratitude sous forme de droit d’accès.",
    "<strong>Conformité</strong> : un système de consentement aux e-mails marketing, avec désabonnement par jeton et préférences par thème, en place avant l’envoi du moindre e-mail marketing.",
  ],
  "p-6":
    "En dessous : un pipeline d’e-mails transactionnels (file → cron → envoi → télémétrie) partagé par les quatre couches visibles par l’utilisateur, avec les réserves sur la plateforme traitées dans <a2>Architecture en solo</a2>.",
  "p-7":
    "C’est plus de machinerie de croissance que n’en embarquent la plupart des produits avant leur lancement. La forme est voulue à certains endroits, prématurée à d’autres. Cette étude de cas fait le tri entre les deux.",
  "what-each-piece-was-actually-for": "À quoi servait vraiment chaque pièce",
  "p-8":
    "La version honnête des raisons pour lesquelles j’ai construit chaque couche. Rien de tout cela n’était du « growth hacking » générique. Chaque pièce avait une vraie raison, qui se tenait à l’époque.",
  "waitlist-survey": "Liste d’attente + questionnaire",
  "p-9":
    "Deux rôles à la fois : mettre le nom <em>olllo</em> sous les yeux des gens grâce au marketing sur LinkedIn, et contrôler le rythme auquel ils entraient dans la bêta. Je voulais admettre les utilisateurs par vagues, parce que s’il y avait un problème (un bug, une fonctionnalité trop légère, un accroc dans l’onboarding), je préférais le rencontrer avec vingt utilisateurs qu’avec deux cents. La liste d’attente était un mécanisme de sécurité autant qu’un mécanisme de marketing.",
  "p-10":
    "Le questionnaire de la liste d’attente a remplacé une première version sous Typeform. Le ramener dans l’app faisait arriver les réponses dans la même base que le reste des données utilisateur, et je pouvais donc mettre en rapport « ce que quelqu’un a dit dans le questionnaire » et « ce qu’il a vraiment fait une fois admis ».",
  "free-forever-grants": "Accès gratuits à vie",
  "p-11":
    "Pas une expérience de prix. Un remerciement aux premiers utilisateurs qui ont donné leur avis, ont aidé à mettre au jour des problèmes techniques inconnus et sont restés impliqués malgré les défauts de jeunesse. Le système d’accès à vie était une gratitude délibérée, codée sous la forme d’un droit d’accès qui survivrait même à l’arrêt du produit.",
  "drip-tips-onboarding-reminders": "Conseils en séquence + rappels d’onboarding",
  "p-12":
    "Célébrer et donner envie de continuer. Chaque conseil s’appuyait sur les progrès déjà faits par l’utilisateur, avec une raison de revenir et un rappel de ce qui rendait l’étape suivante importante. Pas de réengagement agressif, pas d’urgence fabriquée. Quelque chose de plus proche de ce que j’aurais écrit à la main si j’avais envoyé un e-mail à chaque bêta-testeur, un par un.",
  "marketing-email-consent": "Consentement aux e-mails marketing",
  "p-13":
    "La conformité dès le premier jour. Des liens de désabonnement par jeton signés en JWT, des préférences par thème, une piste d’audit des événements de consentement. J’ai construit tout cela avant l’envoi du moindre e-mail marketing, parce que je ne voulais jamais me retrouver à rattraper la conformité après le départ d’une campagne.",
  "what-the-data-actually-showed": "Ce que les données ont vraiment montré",
  "p-14": "L’infrastructure a marché. Les indicateurs, non.",
  "p-15":
    "Le haut de funnel s’est rempli comme le font d’habitude les listes d’attente portées par LinkedIn, au compte-gouttes :",
  "table-1": {
    caption: "Ce que les données ont vraiment montré : haut de funnel",
    header: ["Haut de funnel", "Nombre"],
    rows: [
      ["Inscriptions à la liste d’attente", "30"],
      ["Questionnaires remplis", "14"],
    ],
  },
  "p-16":
    "Sur les trente personnes de la liste d’attente, j’ai réparti les admissions en deux cohortes pour apprendre quelque chose sur la barrière du prix. Dix ont reçu un compte sans étape de paiement. Vingt sont passées par un abonnement Stripe qui exigeait d’emblée une carte bancaire, en échange de l’offre bêta : un essai gratuit de 60 jours puis 48 $/an (50 % de moins que le prix public de 96 $/an), avec deux mois offerts en plus sur l’abonnement annuel.",
  "table-2": {
    caption: "Ce que les données ont vraiment montré : activation",
    header: [
      "Activation",
      "Cohorte A, sans paiement (n = 10)",
      "Cohorte B, barrière Stripe (n = 20)",
    ],
    rows: [
      ["Compte créé", "9", "2"],
      ["Onboarding terminé", "5", "0"],
      ["Actif à 1 mois (4 saisies hebdomadaires ou plus)", "3", "0"],
      ["Conversion payante", "s.o.", "0"],
    ],
  },
  "p-17": "Deux lectures se superposent.",
  "p-18":
    "La barrière de la carte bancaire était un vrai mur. Dix-huit utilisateurs sur vingt n’ont jamais fini de créer leur compte, et les deux qui ont fini n’ont pas passé l’onboarding. L’offre était généreuse (essai gratuit de 60 jours, 48 $/an, soit 50 % de moins que le prix public, deux mois offerts en plus sur l’annuel), et cela n’a rien changé. Demander une carte bancaire à un utilisateur avant qu’il ait fait quoi que ce soit dans le produit, c’est lui demander de s’engager avant qu’il ait une raison de le faire.",
  "figure-1": {
    alt: "Funnel de la cohorte B : sur 20 personnes à qui l’on demandait une carte bancaire, 2 ont créé un compte et aucune n’a fini l’onboarding.",
    description:
      "Funnel de la cohorte B : 20 personnes invitées depuis la liste d’attente, avec un abonnement Stripe exigeant d’emblée une carte bancaire en échange de l’offre bêta (48 $/an, soit 50 % de moins que le prix public, essai gratuit de 60 jours, deux mois offerts en plus sur l’annuel). 2 sur 20 ont créé un compte, 18 ont abandonné au mur de la carte. 0 a terminé l’onboarding. 0 actif à un mois.",
  },
  "p-19":
    "La cohorte gratuite a fait remonter le signal plus profond. Une fois la friction du paiement retirée, le funnel se resserrait quand même : la moitié a décroché à l’onboarding, sept sur dix avaient cessé leurs saisies à la quatrième semaine. L’habitude de la saisie quotidienne n’a pas pris chez la plupart des membres de la cohorte qui formulait le plus clairement le problème, et c’est exactement ce que vivent les apps de fitness et de perte de poids : une population qui nomme correctement l’objectif et ne vient pas faire le travail avec constance. C’est le signal sur lequel s’appuie <a3>le post-mortem</a3>.",
  "figure-2": {
    alt: "Funnel de la cohorte A, 10 personnes invitées gratuitement : 9 comptes, 5 configurés, 3 actifs au bout d’un mois.",
    description:
      "Funnel de la cohorte A : 10 personnes invitées depuis la liste d’attente, sans carte demandée. 9 sur 10 ont créé un compte, 5 sur 10 ont terminé l’onboarding, 3 sur 10 étaient actives à un mois, avec quatre semaines de saisies répétées.",
    caption:
      "Cohorte A. Une fois la friction du paiement retirée, le funnel se resserrait quand même : 9 sur 10 ont créé un compte, 5 sur 10 ont terminé l’onboarding, 3 sur 10 faisaient encore leur saisie chaque semaine à la quatrième semaine. Même gratuitement, l’habitude n’a pas pris chez la plupart des membres de la cohorte qui nommait le plus clairement le problème.",
  },
  "p-20":
    "Couche par couche, le même schéma se retrouve partout où l’infrastructure était censée faire le gros du travail :",
  "figure-3": {
    alt: "Tableau de chaque couche de croissance, de son but et de ce qu’elle a fait.",
    description:
      "Un tableau récapitulatif par couche. Liste d’attente : les inscriptions sont arrivées, ont attendu, ont été admises par vagues, mais parmi les admis, presque aucun n’est devenu un utilisateur payant. Questionnaire : les réponses arrivaient dans la même base que les données utilisateur, mais « ce qu’ils ont dit » prédisait rarement « ce qu’ils ont fait ». Conseils en séquence : taux d’ouverture dans la normale, des clics, mais les ouvertures ne se transformaient pas en retours. Parrainages : codes générés, prolongations créditées aux deux parties, mais peu de codes ont été envoyés et moins encore utilisés. Accès à vie : droits d’accès gratuits à vie accordés et conservés, mais les bénéficiaires n’ont pas amené d’autres bénéficiaires.",
    caption:
      "Chaque couche a fonctionné. Chaque couche a aussi échoué à produire le résultat pour lequel elle avait été construite.",
  },
  "p-21":
    "L’instrumentation fait ressortir la conclusion nettement, et c’est ce qu’une bonne instrumentation est censée faire. La stack de croissance a fait son travail. Son travail était de mesurer, et la mesure n’était pas celle que je voulais.",
  "the-order-of-operations-was-wrong": "Les opérations étaient dans le mauvais ordre",
  "p-22":
    "La chronologie des livraisons est la partie de cette étude de cas que je changerais si c’était à refaire.",
  "p-23":
    "Les fonctionnalités ont été livrées à peu près dans cet ordre, sur la seconde moitié du projet :",
  "list-2": [
    "Fin janvier : parrainages échafaudés dans la fonctionnalité de facturation Stripe (jamais mis en service)",
    "Fin janvier : système de consentement aux e-mails marketing",
    "Début février : système de conseils en séquence + e-mails de rappel d’onboarding",
    "Fin mars : migration des accès gratuits à vie",
    "Fin mars : questionnaire de liste d’attente dans l’app, en remplacement du Typeform d’origine",
  ],
  "p-24":
    "Lisez cette liste en regard de ce que chaque pièce est censée faire, et l’inversion saute aux yeux. J’ai construit tôt l’échafaudage de la viralité (les parrainages) et la conformité (le consentement), puis l’activation (séquences, rappels), et livré le questionnaire de liste d’attente vers la fin : la pièce qui aurait dû venir en premier pour me dire s’il fallait construire le reste est arrivée en dernier.",
  "p-25":
    "L’ordre de livraison reflète ce qui était facile à construire à chaque moment, pas ce qui aurait validé la demande le plus vite. Les parrainages prolongeaient naturellement le travail sur la facturation Stripe, ils sont donc arrivés avec elle. La conformité était un projet propre et autonome. Les séquences demandaient du contenu et une infrastructure de planification, plus longs à mettre en place. Le questionnaire de liste d’attente est venu tard parce que la version Typeform était assez bonne pour repousser la migration.",
  "p-26":
    "Un ordre plus discipliné aurait commencé par l’activation. Si les nouveaux utilisateurs ne revenaient pas le deuxième jour, aucune des autres couches n’allait y changer quoi que ce soit.",
  "figure-4": {
    alt: "Deux chronologies : l’ordre dans lequel le travail de croissance a été livré, et celui dans lequel il aurait dû l’être.",
    description:
      "Deux chronologies empilées. « Ce que j’ai livré » : fin janv. viralité (parrainages, intégrés à Stripe), fin janv. conformité (consentement marketing, désabonnement JWT), début févr. activation (conseils en séquence + relances d’onboarding), fin mars capital sympathie (gratuit à vie pour les premiers utilisateurs), fin mars funnel (questionnaire de liste d’attente à la place de Typeform). « Ce que je livrerais la prochaine fois » : semaine 1 activation (séquences + rappels), semaine 2 haut de funnel (liste d’attente + questionnaire), semaine 4 conformité (avant tout envoi), semaine 6 viralité (une fois que la courbe décolle), semaine 8 capital sympathie (pour les premiers utilisateurs).",
    caption:
      "Ce qui a été livré, face à ce que je livrerais la prochaine fois. Le nouvel ordre place l’activation en premier ; la viralité ne mérite sa place qu’une fois que la courbe décolle sans aide.",
  },
  "what-i-would-do-differently": "Ce que je ferais autrement",
  "p-27":
    "La prochaine fois que je construirai un produit de ce genre, je n’investirai pas dans une infrastructure de passage à l’échelle avant d’avoir vérifié moi-même, sur le terrain, que le produit répond aux besoins des utilisateurs et que le premier public génère un bouche-à-oreille organique sans mon aide.",
  "p-28": "Concrètement, cela veut dire :",
  "list-3": [
    "Accompagner à la main les dix ou vingt premiers utilisateurs dans le produit, en les observant de près, un par un, avant de construire le moindre système de séquences",
    "Faire monter l’adoption semaine après semaine grâce à cette attention directe, jusqu’à ce que la courbe décolle sans que j’y touche",
    "Seulement ensuite, investir dans la machinerie de passage à l’échelle (séquences, listes d’attente, questionnaires, et viralité une fois que la courbe décolle) qui me permettrait de prendre du recul",
  ],
  "p-29":
    "L’infrastructure de croissance est un multiplicateur. Appliquée à une demande nulle, elle produit une croissance nulle ; appliquée à un vrai signal, elle fait boule de neige. Mon erreur a été de me jeter sur le multiplicateur avant que le signal soit là.",
  "p-30":
    "La version la plus nette de cette leçon, celle que je donnerais à un autre fondateur qui me le demanderait : <strong>mesurer d’abord avec des gens, ensuite avec l’instrumentation.</strong> Des appels de quinze minutes avec la première cohorte vous en disent plus en une semaine qu’un système de séquences d’e-mails en trois mois. L’instrumentation a sa place, mais pas avant les appels.",
  "what-i-would-defend": "Ce que je défendrais",
  "p-31": "Le réflexe de la conformité d’abord.",
  "p-32":
    "La plupart des produits construisent le système marketing, lancent une campagne, puis greffent une gestion du consentement quand l’obligation légale se rappelle à eux ou quand un utilisateur se plaint. J’ai construit le système de consentement avant le système de campagnes, avec désabonnement par jeton et préférences par thème en place dès le tout premier e-mail marketing que j’ai envoyé. La piste d’audit des événements de consentement me permettait de prouver, pour n’importe quel abonné, quand il avait donné son accord et pour quoi.",
  "p-33":
    "Ce travail était invisible pour les utilisateurs (exactement ce que doit être un travail de conformité) et m’aurait évité un problème difficile si olllo avait un jour atteint une taille où les demandes d’exercice de droits commencent à arriver. Il était aussi peu coûteux à faire d’emblée et cher à rattraper après coup. Ce réflexe de construire la conformité avant d’en avoir besoin, je l’emporterais dans chaque produit à venir.",
  "figure-5": {
    alt: "Trois éléments de consentement et de conformité en place dès le premier jour.",
    description:
      "Trois éléments, en place dès le premier jour. Des liens de désabonnement signés en JWT, avec dans l’URL un jeton par destinataire et par thème : un clic, une révocation vérifiable, ni connexion ni identifiant en clair. La préférence marketing fait de chaque thème un élément à part entière, si bien qu’un utilisateur peut accepter les conseils produit et refuser les newsletters dans la même ligne. L’événement de consentement marketing enregistre chaque changement sous forme d’événement immuable, en ajout seul, horodaté et attribué.",
    caption:
      "Les trois briques de conformité en place avant l’envoi du premier e-mail marketing. Chacune était peu coûteuse à construire dès le premier jour et chère à rattraper plus tard.",
  },
  "the-honest-takeaway": "La leçon, sans fard",
  "p-34":
    "L’infrastructure de croissance mesure et amplifie. Elle ne crée pas l’habitude sous-jacente. La tentation, quand on construit en solo, est de confondre le fait de construire une machinerie de croissance et le fait de croître, parce que la machinerie est concrète et visible alors que l’habitude sous-jacente est abstraite et inconfortable.",
  "figure-6": {
    alt: "Deux équations : la croissance est le signal multiplié par l’infrastructure, et un signal nul donne zéro.",
    description:
      "Deux équations côte à côte. À gauche, « ce que j’avais » : signal (nul, 0) × infrastructure (5) = croissance (nulle, 0), avec la légende « demande mince × cinq couches d’infrastructure = signal mince, instrumenté avec précision. » À droite, « à quoi sert l’infrastructure » : signal (4) × infrastructure (5) = croissance (20), avec la légende « vraie demande × les cinq mêmes couches = effet boule de neige. Les séquences font revenir les gens. Les parrainages en touchent de nouveaux. Le capital sympathie les retient. » En dessous : « Mesurer d’abord avec des gens, ensuite avec l’instrumentation. »",
    caption:
      "Croissance = signal × infrastructure. Multipliez cinq couches par zéro et vous obtenez toujours zéro, instrumenté avec précision.",
  },
  "p-35":
    "J’ai ressenti cette tentation. Chaque e-mail de séquence que je livrais avait un air de progrès. Chaque mécanique de parrainage avait un air de traction. Chaque réponse au questionnaire avait un air de signal. Rien de tout cela n’était faux, et rien de tout cela n’était le goulot d’étranglement.",
  "p-36":
    "Le goulot était en amont. Le post-mortem traite de ce qu’il y avait en amont et de ce que cela m’a appris. Cette étude de cas est l’instrumentation qui a fait ressortir la conclusion. Sans la stack de croissance, j’aurais mis plus de temps à lire correctement le signal de la demande. Avec elle, la lecture était sans ambiguïté, et la décision d’arrêter a été plus facile à prendre.",
  "p-37":
    "Cela vaut quelque chose. Simplement, ce n’est pas pour cette valeur-là que j’avais construit la stack.",
} satisfies typeof En.growthEngineeringExperiments;
