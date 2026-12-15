import type * as En from "../en/ask";

// The Ask Jason widget's own words (spec 009). Everything the chat API sends back is shown
// unchanged, so the answers stay in English; `englishOnly` says so. Starter labels are at
// most 40 characters. Client-safe: strings only, with {name} placeholders.
export const ask = {
  greeting: "제 작업, 리더십 방식, 쓴 글에 대해 무엇이든 물어보세요.",
  placeholder: "제 작업이나 글에 대해 물어보세요",
  followUpPlaceholder: "이어서 질문하기",
  closedLabel: "채팅 종료 · 이메일 보내기",
  starters: [
    {
      label: "리더이면서 어떻게 코드도 배포하나요?",
      prompt: "디자인 팀을 이끌면서 어떻게 직접 코드도 배포하나요?",
    },
    {
      label: "Klaviyo의 i18n은 어떻게 됐나요?",
      prompt: "Klaviyo에서 국제화(i18n) 작업은 어떻게 진행됐나요?",
    },
    {
      label: "채용할 때 무엇을 보시나요?",
      prompt: "디자이너를 채용할 때 어떤 점을 중요하게 보시나요?",
    },
  ],
  lines: {
    ended: "이 대화는 여기서 끝났습니다.",
    resting: "채팅은 지금 쉬고 있습니다.",
    network: "채팅이 응답하지 않았습니다. 연결을 확인하고 다시 시도해 주세요.",
    contact: "직접 연락하실 수 있습니다:",
  },
  englishOnly: "답변은 영어로 작성됩니다.",
  name: "Jason에게 묻기",
  tryOne: "이 중에서 골라 보세요",
  verification: "확인",
  quickCheck: "시작 전 간단한 확인",
  standInChallenge: "대체 확인 절차",
  orEmail: "또는 이메일 보내기",
  askAbout: "{title}에 대해 묻기",
  checking: "확인 중…",
  over: "{n} 초과",
  left: "{n} 남음",
  tryAgain: "다시 시도",
  verify: "확인",
  you: "나",
  jasonAi: "Jason · AI",
  updated: "업데이트됨",
  stopped: "중단됨",
  send: "보내기",
  stop: "중지",
  oneLeft: "질문 1개 남음",
  manyLeft: "질문 {n}개 남음",
  yourQuestion: "질문",
  enterSends: "Enter로 보내고, Shift와 Enter로 줄을 바꿉니다. ",
  errorPrefix: "오류: ",
  connecting: "연결 중…",
  closeChat: "채팅 닫기 (esc)",
  conversation: "대화",
  jumpToLatest: "최신으로 이동",
  didntSend: "전송되지 않음",
  from: "출처",
  opensInNewTab: "(새 탭에서 열림)",
  sources: "이 답변의 출처",
  announce: {
    verificationNeeded: "확인이 필요합니다",
    answering: "Jason이 답변하는 중입니다",
    answerUpdated: "답변이 업데이트되었습니다. ",
    oneLeft: "질문 1개 남음",
    noneLeft: "남은 질문 없음",
    stopped: "중단됨",
    answerReadyOne: "답변이 준비되었습니다. 문단 {n}개",
    answerReadyMany: "답변이 준비되었습니다. 문단 {n}개",
  },
} satisfies Omit<
  typeof En.ask,
  "greeting" | "placeholder" | "followUpPlaceholder" | "closedLabel" | "starters" | "lines"
> & {
  greeting: string;
  placeholder: string;
  followUpPlaceholder: string;
  closedLabel: string;
  starters: { label: string; prompt: string }[];
  lines: Record<keyof typeof En.ask.lines, string>;
};
