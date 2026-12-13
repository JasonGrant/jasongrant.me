import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names stay in src/content and render with lang="en".

export const site = {
  jobTitle: "프로덕트 디자인·운영 디렉터",
  bio: "Jason Grant는 디자인 엔지니어링 리더입니다. 프로덕션 코드를 직접 배포하는 시니어 프로덕트 디자인 리더로, Hi Marley에서 프로덕트 디자인을 이끌고 AI 프로덕트 스튜디오 Hypoth를 설립했습니다. 이전에는 Klaviyo와 Vertex Pharmaceuticals에서 디자인 팀을 이끌었고, 디자인 팀을 처음부터 만들었습니다.",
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
      "Hi Marley 프로덕트 디자인·운영 디렉터. AI 프로덕트 스튜디오 Hypoth 설립자. Substack에서 Designing Forward를 연재합니다.",
    twitterDescription:
      "Hi Marley 프로덕트 디자인·운영 디렉터. AI 프로덕트 스튜디오 Hypoth 설립자.",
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
      "jasongrant.me의 서체, 프레임워크, 호스팅, 디자인 토큰. Jason Grant가 디자인하고 Claude Code로 만들었으며, Next.js 15와 React 19, 순수 CSS를 씁니다.",
    ogTitle: "콜로폰 — jasongrant.me",
    ogDescription: "서체, 프레임워크, 호스팅, 디자인 토큰.",
  },
} satisfies typeof En.meta;

export const home = {
  // [요약, + 읽기, + 전체]
  headline: [
    "저는 <em>프로덕션 코드를 배포하는</em> 디자인 리더입니다<dot>.</dot>",
    "Hi Marley에서 디자인을 이끌고, AI 프로덕트 스튜디오 <em>Hypoth</em>를 설립했습니다<dot>.</dot>",
    "세 회사에서 디자인 팀을 만들었고, 지금도 직접 작업합니다.",
  ],
  context: [
    "방향을 정하고, 팀을 이끌고, 엔지니어링과 나란히 프로덕트를 만듭니다.",
    "<marley>Hi Marley</marley>에서는 보험 청구 플랫폼을 단계적으로 다시 만들고, 손해사정사가 AI 에이전트와 일하는 방식을 설계합니다. 그 전에는 <klaviyo>Klaviyo</klaviyo>에서 디자인 팀을 이끌었고, 그동안 디자인 조직은 12명에서 80명으로 성장했습니다. <vertex>Vertex</vertex>에서는 첫 UX 채용이었습니다.",
    "2015년부터 디자이너를 관리해 왔고, 직속 보고자는 최대 15명이었습니다. 업무 밖에서는 <hypoth>Hypoth</hypoth>를 운영하며 질문을 먼저 쓰고 작게 배포합니다. 앱 하나는 베타 단계이고, 다른 하나는 공개 회고와 함께 접었습니다.",
  ],
  now: [
    "<hi-marley>Hi Marley</hi-marley>에서 디자인 리딩",
    "Hypoth에서 <wren>Wren</wren> 개발",
    "Substack에 <substack>Designing Forward</substack> 연재",
    "2027년 1월 모든 보험사에 적용할 새 애플리케이션 셸 준비",
    "<olllo>Olllo</olllo>를 접고 이유를 공개",
  ],
  updated: (f: Formatter) => `${f.monthYear(2026, 12)} 업데이트`,
  workHeading: "주요 작업",
  writingHeading: "선별한 글",
  allWriting: "Substack의 모든 글",
  currentExperiments: "실험",
} satisfies typeof En.home;

