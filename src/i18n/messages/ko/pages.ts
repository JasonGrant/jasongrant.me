import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names stay in src/content and render with lang="en".

export const site = {
  jobTitle: "프로덕트 디자인 디렉터",
  bio: "Jason Grant는 디자인 엔지니어링 리더입니다. 프로덕션 코드를 직접 배포하는 시니어 프로덕트 디자인 리더로, Hi Marley에서 프로덕트 디자인을 이끌고 AI 프로덕트 스튜디오 Hypoth를 설립했습니다. 이전에는 Klaviyo와 Vertex Pharmaceuticals에서 디자인 팀을 이끌며 디자인 조직을 처음부터 만들었습니다.",
  siteTitle: "jasongrant.me",
  expertise: [
    "디자인 엔지니어링",
    "디자인 리더십",
    "AI 네이티브 프로덕트 디자인",
    "디자인 시스템",
    "프로덕트 디자인",
    "프롬프트 엔지니어링",
    "프로토타이핑",
    "디자인 팀 빌딩",
    "포스트 Figma 디자인",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — 프로덕션 코드를 배포하는 디자인 리더",
    description: site.bio,
    ogDescription:
      "Hi Marley 프로덕트 디자인 디렉터. AI 프로덕트 스튜디오 Hypoth 설립자. Substack에서 Designing Forward를 연재합니다.",
    twitterDescription: "Hi Marley 프로덕트 디자인 디렉터. AI 프로덕트 스튜디오 Hypoth 설립자.",
  },
  experience: {
    title: "경력",
    description:
      "Jason Grant의 시간순 경력: Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. 수치로 본 성과와 디자인 엔지니어링 실무.",
    ogTitle: "경력 — jasongrant.me",
    ogDescription: "수치로 정리한 시간순 경력.",
  },
  writing: {
    title: "글",
    description:
      "디자인 리더십, AI 네이티브 프로덕트 작업, 포스트 Figma 크래프트에 대한 글. Substack Designing Forward의 선별·보관 글.",
    ogTitle: "글 — jasongrant.me",
    ogDescription: "Substack Designing Forward의 선별·보관 글.",
  },
  colophon: {
    title: "콜로폰",
    description:
      "jasongrant.me의 서체, 프레임워크, 호스팅, 디자인 토큰. Next.js 15와 React 19, 순수 CSS로 직접 만들었습니다.",
    ogTitle: "콜로폰 — jasongrant.me",
    ogDescription: "서체, 프레임워크, 호스팅, 디자인 토큰.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "저는 <em>프로덕션 코드를 배포하는</em> 디자인 리더입니다<dot>.</dot> Hi Marley에서 디자인을 이끌고, AI 프로덕트 스튜디오 <em>Hypoth</em>를 설립했습니다<dot>.</dot>",
  context:
    "<marley>Hi Marley</marley>에서 프로덕트 디자인을 이끌며, 프런트엔드를 하나의 디자인 시스템으로 통합하고, AI 네이티브 경험을 처음부터 끝까지 설계하며, 엔지니어링과 나란히 프로덕션 코드를 배포하고 있습니다. 그 전에는 <klaviyo>Klaviyo</klaviyo>와 <vertex>Vertex</vertex>에서 디자인 팀을 이끌었고, 두 곳 모두에서 디자인 조직을 처음부터 만들었습니다. AI 프로덕트를 만드는 작은 스튜디오 <hypoth>Hypoth</hypoth>도 설립했습니다. 그곳에서는 질문을 먼저 쓰고, 좁게 배포합니다.",
  now: [
    "<hi-marley>Hi Marley</hi-marley>에서 디자인 리딩",
    "Hypoth에서 <wren>Wren</wren>과 <olllo>Olllo</olllo> 개발",
    "Substack에 <substack>Designing Forward</substack> 연재",
  ],
  updated: (f: Formatter) => `${f.monthYear(2026, 5)} 업데이트`,
  workHeading: "주요 작업",
  writingHeading: "선별한 글",
  allWriting: "Substack의 모든 글",
  currentExperiments: "진행 중인 실험",
} satisfies typeof En.home;

// Work entries by id. `sentences` is the home-page description split into sentences, so
// the depth dial can show the first alone. `bullets` are the Experience page.
export const work = {
  entries: {
    "hi-marley": {
      role: "프로덕트 디자인 디렉터",
      stage: "인슈어테크 · 시리즈 B",
      sentences: [
        "CPO에게 보고하며 모든 프로덕트 영역의 디자인을 이끕니다.",
        "프로덕션 코드, Figma 오버레이, 인터랙티브 Vercel 프로토타입 사이트의 3단계 디자인 충실도 모델을 도입해, 기본값이 아니라 의도에 따라 고르게 했습니다.",
        "네 개의 레거시 컴포넌트 라이브러리를 하나의 프로덕션 디자인 시스템으로 통합했습니다.",
      ],
      bullets: [
        "프로덕션 코드, Figma 오버레이, 인터랙티브 Vercel 프로토타입 사이트의 3단계 디자인 충실도 모델을 도입해, 기본값이 아니라 의도에 따라 고르게 했습니다. 단일 충실도 핸드오프를 각 단계가 쓰임새를 입증하는 체계로 바꿨습니다.",
        "네 개의 레거시 컴포넌트 라이브러리를 모든 프로덕트 영역이 쓰는 하나의 프로덕션 디자인 시스템으로 통합했습니다.",
        "핸드오프 대신 팀과 나란히 프로덕션 코드를 배포하며 디자인을 엔지니어링 워크플로에 녹여 넣었습니다.",
      ],
    },
    hypoth: {
      role: "설립자",
      stage: "",
      sentences: [
        "AI 프로덕트 스튜디오입니다.",
        "계속 머릿속을 떠나지 않는 질문에서 시작해, 그 질문을 검증할 실험을 만듭니다.",
      ],
      bullets: [
        "가설 중심 실험의 연속으로 짜인 스튜디오를 설립했습니다. 방식은 이렇습니다. 질문을 먼저 쓰고, 좁게 배포하고, 결과가 어떻든 후속 노트나 회고를 공개합니다.",
        "현재 베타 단계의 Wren과 구상 단계의 Olllo, 두 가지 실험을 진행하고 있습니다. 세 번째인 AI 대화형 인터페이스(H-04)는 스튜디오 공개 채널 v1이 확정될 때까지 미뤘습니다.",
      ],
    },
    klaviyo: {
      role: "시니어 매니저 → 프로덕트 디자인 디렉터",
      stage: "마테크 · 시리즈 D에서 IPO까지",
      sentences: [
        "디자인 부사장이 떠난 뒤 80명 규모 디자인 조직 전체의 디자인 품질 결정권을 홀로 맡았고, PRD의 주요 디자인 승인자였습니다.",
        "디자인 조직이 12명에서 80명으로 성장하는 동안 디자인 시스템, 콘텐츠 디자인, 국제화 세 팀을 처음부터 만들었고, 그 안에서 Ascent 디자인 시스템도 구축했습니다.",
        (f: Formatter) =>
          `무료에서 유료로의 전환 테스트를 포함한 그로스 실험을 진행해, 28일 전환율을 절대치로 ${f.signedPercent(0.007)} 끌어올렸고 전체 출시(GA)로 이어졌습니다.`,
      ],
      bullets: [
        (f: Formatter) =>
          `디자인 부사장이 떠난 뒤 ${f.number(80)}명 규모 디자인 조직 전체의 디자인 품질 결정권을 홀로 맡았습니다. 벤처와 AI를 포함한 모든 프로덕트 영역에서 ${f.number(160)}건 이상의 디자인 리뷰를 단독으로 승인했습니다.`,
        (f: Formatter) =>
          `디자인 시스템, 콘텐츠 디자인, 국제화 세 팀을 처음부터 만들어 IC ${f.number(16)}명과 매니저 ${f.number(2)}명 규모로 키웠고, 같은 기간 디자인 조직은 ${f.number(12)}명에서 ${f.number(80)}명으로 확장되었습니다.`,
        (f: Formatter) =>
          `Ascent 디자인 시스템의 창립 PM, 디자이너, 시스템 아키텍트로서 디자인 토큰 약 ${f.number(1000)}개, 신규 컴포넌트 ${f.number(50)}개 이상을 만들었고, 레거시 폼 컴포넌트 약 ${f.number(2700)}개 중 ${f.number(2203)}개를 교체했습니다.`,
        (f: Formatter) =>
          `전사 국제화 이니셔티브의 디자인 전략을 이끌었습니다. ${f.quarter(2, 2024)}에 플랫폼 최초의 비영어 언어로 프랑스어를 출시했고, ${f.quarter(3, 2024)}까지 다섯 개 언어를 더했습니다.`,
        (f: Formatter) =>
          `무료에서 유료로의 전환 테스트를 포함한 그로스 실험을 진행해, 28일 전환율을 절대치로 ${f.signedPercent(0.007)} 끌어올렸고 전체 출시(GA)로 이어졌습니다.`,
      ],
    },
    vertex: {
      role: "디자인 총괄",
      stage: "제약 · 상장사",
      sentences: [
        "경험 디자인 팀을 처음부터 만들고 이끌었습니다.",
        "디자인 시스템을 만들었습니다.",
        "생물학, 화학, 임상, 경영진 지식 관리 전반의 플랫폼 통합을 두고 C레벨과 협업했습니다.",
      ],
      bullets: [
        "포춘 500대 바이오 기업 안에서 경험 디자인 팀을 처음부터 만들고 이끌었습니다.",
        "회사 최초의 디자인 시스템을 만들어 생물학, 화학, 임상, 경영진 지식 관리에 흩어진 도구를 통합했습니다.",
        "플랫폼 통합 전략을 두고 C레벨에게 보고하고 함께 일했습니다.",
      ],
    },
  },
  present: "현재",
  links: { ascent: "Ascent 디자인 시스템" },
  experiments: {
    wren: {
      stage: "베타",
      description: "저장한 글이 어디서든 들을 수 있는 짧고 개인적인 팟캐스트가 됩니다.",
    },
    olllo: { stage: "", description: "일하는 사람들을 위한 커리어 성장 트래커입니다." },
  },
} satisfies typeof En.work;

export const writing = {
  // Blurbs by the slug at the end of each post's address.
  blurbs: {
    "your-org-chart-decides-your-speed":
      "구조가 의지를 이깁니다. 팀 토폴로지가 디자인의 배포 속도 상한을 어떻게 정하는지 다룹니다.",
    "execution-collapsed-direction-didnt":
      "AI가 디자인 작업의 제작 레이어를 흡수하고 있습니다. 남는 것은 무엇이고, 왜 그것이 더 중요해지는지 이야기합니다.",
    "post-figma-design-real-ui-real-data":
      "디자인 도구가 프로덕트와 분리된 별개의 공간이 아니게 될 때 무슨 일이 벌어지는지 다룹니다.",
    "design-isnt-dead-it-just-needs-to":
      "프로덕트 디자인을 크래프트 트랙과 리더십 트랙으로 나누자는 주장, 그리고 둘 다 시니어여야 하는 이유입니다.",
    "why-every-company-needs-a-ux-engineer":
      "핸드오프 문제를 해결하는 하이브리드 역할. 무엇이고, 무엇이 아니며, 누구를 채용해야 하는지 이야기합니다.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "경력",
  lede: "운영자와 설립자를 오간 커리어 전반의 디자인 엔지니어링 리더십입니다. 성과는 가능한 한 수치로 적었습니다.",
  currentExperiments: "진행 중인 실험:",
  forRecruiters: "채용 담당자께",
  resume: "↓ 이력서 (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "글",
  lede: "디자인 리더십, AI 네이티브 프로덕트 작업, 포스트 Figma 크래프트에 대한 글입니다. <substack>Designing Forward</substack>에 발행합니다.",
  selected: "선별",
  allPosts: "전체 글",
  subscribeVia: "구독 방법",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "콜로폰",
  p1: "이 사이트는 Next.js 15(App Router)와 React 19로, 순수 CSS 모듈과 CSS 커스텀 프로퍼티만 써서 직접 만들었습니다. 디자인 시스템 라이브러리도, CSS-in-JS도 없고, Next.js 자체 외의 빌드 단계도 없습니다. 호스팅은 <vercel>Vercel</vercel>입니다.",
  p2: "서체 세 가지를 라틴 서브셋만 골라 <code>next/font/google</code>로 제공합니다. <petrona>Petrona</petrona>는 디스플레이 이탤릭을, 본문과 UI는 <funnel>Funnel Sans</funnel>를, 메타데이터와 작은 라벨은 <dmmono>DM Mono</dmmono>를 씁니다.",
  p3: "소스는 <github>GitHub</github>에 있습니다. 어느 페이지든 소스 보기로 <codehead>head</codehead> 맨 위의 빌드 크레딧 주석을 볼 수 있습니다.",
  framework: "프레임워크",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "호스팅",
  hostingValue: "Vercel · Analytics + Speed Insights (논블로킹)",
  styling: "스타일링",
  stylingValue: "CSS Modules · 커스텀 프로퍼티 토큰 · 전처리기 없음",
  type: "서체",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "색상",
  gates: "품질 게이트",
  lighthouseDesktop: "lighthouse · 데스크톱",
  lighthouseMobile: "lighthouse · 모바일",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "axe-core 위반 0건",
  gateNote:
    "마지막 확인 2026-05-12. 95점 미만인 항목이나 심각한 axe 위반이 있으면 병합이 차단됩니다. <workflow>.github/workflows/quality.yml</workflow>을 참고하세요.",
  reveal: "등장 효과",
  revealValue: "IntersectionObserver, JS 선택 적용 (JS가 꺼진 방문자에게는 콘텐츠가 즉시 보임)",
  domain: "도메인 및 TLS",
  domainValue:
    "jasongrant.me · DNS는 <cloudflare>Cloudflare</cloudflare> · TLS는 <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "뉴스레터",
  newsletterValue: "Substack의 <substack>Designing Forward</substack>",
  p4: "한국어 페이지는 <petrona2>Noto Serif KR</petrona2>과 <funnel2>Noto Sans KR</funnel2>를 추가로 사용하며, 해당 페이지에서만 불러옵니다.",
  bar: "설정 바",
  barValue: "분량, 테마, 언어, 접근성, 검사, 게이트, Ask Jason을 모든 페이지에서",
  themes: "테마",
  themesValue: "다크, 라이트, 고대비. 각각 WCAG 2.1 AA 기준으로 확인했습니다",
  languages: "언어",
  languagesValue:
    "영어, 프랑스어, 독일어, 스페인어, 포르투갈어, 이탈리아어, 한국어. 영어를 제외한 모든 언어는 기계 번역이며 그렇게 표시됩니다.",
  repo: "저장소",
} satisfies typeof En.colophon;
