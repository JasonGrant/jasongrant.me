import type * as En from "../en/work-call-voicemail-cards";

// From Sprawl to One Shared Voice Card in French. Machine translation of the English file of the same name.
export const callVoicemailCards = {
  "the-problem": "Le problème",
  "p-1":
    "La demande était modeste : montrer un appel téléphonique dans un dossier. L’endroit où il devait aller ne l’était pas. Quatre composants, sur trois systèmes de styles, affichaient déjà des contenus vocaux dans la conversation. Le composant de messagerie vocale avait été copié plusieurs fois, chaque fois qu’il ne convenait pas à ce dont une équipe avait besoin.",
  "p-2":
    "La pression venait des deux côtés. Deux façons de stocker les données d’appel étaient encore en cours de conception, et une équipe était bloquée en attendant la carte.",
  "what-i-decided": "Ce que j’ai décidé",
  "p-3":
    "<strong>Une famille à la place d’un cinquième cas.</strong> Étendre le composant de messagerie vocale était le plus petit chantier. J’ai recommandé de le remplacer par une seule famille pour tous les contenus vocaux : des parties communes pour l’en-tête, le résumé, le lecteur, la transcription, la traduction et les actions, et des préréglages pour un appel, un message vocal et un récit vocal. Le prix à payer était de prendre aussi en charge le travail sur la messagerie vocale, avec une échéance à tenir.",
  "p-4":
    "<strong>Demander d’abord.</strong> Le 26 octobre 2026, j’ai publié une proposition. Elle posait dix décisions à examiner et se terminait par 25 questions ouvertes, chacune avec un responsable et la raison pour laquelle l’interface en dépendait.",
  "p-5":
    "<strong>Fixer les mots.</strong> Les cartes disent « Transcription » pour la voix convertie en texte, parce que « Transcript » désignait déjà le journal de conversation du dossier. Elles disent « Representative » pour une personne d’un centre d’appels, parce que « Agent » désignait déjà un agent d’assurance.",
  "p-6":
    "<strong>Signaler l’IA une seule fois.</strong> Une première version avait une icône et un deuxième badge « AI-generated ». Nous avons convenu qu’une icône et une couleur le disent, donc les mots n’ont pas à le faire.",
  "the-card": "La carte",
  "p-7":
    "Une seule carte, compacte. Le résumé vient en premier, parce que la plupart du temps il suffit. La lecture vient en deuxième et la transcription en troisième. La ligne en train d’être prononcée est surlignée, et choisir une ligne y saute directement. Les transcriptions plus longues s’ouvrent dans un panneau qui suit la lecture.",
  "p-8":
    "Elle doit aussi fonctionner quand il manque quelque chose. Il y a des états pour un appel encore en traitement, un appel sans transcription et un appel sans enregistrement.",
  "p-9": "J’ai construit le composant moi-même la semaine où j’ai publié la proposition.",
  "the-result": "Le résultat",
  "p-10":
    "La carte d’appel a été livrée en novembre 2026. Une deuxième équipe, en plus de celle qui l’avait demandée, a commencé à utiliser le composant. Le premier assureur doit l’activer en décembre. Je n’ai pas encore de chiffres d’usage ni de mesures sur les tâches.",
  "what-i-would-do-next-time": "Ce que je ferais la prochaine fois",
  "p-11":
    "Publier d’abord la règle commune. Nous nous sommes mis d’accord sur la façon de signaler l’IA pendant que la carte se construisait, si bien qu’une deuxième équipe aurait pu bâtir sur quelque chose qui bougeait encore. Qu’une deuxième équipe choisisse le composant, c’est ce que j’attends d’une pièce partagée. Les règles dont elle dépend devraient être fixées à ce moment-là.",
} satisfies typeof En.callVoicemailCards;
