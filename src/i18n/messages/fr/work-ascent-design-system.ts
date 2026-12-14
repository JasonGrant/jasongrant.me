import type * as En from "../en/work-ascent-design-system";

// The Ascent Design System in French. Machine translation of the English file of the same name.
export const ascentDesignSystem = {
  "the-problem": "Le problème",
  "p-1":
    "En 2021, le produit tournait sur deux frameworks front-end, sans environnement de QA ni gestion de versions. L’ancien kit Figma ne correspondait pas aux composants React, si bien que les ingénieurs surchargeaient les composants pour coller aux maquettes. Et 93 autres pages héritées restaient à reconstruire en React.",
  "p-2":
    "Le code n’était pas le plus gros problème. Les équipes produit craignaient que les changements du design system ne fassent bouger leurs indicateurs, et ne voulaient donc pas que l’on modernise leurs domaines. J’ai fait le tour des équipes pour les écouter, j’en suis revenu avec 84 constats, et j’ai présenté l’état des lieux et la stratégie au directeur général. Le travail à venir, c’était de changer la façon dont une organisation construit, avec une bibliothèque de composants à l’intérieur.",
  "what-i-decided": "Ce que j’ai décidé",
  "p-3":
    "<strong>Les éléments de formulaire d’abord.</strong> Boutons, champs et listes déroulantes étaient incohérents, côté design comme côté ingénierie. Commencer par là, c’était accepter un gain visible plus lent à venir.",
  "p-4":
    "<strong>Finir la conversion avant la refonte.</strong> Mon équipe a pris en charge 54 des quelque 90 pages héritées, dans des domaines du produit dont aucune équipe de design n’était responsable. J’ai repoussé les sprints de design destinés à moderniser l’apparence du produit, parce que la conversion inachevée bloquait le rebranding.",
  "p-5":
    "<strong>Non au site de documentation sur mesure.</strong> En août 2022, seuls 1 % à 8 % de l’équipe de design avaient déjà consulté les guidelines de notre wiki. Un site construit sur mesure avait été proposé, et j’en avais fixé les critères à l’avance : faisable, capable de passer à l’échelle et aligné sur la stratégie. En janvier 2023, il avait obtenu une approbation sur six, alors j’y ai mis fin. J’ai construit le site sur Zeroheight à la place, avec une première version en une semaine et le site complet en deux. Nous avons renoncé à un site sur mesure. Son remplaçant était toujours utilisé après mon départ.",
  "how-i-counted": "Comment j’ai compté",
  "p-6":
    "L’adoption est facile à prendre pour objectif et difficile à compter. Je l’ai comptée de plusieurs façons en deux ans, et chaque décompte était partiel.",
  "table-1": {
    caption: "Comment j’ai compté",
    header: ["Décompte", "Quand", "Ce qu’il couvrait", "Ce qu’il montrait"],
    rows: [
      [
        "Audit de préparation",
        "Février 2023",
        "Les composants de 90 pages",
        "20 % venaient du système",
      ],
      [
        "Composants de formulaire",
        "Juillet 2023",
        "Environ 2 700 composants de formulaire hérités",
        "2 203 remplacés, soit 81 %",
      ],
      [
        "Tableau d’audit",
        "Décembre 2023",
        "Chaque écran audité dans neuf domaines du produit",
        "Où se trouvaient encore les anciens composants",
      ],
    ],
  },
  "p-7":
    "Ces lignes ne peuvent pas se lire comme une tendance. Elles couvrent des choses différentes et comptent de façons différentes. C’est pourquoi les 81 % ne vont jamais sans leur dénominateur : c’est une part des composants de formulaire, et elle ne dit rien du reste du produit. Aucun décompte n’a couvert tout le produit, et aucun n’a atteint 90 %.",
  "the-result": "Le résultat",
  "p-8":
    "En avril 2024, le système comptait plus de 50 nouveaux composants. En juillet 2023, il avait 379 pages de guidelines. En 2024, j’ai construit moi-même une bibliothèque d’environ 1 000 design tokens. Les équipes qui portaient le système ont atteint 17 recrutements, pendant que l’organisation de design passait de 12 à 80 personnes.",
  "p-9":
    "L’outillage est resté. Notre plugin Figma est devenu obligatoire pour les maquettes finales en 2023. Dans une enquête de janvier 2024, 14 des 20 personnes qui l’utilisaient s’en servaient tous les jours.",
  "p-10":
    "D’autres choses n’ont pas abouti. Les tableaux de données hérités sont restés en service près de deux ans après que nous les avons déclarés obsolètes, ce qui a bloqué une montée de version de React. À mon départ, en janvier 2025, les modes clair et sombre n’étaient arrivés dans le produit que derrière un feature flag interne.",
  "p-11":
    "Vous pouvez voir la même idée à l’œuvre sur ce site. Activez Inspecter dans Configurer, et un composant donne son nom et les tokens qu’il utilise. Changez de thème, et ces tokens changent ensemble.",
  "what-i-would-do-next-time": "Ce que je ferais la prochaine fois",
  "p-12":
    "Définir l’adoption une seule fois, avant de fixer un objectif, et la mesurer de la même façon dans tout le produit, à intervalles réguliers. Et commencer par la peur. Les équipes craignaient qu’un composant modifié ou un écran légèrement retravaillé ne fasse bouger leurs indicateurs. Je demanderais aux responsables du design et du produit d’aider leurs équipes à dépasser cette peur dès le premier jour. Elle a freiné le système bien plus que ne l’a fait la bibliothèque de composants.",
} satisfies typeof En.ascentDesignSystem;
