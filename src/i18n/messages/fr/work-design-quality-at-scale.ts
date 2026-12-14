import type * as En from "../en/work-design-quality-at-scale";

// Design Quality at Scale in French. Machine translation of the English file of the same name.
export const designQualityAtScale = {
  "the-problem": "Le problème",
  "p-1":
    "Avant 2023, c’était un manager qui décidait si un design passait en revue. Les revues se tenaient devant un large public de responsables du design, et les retours restaient en surface.",
  "p-2":
    "À une douzaine de personnes, la qualité peut tenir aux habitudes de chaque designer. À 80, elle ne le peut plus. Il faut que quelqu’un la construise comme un système, et ce système doit tenir un niveau d’exigence sans devenir un goulot d’étranglement ni faire perdre la confiance des designers.",
  "what-i-decided": "Ce que j’ai décidé",
  "p-3":
    "J’ai traité la revue comme un produit et j’en ai livré trois versions en 18 mois environ.",
  "table-1": {
    caption: "Ce que j’ai décidé",
    header: ["Version", "Comment ça marchait", "Ce que nous avons appris"],
    rows: [
      [
        "Revue asynchrone, premier semestre 2023",
        "Tout le travail de design était vérifié par rapport aux guidelines avant d’arriver à l’ingénierie",
        "Les designers ne pouvaient pas poser de questions au relecteur, et les retours arrivaient souvent trop tard pour agir",
      ],
      [
        "Contrôle avant transmission, 2024",
        "Les designers et leurs managers étaient responsables de la qualité. Les ingénieurs cherchaient dans chaque transmission les problèmes d’implémentation et la dette technique",
        "Les designers ont vu dans le formulaire un manque de confiance. Il a donné plus de travail aux managers",
      ],
      [
        "Deux revues, septembre 2024",
        "Une revue en amont pour chaque projet, puis une revue en direct obligatoire avant la transmission",
        "Une seule personne pour décider, c’était plus facile à joindre, et les designers trouvaient les retours plus cohérents et plus approfondis",
      ],
    ],
  },
  "p-4":
    "<strong>Retirer mon propre processus.</strong> La revue asynchrone était la mienne. Elle allait plus en profondeur que ce qui existait avant et avait apaisé les premières tensions avec l’ingénierie. Je l’ai remplacée quand même, et cela voulait dire demander à l’organisation de changer ses habitudes deux fois en un an.",
  "p-5":
    "<strong>Garder le standard et changer la façon de l’appliquer.</strong> J’avais écrit une checklist de design de 81 points en 17 sections. Elle fixait un objectif : au moins 90 % d’un design construit à partir du design system. Les designers disaient que la checklist et le processus leur paraissaient longs. Elle est devenue un guide à utiliser tout au long du travail, alors qu’elle avait été un point de contrôle à la fin.",
  "p-6":
    "<strong>Garder un seul responsable.</strong> À cette taille, j’aurais pu déléguer la revue. J’ai gardé la décision finale, parce qu’un niveau d’exigence sans responsable unique dérive. Cela aidait côté temps et disponibilité, puisqu’il n’y avait qu’une personne à aller voir. Les designers trouvaient les retours plus cohérents et plus approfondis. Je pouvais dire quels points n’étaient pas négociables et lesquels il revenait à l’équipe de résoudre.",
  "what-a-good-handoff-looked-like": "À quoi ressemblait une bonne transmission",
  "p-7":
    "Des règles sont plus faciles à suivre quand on peut les voir appliquées. Entre le 25 mai et le 3 juin 2024, j’ai construit un template de transmission dans Figma qui montrait à quoi ressemblait l’excellence, avec la localisation intégrée à chaque transmission.",
  "p-8":
    "J’ai aussi écrit les règles des annonces à l’intérieur du produit : quel pattern utiliser, à quelle fréquence il peut apparaître et qui l’approuve. Elles ont été adoptées telles quelles.",
  "the-result": "Le résultat",
  "p-9":
    "La troisième version a rendu la revue obligatoire au début et à la fin de chaque projet. J’ai passé en revue et approuvé plus de 160 designs au second semestre 2024. La checklist a continué de servir après avoir cessé d’être un point de contrôle.",
  "p-10":
    "Les équipes avaient leur réponse pendant la revue elle-même. Si un design demandait plus de travail, elles revenaient en général quelques jours plus tard, ou au bout d’une semaine environ pour un travail complexe, pour une vérification informelle. Elles pouvaient alors avancer en confiance.",
  "p-11":
    "Ce qui indique que cela a aidé, c’est surtout ce que les gens m’ont dit. Le produit, le design et l’ingénierie se sentaient mieux soutenus et avaient un chemin clair vers la réussite. Les managers savaient mieux comment guider les designers quand ils passaient en revue le travail en cours pendant leurs 1:1.",
  "p-12":
    "Voici ce que cela ne montre pas. Il n’existe aucune mesure de la qualité du design avant et après, et un nombre de revues ne dit rien d’une éventuelle amélioration du produit.",
  "what-i-would-do-next-time": "Ce que je ferais la prochaine fois",
  "p-13":
    "Mesurer la qualité avant de changer le processus, pour avoir ensuite un point de comparaison. Les résistances m’ont aussi appris à séparer un standard de la façon dont il est appliqué. Les gens contestaient un formulaire. Le standard, lui, a survécu.",
} satisfies typeof En.designQualityAtScale;
