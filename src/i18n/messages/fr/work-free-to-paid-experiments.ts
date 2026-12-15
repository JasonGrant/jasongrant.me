import type * as En from "../en/work-free-to-paid-experiments";

// Free-to-Paid Experiments in French. Machine translation of the English file of the same name.
export const freeToPaidExperiments = {
  "the-problem": "Le problème",
  "p-1":
    "Les clients gratuits ne passaient pas au payant, même quand ils atteignaient les limites de leur forfait. Ils ne savaient probablement pas ce qui leur manquait. Les fonctionnalités réservées aux forfaits payants n’étaient signalées comme telles ni dans le produit ni sur le site marketing.",
  "p-2":
    "Cela m’a donné deux idées à tester. Montrer aux gens à quel point ils étaient proches de leurs limites, ou leur montrer ce qu’ajoute un forfait payant.",
  "the-one-i-pulled": "Celle que j’ai retirée",
  "p-3":
    "Les barres d’utilisation montraient les profils, les e-mails et les SMS d’un forfait gratuit par rapport à leurs limites. Chaque barre était bleue en dessous de 75 % d’utilisation, jaune à partir de 75 % et rouge à 95 % ou plus. L’expérience a été lancée le 21 août 2024.",
  "p-4":
    "La première lecture était mauvaise. L’effet sur la conversion à 7 jours était tendanciellement négatif. L’effet sur l’activation était significativement négatif. L’activation, c’est le nombre de personnes qui ont terminé la configuration et envoyé un nombre défini de campagnes dans les 7 jours suivant leur inscription.",
  "p-5":
    "J’ai pris la décision d’arrêter l’expérience avant son terme, avec l’équipe produit et Product Analytics. Elle s’est terminée le 6 septembre et n’a pas été déployée. Une lecture sur toute la durée prévue aurait été plus propre. Elle aurait aussi laissé devant les clients un changement qui faisait baisser l’activation, alors j’ai renoncé à la lecture propre.",
  "the-one-that-worked": "Celle qui a marché",
  "p-6":
    "La seconde idée était une carte qui énumérait ce qu’ajoute un forfait payant : des limites plus élevées, Klaviyo AI, l’absence de la marque Klaviyo, et une assistance par e-mail et par chat. Un bouton « Passer au forfait supérieur maintenant » se trouvait sous la liste. La carte a été lancée le 1er juillet 2024, avec un mois d’avance sur le calendrier.",
  "p-7":
    "Pour les nouveaux comptes, la conversion dans les 7 jours suivant l’inscription est passée de 3,95 % à 4,50 %, selon les chiffres au 7 août 2024.",
  "what-the-lift-cost": "Ce que la hausse a coûté",
  "p-8":
    "La carte a envoyé plus de comptes vers le paiement, et le taux de finalisation du paiement a baissé de 14 % en valeur relative. En raison de son effet sur l’activation, Product Analytics a recommandé de ne pas la déployer en l’état. Nous avons restreint le déploiement aux comptes gratuits de 250 profils ou plus, et elle est sortie le 21 août.",
  "p-9":
    "La hausse a aussi ses limites. Il s’agit de la conversion à 7 jours des nouveaux comptes. Dans une lecture ultérieure, l’écart à 28 jours, nouveaux comptes et comptes existants réunis, était de 0,21 point de pourcentage, ce qui n’était pas statistiquement significatif.",
  "what-i-decided": "Ce que j’ai décidé",
  "p-10":
    "<strong>Deux petits tests plutôt qu’un grand.</strong> Un seul test à trois bras aurait répondu à plus de questions d’un coup. Deux tests, chacun comparé à une version sans changement, sont sortis plus tôt.",
  "p-11":
    "<strong>Arrêter tôt un test perdant.</strong> Une expérience se fait sur de vrais clients. Une fois l’effet néfaste devenu clair, un graphique plus net n’en valait pas la peine.",
  "what-happened-next": "La suite",
  "p-12":
    "Les données ont montré quelque chose que nous n’avions pas prévu. Les gens cliquaient sur la liste des fonctionnalités payantes de la carte, alors qu’elle ne contenait aucun lien. Notre test suivant devait ajouter une fenêtre qui décrirait ces fonctionnalités plus en détail.",
  "p-13":
    "J’ai écrit les PRD de trois expériences de suivi. En octobre 2024, aucune n’avait commencé.",
  "what-i-would-do-next-time": "Ce que je ferais la prochaine fois",
  "p-14":
    "Décider avant le lancement quel chiffre arrête un test, et à quel niveau. Le test retiré m’a plus appris que le test gagnant. Le plus difficile est de lire une expérience honnêtement du premier coup, y compris les chiffres qui plaident contre votre propre design.",
} satisfies typeof En.freeToPaidExperiments;