// Work entries by id. `skim` and `read` are the description at those depths on both pages.
// `results` come strongest first, as in English.
export const work = {
  entries: {
    "hi-marley": {
      role: "프로덕트 디자인·운영 디렉터",
      stage: "인슈어테크 · 시리즈 B",
      skim: "프로덕트 디자인과 운영을 이끌며 CPO에게 보고하고, 제품에서 가장 시니어한 실무 디자이너로 남아 있습니다.",
      read: (f: Formatter) =>
        `이 플랫폼은 상위 30개 손해·재산보험사 중 13곳과 약 ${f.number(30000)}명의 손해사정사 및 보험사 직원이 씁니다. 첫 달의 감사를 바탕으로 디자인 의제를 정했고, 설정부터 애플리케이션 셸까지 단계적으로 제품을 다시 만들었습니다.`,
      results: [
        (f: Formatter) =>
          `하나의 플랫폼이 AI 에이전트, 워크플로, 파트너를 받아들일 수 있도록 애플리케이션 셸을 다시 디자인했습니다. 접었을 때 내비게이션은 페이지의 ${f.percent(0.1)}에서 ${f.percent(0.025, 1)}로 줄어듭니다. 2027년 1월 모든 보험사에 적용되며, 보험사마다 이전 방식으로 되돌릴 수 있는 스위치가 있습니다.`,
        "손해사정사가 끝까지 책임질 수 있는 AI를 디자인했습니다. 청구 스레드에서 위임하고, 한 번의 클릭으로 중단하며, 사람이 필요한 건은 다시 넘겨받습니다.",
        "두 개의 레거시 컴포넌트 라이브러리를 하나의 디자인 시스템으로 정리하는 일을 이끌었고, 코드도 상당 부분 직접 썼습니다.",
        "딥 링크, 검색, 재사용 가능한 페이지 컴포넌트를 갖춘 설정을 다시 만들었고, 대부분을 직접 만들었습니다. 2025년 11월 모든 고객에게 반영되었습니다.",
        "디자인을 정적 목업에서 코드 프로토타입으로 옮겼습니다. Figma에서 탐색하고, 프로토타입에서 결정하고, 검증된 패턴은 프로덕션 코드로 마무리합니다.",
        "2025년 고객 포럼을 위해 1년 앞을 내다본 비전 프로토타입을 만들었고, 12건 이상의 영업 프레젠테이션에서 재사용되어 신규 고객 세 곳을 확보하는 데 기여했습니다.",
        "디자인 팀을 디자이너 한 명에서 세 명으로 키웠고, 5단계 디자인 테크놀로지스트 래더를 만들었습니다.",
      ],
    },
    hypoth: {
      role: "설립자",
      stage: "",
      skim: "AI 프로덕트 스튜디오입니다.",
      read: "프로덕트마다 계속 머릿속을 떠나지 않는 질문에서 시작합니다. 코드를 쓰기 전에 질문을 먼저 적고, 작게 배포해 검증합니다.",
      results: [
        "모든 프로덕트는 먼저 명세를 쓰고, AI로 만든 뒤 명세에 맞게 검증합니다.",
        "Wren의 에피소드는 멀티 에이전트 파이프라인이 만들고, 사람이 듣기 전에 AI 심사가 확인합니다.",
        "세 번째 실험인 터미널에 관한 Mac 앱은 초기 개발 단계입니다.",
        "2026년 5월 Olllo를 접고 이유를 공개했습니다. 사람들은 문제를 분명하게 설명했지만, 그 일을 하러 나타나지는 않았습니다.",
      ],
    },
    klaviyo: {
      role: "시니어 매니저 → 프로덕트 디자인 디렉터",
      stage: "마테크 · 시리즈 D에서 IPO까지",
      skim: (f: Formatter) =>
        `세 개의 디자인 팀을 처음부터 만든 뒤, ${f.number(80)}명 규모 디자인 조직의 디자인 품질 결정권을 맡았습니다.`,
      read: (f: Formatter) =>
        `디자인 조직이 ${f.number(12)}명에서 ${f.number(80)}명으로 성장하는 동안 디자인 시스템, 콘텐츠 디자인, 국제화 팀에 디자이너 ${f.number(16)}명과 매니저 ${f.number(2)}명을 채용했습니다. 디자인 부사장이 떠난 뒤에는 6개월 동안 ${f.number(160)}건이 넘는 디자인 리뷰에서 최종 결정을 내렸습니다.`,
      results: [
        (f: Formatter) =>
          `Ascent 디자인 시스템의 창립 프로덕트 매니저, 디자이너, 아키텍트였습니다. 토큰 약 ${f.number(1000)}개, 신규 컴포넌트 ${f.number(50)}개 이상을 만들었고, 레거시 폼 컴포넌트 약 ${f.number(2700)}개 중 ${f.percent(0.81)}를 교체했습니다.`,
        (f: Formatter) =>
          `세 명의 오너 중 한 명으로서 국제화의 디자인 전략을 이끌었습니다. 프랑스어는 ${f.quarter(2, 2024)}에 출시되었고, 프랑스는 신규 비즈니스 성장률이 가장 높은 국가가 되어 한 분기에 ${f.percent(0.65)} 넘게 늘었습니다. 다섯 개 언어가 ${f.quarter(3, 2024)}까지 뒤따랐습니다.`,
        (f: Formatter) =>
          `무료에서 유료로의 전환 실험에서 PM이자 디자이너로서, 한 변형으로 신규 계정의 ${f.number(7)}일 전환율을 ${f.percent(0.14)} 높였고, 활성화가 떨어진 다른 변형은 2주 뒤에 중단했습니다.`,
        (f: Formatter) =>
          `제 조직의 참여도 점수는 ${f.percent(0.83)}에서 ${f.percent(0.92)}로 올랐고, 회사 평균보다 ${f.number(22)}포인트 높았습니다.`,
        (f: Formatter) =>
          `커리어 래더를 다시 썼습니다. 5개 레벨에 걸친 ${f.number(22)}개 역량과, 디자인 리더십 팀이 평가를 조율하는 데 쓴 승진 가이드였습니다.`,
        "Ascent 문서 사이트를 직접 만들었습니다. 첫 버전은 일주일, 전체 사이트는 이 주 만에 완성했습니다.",
      ],
    },
    vertex: {
      role: "디자인 총괄",
      stage: "제약 · 상장사",
      skim: "첫 UX 채용이었습니다. 경험 디자인 팀을 처음부터 만들었습니다.",
      read: "웹 컴포넌트 기반으로 회사 최초의 디자인 시스템 VIA를 세워, 하나의 소스로 Angular 앱과 Vue 앱을 모두 지원했습니다. IT 및 연구 리더십과 함께 생물학, 화학, 임상 전반의 도구를 통합했습니다.",
      results: [
        (f: Formatter) =>
          `디자인을 사내 서비스로 운영했습니다. 여섯 개 범주에 ${f.number(38)}개 서비스, 사용성 테스트 표준, 2021년 초까지 ${f.number(100)}개가 넘는 프로젝트였습니다.`,
        (f: Formatter) =>
          `새 고처리량 스크리닝 플랫폼의 리서치를 이끌어, 세 곳에서 ${f.number(20)}명을 인터뷰하고 일주일 동안 연구실에서 과학자들을 따라다닌 뒤 앱을 디자인했습니다.`,
        "전 직원에게 열린 인간 중심 디자인 포럼을 운영했습니다.",
      ],
    },
  },
  present: "현재",
  links: { ascent: "Ascent 디자인 시스템" },
  experiments: {
    wren: {
      stage: "베타",
      description: "저장한 글을 iOS, Android, CarPlay에서 듣는 내레이션 에피소드로 바꿔 줍니다.",
    },
    olllo: {
      stage: "종료",
      description: "매주 쓰는 커리어 회고입니다. 회고록은 공개되어 있습니다.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  // One line per post, by the slug at the end of its address.
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "AI가 모든 직무의 산출물을 늘렸습니다. 공유된 맥락이 없으면, 그중 무엇도 고객에게 더 빨리 닿지 않습니다.",
    "scrappy-is-no-longer-faster-its-just":
      "AI는 대충 하는 데 대한 핑계를 없앴습니다. 규율까지 채워 주지는 않습니다.",
    "i-shipped-a-real-problem-and-nobody":
      "Olllo 베타에서 배운 것: 사람들은 문제를 분명하게 설명하고도 그것을 풀러 나타나지 않을 수 있습니다.",
    "your-org-chart-decides-your-speed":
      "구조가 의지를 이깁니다. 팀 토폴로지가 디자인의 배포 속도 상한을 어떻게 정하는지 다룹니다.",
    "execution-collapsed-direction-didnt":
      "AI가 디자인 작업의 제작 레이어를 흡수하고 있습니다. 남는 것은 무엇이고, 왜 그것이 더 중요해지는지 이야기합니다.",
    "experience-strategy":
      "AI 덕분에 기능은 쉽게 복제됩니다. 경쟁사가 따라 할 수 없는 것은 그 기능을 둘러싼 경험입니다.",
    "we-dont-manage-people-we-enable-them":
      "사람은 지원하고, 프로세스는 관리하고, 시스템은 디자인합니다. 그리고 이에 대한 반론도 다룹니다.",
    "taming-complexity-in-your-app":
      "앱에 더 얹기 전에 기초부터 바로잡아야 하는 이유, 그리고 어디서 시작할지 이야기합니다.",
    "post-figma-design-real-ui-real-data":
      "디자인 도구가 프로덕트와 분리된 별개의 공간이 아니게 될 때 무슨 일이 벌어지는지 다룹니다.",
    "design-isnt-dead-it-just-needs-to":
      "디자인을 프로덕트와 엔지니어링에 하나씩 속한 두 개의 역할로 나누자는 주장입니다.",
    "breaking-free-from-micromanagement":
      "마이크로매니징은 흔히 신뢰가 부족해서 생깁니다. 디자이너가 위를 향한 소통으로 신뢰를 얻는 방법을 다룹니다.",
    "case-study-contrast-checker":
      "WCAG와 더 새로운 APCA 방식 모두로 색 대비를 검사하는 도구 하나를 만든 과정입니다.",
    "why-every-company-needs-a-ux-engineer":
      "핸드오프 문제를 해결하는 하이브리드 역할. 무엇이고, 무엇이 아니며, 누구를 채용해야 하는지 이야기합니다.",
    "innovating-beyond-user-data-and-feedback":
      "사용자가 요청하는 것을 따라야 할 때와, 프로덕트가 나아갈 방향에 대한 관점을 믿어야 할 때를 다룹니다.",
    "mastering-the-art-of-balancing-paradoxes":
      "초고속 성장 속에서 리더가 동시에 붙들고 있어야 하는 여섯 쌍의 상반된 힘을 다룹니다.",
    "clarity-of-thought-and-clarity-of":
      "왜와 무엇을 알고, 그다음 어떻게와 언제를 아는 것. 좋은 전략에는 둘 다 필요합니다.",
    "building-future-proof-component-libraries":
      "웹 컴포넌트냐, 프레임워크 고유의 컴포넌트냐. 각각의 트레이드오프와 제가 고를 쪽을 이야기합니다.",
    "unlocking-the-secret-to-becoming":
      "디자이너에게 프런트엔드 코드처럼, 내 분야 옆의 기술을 배우면 커리어가 더 빨리 나아가는 이유를 다룹니다.",
    "the-silent-saboteur-how-avoiding":
      "디자인 매니저가 해야 할 중요한 피드백을 남에게 넘길 때 팀에 생기는 일을 다룹니다.",
    "your-velocity-is-droppingheres-why":
      "디자인 부채와 기술 부채가 스타트업을 어떻게 늦추는지, 멈추지 않고 갚는 방법을 다룹니다.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "경력",
  lede: "운영자와 설립자를 오간 커리어 전반의 디자인 엔지니어링 리더십입니다. 성과는 가능한 한 수치로 적었습니다.",
  currentExperiments: "실험:",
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
  p1: "이 사이트는 제가 디자인하고 Claude Code로 만듭니다. Next.js 15(App Router)와 React 19로 돌아가며, 순수 CSS 모듈과 CSS 커스텀 프로퍼티를 씁니다. 디자인 시스템 라이브러리도, CSS-in-JS도 없고, Next.js 자체 외의 빌드 단계도 없습니다. 호스팅은 <vercel>Vercel</vercel>입니다.",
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
