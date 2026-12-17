import type * as En from "../en/work-olllo-design-system-across-web-and-native";

// Design System Across Web + Native in French. Machine translation of the English file of the
// same name.
export const designSystemAcrossWebAndNative = {
  "cross-platform-consistency-is-a-systems-problem-until-its-a-platform-problem":
    "La cohérence multiplateforme est un problème de système, jusqu’à ce qu’elle devienne un problème de plateforme",
  "p-1":
    "Ce que j’ai appris en essayant de garder trois surfaces cohérentes sans équipe de design. Pourquoi les bibliothèques de composants ne suffisent plus à l’ère de l’IA. Et le plaidoyer pour ce que je construirais à la place, la prochaine fois qu’on me confiera un monorepo vide et une clé d’API Claude.",
  opening: "Introduction",
  "p-2":
    "La cohérence multiplateforme est un problème de système, jusqu’à ce qu’elle devienne un problème de plateforme. Voilà la version courte de ce que j’ai appris en essayant de garder trois surfaces d’olllo visuellement cohérentes.",
  "p-3":
    "La version longue a deux niveaux, et l’étude de cas doit parcourir les deux. Le premier niveau est le travail lui-même : shadcn/ui comme base de primitives, NativeWind pour porter la syntaxe Tailwind dans l’app mobile Expo, une hiérarchie de composants en quatre couches imposée par la constitution du projet, un manifeste Next.js qui rend le web installable en PWA. Le second niveau est la prise de conscience que ce que j’avais n’était pas un design system. C’était une bibliothèque de composants avec les mots « design system » écrits sur son package.",
  "p-4":
    "Cette distinction était inconfortable, d’une façon utile. J’avais construit quatre design systems avant olllo (un système Angular, un système en web components, un système React et un autre par-dessus Chakra UI), et dans tous, la leçon avait été la même. Les composants ne sont pas le système. Les patterns, si. Les instructions sur la façon dont un bouton, un en-tête et une section interagissent quand ils apparaissent ensemble, si. Les tokens de couleur, d’espacement, d’échelle typographique et de mouvement, si. Le contrat d’accessibilité, si. La couche de visualisation qui permet à un non-ingénieur de voir ce que produit le système, si. Une bibliothèque de composants est un ingrédient. Un design system est la recette.",
  "p-5":
    "Je le savais en commençant. J’ai quand même construit une bibliothèque de composants, je l’ai appelée design system et je suis passé à autre chose. Puis l’IA s’est mise à composer mes composants, et l’écart entre ce que j’avais et ce qu’il me fallait est devenu criant.",
  "what-i-actually-built": "Ce que j’ai vraiment construit",
  "p-6":
    "<code>packages/design-system</code> ressemble à un design system vu de l’extérieur. À l’intérieur, c’est une bibliothèque de composants bien rangée :",
  "p-7":
    "En dessous : shadcn/ui dans le style New York, une couleur de base neutre, des variables CSS pour les thèmes, lucide pour les icônes, et une famille de composants kibo-ui ajoutée spécialement pour les surfaces de chat et d’IA. L’app mobile utilise le même vocabulaire de classes Tailwind via NativeWind, avec un <code>tailwind.config.ts</code> séparé qui reproduit la configuration web là où il le peut. La PWA est l’app Next.js avec un manifeste déclaré dans <code>apps/app/app/manifest.ts</code> ; « trois surfaces » est donc honnête, mais la troisième est la deuxième sous un autre emballage.",
  "p-8":
    "Le placement des composants suit la hiérarchie en quatre couches de la constitution du projet : primitives du design system, composants partagés de l’app, composants du shell de mise en page et composants de route de fonctionnalité. Cette hiérarchie était ce que le projet avait de plus proche d’une vraie documentation des patterns, et elle est documentée et imposée par speckit (<a1>La culture comme code</a1> en parle).",
  "figure-1": {
    alt: "Schéma des quatre couches de composants, des primitives du design system aux composants de fonctionnalité.",
    description:
      "Quatre couches empilées de la hiérarchie de composants : couche 01, primitives du design system dans packages/design-system/components/ui/ ; couche 02, primitives composées partagées dans l’app ; couche 03, habillage de page du shell de mise en page ; couche 04, composants de route de fonctionnalité limités à une seule route.",
    caption:
      "La hiérarchie en quatre couches de la constitution du projet. La frontière que chaque couche impose est la seule documentation formelle des patterns dont dispose le système.",
  },
  "p-9":
    "Ce qui manque à ce tableau, comparé à n’importe lequel des quatre design systems sur lesquels j’avais travaillé avant, c’est tout ce qui fait d’une bibliothèque de composants un design system : des patterns de composition documentés (quand utiliser une Card, un Item ou un Field, et ce qu’ils doivent contenir), des tokens et des règles de mouvement, un contrat d’accessibilité aux choix tranchés qui va au-delà de ce que livre shadcn, une couche de visualisation qui montre des patterns plutôt que des composants isolés, et un endroit où un non-ingénieur pourrait examiner ce que produit le système sans lire de code.",
  "p-10":
    "Je n’ai rien construit de tout cela. J’ai livré avec ce qui suffisait à un seul ingénieur qui assemble des composants à la main ou par prompt, et l’étude de cas ci-dessous est ce que cette décision a coûté.",
  "figure-2": {
    alt: "Une boîte de composants, avec des flèches vers des questions ouvertes sur les tokens, les patterns et l’accessibilité.",
    description:
      "Une bibliothèque de composants bien rangée : plus de 50 primitives shadcn/ui mises en boîte, avec des flèches en pointillé tournées vers des questions sans réponse sur les tokens, les patterns et le contrat d’accessibilité.",
  },
  "figure-3": {
    alt: "Schéma des composants entourés des couches qui les contraignent, seuls les composants étant livrés.",
    description:
      "Les composants et les couches qui les contraignent : tokens, patterns, accessibilité et visualisation reliés autour d’un nœud central de composants, ce nœud étant marqué comme la seule pièce réellement livrée.",
  },
  "what-shadcn-ui-gave-me-and-what-it-didnt":
    "Ce que shadcn/ui m’a donné, et ce qu’il ne m’a pas donné",
  "p-11":
    "shadcn/ui était la bonne couche de primitives pour olllo au moment où olllo a été construit. La flexibilité est réelle (chaque composant vit dans votre base de code, personnalisable au fichier près), l’étendue compte (plus de 50 primitives d’interface, et les composants de chat et d’IA de kibo-ui m’ont épargné des semaines, précisément sur les surfaces de l’assistant), et l’intégration avec Tailwind et les outils d’IA qui l’entourent était sans égale début 2026.",
  "p-12":
    "Ce n’est pas non plus un design system. Rien dans shadcn/ui ne vous dit quand utiliser une <code>Card</code>, un <code>Item</code> ou un <code>Field</code> pour une liste de réalisations. Rien n’y contraint la taille d’un bouton à suivre le pattern d’en-tête de page. Rien n’y documente la composition. La bibliothèque vous remet des composants et s’efface ; c’est exactement ce qui la rend utile, et exactement ce qui la rend insuffisante quand elle occupe seule la place du design system.",
  "p-13":
    "Est-ce que je choisirais encore shadcn/ui ? Non. Le calcul a changé de deux façons depuis le début d’olllo, et les deux poussent vers la construction de quelque chose sur mesure.",
  "p-14":
    "Le premier changement tient au poids que je donne aux choses. La stabilité à long terme compte plus pour moi maintenant qu’à l’époque. shadcn dépose dans votre base de code des composants qui vous appartiennent, et c’est bien, mais les conventions autour d’eux ne cessent de bouger. Tailwind a son propre cycle de versions, avec ses ruptures de compatibilité. La combinaison NativeWind et Tailwind, côté mobile, ajoute une pièce en mouvement de plus. Un système sur mesure a une seule surface de stabilité, le code que j’ai écrit, sans décalage de versions entre les couches et sans conventions en amont qui évoluent sous mes pieds.",
  "p-15":
    "Le second changement, ce sont les capacités de l’IA. Si « construire à partir de zéro » était d’une lenteur prohibitive au début d’olllo, c’est que les design systems sur mesure représentent des mois d’échafaudage répétitif. L’assistance de l’IA s’est assez améliorée pour que le même travail avance nettement plus vite aujourd’hui. La voie du sur-mesure, intenable face au travail produit, est praticable aujourd’hui, et me laisserait à long terme en meilleure posture que si je me tournais vers shadcn.",
  "p-16":
    "Bilan : shadcn convenait à là où j’en étais. Le compromis a changé. Le prochain système que je construirai m’appartiendra de bout en bout, avec l’assistance de l’IA pour accélérer la construction plutôt qu’une bibliothèque tierce pour accélérer ma dépendance.",
  "the-ai-composition-problem": "Le problème de la composition par l’IA",
  "p-17":
    "Le moment le plus parlant que j’aie pour cette étude de cas est petit, précis et récurrent.",
  "p-18":
    "Le pattern standard d’en-tête de page en SaaS : un titre à gauche, un fil d’Ariane facultatif au-dessus, et un bouton d’appel à l’action principal tout à droite. Sur toute la surface authentifiée d’olllo, ce pattern apparaît dans chaque vue de liste et dans la plupart des vues de détail : Réalisations, Objectifs, Réflexions, Réglages, toutes. Le bouton tout à droite est l’action principale de la page : <em>Nouvelle réalisation</em>, <em>Ajouter un objectif</em>, <em>Commencer une réflexion</em>. Il existe un seul traitement visuel canonique pour ce bouton, et il ne devrait jamais y avoir de variation.",
  "p-19":
    'Sur trente-huit fonctionnalités numérotées, l’IA a rendu ce bouton tantôt en <code>size="default"</code>, tantôt en <code>size="sm"</code>. Pas parce que le prompt demandait de la variation. Pas parce que je voulais de la variation. Le modèle choisissait une taille, souvent la bonne, parfois une plus petite, sans moyen fiable de prédire laquelle.',
  "p-20":
    "J’ai ajouté des garde-fous. Des conventions de composants dans CLAUDE.md. Des exemples dans le fichier de spec le plus proche. Une note dans la constitution. Des contraintes au niveau des types là où je pouvais les faire descendre. La variation a continué.",
  "figure-4": {
    alt: "Deux en-têtes de page d’olllo dont les boutons n’ont pas la même taille.",
    description:
      "Capture côte à côte de deux en-têtes de page de l’app olllo : Réalisations avec size=default (36 px) à gauche, Objectifs avec size=sm (28 px) à droite, tous deux rendus à partir du même pattern canonique.",
    caption:
      "La variation que les utilisateurs ressentent sans la nommer. La bibliothèque de composants la permet ; le design system qui aurait dû l’empêcher n’existe pas.",
  },
  "p-21": "Le diagnostic est en deux parties.",
  "p-22":
    "La première partie est un échec de la bibliothèque de composants. Le composant <code>Button</code> de shadcn prend une prop <code>size</code> avec pour valeurs <code>default</code>, <code>sm</code>, <code>lg</code> et <code>icon</code>, et <em>le composant n’encode pas le pattern d’en-tête de page</em>. Il n’existe pas de variante de <code>Button</code> appelée <code>pageHeaderPrimary</code> et verrouillée sur la taille canonique. La bibliothèque de composants a raison d’être générique et tort d’être muette sur le pattern.",
  "p-23":
    'La seconde partie est celle de l’IA, et c’est la partie nouvelle. Un développeur solo qui compose des composants à la main, avec une bibliothèque de composants et sans design system, restera raisonnablement cohérent dans le temps, parce que ses mains ont une mémoire que le système de fichiers n’a pas. Un développeur solo qui compose des composants avec un assistant d’IA ne profite en rien de cette mémoire de la main. L’assistant a un avis sur la taille du bouton chaque fois qu’il génère un en-tête de page, et cet avis dérive. Le prompt d’aujourd’hui produit <code>size="default"</code>. Celui de la semaine prochaine, sans changement pertinent dans le contexte, produit <code>size="sm"</code>. Le modèle n’a pas tort ; il déduit correctement à partir d’une bibliothèque qui ne contraint pas ce choix.',
  "p-24":
    "Ce n’est pas un problème de shadcn. C’est un problème de catégorie. Les bibliothèques de composants supposaient que la contrainte qui garantit la cohérence, c’était le développeur. Avec l’IA dans la boucle, c’est l’assistant qui prend les décisions de composition, et une bibliothèque qui n’encode pas les patterns sera composée de façon incohérente.",
  "p-25":
    "L’ère de l’IA fait passer le design system d’<em>utile</em> à <em>nécessaire</em>. Sans lui, chaque prompt est un petit pari sur la capacité du modèle à se rappeler à quoi ressemble la cohérence dans votre projet. Certains de ces paris réussissent. Assez d’entre eux échouent pour qu’un lecteur attentif sente l’incohérence, même s’il ne sait pas la nommer.",
  "p-26":
    "C’est ce ressenti que décrivent les utilisateurs quand ils disent qu’un produit a quelque chose qui cloche sans pouvoir pointer quoi que ce soit de précis. C’est la texture d’un système incohérent, et les bibliothèques de composants ne peuvent pas l’empêcher à elles seules.",
  "why-flexibility-is-the-cost": "Pourquoi le coût, c’est la flexibilité",
  "p-27":
    "Lu plus en profondeur, ce constat vaut pour toute bibliothèque de composants flexible servant de fondation à un produit cohérent, pas seulement pour shadcn ou Tailwind en particulier.",
  "p-28":
    "Plus la bibliothèque est flexible, plus un assistant d’IA a de variations parmi lesquelles choisir à chaque prompt. Chaque prop, chaque variante, chaque taille, chaque classe d’espacement est un degré de liberté pour le modèle. Une bibliothèque avec cinq tailles de bouton génère plus de variation visuelle qu’une bibliothèque qui en a deux. Une bibliothèque où une Card peut contenir n’importe quoi génère plus de variation qu’une autre dotée d’un pattern de slots strict. Une bibliothèque où la marge peut prendre vingt classes Tailwind différentes génère plus de variation qu’une autre avec trois tokens d’espacement prédéfinis.",
  "figure-5": {
    alt: "Courbe : plus une bibliothèque laisse de liberté, plus le produit paraît incohérent.",
    description:
      "Un graphique en courbes qui place l’incohérence perçue en regard des degrés de liberté de la bibliothèque. La ligne de la composition humaine monte doucement de bas à moyen ; celle de la composition par l’IA la suit tant que le système est très contraint, mais grimpe en flèche sur le territoire de shadcn/Tailwind, jusqu’à « élevé » en flexibilité totale.",
    caption:
      "La composition par l’IA transforme la flexibilité en incohérence bien plus vite que ne le fait un humain. Le croisement se situe autour des degrés de liberté de shadcn/Tailwind.",
  },
  "p-29":
    "C’est exactement pour cela que les gens adorent shadcn et Tailwind. La flexibilité est l’atout. Avant l’IA, cette flexibilité permettait aux développeurs solo de livrer vite et de tout adapter. À l’ère des outils d’IA, la même flexibilité est ce qui permet à v0, Lovable, Bolt et autres générateurs de fonctionner tout court : le modèle peut satisfaire presque n’importe quel prompt, parce que les primitives sous-jacentes peuvent s’assembler en presque n’importe quel résultat.",
  "p-30":
    "La propriété même qui rend une bibliothèque bonne pour les outils d’IA qui construisent est celle qui la rend mauvaise pour les outils d’IA qui composent à l’intérieur d’un produit existant. Quand le but est une interface aux choix tranchés, avec la même sensation sur plus de quarante surfaces, la flexibilité est l’ennemie. Les meilleurs design systems sont ceux qui ont le plus de contraintes : une seule bonne façon de rendre un en-tête de page, une seule bonne façon de disposer une carte, une seule bonne façon d’espacer un formulaire. C’est par les contraintes que le système reste le système à travers des centaines de compositions.",
  "figure-6": {
    alt: "Deux cartes comparant ce que le mode construction et le mode composition attendent d’une bibliothèque.",
    description:
      "Deux cartes intitulées MODE CONSTRUCTION (v0, Lovable, Bolt : la flexibilité permet au modèle de satisfaire n’importe quel prompt) et MODE COMPOSITION (à l’intérieur d’un produit aux choix tranchés : la flexibilité est la source de la dérive), sous le titre « la propriété même qui rend une bibliothèque bonne pour les outils qui construisent est celle qui la rend mauvaise pour les outils qui composent à l’intérieur d’un produit existant. »",
    caption:
      "Le mode construction et le mode composition attendent des mêmes primitives des propriétés opposées.",
  },
  "p-31":
    "shadcn et Tailwind se trouvent exactement au mauvais bout de ce spectre pour un objectif de cohérence. Ce n’est pas une critique de ces bibliothèques ; c’est le constat que les mêmes primitives, utilisées dans deux modes (construire vite une chose, ou composer avec cohérence à l’intérieur d’une chose existante), exigent des propriétés opposées.",
  "the-platform-problem-reveals-itself": "Le problème de plateforme se révèle",
  "p-32":
    "Même si chaque composant avait été parfaitement cohérent dans toute la base de code, la cohérence multiplateforme serait restée, par endroits, le mauvais objectif.",
  "p-33":
    "NativeWind m’a permis de porter la syntaxe de classes Tailwind dans l’app mobile Expo, et donc d’écrire les styles à peu de frais. Ce qu’il n’a pas porté, ce sont les conventions de plateforme. Les utilisateurs d’iOS s’attendent à ce qu’une feuille monte depuis le bas avec une courbe d’accélération précise, se ferme avec un geste précis et suive les conventions de flou et de profondeur du système. Les utilisateurs d’Android s’attendent à d’autres comportements par défaut. Un utilisateur du web ne s’attend ni aux uns ni aux autres. Les classes Tailwind ne traduisent rien de cela ; elles traduisent des propriétés visuelles.",
  "p-34":
    "Le résultat : une app mobile qui <em>avait l’air</em> cohérente avec l’app web au niveau du pixel, et qui, en main, <em>sonnait</em> légèrement faux. Pas cassée. Pas inutilisable. Mais le genre de fausse note subtile que les développeurs natifs repèrent en une seconde et dont les apps à couche de traduction ne se débarrassent jamais tout à fait.",
  "p-35":
    "<a2>Architecture en solo</a2> traite en détail la remise en cause plus large d’Expo. L’angle du design system est précis : l’objectif de cohérence multiplateforme était, rétrospectivement, la mauvaise cible pour la moitié de la surface. Les utilisateurs iOS natifs ne tirent aucun bénéfice d’un bouton identique à son équivalent web. Ce qui leur profite, c’est un bouton qui reprend le comportement d’appui natif d’iOS, le retour haptique et le poids visuel propre à la plateforme. La cohérence multiplateforme que je protégeais ne protégeait personne.",
  "p-36":
    "Le bon cadre, avec le recul : il y a des surfaces où la cohérence multiplateforme est un atout (marque, textes, couleur d’identité) et des surfaces où elle est une taxe (patterns d’interaction, transitions, vocabulaire gestuel). Un design system qui ne distingue pas ces surfaces se trompera sur les deux.",
  "the-storybook-gap": "Le manque côté Storybook",
  "p-37":
    "Les bibliothèques de composants ont besoin d’une couche de visualisation. Storybook est la réponse par défaut dans la communauté React, et Storybook est une friction en soi.",
  "p-38":
    "La compatibilité des versions en est le pire aspect. Les montées de version majeures cassent des stories, parfois en silence. Les écosystèmes d’add-ons sont en retard sur le calendrier des versions du cœur. Passer de CSF 2 à CSF 3 n’a pas été une migration gratuite. Un monorepo qui fait tourner Storybook face à une app Next.js 16 et à un design system séparé basé sur Vite a au moins trois endroits où les versions peuvent se contredire, et parfois elles le font.",
  "p-39":
    "J’ai livré Storybook dans <code>apps/storybook</code> parce que l’alternative était de n’avoir aucune couche de visualisation. Je ne l’ai pas entretenu aussi activement que le reste du monorepo. Les stories se sont éloignées de leurs composants. Certaines ont été réécrites à chaque montée de version de Storybook. À la fin du projet, Storybook était un cimetière de documentation à moitié vraie, ce qui est pire que pas de documentation du tout sur un point précis : un lecteur fait confiance à un Storybook à moitié vrai comme il ferait confiance à un Storybook complet, et il est induit en erreur.",
  "p-40":
    "La leçon n’est pas que Storybook est mauvais. Storybook résout un vrai problème, et il n’y a pas de meilleure réponse évidente début 2026. La leçon, c’est que faire de la couche de visualisation une infrastructure séparée, avec son propre cycle de montées de version, son catalogue d’add-ons et sa configuration, est une erreur structurelle que le secteur n’a pas encore corrigée.",
  "p-41":
    "Un design system digne de ce nom ne devrait pas exiger que sa couche de visualisation soit un framework séparé, avec ses propres cassures. Composants, patterns, tokens, tests d’accessibilité et documentation visuelle devraient vivre dans un seul système, qui monte de version d’un bloc.",
  "what-id-take-into-another-product": "Ce que j’emporterais dans un autre produit",
  "p-42":
    "Construire moi-même la couche de primitives, avec l’assistance de l’IA, plutôt que de me tourner vers shadcn/ui. La voie du sur-mesure est praticable aujourd’hui comme elle ne l’était pas au début d’olllo. La stabilité à long terme (posséder chaque composant, chaque token, chaque pattern, sans décalage de versions entre les couches) vaut plus pour moi maintenant que l’accélération du premier jour qu’apportait shadcn.",
  "p-43":
    "Traiter la bibliothèque de composants comme un ingrédient, pas comme tout le système. Documenter explicitement les patterns de composition, à un endroit que les assistants d’IA liront à chaque session. CLAUDE.md est l’un de ces endroits ; une version plus riche serait un <code>patterns.md</code> par package, avec des exemples concrets de ce à quoi ressemble une bonne composition et de ce qu’il faut éviter.",
  "p-44":
    "Distinguer la cohérence multiplateforme de la traduction multiplateforme. La marque et l’identité doivent être cohérentes d’une surface à l’autre. Les patterns d’interaction doivent suivre les conventions de la plateforme. Portez la syntaxe Tailwind d’une surface à l’autre si cela aide, mais cessez de prétendre que le résultat est le même produit partout.",
  "p-45":
    "Se passer de Storybook tant que rien de fondamental ne change dans la façon dont on l’entretient. Utiliser une solution plus petite et ciblée (une seule route de documentation dans le package du design system, générée à partir du vrai code, mise à jour au moment du build) jusqu’à ce que le secteur produise une couche de visualisation unifiée qui ne casse pas toute seule.",
  "p-46":
    "Ce que je ne reprendrais pas du tout, c’est la croyance tacite qu’une bibliothèque de composants plus des tokens égale un design system. Ce n’est pas le cas, et le prochain produit que je construirai sera honnête là-dessus dès le premier jour.",
  "the-future-id-build-toward": "L’avenir que je viserais",
  "p-47":
    "L’avenir des design systems à l’ère de l’IA est un seul système intégré, pas un assemblage de systèmes séparés.",
  "p-48":
    "Aujourd’hui, en solo, l’approche responsable consiste à coller plusieurs pièces ensemble : une bibliothèque de primitives, une couche de tokens, des tests d’accessibilité séparés, une documentation des patterns dans CLAUDE.md ou l’équivalent, Storybook pour la revue visuelle, une bibliothèque de mouvement, et la mémoire de la main du développeur pour faire tenir le tout. Chaque pièce a son propre cycle de montées de version et sa propre façon d’être périmée. C’est dans les fissures entre elles que l’IA compose de façon incohérente.",
  "figure-7": {
    alt: "Liste des sept pièces séparées qui composent un design system aujourd’hui.",
    description:
      "Une liste en deux colonnes des sept pièces que l’on colle ensemble pour s’approcher d’un design system aujourd’hui : bibliothèque de primitives (shadcn/ui), couche de tokens (configuration Tailwind), tests d’accessibilité (séparés), documentation des patterns (CLAUDE.md), visualisation (Storybook), bibliothèque de mouvement (séparée), mémoire de la main (le développeur). Pied de figure : 7 cycles de montées de version · 7 façons d’être périmé.",
    caption:
      "Sept pièces, sept cycles de montées de version. C’est dans les fissures entre elles que l’IA compose de façon incohérente.",
  },
  "p-49":
    "Le système que je construirais réunirait tout cela dans une seule source de vérité, que les humains comme les assistants d’IA pourraient lire et respecter :",
  "list-1": [
    "Composants, tokens et patterns dans un seul package, versionnés ensemble",
    "Des patterns de composition exprimés sous forme de types, pour que l’IA voie la contrainte et que l’humain voie la démonstration",
    "Des contrats d’accessibilité encodés dans les types des composants, pas testés après coup",
    "Une couche de visualisation intégrée, générée à partir de la même source que les composants, sans Storybook séparé qui puisse dériver",
    "Une couche d’application des patterns qui attrape « mauvaise taille pour ce contexte » comme TypeScript attrape « mauvais type pour cet argument »",
  ],
  "p-50":
    "Les pièces existent aujourd’hui en fragments. Les assembler, c’est ce que réclame l’ère de l’IA. Quelqu’un le construira, parce que le coût de ne pas l’avoir s’alourdit à chaque prompt qui ajoute une petite incohérence à un produit censé paraître cohérent.",
  "figure-8": {
    alt: "Anneaux concentriques, des tokens à la visualisation, livrés ensemble sous une seule version.",
    description:
      "Anneaux concentriques étiquetés, du centre vers l’extérieur : Tokens (une seule source), Composants, Mouvement, Accessibilité, Patterns, Visualisation, le tout entouré d’un arc en pointillé portant la mention « une version · livrés ensemble », avec un seul numéro de version en dessous.",
    caption:
      "Le système dont l’ère de l’IA a besoin. Une seule source de vérité, une seule version, un seul endroit où humains et assistants vont apprendre à quoi ressemble la cohérence dans ce produit.",
  },
  "where-this-leaves-us": "Où nous en sommes",
  "p-51":
    "À l’ère de l’IA, un design system n’est plus une infrastructure facultative pour les produits qui veulent paraître cohérents. Les décisions de composition se prennent, que le système les encode ou non ; la question est de savoir si elles se prennent avec des contraintes ou avec de la dérive.",
  "p-52":
    "Les bibliothèques de composants ont résolu un vrai problème à l’époque où c’était le développeur qui composait. Cette époque a changé sous nos pieds, et les bibliothèques n’ont pas rattrapé leur retard. La discipline intermédiaire (des patterns de composition explicites là où l’IA les lira, la cohérence traitée comme un contrat et non comme un espoir, la distinction entre les surfaces où la cohérence aide et celles où elle nuit) est le travail qui fait le pont jusqu’à ce que le secteur produise un système qui comble l’écart.",
  "p-53":
    "Ce que j’ai construit pour olllo était le mieux que je pouvais livrer en solo dans le temps que j’avais. Ce que j’ai appris en le construisant est la moitié la plus intéressante de cette étude de cas, et la part que j’emporterais dans tout ce que je construirai ensuite.",
} satisfies typeof En.designSystemAcrossWebAndNative;
