import type { Formatter } from "../../format";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Director, Product Design & Operations",
  bio: "Jason Grant is a design engineering leader: a senior product design leader who ships production code. He leads product design at Hi Marley and founded Hypoth, a studio where he built two AI products. Previously led design teams at Klaviyo and Vertex Pharmaceuticals, where he built design teams from zero.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Design engineering",
    "Design leadership",
    "AI-native product design",
    "Design systems",
    "Product design",
    "Prompt engineering",
    "Prototyping",
    "Design team building",
    "Post-Figma design",
  ],
};

export const meta = {
  home: {
    title: "Jason Grant — design leader who ships production code",
    description: site.bio,
    ogDescription:
      "Director, Product Design & Operations at Hi Marley. Founder of Hypoth, a studio where he built two AI products. Writing Designing Forward on Substack.",
    twitterDescription:
      "Director, Product Design & Operations at Hi Marley. Founder of Hypoth, a studio where he built two AI products.",
  },
  experience: {
    title: "Experience",
    description:
      "Jason Grant's chronological work history: Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. Quantified outcomes and design-engineering practice across operator and founder roles.",
    ogTitle: "Experience — jasongrant.me",
    ogDescription: "Chronological work history with quantified outcomes.",
  },
  writing: {
    title: "Writing",
    description:
      "Notes on design leadership, AI-native product work, and the post-Figma craft. Selected and archived posts from Designing Forward on Substack.",
    ogTitle: "Writing — jasongrant.me",
    ogDescription: "Selected and archived posts from Designing Forward on Substack.",
  },
  colophon: {
    title: "Colophon",
    description:
      "Typefaces, framework, hosting, and design tokens for jasongrant.me. Designed by Jason Grant and built with Claude Code, in Next.js 15 and React 19 with plain CSS.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Typefaces, framework, hosting, and design tokens.",
  },
};

// Text that grows with the depth dial. Each depth ADDS to the one before and never replaces
// it, so the page holds one copy of every sentence (crawlers, screen readers and visitors
// without scripting read it once) and each item reads well cut off at any of the three.
export const home = {
  // [Skim, + Read, + Everything]
  headline: [
    "I’m a design leader who <em>ships production code</em><dot>.</dot>",
    "I lead design at Hi Marley and founded <em>Hypoth</em><dot>,</dot> where I built two AI products.",
    "I’ve built design teams at three companies, and I still do the work.",
  ],
  context: [
    "I set the direction, lead the team, and build the product alongside engineering.",
    "At <marley>Hi Marley</marley> I’m rebuilding an insurance claims platform in stages and designing how adjusters work with AI agents. Before that I led design teams at <klaviyo>Klaviyo</klaviyo>, where the design org grew from 12 to 80, and at <vertex>Vertex</vertex>, where I was the first UX hire.",
    "I’ve managed designers since 2015, with up to 15 direct reports. From 2025 to 2026 I ran <hypoth>Hypoth</hypoth>, where I wrote the question first and shipped small. I took two AI products to beta, closed both, and published what the first one taught.",
  ],
  // Depth of each line: NOW_DEPTH in NowBlock.tsx.
  now: [
    "leading design @ <hi-marley>Hi Marley</hi-marley>",
    "writing <substack>Designing Forward</substack> on Substack",
    "closed <hypoth>Hypoth</hypoth>; the <olllo>Olllo</olllo> case studies now live here",
    "getting a new application shell ready for every carrier in January 2027",
  ],
  updated: (f: Formatter) => `Updated ${f.monthYear(2026, 12)}`,
  workHeading: "Selected work",
  writingHeading: "Selected writing",
  allWriting: "All writing on Substack",
  currentExperiments: "Experiments",
};

