import type * as En from "../en/work-fidelity-by-intent";

// Fidelity by Intent in French. Machine translation of the English file of the same name.
export const fidelityByIntent = {
  "the-problem": "Le problème",
  "p-1":
    "Le traitement d’un sinistre est une suite d’étapes. Chacune dépend des données et de ce qui s’est passé avant. Une maquette statique montre un seul moment de cette suite, alors les revues devenaient des suppositions sur le reste.",
  "p-2":
    "En avril 2025, l’équipe de design comptait deux personnes, un designer et moi. Aucune équipe d’ingénierie n’était affectée à un prototype. Ce qui remplacerait les maquettes devait être quelque chose que je pouvais construire et faire tourner moi-même.",
  "what-i-decided": "Ce que j’ai décidé",
  "p-3":
    "<strong>Choisir la fidélité la plus basse qui répond entièrement à la question.</strong> C’est toute la règle. Il y a trois niveaux, et c’est la question qui décide lequel utiliser.",
  "table-1": {
    caption: "Ce que j’ai décidé",
    header: ["Niveau", "Où il vit", "À quoi il sert"],
    rows: [
      ["Esquisse", "Figma ou un tableau blanc", "Premières idées et specs annotées"],
      [
        "Prototype",
        "Un site codé qui imite le produit",
        "De vraies données, des états, ou une vision à laquelle les gens doivent réagir",
      ],
      ["Application en production", "Le code de production", "Un modèle d’interface déjà éprouvé"],
    ],
  },
  "p-4":
    "<strong>Itérer hors de la production.</strong> Explorer vite là où cela coûte peu. Puis appliquer ce qui marche dans l’application en production.",
  "p-5":
    "<strong>Garder Figma, et le garder petit.</strong> Aucun de mes fichiers Figma ne porte de modification datée entre le 5 juin et le 26 septembre 2025. Cela fait 113 jours. Le Figma haute fidélité demande beaucoup d’efforts et ne laisse rien à réutiliser, alors quand il est revenu, c’était pour des esquisses et des specs annotées. L’équipe a des repères pour choisir son outil, et aucune règle stricte.",
  "the-prototype": "Le prototype",
  "p-6":
    "Je l’ai créé le 14 février 2025, et il était en ligne le 25 mars. Il a l’apparence et le comportement du produit, avec des données inventées. Les personnes extérieures au design peuvent y laisser des retours directement.",
  "p-7":
    "Il a fait ses preuves deux fois. Pour le forum clients de 2025, j’ai écrit le script et construit la démo de la vision dans le prototype, en juillet et en août. Cette démo a été reprise dans plus de 12 présentations commerciales et a contribué à gagner trois nouveaux clients.",
  "p-8":
    "La deuxième fois, c’était pour les réglages. Le prototype de juillet 2025 avait une page d’accueil faite de cartes, avec une recherche, et des pages où l’on descendait avec un fil d’Ariane. La version construite en octobre a gardé cette structure. J’ai écrit le plan, d’où est sortie la version de base, puis j’ai déplacé presque tous les réglages existants vers de nouveaux composants et une nouvelle mise en page.",
  "who-can-do-this-work": "Qui peut faire ce travail",
  "p-9":
    "Une façon de travailler a besoin de gens capables de la pratiquer. J’ai écrit le cadre de recrutement autour de deux profils de designer. Le premier passe environ 70 % de son temps sur le design et les prototypes codés. L’autre penche dans l’autre sens et sait livrer en production. La revue de portfolio demande à chaque candidat de construire une page simple en code et de la partager.",
  "the-result": "Le résultat",
  "p-10":
    "Les nouveaux réglages sont arrivés chez tous les clients le 18 novembre 2025. Dans le plan de l’équipe pour le deuxième trimestre 2026, 8 travaux de design sur 15 étaient des prototypes. C’est le plan, et il ne compte pas ce qui a été livré.",
  "p-11":
    "D’autres équipes construisent désormais sur ces réglages. Un an après le lancement, d’autres ingénieurs avaient construit les deux tiers des pages de réglages sur le même framework, et les notes de version avaient annoncé 35 nouveaux réglages venus de six équipes. Une équipe y a construit les commandes de fonctionnalités : 63 interrupteurs, dont 20 que les administrateurs des assureurs peuvent changer eux-mêmes.",
  "p-12":
    "Des réglages plus faciles à trouver demandent moins d’aide. Les tickets de changement de configuration adressés au support ont baissé d’environ un tiers, de 24 par mois sur les trois mois précédant le lancement à 17 par mois sur l’année suivante. À partir d’avril 2026, le support a reçu 2 demandes de modification des réglages passés dans l’application, contre 34 au cours des huit mois précédents.",
  "p-13":
    "Je n’ai pas de chiffre avant et après pour la pratique elle-même. Elle a aussi une limite : les prototypes ne sont pas encore exigés avant que l’entreprise décide d’investir, alors ils pèsent moins sur la feuille de route qu’ils ne le pourraient.",
  "what-i-would-do-next": "Ce que je ferais ensuite",
  "p-14":
    "Ajouter une étape de design à la décision d’investissement. Un prototype vérifierait qu’une solution est réalisable avant que l’argent soit approuvé. Quand le design produit quelque chose que l’on peut toucher, l’entreprise se range derrière.",
} satisfies typeof En.fidelityByIntent;
