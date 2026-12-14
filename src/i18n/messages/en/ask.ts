import { ask as base } from "@/content/ask";

// The Ask Jason widget's own words (spec 009). Everything the chat API sends back is shown
// unchanged, so on non-English pages the answers stay in English; `englishOnly` says so
// (research R15). Client-safe: strings only, with {name} placeholders.
// Widened on purpose: the source in src/content/ask.ts is `as const`, and a translation must
// be able to satisfy this type with different strings.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

const source = {
  greeting: base.greeting,
  placeholder: base.placeholder,
  followUpPlaceholder: base.followUpPlaceholder,
  closedLabel: base.closedLabel,
  starters: base.starters.map((s) => ({ label: s.label, prompt: s.prompt })),
  lines: { ...base.lines },
  englishOnly: "Answers are written in English.",
  name: "Ask Jason",
  tryOne: "Try one of these",
  verification: "Verification",
  quickCheck: "Quick check before we start",
  standInChallenge: "Stand-in challenge",
  orEmail: "or email me",
  askAbout: "Ask about {title}",
  checking: "Checking…",
  over: "{n} over",
  left: "{n} left",
  tryAgain: "Try again",
  verify: "Verify",
  you: "You",
  jasonAi: "Jason · AI",
  updated: "Updated",
  stopped: "Stopped",
  send: "Send",
  stop: "Stop",
  oneLeft: "1 question left",
  manyLeft: "{n} questions left",
  yourQuestion: "Your question",
  enterSends: "Enter sends, Shift and Enter add a line. ",
  errorPrefix: "Error: ",
  connecting: "Connecting…",
  closeChat: "Close chat (esc)",
  conversation: "Conversation",
  jumpToLatest: "Jump to latest",
  didntSend: "Didn't send",
  from: "From",
  opensInNewTab: "(opens in new tab)",
  sources: "Sources for this answer",
  announce: {
    verificationNeeded: "Verification needed",
    answering: "Jason is answering",
    answerUpdated: "Answer updated. ",
    oneLeft: "1 question left",
    noneLeft: "No questions left",
    stopped: "Stopped",
    answerReadyOne: "Answer ready, {n} paragraph",
    answerReadyMany: "Answer ready, {n} paragraphs",
  },
};

export const ask: Widen<typeof source> = source;
