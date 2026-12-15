import type * as En from "../en/work-olllo-culture-as-code";

// Culture as Code in French. Machine translation of the English file of the same name.
export const cultureAsCode = {
  "culture-as-code-speckit-and-enforcement":
    "La culture comme code : Speckit et application des règles",
  "p-1":
    "Comment j’ai construit les garde-fous dont une équipe de dix aurait besoin, pour une équipe d’une personne, et pourquoi cela s’est révélé la décision la plus payante de quatre mois de livraisons en solo.",
  "figure-1": {
    alt: "Schéma en deux panneaux : les règles énoncées et les vérifications qui les font respecter.",
    description:
      "Schéma en deux panneaux. Panneau du haut, étiqueté .specify/memory/constitution.md (v1.7.0) : « La constitution : sept principes non négociables », sous la forme d’une grille de sept cartes numérotées de 01 à 07 : Stratégie de test (1.0.0), Internationalisation (1.1.0), Organisation des composants (1.2.0), Planification des tests (1.3.0), Migrations de base de données (1.4.0), Portabilité et suppression des données (1.5.0, soulignée en corail), Tenue du changelog (1.6.0). Panneau du bas, étiqueté speckit · flux en six étapes : « Le workflow : six étapes, dans l’ordre », sous la forme d’une grille 2×3 de cartes d’étape : specify (fonctionnalité → spec.md), clarify (3–5 questions → spec.md), plan (→ plan.md), tasks (→ tasks.md), analyze (contrôle de cohérence), implement (→ code · tests en local).",
  },
  opening: "Introduction",
  "p-2":
    "Le manuel de la startup est plus vieux que le logiciel. Allez vite au début. Livrez du bricolé. Corrigez plus tard. L’IA n’a pas changé ce conseil ; ce qu’elle a changé, c’est que le bricolage n’est plus le prix de la vitesse.",
  "p-3":
    "Vous pouvez maintenant livrer la base de code dont un architecte système senior serait fier, à peu près dans le temps qu’il fallait autrefois pour livrer le MVP tenu par du gros scotch. Le hic, c’est que l’IA ne vous donne pas la discipline de le faire. Elle supprime seulement l’excuse pour ne pas le faire. Il vous faut toujours savoir à quoi ressemble l’excellence, et refuser de sauter les parties que vous ne voyez pas encore.",
  "p-4":
    "Voici l’étude de cas de ce à quoi ressemble ce refus en pratique. Quatre mois de livraisons en solo, 38 fonctionnalités numérotées, une constitution qui a grandi comme grandit tout règlement honnête : chaque principe ajouté le lendemain du jour où j’ai appris pourquoi il aurait dû exister.",
  "the-problem": "Le problème",
  "p-5":
    "Quand on livre en solo, les choses cassent de façon prévisible, et le code assisté par l’IA multiplie le tout.",
  "p-6":
    "Les décisions passées ne sont pas documentées, et mon moi du futur ne peut pas savoir pourquoi le code est ce qu’il est. Les fonctionnalités dérivent : une spec commence comme une chose et devient autre chose, sans trace du passage de relais. Chaque correction risque de casser quelque chose que l’auteur d’origine avait déjà décidé, et l’auteur d’origine, c’est aussi moi. Les assistants d’IA réécrivent gaiement un module dans un style qui en contredit trois autres auxquels il touche et, sans code de la route, l’assistant a raison : les règles n’existent pas.",
  "p-7":
    "Sous tout cela se cache le problème de la revue vide. La revue de code est l’endroit où la plupart des cultures d’ingénierie font respecter le bon goût. En solo, il n’y a pas de relecteur.",
  "p-8":
    "La réponse d’une équipe de dix est le processus : specs, ADR, normes de code, contrôles de test, exigences de documentation, templates de PR. Le pari que j’ai fait il y a quatre mois était que ces artefacts ont plus de valeur pour un développeur solo que pour une équipe, parce que le développeur solo est celui qui a le plus besoin de faire confiance à son moi du passé.",
  "the-workflow": "Le workflow",
  "p-9":
    "Le workflow repose sur <a1>Speckit</a1>, une couche de templates open source pour spécifier des fonctionnalités avec l’aide de l’IA. Speckit vous donne les six étapes et les templates ; la discipline consiste à faire passer chaque fonctionnalité par chaque étape, à chaque fois.",
  "p-10":
    "Chaque fonctionnalité d’olllo, sans exception, passe par ces six étapes avant que la première ligne de code d’implémentation soit écrite.",
  "p-11": "Les six étapes :",
  "list-1": [
    "<code>specify</code> génère un <code>spec.md</code> à partir d’une description de la fonctionnalité en langage courant",
    "<code>clarify</code> fait remonter 3–5 questions ciblées sur les exigences ambiguës et réinscrit les réponses dans la spec",
    "<code>plan</code> produit la conception technique : modèle de données, points d’intégration, dépendances",
    "<code>tasks</code> produit une liste d’implémentation ordonnée par dépendances, chaque tâche avec ses critères d’acceptation et ses exigences de couverture de test",
    "<code>analyze</code> vérifie la cohérence entre les artefacts (spec, plan et tâches) et attrape les contradictions avant le code",
    "<code>implement</code> génère le code tâche par tâche, avec une vérification locale des tests à chaque étape",
  ],
  "figure-2": {
    alt: "Six cartes pour les étapes de Speckit, chacune avec son entrée, sa sortie et l’attention qu’elle demande.",
    description:
      "Six cartes d’étape dans une grille 2×3, chacune avec ses entrées/sorties et une étiquette de charge. Étape 01 specify, CHARGE FAIBLE, description en langage courant → spec.md. Étape 02 clarify, CHARGE FORTE (corail), 3–5 questions d’ambiguïté → spec.md +Q/R. Étape 03 plan, CHARGE FORTE (corail), modèle de données · intégrations → plan.md. Étape 04 tasks, CHARGE MOYENNE, liste ordonnée par dépendances → tasks.md. Étape 05 analyze, CHARGE MOYENNE, passe de cohérence → journal inter-artefacts. Étape 06 implement, CHARGE FAIBLE, exécution tâche par tâche → code · tests. En dessous, une courbe « Charge de jugement · là où se prennent les décisions », inverse de la frappe : la charge monte à clarify et plan, puis retombe jusqu’à implement.",
  },
  "p-12":
    "Un exemple réel. La fonctionnalité <code>036-knowledge-user-context</code> a remplacé trois cartes d’onboarding existantes (contexte de travail, préférences, notifications) par un seul flux conversationnel avec l’IA. Le <code>spec.md</code> contient une vraie section « Clarifications » avec cinq paires Q/R issues de l’étape clarify. Chacune est une décision qui, sans le processus, aurait été livrée sous forme d’hypothèse tacite :",
  "quote-1": [
    "<strong>Q :</strong> Knowledge doit-il enregistrer la structure hiérarchique (nombre de collaborateurs directs, relation avec le manager, rythme des 1:1) ?",
    "<strong>R :</strong> Oui, en entier : nombre de collaborateurs directs, rôle/titre du manager (pas son nom), rythme des 1:1. Les noms des personnes sont enregistrés dans Contacts avec un realName chiffré, accessible par @-mention. L’utilisateur est informé du chiffrement et de la création des contacts.",
  ],
  "p-13":
    "Cette seule clarification a déclenché une décision de chiffrement, une intégration avec Contacts et un nouveau texte destiné aux utilisateurs. Sans l’étape clarify, au moins l’un des trois aurait été oublié ou décidé en silence pendant l’implémentation.",
  "figure-3": {
    alt: "La section des clarifications d’une spec de fonctionnalité, sous forme de questions et de réponses.",
    description:
      "Une vue mise en forme de specs/036-knowledge-user-context/spec.md § Clarifications. Titre : « Cinq ambiguïtés repérées et levées, avant qu’un fichier de tâches n’existe. » Cinq blocs Q/R. Q01 : Knowledge doit-il enregistrer la structure hiérarchique (nombre de collaborateurs directs, relation avec le manager, rythme des 1:1) ? Oui, en entier ; étiquettes en dessous : décision de chiffrement, intégration avec Contacts, nouveau texte destiné aux utilisateurs. Q02 : le flux conversationnel doit-il pouvoir être ignoré, ou être obligatoire pour terminer l’onboarding ? Il peut être ignoré, trois relances avant fermeture ; étiquettes : modèle d’état de l’onboarding, point d’entrée dans les réglages. Q03 : que fait Knowledge des trois cartes d’onboarding remplacées ? Suppression définitive, migration des valeurs, événement de télémétrie ; étiquettes : script de migration, télémétrie. Q04, locale : comment Knowledge doit-il traiter les noms de contact non anglais avec des diacritiques ? Stockage normalisé en NFC, recherche insensible aux accents, affichage qui conserve les diacritiques ; étiquette : spec de l’index de recherche. Q05 : quelle est la politique de conservation des transcriptions Knowledge brutes par rapport aux champs structurés ? Transcriptions purgées après 30 jours, champs structurés conservés ; étiquettes : point d’accroche pour la portabilité des données, texte sur la confidentialité.",
  },
  "p-14":
    "Quand l’implémentation commence, le budget d’ambiguïté est dépensé, et l’implémentation tient de l’exécution plutôt que de l’exploration.",
  "p-15":
    "L’étape implement est la plus bruyante de tout workflow assisté par l’IA. C’est là que l’assistant fait l’essentiel de la frappe visible. Mais pour chaque fonctionnalité d’olllo, j’ai passé mon temps dans les étapes d’avant : lire les recherches, affiner la spec, choisir la voie longue et plus difficile plutôt que la voie courte et plus facile que suggéraient les recherches. Les étapes clarify et plan existent pour rendre ces arbitrages visibles. L’étape implement existe pour s’assurer que les décisions visibles arrivent jusque dans le code. L’IA a fait l’essentiel de la frappe. Aucune des décisions.",
  "p-16": "Le répertoire de spec de la <code>036</code> compte au bout du compte neuf artefacts :",
  "figure-4": {
    alt: "Arborescence annotée des neuf fichiers de spec d’une fonctionnalité.",
    description:
      "Arborescence annotée de specs/036-knowledge-user-context/. Quatre emplacements étiquetés TOUJOURS en corail : spec.md (ce que l’on construit et pourquoi), plan.md (comment on le construit), tasks.md (étapes ordonnées par dépendances), quickstart.md (comment lancer la fonctionnalité en local). Deux emplacements étiquetés SOUVENT : research.md (références externes consultées), decisions.md (choix non évidents). Trois emplacements étiquetés AU BESOIN : data-model.md (changements de schéma), contracts/ (contrats d’API), checklists/ (vérifications propres à la fonctionnalité).",
  },
  "p-17":
    "Chaque fonctionnalité reçoit les mêmes neuf emplacements. Tous ne sont pas toujours remplis ; certains tiennent en une phrase. Mais la forme est la même, et c’est ce qui rend lisibles des fonctionnalités vieilles de deux mois.",
  "the-constitution": "La constitution",
  "p-18":
    "La constitution est un seul fichier, versionné comme du code : <code>.specify/memory/constitution.md</code>, actuellement en version 1.7.0, amendée pour la dernière fois le 2026-03-23. Elle énonce sept principes non négociables.",
  "p-19":
    "Chaque principe est énoncé, mis en règle et justifié. Le principe 5 existe parce que j’ai perdu des données une fois. Le principe 6 existe parce que l’article 17 du RGPD existe. Le principe 7 existe parce que je livrais des entrées de changelog de façon irrégulière, jusqu’à ce que je les rende obligatoires.",
  "figure-5": {
    alt: "Sept cartes, une par principe de la constitution, chacune avec l’incident qui l’a fait naître.",
    description:
      "Liste numérotée des sept principes non négociables de la constitution, chaque carte montrant la règle, la version, la date et la cicatrice dont elle vient. 01 Stratégie de test (1.0.0 · 2025-11-09) : approche mixte des requêtes, requêtes sémantiques pour l’interface stable et data-testid pour le contenu dynamique ou sensible à l’i18n ; cicatrice : des sélecteurs qui marchaient en en-US et cassaient avec les textes espagnols. 02 Internationalisation (1.1.0 · 2025-11-17) : aucun texte visible codé en dur, tout passe par next-intl ; cicatrice : le texte d’un toast glissé en dur pendant un correctif d’urgence. 03 Organisation des composants (1.2.0 · 2025-12-09) : hiérarchie en quatre couches, primitives → partagés → shell → _components de route de fonctionnalité ; cicatrice : deux copies du même assemblage ont divergé pendant trois semaines. 04 Planification des tests (1.3.0 · 2025-12-13) : tâches de test générées en même temps que les tâches d’implémentation, tests réussis en local avant la PR ; cicatrice : la couverture s’effritait quand les tests étaient toujours « pour le prochain ticket ». 05 Migrations de base de données (1.4.0 · 2026-01-13) : uniquement des commandes enveloppées par dotenv, les hypothèses propres à la production sont explicites ; cicatrice : une migration lancée sur le mauvais environnement. 06 Portabilité et suppression des données (1.5.0 · 2026-01-13, mise en avant en corail sur bleu-vert foncé) : chaque nouveau modèle de données utilisateur met à jour les services d’export + de suppression, avec journal d’audit ; cicatrice : l’article 17 du RGPD existe ; les modèles des bilans trimestriels ont failli ne pas y entrer. 07 Tenue du changelog (1.6.0 · 2026-02-05) : les changements visibles par les utilisateurs exigent une entrée, les changements internes non, l’ambiguïté est levée à l’étape clarify ; cicatrice : trois fonctionnalités livrées sans entrée de changelog, personne pour le signaler.",
  },
  "p-20":
    "Les amendements du fichier sont suivis en versionnage sémantique. Chaque amendement est une cicatrice.",
  "figure-6": {
    alt: "Chronologie des amendements de la constitution, avec ce qui a déclenché chacun.",
    description:
      "Chronologie verticale des amendements de la constitution, chaque entrée montrant la version, l’amendement et la date, avec une note d’une ligne en italique sur le déclencheur. 1.0.0 (2025-11-09) Constitution initiale : principe fondateur. 1.1.0 (2025-11-17) Ajout d’Internationalisation : des textes codés en dur découverts dans la nature. 1.2.0 (2025-12-09) Ajout d’Organisation des composants : dérive entre composants presque identiques. 1.3.0 (2025-12-13) Ajout de Planification des tests : tests livrés après coup, couverture effritée. 1.3.1 (2026-01-02) Ajout de la gouvernance Revue des contournements : deux contournements avaient survécu à leur raison d’être. 1.4.0 (2026-01-13) Ajout de Migrations de base de données : absence ressentie lors d’une bascule en production. 1.5.0 (2026-01-13, soulignée en ambre) Ajout de Portabilité et suppression des données : le travail RGPD/CCPA a révélé le trou. 1.6.0 (2026-02-05) Ajout de Tenue du changelog : livré sans entrées, rendu obligatoire. 1.7.0 (2026-03-23, soulignée en corail) Ajout de Vérification locale des tests : un échec de CI qu’il aurait fallu 15 s pour attraper en local.",
  },
  "the-gates": "Les contrôles",
  "p-21":
    "Les principes ne sont rien si on ne les fait pas respecter. C’est dans les contrôles que la discipline fait boule de neige.",
  "figure-7": {
    alt: "Le chemin d’un changement de code jusqu’à la production, avec ses six contrôles.",
    description:
      "Une piste « changement de code → production » avec six repères en haut, et une grille 2×3 de cartes de contrôle en dessous. Contrôle 01 Avant la fusion · CI (.github/workflows/ci.yml) : tests unitaires sur le package de base de données, l’app et les packages partagés ; le moindre test en échec compte, pas d’exception « je l’ai lancé en local ». Contrôle 02 Avant la PR · workflow (speckit · étape implement) : les tests concernés doivent être lancés et réussir en local avant la création d’une PR ; imposé par le template et la mémoire musculaire. Contrôle 03 Documentation · artefacts (specs/NNN-*/) : spec.md, plan.md, tasks.md existent, les tâches citent les principes par leur numéro ; les entrées de changelog manquantes ressortent à l’étape analyze. Contrôle 04 Sécurité · quatre workflows (sast / dast / secrets / dep-audit) : SAST, DAST, détection de secrets, audit des dépendances à chaque push ; une clé d’API codée en dur ne passerait pas, même si je la manquais en me relisant. Contrôle 05 Comportement de l’IA · évaluations (.github/workflows/ai-eval.yml) : tests des sorties du modèle en CI, changements de prompt conditionnés à un comportement mesurable ; attrape les changements de prompt qui font dériver la sortie en aval. Contrôle 06 Contexte vivant · CLAUDE.md (racine du dépôt) : l’assistant le lit à chaque session, les conventions sont mises à jour dans la même PR ; les suggestions restent alignées au lieu de dériver vers les réflexes des données d’entraînement.",
  },
  "pre-merge-via-ci": "Avant la fusion, par la CI",
  "p-22":
    "Chaque PR lance des tests unitaires sur le package de base de données, sur l’app et sur les packages partagés, via <code>.github/workflows/ci.yml</code>. Le build échoue si un seul test échoue. Pas d’exception « je l’ai lancé en local ».",
  "pre-pr-via-the-workflow-itself": "Avant la PR, par le workflow lui-même",
  "p-23":
    "L’étape <code>implement</code> de speckit refuse de créer une PR si les tests concernés n’ont pas été lancés et réussis en local. Cette règle vit dans la constitution (principe 4) et dans les templates de speckit : elle est donc imposée à la fois dans le comportement de l’assistant et dans ma propre mémoire musculaire.",
  "documentation-via-required-artifacts": "Documentation, par des artefacts obligatoires",
  "p-24":
    "Une fonctionnalité n’est pas terminée tant que <code>spec.md</code>, <code>plan.md</code> et <code>tasks.md</code> n’existent pas. Les tâches d’implémentation renvoient aux principes de la constitution par leur numéro. Quand une nouvelle fonctionnalité visible par les utilisateurs est livrée sans entrée de changelog, l’étape <code>analyze</code> le signale.",
  "security-via-four-dedicated-workflows": "Sécurité, par quatre workflows dédiés",
  "p-25":
    "SAST, DAST, détection de secrets et audit des dépendances tournent à chaque push. La seule existence de <code>security-secrets.yml</code> fait qu’une clé d’API codée en dur ne passera pas, même si je la manque en me relisant.",
  "ai-behavior-via-evals": "Comportement de l’IA, par des évaluations",
  "p-26":
    "<code>ai-eval.yml</code> lance en CI des tests sur les sorties du modèle. Sans ce contrôle, il serait très facile de changer un prompt par accident sans vérifier la sortie en aval ; avec lui, les changements de prompt sont conditionnés à un comportement mesurable.",
  "living-context-via-claude-md": "Contexte vivant, par CLAUDE.md",
  "p-27":
    "L’assistant lit <code>CLAUDE.md</code> à chaque session. Quand les conventions évoluent, le fichier est mis à jour dans la même PR que le changement de convention. Les suggestions de l’assistant restent alignées sur les normes en cours au lieu de dériver vers les réflexes des données d’entraînement.",
  "what-the-gates-didnt-catch": "Ce que les contrôles n’ont pas attrapé",
  "p-28":
    "La plupart des études de cas sur les processus d’ingénierie racontent la fois où le contrôle a attrapé un bug. Celle-ci raconte une autre histoire : la fois où il ne l’a pas fait, et ce qui en est sorti.",
  "p-29":
    "Le 13 janvier 2026, j’ai ajouté le principe 6 à la constitution : chaque nouveau modèle de données utilisateur doit mettre à jour les services d’export et de suppression. Le principe a été ajouté pendant le travail RGPD/CCPA, alors que je venais de construire ces services et de découvrir que « chaque modèle » était une liste plus longue que je ne l’avais supposé.",
  "p-30":
    "Dix-huit jours plus tard, le 31 janvier 2026, j’ai poussé <code>ea14b27</code> directement sur master : <code>fix(database): add quarterly review models to user data services</code>. Une fonctionnalité que j’avais livrée entre ces deux dates avait ajouté de nouveaux modèles de données utilisateur sans mettre à jour les services. Le principe existait. Le faire respecter reposait encore sur moi. Je suis passé à côté pendant la fonctionnalité, je l’ai rattrapé plus tard en me relisant et je l’ai corrigé par un push direct.",
  "p-31":
    "C’est un quasi-accident, et c’est le genre de quasi-accident que le reste de la constitution est là pour rendre plus rare. Relisez l’historique des versions avec cela en tête :",
  "list-2": [
    "1.6.0 (2026-02-05) a ajouté Tenue du changelog après que j’ai livré des fonctionnalités sans entrée de changelog",
    "1.4.0 et 1.5.0 (2026-01-13) ont ajouté Migrations de base de données et Portabilité des données le jour où j’ai ressenti l’absence des deux",
    "1.3.0 (2025-12-13) a ajouté Planification des tests après que j’ai livré des tests après coup et regardé la couverture s’effriter",
    "1.7.0 (2026-03-23) a ajouté Vérification locale des tests pendant la fonctionnalité 038, après un échec de CI qu’il aurait fallu quinze secondes pour attraper en local",
  ],
  "p-32":
    "Chaque amendement est un post-mortem inscrit sous forme de règle. Lu de haut en bas, l’historique des versions est un programme de cours : chaque leçon que je voudrais enseigner à la prochaine personne dès le premier jour, dans l’ordre où je l’ai apprise à mes dépens.",
  "figure-8": {
    alt: "Deux panneaux montrant une erreur que les contrôles n’ont pas attrapée.",
    description:
      "Deux panneaux empilés montrant un quasi-accident. En haut à gauche (« Le principe ») : principe 06 · 2026-01-13, chaque nouveau modèle de données utilisateur doit mettre à jour les services d’export et de suppression. En haut à droite (« Le correctif », bleu-vert foncé) : ea14b27 → master · 2026-01-31, fix(database): add quarterly review models to user data services. En dessous, une chronologie « 18 jours · le principe existait · le faire respecter reposait encore sur moi » : Constitution v1.5.0 (2026-01-13), ajout du principe 6 ; Fonctionnalité livrée (2026-01-18), ajout des modèles de bilan trimestriel, services non mis à jour ; Fusions suivantes (2026-01-25), la base de code continue de grandir par-dessus le trou ; ea14b27 → master (2026-01-31, souligné en corail), push direct, fix(database): add quarterly review models to user data services.",
  },
  "the-outcome": "Le résultat",
  "p-33":
    "38 branches de fonctionnalité numérotées livrées entre décembre 2025 et mars 2026. Les branches <code>001</code> à <code>040</code>, avec deux trous là où des fonctionnalités ont été regroupées. Chacune a suivi le même workflow en six étapes. Chacune a produit les mêmes neuf artefacts dans son répertoire de spec. Chacune est passée par les contrôles de tests et de documentation avant la fusion.",
  "p-34":
    "La cohérence mesurable : une fonctionnalité d’il y a deux mois se lit en quelques minutes, pas en quelques heures. La spec me dit ce que nous avons décidé, les clarifications me disent pourquoi, les tâches me disent ce qui a été construit, la constitution me dit quelles règles s’appliquaient. Il n’y a pas d’archéologie. Il n’y a que de la lecture.",
  "p-35":
    "L’arbitrage n’a jamais porté sur la vitesse ; il portait sur la dette. Toutes les startups que j’ai vues passer à l’échelle se sont heurtées au même mur : les choses commencent à casser la deuxième année parce que l’observabilité du début était mince, les tests du début insuffisants, les décisions du début non écrites. Rattraper tout cela à grande échelle coûte plus cher que de l’avoir construit le premier mois. Speckit et la constitution étaient le pari que je pouvais payer ce coût d’avance, à chaque fonctionnalité, et livrer une base de code sans falaise de dette à gravir plus tard.",
  "what-id-port-to-a-team": "Ce que je transposerais à une équipe",
  "p-36": "Universel, à livrer dès le premier jour :",
  "list-3": [
    "La constitution comme code, versionnée avec ses amendements",
    "L’étape <code>clarify</code> de speckit comme passage obligatoire pour toute spec de fonctionnalité",
    "Les tâches de test dans le même fichier que les tâches d’implémentation, pas dans une suite à venir",
    "L’application de chaque règle non négociable par la CI, pas par convention",
  ],
  "p-37": "Propre au solo, sans doute à supprimer en équipe :",
  "list-4": [
    "Le répertoire de spec complet à neuf artefacts. Une version d’équipe les regrouperait en trois : <code>spec.md</code>, <code>plan-plus-tasks.md</code>, <code>decisions.md</code>.",
    "L’exigence, à l’étape <code>implement</code>, que l’assistant lance les tests en local. Dans une équipe, le contrôle, c’est la CI.",
    "L’étape de clarification « dans le doute, demander » du principe 7 pour les entrées de changelog. Une équipe l’inscrirait dans le template de PR et se passerait de l’aller-retour de clarification.",
  ],
  "p-38":
    "La plus grande contrainte, et la partie que je repenserais avant d’apporter cette approche à une équipe, c’est que Speckit a été construit pour un seul auteur. Les artefacts qu’il produit (<code>spec.md</code>, <code>plan.md</code>, <code>tasks.md</code>, <code>decisions.md</code>) sont excellents pour communiquer de moi à mon moi du futur. Ils sont difficiles à partager pour recueillir des retours en cours de route. Il n’existe pas de bon moyen pour un collègue de commenter un plan encore en cours d’écriture, pas de moyen pour un designer de peser sur une clarification avant qu’elle soit tranchée, pas de moyen de dériver un plan en plusieurs variantes et de choisir entre elles. Une version d’équipe de cette approche a besoin d’une couche collaborative : un espace partagé pour les specs en cours, des fils de commentaires asynchrones sur les clarifications, des branches et des revues de plan. C’est la prochaine chose que je construirais si j’emmenais tout cela dans une équipe.",
  "p-39":
    "Manque secondaire : un workflow d’ADR léger, en dehors des fonctionnalités. Les décisions transverses (« passer de la recherche plein texte de Postgres à pgvector ») vivent aujourd’hui dans la spec de la fonctionnalité qui se trouve y toucher, et ce n’est pas leur place. Le répertoire <code>specs/adr/</code> existe, mais il est sous-utilisé.",
  "figure-9": {
    alt: "Deux listes : les pratiques à transposer à toute équipe, et celles qui ne conviennent qu’à une personne seule.",
    description:
      "Deux panneaux empilés répartissent les pratiques entre « Universel · à livrer dès le premier jour » (4 pratiques, en bleu-vert foncé) et « Propre au solo · à supprimer en équipe » (3 pratiques, en corail). Universel : 01 La constitution comme code, versionnée avec ses amendements, toute équipe en a besoin ; 02 Clarify comme passage obligatoire, toute spec de fonctionnalité passe par 3–5 questions d’ambiguïté ; 03 Tâches de test à côté de l’implémentation, dans le même fichier de tâches, pas dans un ticket à venir ; 04 Application de chaque règle par la CI, le non négociable vit dans la CI, pas dans les conventions. Propre au solo : répertoire de spec à neuf artefacts (→ 3 fichiers), la version d’équipe se réduit à spec.md, plan-plus-tasks.md, decisions.md ; tests locaux à l’étape implement (→ CI seule), dans une équipe le contrôle est la CI, la vérification locale avant la PR est une béquille de solo ; clarification pour le changelog (→ template de PR), dans une équipe, l’inscrire dans le template de PR et se passer de l’aller-retour de clarification. Carte du bas : « Le premier manque à combler » : speckit a été construit pour un seul auteur ; une équipe a besoin d’une couche collaborative : specs en cours partagées, commentaires sur les clarifications, branches de plan.",
  },
  "why-the-discipline-compounds": "Pourquoi la discipline fait boule de neige",
  "p-40":
    "La discipline de processus passe pour une charge inutile jusqu’au moment où elle n’en est plus une, et ce moment arrive en général six semaines après une décision que vous avez prise et qui vous hante maintenant. Les développeurs solo n’ont pas d’ingénieur senior au bout du couloir à qui demander. Ils ont leur moi du passé, qui aura laissé des notes, ou non.",
} satisfies typeof En.cultureAsCode;
