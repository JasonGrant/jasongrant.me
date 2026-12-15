import type * as En from "../en/work-olllo-architecture-and-technology";

// Korean text of this study. Machine translation of the English source.
export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages": "1인 개발 아키텍처: 앱 9개, 패키지 20개",
  "p-1":
    "olllo 모노레포를 차례로 둘러봅니다. 무엇을 만들었고, 무엇이 시간을 견뎠고, 4개월이 지난 지금 무엇을 다시 생각하는지 이야기합니다.",
  "figure-1": {
    alt: "Olllo 모노레포의 지도: 네 계열로 묶인 공유 패키지 위에 앱 9개가 있습니다.",
    description:
      "한눈에 보는 olllo 모노레포입니다. 배포되는 앱 9개(app, api, web, mobile, email, workflows, docs, storybook, studio)가 공유 패키지 20개 위에 있고, 패키지는 네 계열로 묶여 있습니다. 기반(typescript-config, next-config, database, design-system), 제품 도메인(ai, chatbot, email, payments, notifications), 공통 기능(auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability), 운영(analytics, seo, workflow-utils)입니다.",
  },
  opening: "시작하며",
  "p-2":
    "한 사람을 위한 아키텍처는 여러 사람을 위한 아키텍처와 다른 문제입니다. 10명 팀의 답은 핸드오프, 병렬 작업, 리뷰어의 부담을 고려해 설계하는 것입니다. 1명 팀의 답은 다른 누군가를 위해 설계하는 것입니다. 석 달 뒤 모든 결정을 물려받고도 이유는 기억하지 못할 미래의 나입니다.",
  "p-3":
    "olllo 모노레포는 제가 그렇게 출시한 결과물입니다. 4개월 동안 앱 9개, 패키지 20개, 번호가 붙은 기능 38개. 대부분은 다시 해도 똑같이 만들 것입니다. 일부는 그렇지 않습니다. 이 사례 연구는 둘 다 솔직하게 적은 것입니다.",
  "the-shape": "전체 모양",
  "p-4":
    "저장소는 pnpm 위에 얹은 Turborepo 워크스페이스입니다. 앱과 패키지의 구분이 뼈대입니다. 앱은 배포하는 단위이고, 패키지는 둘 이상의 앱이 함께 쓰는 라이브러리입니다.",
  "p-5": "앱은 이렇습니다.",
  "list-1": [
    "<code>app</code>: 사용자가 머무는, 로그인이 필요한 제품. App Router 기반의 Next.js 16, API 라우트 112개",
    "<code>api</code>: 웹훅 + 크론 + 관리자용 앱. <code>app</code>과 따로 배포합니다(자세한 내용은 아래에)",
    "<code>web</code>: 마케팅 사이트",
    "<code>mobile</code>: iOS/Android 클라이언트(Expo SDK 54)",
    "<code>email</code>: React Email 미리보기 앱",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code>: 내부 도구",
    "<code>workflows</code>: 별도 서비스로 배포하는 백그라운드 작업",
  ],
  "p-6": "패키지를 하는 일에 따라 묶으면 이렇습니다.",
  "list-2": [
    "기반: <code>typescript-config</code>, <code>next-config</code>, <code>database</code>(Prisma), <code>design-system</code>(shadcn/ui 기반이며, 주의할 점은 <a1>크로스 플랫폼 일관성</a1>에 있습니다)",
    "제품 도메인: <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "공통 기능: <code>auth</code>(Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code>(Svix 기반 발신), <code>observability</code>(Sentry + Logtail)",
    "운영: <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "일반적인 1인 제품보다 배포 단위가 많습니다. 의도한 모양입니다. 각 앱은 관심사가 다른 별도의 배포이고, 각 패키지는 언젠가 따로 교체하거나 확장하고 싶어질 것을 알았던 경계입니다.",
  "figure-2": {
    alt: "앱 9개가 각각 어떤 공유 패키지를 쓰는지 보여 주는 표.",
    description:
      "의존성 표입니다. 각 행은 패키지(typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils)이고, 각 열은 앱(app, api, web, mobile, email, workflows, docs, story, studio)입니다. 채워진 칸은 어떤 앱이 어떤 패키지를 쓰는지 보여 줍니다. 하단 막대는 앱별로 쓰는 패키지 수입니다. app 18개, api 14개, web 8개, mobile 9개, email 4개, workflows 7개, docs 3개, story 2개, studio 1개입니다.",
  },
  "decisions-that-held-up": "시간을 견딘 결정",
  "p-8": "날 선 면접에서도 변호할 수 있는 아키텍처 선택 네 가지입니다.",
  "splitting-apps-api-from-apps-app": "<code>apps/api</code>와 <code>apps/app</code>의 분리",
  "p-9":
    "<code>apps/api</code>는 자체 포트(개발 환경에서 3002)를 쓰는 독립된 Next.js 배포입니다. 들어오는 웹훅(Clerk 인증, Stripe 결제, Resend 이메일), 크론 엔드포인트(킵얼라이브, 드립 이메일), 얇은 관리자 API만 처리합니다. 사용자를 대하는 라우트는 <code>apps/app</code>에 있고, 여기에는 제품 기능을 위한 API 라우트가 112개 있습니다.",
  "p-10":
    "이유는 실용적입니다. 웹훅에는 서명 검증이 필요하고 Clerk 세션은 필요 없습니다. 제품 라우트에는 정확히 그 반대가 필요합니다. BotID 보호는 <code>app</code>이 아니라 <code>api</code>에 있습니다. 불안정한 Stripe 핸들러가 사용자용 앱까지 무너뜨리게 두어서는 안 됩니다. 웹훅 부하는 한꺼번에 몰리고 외부에서 옵니다. 제품 부하는 고르고 인증되어 있습니다. 하나만으로는 어느 것도 결정적이지 않습니다. 이 모두가 합쳐져서 분리를 유지할 가치가 생겼습니다.",
  "p-11":
    "비용은 배포할 Next.js 앱이 하나 더 있고 로컬 개발이 조금 더 복잡해진다는 것입니다(Stripe CLI는 포트 3002로 전달하고, 앱은 포트 3000에서 돌아갑니다). 이점은 “이 미들웨어가 웹훅에서도 돌아야 하나?”나 “이 크론이 제품의 자원을 다 먹으면 어쩌지?”를 한 번도 고민하지 않아도 되었다는 것입니다.",
  "figure-3": {
    alt: "API 앱과 메인 앱을 비교하고 왜 나누었는지 보여 주는 패널 두 개.",
    description:
      "위아래로 놓인 패널 두 개입니다. 위: 포트 3002의 apps/api. Clerk 세션이 없고, BotID 보호와 서명 검증이 있습니다. 들어오는 라우트는 웹훅(Stripe, Clerk, Resend, Knock, 모두 서명 검증), 크론(5분마다 킵얼라이브, 매시간 드립), 얇은 관리자 영역입니다. 아래: 포트 3000의 apps/app. Clerk 세션이 필요한, 인증된 제품 영역입니다. 들어오는 라우트는 (authenticated)/dashboard, /reflections, /accomplishments와 /api/*(×112)이며, 모두 Clerk + RLS로 보호됩니다. 둘 아래에는 공유 패키지 @repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications와 Vercel Postgres가 있습니다. 강조한 점은 네 가지입니다. (01) 인증 방식: 웹훅 서명과 Clerk 세션은 정반대입니다. (02) 피해 범위: 불안정한 Stripe 핸들러가 제품을 무너뜨릴 수 없습니다. (03) 부하의 모양: 웹훅은 몰려오고 외부에서 오며, 제품은 고르고 인증되어 있습니다. (04) BotID: app이 아니라 api에 있습니다. 적용할 곳이 한 곳입니다.",
    caption:
      "분리를 유지할 가치가 있는 네 가지 이유를 나란히 놓았습니다. 인증 방식과 부하의 모양은 경계를 기준으로 깔끔하게 갈립니다. 피해 범위와 BotID 적용은 그 경계가 있어야만 성립합니다.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint": "모든 요청의 단일 관문, Vercel AI Gateway",
  "p-12":
    "시스템의 모든 AI 요청은 Vercel AI Gateway를 거칩니다. <code>packages/ai/lib/config/model-tiers.ts</code>의 설정은 <code>enabled: true</code>를 선언하고, 빠져나갈 방법은 없습니다. AI 설계는 <a2>AI 프로덕트 크래프트</a2>에서 자세히 다룹니다. 아키텍처 면에서 게이트웨이는 AI 영역에서 가장 영향이 큰 단 하나의 결정입니다.",
  "p-13":
    "관측 지점 하나. 요청 제한 경계 하나. 비용 추적 레이어 하나. 그 아래에서 제공업체를 바꿀 자리 하나. Anthropic이 더 빠른 모델을 내놓으면 설정만 바꾸면 됩니다. 어제 시스템이 AI에 얼마를 썼는지 알고 싶으면 화면 하나만 보면 됩니다. 새 AI 기능을 추가해도 관측 작업을 새로 할 일은 없습니다.",
  "figure-4": {
    alt: "여섯 개의 호출자가 하나의 AI 게이트웨이를 거쳐 모델 제공업체로 이어지는 구조도.",
    description:
      "여섯 개의 호출자가 하나의 게이트웨이를 거칩니다. 회고 멀티 에이전트(apps/app, 인증됨), 성취 다듬기(apps/app, 채팅), 음성 → STAR 추출(apps/app, 파이프라인), 온보딩 챗봇(apps/app, @repo/chatbot), 백그라운드 요약(apps/workflows), 드립 개인화(apps/api, 크론)가 모두 @repo/ai의 Vercel AI Gateway로 들어갑니다. 게이트웨이는 관측(패널 하나), 요청 제한(경계 하나), 비용 추적(레이어 하나), 제공업체 교체(설정 변경)를 제공합니다. 그 뒤에는 세 제공업체가 있습니다. Claude Haiku 3.5(빠르고 저렴함), Claude Sonnet 4.5(기본 티어), Claude Opus 4.5(깊은 추론)입니다.",
  },
  "single-postgres-single-prisma-schema": "Postgres 하나 + Prisma 스키마 하나",
  "p-14":
    "데이터 레이어는 Vercel Postgres 인스턴스 하나와, 모든 것을 담은 Prisma 스키마 하나입니다. 사용자 데이터, 마케팅 수신 동의, 구독, 성취, 회고, 목표, 연락처, 알림 이벤트까지 모두 들어 있습니다. 마케팅 DB도, 인증 DB도, 분석 DB도 따로 두지 않았습니다.",
  "p-15":
    "나누고 싶은 유혹은 늘 있었습니다. 도메인마다 자기 스키마를 가질 자격이 있어 보입니다. 나누지 않은 이유는 데이터를 조인해야 하기 때문입니다. 마케팅 수신 동의는 결제 상태와 연결됩니다. 온보딩 완료는 회고 주기와 연결됩니다. 알림 대상 여부는 기능 플래그 상태와 연결됩니다. 데이터베이스를 나누었다면 실질적인 격리 이득 없이 동기화 작업만 생겼을 것입니다. 똑같은 JOIN 로직이 여러 서비스에 흩어지고, 아마 아무도 요청하지 않은 자체 이벤트 버스로 구현되었을 것입니다.",
  "p-16":
    "팀이라면 언젠가 이 기본값으로는 부족해질 것입니다. 1인 제품은 한계가 드러날 크기에 이르지 않았습니다.",
  "the-four-layer-component-hierarchy": "네 레이어의 컴포넌트 계층",
  "p-17": "컴포넌트는 네 곳 중 한 곳에 있고, 헌법에 명문화되어 있습니다.",
  "list-3": [
    "<code>packages/design-system/components/</code>: UI 프리미티브, 비즈니스 로직 없음(shadcn/ui 기반 + 폼 래퍼)",
    "<code>apps/app/components/{domain}/</code>: 둘 이상의 기능에서 사용",
    "<code>apps/app/app/(authenticated)/_components/</code>: 레이아웃 셸(사이드바, 헤더, 내비게이션)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code>: 기능 라우트 컴포넌트",
  ],
  "p-18":
    "의사 결정 트리는 헌법 한 페이지에 들어갑니다. 새 컴포넌트가 생기면 질문은 하나, 어디에 두는가입니다. 답은 협상하는 것이 아니라 정해져 있습니다. 컴포넌트가 기능 라우트에서 앱 공유로, 다시 디자인 시스템으로 올라가는 승격 경로도 있습니다.",
  "p-19":
    "이 결정이 시간을 견딘 이유는 이렇습니다. 혼자 일하면 두 번 봤다는 이유로 모든 컴포넌트를 디자인 시스템으로 올리고 싶어집니다. 이 계층은 세 번째로 쓸 때까지 기다리게 합니다. 추상화가 실제로 안전해지는 때가 바로 그때입니다. 대부분의 컴포넌트는 <code>_components</code> 폴더에 남고, 거기가 정확히 있어야 할 곳입니다.",
  "figure-5": {
    alt: "디자인 시스템 프리미티브부터 기능 컴포넌트까지 네 개의 컴포넌트 레이어를 보여 주는 구조도.",
    description:
      "쌓여 있는 컴포넌트 계층의 네 레이어입니다. 레이어 04 기능 라우트 컴포넌트(한 라우트에만 쓰는 일회성 조합, apps/app/app/(features)/.../components/), 레이어 03 레이아웃 셸 컴포넌트(페이지 크롬, 내비게이션, 라우트 골격, apps/app/components/layout/), 레이어 02 앱 공유 컴포넌트(여러 기능에서 다시 쓰는 조합된 프리미티브, apps/app/components/shared/), 레이어 01 디자인 시스템 프리미티브(shadcn/ui, 저장소 안에 소유한 컴포넌트 50개 이상, packages/design-system/components/ui/)입니다.",
    caption:
      "레이어 네 개, 의사 결정 트리 하나. 새 컴포넌트가 생기면 질문은 하나, 어디에 두는가입니다. 답은 협상하는 것이 아니라 정해져 있습니다.",
  },
  "decisions-id-reconsider": "다시 생각할 결정",
  "expo-for-mobile": "모바일에 Expo를 쓴 것",
  "p-20": "모바일 앱은 Expo SDK 54입니다. 오늘 시작한다면 Expo를 쓰지 않을 것입니다.",
  "p-21":
    "이유는 직접 겪은 경험입니다. olllo를 종료한 뒤 순수 네이티브 iOS 개발을 해 왔는데, 빌드를 제어하고, 시뮬레이터와 실제 기기를 오가며 디버깅하고, 변경을 배포하는 경험이 변환 레이어가 없을 때 확실히 더 좋습니다. Expo의 약속은 “JavaScript로 쓰고 두 플랫폼에 출시하라”입니다. 그 약속은 진짜입니다. 비용도 진짜입니다. 무언가 고장 나면 “JS 버그인가, Expo SDK 버그인가, Metro 번들러 버그인가, iOS와 Expo 설정 문제인가, 진짜 네이티브 버그인가”를 따져야 할 범위가 넓습니다. 네이티브에서는 그 범위가 더 좁고, 도구가 더 날카롭고, 디버거가 기기에 무엇이 있는지에 대해 거짓말하지 않습니다.",
  "p-22":
    "첫날부터 정말로 iOS와 Android를 모두 겨냥하는 1인 제품이라면 Expo는 여전히 변호할 만합니다. iOS가 주된 화면인 1인 제품이라면(사용 데이터가 사용자가 실제로 어디에 있는지 보여 준 뒤 olllo의 모바일이 결국 그렇게 되었습니다) Swift로 쓰겠습니다.",
  "the-half-built-analytics-abstraction": "반쯤 만든 분석 추상화",
  "p-23":
    "<code>packages/analytics</code>는 교체할 수 있게 하려고 붙인 이름입니다. 호출하는 쪽은 <code>analytics</code>를 <code>posthog-js</code>가 아니라 <code>@repo/analytics</code>에서 가져옵니다. 언젠가 제공업체를 바꿔야 한다면 바로 원할 만한 구조입니다. 경계는 import 경로에 있습니다.",
  "p-24":
    "그 아래의 메서드는 추상화되어 있지 않습니다. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code>는 PostHog의 메서드 이름입니다. 패키지는 posthog-js를 이름만 바꿔 그대로 다시 내보냅니다. 서버용 변형은 <code>new PostHog(...)</code>를 생성하고, 아무 일도 하지 않는 개발용 대체 코드는 PostHog의 인터페이스를 흉내 냅니다.",
  "p-25":
    "이제 PostHog를 떠나려 하니(UI가 예상보다 쓰기 어렵고, Slack 연동이 얕고, 원하는 화면은 직접 만드는 편이 더 쉽습니다) 빠진 부분이 보입니다. 앞으로 갈 길은 두 가지입니다.",
  "list-4": [
    "PostHog의 메서드 API에 맞춰 자체 분석 레이어를 만듭니다. 패키지 교체는 파일 하나로 끝납니다.",
    "호출하는 곳을 모두 새 API로 바꿉니다. 패키지의 모양도 바뀝니다.",
  ],
  "p-26":
    "둘 다 통합니다. 교훈은 반쪽짜리 추상화가 한 가지 구체적인 점에서 추상화가 없는 것보다 나쁘다는 것입니다. 교체 비용이 실제보다 싸다고 생각하게 만듭니다. 교체할 수 있을 것 같은 이름을 붙인 패키지 경계는 인터페이스처럼 보입니다. 그 아래의 메서드까지 감싸기 전에는 인터페이스가 아닙니다.",
  "p-27":
    "다시 한다면 끝까지 하거나(범용 capture/identify 인터페이스를 두고 그 안에 PostHog를 감싸기) 아예 하지 않겠습니다(호출하는 쪽에서 <code>posthog-js</code>를 바로 가져오고, 마침내 교체할 때 이전 비용을 한 번 치르기). 비싼 것은 중간 길입니다.",
  "bought-vs-built": "산 것과 만든 것",
  "p-28": "산 것:",
  "list-5": [
    "Clerk(인증, 세션, 소셜 로그인, 조직 관리, 웹훅)",
    "Stripe(구독, 결제, 고객 포털)",
    "Resend(트랜잭션 + 마케팅 이메일)",
    "Knock(여러 채널 알림 라우팅, 사용자 설정)",
    "Vercel(호스팅, 엣지 런타임, AI Gateway)",
    "게이트웨이를 통한 Anthropic(Claude 모델)",
    "Sentry(오류 추적)",
    "Logtail(구조화된 로그)",
    "Upstash Redis(요청 제한)",
    "Sanity(마케팅 문구 CMS)",
  ],
  "p-29": "만든 것:",
  "list-6": [
    "멀티 에이전트 회고 흐름(<a3>AI 프로덕트 크래프트</a3> 참고)",
    "성취 다듬기 채팅",
    "대기자 명단 + 초대 + 평생 무료 이용권 시스템(<a4>그로스 엔지니어링</a4> 참고)",
    "마케팅 이메일 수신 동의 + 토큰 기반 수신 거부(<a5>그로스 엔지니어링</a5> 참고)",
    "음성 기록 파이프라인(오디오를 녹음하고, 텍스트로 옮기고, STAR 형식 항목으로 추출)",
  ],
  "p-30":
    "대략 이렇게 나뉩니다. 범용품은 모두 샀고, 제품의 화면은 모두 만들었습니다. 이 본능은 거의 모든 경우에 맞았습니다. 인증, 결제, 이메일 발송은 모두 범용품입니다. 회고 대화는 제품 그 자체이고, 직접 만드는 것만이 제대로 될 수 있는 방법이었습니다.",
  "p-31": "벤더 결정 두 가지는 고를 때 생각한 것과 지금 돌아보는 모습이 다릅니다.",
  "p-32":
    "PostHog 대신 자체 분석 레이어. PostHog는 예상보다 쓰기도 연동하기도 어려웠고, 차트 맞춤 설정과 Slack 알림이 특히 그랬습니다. olllo에 실제로 필요했던 지표에 맞춘 가벼운 앱 내 분석을 만들기 시작했는데, 놀랄 만큼 적은 비용이 들었습니다. PostHog가 공짜로 처리해 주는데 제가 놓치고 있는 복잡함이 있을 수 있습니다. 퍼널 도구, 리텐션 코호트 계산, 세션 리플레이 같은 것입니다. 용도를 늘려 가도 자체 버전이 단순하게 남을지는 아직 답이 없는 질문입니다.",
  "p-33":
    "Knock는 살 때 기대한 것보다 좁게 쓰였습니다. 이메일, 앱 내, 푸시를 아우르는 여러 채널 알림 라우팅에 사용자 설정과 발송 기록 API까지 갖추려고 Knock를 골랐습니다. 실제로는 일정 관리에만 썼습니다. olllo 전체에서 이메일 스타일을 일관되게 유지하려면 제 <code>@repo/email</code> 패키지 안에서 템플릿을 렌더링해 Resend로 보내야 했습니다. 그래서 실제 흐름은 이렇습니다. Knock가 예약된 웹훅을 보내고, <code>apps/api</code>가 받고, 이메일 패키지가 렌더링하고, Resend가 발송합니다. Knock가 여러 채널 발송을 맡아 준다는 약속은 일관된 이메일 디자인이라는 실제 필요 앞에서 살아남지 못했습니다. 지금 돌아보면 Knock 의존성을 크론과 직접 만든 일정 관리로 대체하는 것을 고려할 것입니다. 제가 얻은 가치는 여러 채널 발송이 아니라 일정이었기 때문입니다.",
  "p-34":
    "나머지 산 것들은 깔끔하게 값을 했습니다. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash, Sanity는 모두 약속한 대로 작동했고, 첫날부터 개발 시간을 의미 있게 아껴 주었습니다.",
  "figure-6": {
    alt: "무엇을 샀고, 무엇을 만들었고, 왜 그랬는지 정리한 표.",
    description:
      "세 부분으로 되어 있습니다. 산 것 · 범용품(장인이 될 필요가 없던 모든 것): Clerk(인증, 세션, 조직), Stripe(구독, 결제), Resend(이메일 발송), Vercel(호스팅, 엣지, 게이트웨이), Anthropic(게이트웨이를 통한 Claude), Sentry(오류 추적), Logtail(구조화된 로그), Upstash(Redis, 요청 제한), Sanity(마케팅 CMS). 모두 “약속한 대로”라고 표시되어 있습니다. 산 것 · 다시 생각할 것(설계와 부딪혀 살아남지 못한 두 가지): PostHog(분석. 사용성, 경험, 들인 노력이 이상적이지 않았음), Knock(여러 채널 알림. 일정 관리에만 좁게 썼고, 그것은 직접 만들 수도 있었음). 만든 것 · 제품(직접 만드는 것이 유일한 방법이던 다섯 가지 화면): 멀티 에이전트 회고 흐름(대화의 핵심), 성취 다듬기 채팅(편집 화면), 대기자 명단 + 초대 + 이용권 시스템(통제된 롤아웃), 마케팅 수신 동의 + 토큰 기반 수신 거부(첫날부터 컴플라이언스), 음성 → STAR 추출 파이프라인(오디오 녹음부터 항목까지).",
  },
  "why-solo": "왜 혼자였나",
  "p-35": "“왜 혼자였나”에 대한 솔직한 답은 “혼자 일하는 게 더 좋아서”가 아닙니다.",
  "p-36":
    "olllo는 공동 개발자와 함께 시작했고, 한 달쯤 뒤 그 사람이 더는 함께할 수 없게 되었습니다. 그때 선택지는 두 가지였습니다. 멈추고 다른 공동 개발자를 찾거나, 두 번째 자리까지 떠맡고 계속 가는 것입니다. 위에 적은 아키텍처 결정은 대부분 계속 가기로 한 선택에서 흘러나왔습니다.",
  "p-37":
    "함께 만든 olllo였다면 아마 모습이 달랐을 것입니다. 스스로에게 부과한 구조적 규율의 일부(헌법, 명세 게이트, 네 레이어 계층)는 1명 팀이 리뷰에 기대어 안목을 지킬 수 없고, 그래서 명문화해야 하기 때문에 존재합니다. 두 번째 엔지니어가 있었다면 그 규율의 더 많은 부분이 비공식적이어도 됐을 것입니다. 세 번째나 네 번째가 있었다면 패키지 경계의 더 많은 부분이 결합도가 아니라 소유권에 따라 정해졌을 것입니다.",
  "p-38":
    "이 아키텍처가 이런 모습인 데에는 누가 만들었는지도 한몫합니다. 처음부터 계획한 구조였던 척하기보다 소리 내어 말해 둘 가치가 있습니다.",
  "what-id-take-into-another-product": "다른 제품에 가져갈 것",
  "p-39":
    "Turborepo를 뼈대로 하고 pnpm 워크스페이스를 쓰는 앱 + 패키지 구분. Next.js 앱 하나보다 복잡한 제품이라면 어디에나 통하는 기본값입니다.",
  "p-40":
    "웹훅/크론 배포의 격리. 남의 일정에 맞춰 돌아가는 것(Stripe, Clerk, Resend, 크론)은 자체 인증 방식을 갖춘 별도의 배포에 있어야 합니다. 첫날에는 필요해 보이지 않을 것입니다. 3개월 차에는 당연해 보일 것입니다.",
  "p-41":
    "헌법에 명문화한 네 레이어 컴포넌트 계층. 지키게 하는 비용은 싸고, 나중에 끼워 맞추는 비용은 비싸고, 수정 없이 팀 규모로 확장됩니다.",
  "p-42":
    "AI Gateway 패턴. 어떤 제공업체를 고르든 모든 것을 단일 관문으로 보내고, 관측을 공짜로 얻고, 모델 교체를 리팩터링이 아니라 설정으로 다루세요.",
  "p-43":
    "단일 데이터베이스라는 기본값. 이유가 있을 때 나누세요. 도메인이 다르게 느껴진다는 이유로 나누지 마세요.",
  "p-44":
    "가져가지 않을 것은 Expo, 반쪽짜리 분석 추상화 레이어, 그리고 여러 채널 발송이라는 약속이 제 설계 제약을 견딜지 확인하지 않고 Knock를 연동한 방식입니다.",
  "the-meta-point": "한발 물러서서 보면",
  "p-45":
    "혼자서 AI와 함께 만드는 개발에서 아키텍처의 목적은 시니어 엔지니어처럼 보이는 것이 아닙니다. 복리로 쌓이는 결정을 내리고, 미래의 내가 알아볼 경계를 긋고, 첫날에는 으쓱하게 하지만 90일째에는 비싸지는 추상화를 건너뛰는 것입니다.",
  "p-46":
    "만든 것 대부분은 모양이 맞았습니다. 바꾸고 싶은 부분은 선을 그어 놓고 끝까지 지키게 하지 않은 곳입니다. PostHog의 메서드를 그대로 드러내는 <code>@repo/analytics</code>라는 패키지는 작지만 결과가 큰 방식으로 정직하지 않습니다. 미래의 나는 패키지 이름을 믿었다가, 교체가 쌌어야 할 바로 그 순간에 비용을 알게 될 것입니다.",
  "p-47":
    "앞으로도 가져가고 싶은 아키텍처 안목은 이 점에 냉정합니다. 경계가 인터페이스이거나, 경계가 그냥 폴더이거나 둘 중 하나입니다. 둘 다 괜찮습니다. 피해야 할 것은 인터페이스인 척하지만 아닌 경계입니다.",
} satisfies typeof En.architectureAndTechnology;
