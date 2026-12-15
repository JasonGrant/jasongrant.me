import type * as En from "../en/ask";

// en/ask.ts takes some strings from an `as const` source, so their English types are
// literals. This widens them so a translation is checked for shape, not for English text.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

// Everything the chat API sends back is shown unchanged, so the answers stay in English;
// `englishOnly` says so. Client-safe: strings only, with {name} placeholders.
export const ask = {
  greeting:
    "Fragen Sie mich zu meiner Arbeit, zu meiner Führung oder zu dem, was ich geschrieben habe.",
  placeholder: "Fragen zu Arbeit oder Texten",
  followUpPlaceholder: "Rückfrage stellen",
  closedLabel: "Chat geschlossen · mailen Sie mir",
  starters: [
    {
      label: "Führen und Code liefern: wie geht das?",
      prompt: "Wie führen Sie ein Designteam und liefern trotzdem selbst Code?",
    },
    {
      label: "Was geschah mit i18n bei Klaviyo?",
      prompt: "Was ist bei Klaviyo mit der Internationalisierung passiert?",
    },
    {
      label: "Worauf achten Sie beim Einstellen?",
      prompt: "Worauf achten Sie, wenn Sie Designerinnen und Designer einstellen?",
    },
  ],
  lines: {
    ended: "Das Gespräch ist hier zu Ende.",
    resting: "Der Chat macht gerade Pause.",
    network:
      "Der Chat hat nicht geantwortet. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    contact: "Sie erreichen mich direkt:",
  },
  englishOnly: "Antworten erscheinen auf Englisch.",
  name: "Jason fragen",
  tryOne: "Zum Beispiel",
  verification: "Verifizierung",
  quickCheck: "Kurze Prüfung vorab",
  standInChallenge: "Ersatzaufgabe",
  orEmail: "oder schreiben Sie mir",
  askAbout: "Fragen zu {title}",
  checking: "Prüfe…",
  over: "{n} zu viel",
  left: "{n} übrig",
  tryAgain: "Erneut versuchen",
  verify: "Prüfen",
  you: "Sie",
  jasonAi: "Jason · KI",
  updated: "Aktualisiert",
  stopped: "Gestoppt",
  send: "Senden",
  stop: "Stopp",
  oneLeft: "Noch 1 Frage",
  manyLeft: "Noch {n} Fragen",
  yourQuestion: "Ihre Frage",
  enterSends: "Enter sendet, Umschalt und Enter fügen eine Zeile ein. ",
  errorPrefix: "Fehler: ",
  connecting: "Verbinde…",
  closeChat: "Chat schließen (esc)",
  conversation: "Gespräch",
  jumpToLatest: "Zum Neuesten",
  didntSend: "Nicht gesendet",
  from: "Quelle",
  opensInNewTab: "(öffnet in neuem Tab)",
  sources: "Quellen zu dieser Antwort",
  announce: {
    verificationNeeded: "Verifizierung nötig",
    answering: "Jason antwortet",
    answerUpdated: "Antwort aktualisiert. ",
    oneLeft: "Noch 1 Frage",
    noneLeft: "Keine Fragen mehr",
    stopped: "Gestoppt",
    answerReadyOne: "Antwort fertig, {n} Absatz",
    answerReadyMany: "Antwort fertig, {n} Absätze",
  },
} satisfies Widen<typeof En.ask>;
