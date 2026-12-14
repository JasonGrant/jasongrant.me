import type * as En from "../en/ask";

// English `ask` takes its values from `content/ask`, which is `as const`, so its literal
// types would reject any other language. This widens strings and keeps the shape identical.
export type Wide<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Wide<U>[]
    : T extends object
      ? { [K in keyof T]: Wide<T[K]> }
      : T;

export const ask = {
  greeting: "Pregúntame por mi trabajo, cómo lidero o qué he escrito.",
  placeholder: "Pregunta por mi trabajo o mis textos",
  followUpPlaceholder: "Haz otra pregunta",
  closedLabel: "Chat cerrado · escríbeme",
  starters: [
    {
      label: "¿Cómo lideras y sigues programando?",
      prompt: "¿Cómo lideras el diseño y sigues enviando código a producción?",
    },
    {
      label: "¿Qué pasó con i18n en Klaviyo?",
      prompt: "¿Qué pasó con la internacionalización en Klaviyo?",
    },
    {
      label: "¿Qué buscas al contratar?",
      prompt: "¿Qué buscas cuando contratas a diseñadores?",
    },
  ],
  lines: {
    ended: "Aquí termina esta conversación.",
    resting: "El chat está descansando por ahora.",
    network: "El chat no respondió. Revisa tu conexión e inténtalo de nuevo.",
    contact: "Puedes escribirme directamente:",
  },
  englishOnly: "Las respuestas están escritas en inglés.",
  name: "Preguntar a Jason",
  tryOne: "Prueba una de estas",
  verification: "Verificación",
  quickCheck: "Una comprobación rápida antes de empezar",
  standInChallenge: "Reto provisional",
  orEmail: "o escríbeme por correo",
  askAbout: "Preguntar sobre {title}",
  checking: "Comprobando…",
  over: "{n} de más",
  left: "{n} restantes",
  tryAgain: "Reintentar",
  verify: "Verificar",
  you: "Tú",
  jasonAi: "Jason · IA",
  updated: "Actualizado",
  stopped: "Detenido",
  send: "Enviar",
  stop: "Detener",
  oneLeft: "Queda 1 pregunta",
  manyLeft: "Quedan {n} preguntas",
  yourQuestion: "Tu pregunta",
  enterSends: "Intro envía, Mayús e Intro añaden una línea. ",
  errorPrefix: "Error: ",
  connecting: "Conectando…",
  closeChat: "Cerrar el chat (esc)",
  conversation: "Conversación",
  jumpToLatest: "Ir al último",
  didntSend: "No se envió",
  from: "De",
  opensInNewTab: "(se abre en una pestaña nueva)",
  sources: "Fuentes de esta respuesta",
  announce: {
    verificationNeeded: "Se necesita verificación",
    answering: "Jason está respondiendo",
    answerUpdated: "Respuesta actualizada. ",
    oneLeft: "Queda 1 pregunta",
    noneLeft: "No quedan preguntas",
    stopped: "Detenido",
    answerReadyOne: "Respuesta lista, {n} párrafo",
    answerReadyMany: "Respuesta lista, {n} párrafos",
  },
} satisfies Wide<typeof En.ask>;
