import type * as En from "../en/ask";

// en/ask.ts takes its strings from an as const object, so its type is made of English
// literals. Widen them so the shape is checked without requiring the English words.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

// Les mots propres au widget Ask Jason. Les réponses de l’API s’affichent telles quelles,
// donc en anglais : `englishOnly` le dit. Starters : 40 caractères au plus par libellé.
export const ask = {
  greeting: "Posez-moi vos questions sur mon travail, ma façon de diriger ou mes écrits.",
  placeholder: "Question sur mon travail ou mes écrits",
  followUpPlaceholder: "Poser une autre question",
  closedLabel: "Chat fermé · écrivez-moi",
  starters: [
    {
      label: "Diriger et livrer du code, comment ?",
      prompt: "Comment dirigez-vous le design tout en continuant à livrer du code ?",
    },
    {
      label: "L’i18n chez Klaviyo : ça a donné quoi ?",
      prompt: "Que s’est-il passé avec l’internationalisation chez Klaviyo ?",
    },
    {
      label: "Que cherchez-vous en recrutant ?",
      prompt: "Que recherchez-vous lorsque vous recrutez des designers ?",
    },
  ],
  lines: {
    ended: "Cette conversation est terminée.",
    resting: "Le chat est en pause pour le moment.",
    network: "Le chat n’a pas répondu. Vérifiez votre connexion et réessayez.",
    contact: "Vous pouvez me joindre directement :",
  },
  englishOnly: "Les réponses sont rédigées en anglais.",
  name: "Demander à Jason",
  tryOne: "Essayez l’une de ces questions",
  verification: "Vérification",
  quickCheck: "Une petite vérification avant de commencer",
  standInChallenge: "Défi de remplacement",
  orEmail: "ou écrivez-moi",
  askAbout: "Poser une question sur {title}",
  checking: "Vérification…",
  over: "{n} de trop",
  left: "{n} restants",
  tryAgain: "Réessayer",
  verify: "Vérifier",
  you: "Vous",
  jasonAi: "Jason · IA",
  updated: "Mis à jour",
  stopped: "Arrêté",
  send: "Envoyer",
  stop: "Arrêter",
  oneLeft: "1 question restante",
  manyLeft: "{n} questions restantes",
  yourQuestion: "Votre question",
  enterSends: "Entrée envoie, Maj et Entrée ajoutent une ligne. ",
  errorPrefix: "Erreur : ",
  connecting: "Connexion…",
  closeChat: "Fermer le chat (échap)",
  conversation: "Conversation",
  jumpToLatest: "Aller au dernier message",
  didntSend: "Non envoyé",
  from: "D’après",
  opensInNewTab: "(s’ouvre dans un nouvel onglet)",
  sources: "Sources de cette réponse",
  announce: {
    verificationNeeded: "Vérification requise",
    answering: "Jason répond",
    answerUpdated: "Réponse mise à jour. ",
    oneLeft: "1 question restante",
    noneLeft: "Plus aucune question",
    stopped: "Arrêté",
    answerReadyOne: "Réponse prête, {n} paragraphe",
    answerReadyMany: "Réponse prête, {n} paragraphes",
  },
} satisfies Widen<typeof En.ask>;
