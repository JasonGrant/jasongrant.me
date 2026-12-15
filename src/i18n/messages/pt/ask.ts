import type * as En from "../en/ask";

// The Ask Jason widget's own words. Everything the chat API sends back is shown unchanged,
// so on non-English pages the answers stay in English; `englishOnly` says so.
// The English `ask` keeps the literal types of src/content/ask.ts (`as const`), so a
// translation cannot satisfy them. Check the shape against the widened type, then expose it
// as the English type so the catalog composes.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

const translated = {
  greeting: "Pergunte sobre meu trabalho, como eu lidero ou o que escrevi.",
  placeholder: "Pergunte sobre meu trabalho ou meus textos",
  followUpPlaceholder: "Faça outra pergunta",
  closedLabel: "Chat fechado · escreva para mim",
  starters: [
    {
      label: "Como você lidera e ainda escreve código?",
      prompt: "Como você lidera design e ainda entrega código?",
    },
    {
      label: "O que rolou com i18n na Klaviyo?",
      prompt: "O que aconteceu com a internacionalização na Klaviyo?",
    },
    {
      label: "O que você busca ao contratar?",
      prompt: "O que você busca ao contratar designers?",
    },
  ],
  lines: {
    ended: "Esta conversa terminou.",
    resting: "O chat está descansando por ora.",
    network: "O chat não respondeu. Verifique sua conexão e tente de novo.",
    contact: "Você pode falar comigo diretamente:",
  },
  englishOnly: "As respostas são escritas em inglês.",
  name: "Pergunte ao Jason",
  tryOne: "Experimente uma destas",
  verification: "Verificação",
  quickCheck: "Uma checagem rápida antes de começar",
  standInChallenge: "Desafio provisório",
  orEmail: "ou me escreva",
  askAbout: "Perguntar sobre {title}",
  checking: "Verificando…",
  over: "{n} a mais",
  left: "faltam {n}",
  tryAgain: "Tentar de novo",
  verify: "Verificar",
  you: "Você",
  jasonAi: "Jason · IA",
  updated: "Atualizado",
  stopped: "Interrompido",
  send: "Enviar",
  stop: "Parar",
  oneLeft: "1 pergunta restante",
  manyLeft: "{n} perguntas restantes",
  yourQuestion: "Sua pergunta",
  enterSends: "Enter envia; Shift e Enter pulam uma linha. ",
  errorPrefix: "Erro: ",
  connecting: "Conectando…",
  closeChat: "Fechar o chat (esc)",
  conversation: "Conversa",
  jumpToLatest: "Ir para a mais recente",
  didntSend: "Não enviada",
  from: "De",
  opensInNewTab: "(abre em nova aba)",
  sources: "Fontes desta resposta",
  announce: {
    verificationNeeded: "Verificação necessária",
    answering: "Jason está respondendo",
    answerUpdated: "Resposta atualizada. ",
    oneLeft: "1 pergunta restante",
    noneLeft: "Nenhuma pergunta restante",
    stopped: "Interrompido",
    answerReadyOne: "Resposta pronta, {n} parágrafo",
    answerReadyMany: "Resposta pronta, {n} parágrafos",
  },
} satisfies Widen<typeof En.ask>;

export const ask = translated as unknown as typeof En.ask;