// Work entries by id. `skim` and `read` are the description at those depths on both pages.
// `results` come strongest first: the home page adds the first three at Everything; the
// Experience page shows two at Read and the rest at Everything. Facts are checked against
// Cortex and Jason's resume of December 2026.
export const work = {
  entries: {
    "hi-marley": {
      role: "Director, Product Design & Operations",
      stage: "Insurtech · Series B",
      skim: "Lead product design and operations, reporting to the CPO, and stay the most senior hands-on designer on the product.",
      read: (f: Formatter) =>
        `The platform is used by 13 of the top 30 property and casualty carriers and about ${f.number(30000)} adjusters and other carrier staff. I set the design agenda from a first-month audit, then rebuilt the product in stages, from settings to the application shell.`,
      results: [
        (f: Formatter) =>
          `Redesigned the application shell so one platform can take on AI agents, workflows and partners. Navigation goes from ${f.percent(0.1)} of the page to ${f.percent(0.025, 1)} when collapsed. It rolls out to all carriers in January 2027, with a switch each carrier can turn back.`,
        "Designed how adjusters work with AI agents, in first-pass designs: starting an agent from the claim’s thread, an Interrupt button that stops it, and alerts for the cases that need a person.",
        "Led the retirement of two legacy component libraries onto one design system, and wrote much of the code. Moving the inbox over cut the app’s startup download by a quarter.",
        "Rebuilt settings with deep links, search and reusable page components, and built a significant amount of it myself. It reached every customer in November 2025. A year later, other engineers had built two-thirds of its pages on the same framework.",
        "Moved design from static mockups to a coded prototype: explore in Figma, decide in the prototype, finish proven patterns in production code.",
        "Built the vision prototype for the 2025 customer forum, reused in 12+ sales presentations and contributing to three new customers.",
        "Own one of the company’s product OKRs, on how well supervisors can do their work in the product.",
        "Grew the design team from two people to three, with a five-level design technologist ladder.",
      ],
    },
    hypoth: {
      role: "Founder",
      stage: "",
      skim: "A studio for AI products, 2025 to 2026.",
      read: "Each one started with a question I couldn’t stop thinking about, written down before any code, then shipped small to test it.",
      results: [
        "Every product was specified first, then built with AI and checked against the spec.",
        "Wren’s scripts came from a pipeline of AI agents, and a benchmark I built scored them on tone, faithfulness and stock phrases.",
        "Decided to stop Olllo in March 2026, closed it that May, and published why: people described the problem clearly and didn’t show up to do the work.",
        "Closed Wren in December 2026 because the numbers didn’t work, shut down its services and deleted its data.",
        "Built a third, a Mac app about the terminal, to a prototype and stopped when Claude Code made it redundant.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D to IPO",
      skim: (f: Formatter) =>
        `Built three design teams from zero, then held design quality authority for an ${f.number(80)}-person design org.`,
      read: (f: Formatter) =>
        `Hired ${f.number(16)} designers and ${f.number(2)} managers into Design Systems, Content Design and Internationalization while the org grew from ${f.number(12)} to ${f.number(80)}. I made the final call on more than ${f.number(160)} design reviews in the second half of ${f.number(2024, { useGrouping: false })}.`,
      results: [
        (f: Formatter) =>
          `Founding product manager, designer and architect of the Ascent design system: about ${f.number(1000)} tokens, ${f.number(50)}+ new components, and ${f.percent(0.81)} of about ${f.number(2700)} legacy form components replaced.`,
        (f: Formatter) =>
          `Led design strategy for internationalization as one of three owners. French shipped in ${f.quarter(2, 2024)}, and France became the fastest-growing country for new business, up more than ${f.percent(0.65)} in a quarter. Five more languages followed in ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `As PM and designer of the free-to-paid experiments, lifted ${f.number(7)}-day conversion for new accounts by ${f.percent(0.14)} with one variant, and pulled another after two weeks when activation fell.`,
        (f: Formatter) =>
          `My org’s engagement score rose from ${f.percent(0.83)} in ${f.number(2023, { useGrouping: false })} to ${f.percent(0.92)} in fall ${f.number(2024, { useGrouping: false })}, ${f.number(22)} points above the company average. Five or six people answered each question.`,
        (f: Formatter) =>
          `Rewrote the career ladder, ${f.number(22)} skills across five levels, and the promotion guidance the design leadership team used to calibrate.`,
        "Built the Ascent documentation site myself: a first version in one week, the full site in two.",
      ],
    },
    vertex: {
      role: "Associate Director, UI/UX",
      stage: "Pharma · Public",
      skim: "First UX hire. Built the Experience Design team from zero.",
      read: "Founded VIA, a design system built on web components, so one source served both Angular and Vue apps. Worked with IT and research leadership to consolidate tools across biology, chemistry and clinical work.",
      results: [
        (f: Formatter) =>
          `Ran design as an in-house service: ${f.number(38)} services in six categories, a usability-testing standard, and more than ${f.number(100)} projects by early 2021.`,
        "Led the research behind a new high-throughput screening platform, including a week shadowing scientists in their lab, then designed the app.",
        "Ran a human-centered design forum open to every employee.",
      ],
    },
  },
  present: "present",
  experiments: {
    wren: {
      stage: "closed",
      description: "Turned the articles you saved into narrated episodes.",
    },
    olllo: {
      stage: "closed",
      description: "A weekly career reflection. The post-mortem is public.",
    },
  },
};

export const writing = {
  // One line per post, by the slug at the end of its address. The selected posts show theirs
  // at Read; every post shows it at Everything.
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "AI multiplied what every role produces. Without shared context, none of it reaches customers sooner.",
    "scrappy-is-no-longer-faster-its-just":
      "AI took away the excuse for cutting corners. It doesn’t supply the discipline.",
    "i-shipped-a-real-problem-and-nobody":
      "What Olllo’s beta taught me: people can describe a problem clearly and still not show up to solve it.",
    "your-org-chart-decides-your-speed":
      "Structure beats willpower. How team topology sets the ceiling on how fast design can ship.",
    "execution-collapsed-direction-didnt":
      "AI is absorbing the production layer of design work. What’s left, and why it matters more than ever.",
    "experience-strategy":
      "AI makes features easy to copy. The experience around them is what competitors can’t.",
    "we-dont-manage-people-we-enable-them":
      "Enable people, manage process, design systems. And the arguments against it.",
    "taming-complexity-in-your-app":
      "Why to fix an app’s foundations before adding more to it, and where to start.",
    "post-figma-design-real-ui-real-data":
      "What it means when the design tool stops being a separate place from the product itself.",
    "design-isnt-dead-it-just-needs-to":
      "The case for splitting design into two embedded roles, one in product and one in engineering.",
    "breaking-free-from-micromanagement":
      "Micromanagement is often a lack of trust. How designers can earn it by communicating up.",
    "case-study-contrast-checker":
      "Building one tool that checks color contrast against both WCAG and the newer APCA method.",
    "why-every-company-needs-a-ux-engineer":
      "The hybrid role that fixes the handoff problem: what it is, what it isn’t, and who to hire.",
    "innovating-beyond-user-data-and-feedback":
      "When to follow what users ask for, and when to trust a view of where the product should go.",
    "mastering-the-art-of-balancing-paradoxes":
      "Six pairs of opposing forces that leaders have to hold at once in hypergrowth.",
    "clarity-of-thought-and-clarity-of":
      "Knowing why and what, then knowing how and when. Good strategy needs both.",
    "building-future-proof-component-libraries":
      "Web components or your framework’s own? The trade-offs of each, and which I’d choose.",
    "unlocking-the-secret-to-becoming":
      "Why learning the skill next to yours, like front-end code for a designer, moves your career faster.",
    "the-silent-saboteur-how-avoiding":
      "What happens to a team when design managers hand off the critical feedback they should give.",
    "your-velocity-is-droppingheres-why":
      "How design and technical debt slow a startup down, and how to pay it back without stopping.",
  } as Record<string, string>,
};

export const experience = {
  title: "Experience",
  lede: "Design engineering leadership across an operator-and-founder career. Outcomes are quantified where they can be.",
  currentExperiments: "Experiments:",
  forRecruiters: "For recruiters",
  resume: "↓ Resume (PDF)",
};

export const writingPage = {
  title: "Writing",
  lede: "Notes on design leadership, AI-native product work, and the post-Figma craft. Published on <substack>Designing Forward</substack>.",
  selected: "Selected",
  allPosts: "All posts",
  subscribeVia: "Subscribe via",
  rss: "RSS →",
};

export const colophon = {
  title: "Colophon",
  p1: "I designed this site and build it with Claude Code. It runs on Next.js 15 (App Router) and React 19, with plain CSS modules and CSS custom properties. No design-system library, no CSS-in-JS, no build step beyond Next.js itself. Hosted on <vercel>Vercel</vercel>.",
  p2: "Three typefaces, served via <code>next/font/local</code> with the Latin subset only. <petrona>Petrona</petrona> carries display italic; body and UI use <funnel>Funnel Sans</funnel>; metadata and small labels use <dmmono>DM Mono</dmmono>.",
  p3: "Source on <github>GitHub</github>. View source on any page for the build-credit comment at the top of <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Hosting",
  hostingValue: "Vercel · Analytics + Speed Insights (non-blocking)",
  styling: "Styling",
  stylingValue: "CSS Modules · custom-property tokens · no preprocessor",
  type: "Type",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Colors",
  gates: "Quality gates",
  lighthouseDesktop: "lighthouse · desktop",
  lighthouseMobile: "lighthouse · mobile",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 axe-core violations",
  gateNote:
    "Last verified 2026-05-12. Categories below 95 or any serious axe violation block the merge — see <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Reveal",
  revealValue: "IntersectionObserver, JS-opt-in (no-JS visitors see content immediately)",
  domain: "Domain & TLS",
  domainValue:
    "jasongrant.me · DNS via <cloudflare>Cloudflare</cloudflare> · TLS via <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Newsletter",
  newsletterValue: "<substack>Designing Forward</substack> on Substack",
  p4: "Korean pages add <petrona2>Noto Serif KR</petrona2> and <funnel2>Noto Sans KR</funnel2>, loaded only on those pages.",
  bar: "Configuration bar",
  barValue: "Depth, theme, language, accessibility, inspect, gates and Ask Jason, on every page",
  themes: "Themes",
  themesValue: "Dark, light and high contrast, each checked against WCAG 2.1 AA",
  languages: "Languages",
  languagesValue:
    "English, French, German, Spanish, Portuguese, Italian and Korean. All but English are machine translated and labelled as such.",
  repo: "Repo",
};
