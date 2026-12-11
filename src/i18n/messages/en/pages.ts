import type { Formatter } from "../../format";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Director of Product Design",
  bio: "Jason Grant is a design engineering leader: a senior product design leader who ships production code. He leads product design at Hi Marley and founded Hypoth, a studio for AI products. Previously led design teams at Klaviyo and Vertex Pharmaceuticals, where he built design organizations from zero.",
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
      "Director of Product Design at Hi Marley. Founder of Hypoth, an AI products studio. Writing Designing Forward on Substack.",
    twitterDescription:
      "Director of Product Design at Hi Marley. Founder of Hypoth, an AI products studio.",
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
      "Typefaces, framework, hosting, and design tokens for jasongrant.me. Hand-rolled in Next.js 15 + React 19 with plain CSS.",
    ogTitle: "Colophon — jasongrant.me",
    ogDescription: "Typefaces, framework, hosting, and design tokens.",
  },
};

export const home = {
  headline:
    "I’m a design leader who <em>ships production code</em><dot>.</dot> I lead design at Hi Marley and founded <em>Hypoth</em><dot>,</dot> an AI products studio.",
  context:
    "I lead product design at <marley>Hi Marley</marley>, where I’m consolidating the front-end onto one design system, designing AI-native experiences end-to-end, and shipping production code alongside engineering. Before Hi Marley I led design teams at <klaviyo>Klaviyo</klaviyo> and <vertex>Vertex</vertex>, and built design orgs from zero at both. I founded <hypoth>Hypoth</hypoth>, a small studio for AI products, where we write the question first and ship narrow.",
  now: [
    "leading design @ <hi-marley>Hi Marley</hi-marley>",
    "building <wren>Wren</wren> and <olllo>Olllo</olllo> @ Hypoth",
    "writing <substack>Designing Forward</substack> on Substack",
  ],
  updated: (f: Formatter) => `updated ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Selected work",
  writingHeading: "Selected writing",
  allWriting: "All writing on Substack",
  currentExperiments: "Current experiments",
};

// Work entries by id. `sentences` is the home-page description split into sentences, so
// the depth dial can show the first alone (research R6). `bullets` are the Experience page.
export const work = {
  entries: {
    "hi-marley": {
      role: "Director of Product Design",
      stage: "Insurtech · Series B",
      sentences: [
        "Lead design across every product surface, reporting to the CPO.",
        "Established a three-tier design fidelity model — production code, Figma overlays, and an interactive Vercel prototype site — chosen by intent rather than default.",
        "Consolidated four legacy component libraries into one production design system.",
      ],
      bullets: [
        "Established a three-tier design fidelity model (production code, Figma overlays, and an interactive Vercel prototype site) chosen by intent rather than default. Replaced single-fidelity handoffs with a system where each tier earns its use.",
        "Consolidated four legacy component libraries into one production design system used by every product surface.",
        "Embedded design in engineering workflow by shipping production code alongside the team, not handoffs.",
      ],
    },
    hypoth: {
      role: "Founder",
      stage: "",
      sentences: [
        "A studio for AI products.",
        "We start each one with a question we can't stop thinking about, then build an experiment to test it.",
      ],
      bullets: [
        "Founded a studio framed as a sequence of hypothesis-led experiments. The pattern: write the question first, ship narrow, publish a continuation note or post-mortem either way.",
        "Currently running two experiments in beta (Wren) and ideation (Olllo); deferred a third (AI conversational interface, H-04) until v1 of the studio's public properties is locked.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D to IPO",
      sentences: [
        "Held sole design quality authority across an 80-person design org after the VP of Design left, and was a primary design sign-off on PRDs.",
        "Built three design teams from zero (Design Systems, Content Design, Internationalization) as the design org grew from 12 to 80, including the Ascent Design System.",
        (f: Formatter) =>
          `Ran growth experiments, including a free-to-paid conversion test that lifted 28-day conversion ${f.signedPercent(0.007)} absolute and went GA.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Following the VP of Design's departure, held sole design quality authority across the ${f.number(80)}-person design organization: the single approver on ${f.number(160)}+ design reviews across all product areas, including ventures and AI.`,
        (f: Formatter) =>
          `Built three design teams from zero (Design Systems, Content Design, Internationalization), growing the group to ${f.number(16)} ICs and ${f.number(2)} managers while the design org expanded from ${f.number(12)} to ${f.number(80)}.`,
        (f: Formatter) =>
          `Founding PM, designer, and systems architect for the Ascent Design System: roughly ${f.number(1000)} design tokens, ${f.number(50)}+ net new components, and ${f.number(2203)} of ~${f.number(2700)} legacy form components replaced.`,
        (f: Formatter) =>
          `Led design strategy for the company-wide internationalization initiative: French shipped in ${f.quarter(2, 2024)} as the platform's first non-English language, followed by five more languages by ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `Ran growth experiments, including a free-to-paid conversion test that lifted 28-day conversion ${f.signedPercent(0.007)} absolute and went GA.`,
      ],
    },
    vertex: {
      role: "Head of Design",
      stage: "Pharma · Public",
      sentences: [
        "Built and led the Experience Design team from zero.",
        "Created the design system.",
        "Interfaced with C-level on platform consolidation across biology, chemistry, clinical, and exec knowledge management.",
      ],
      bullets: [
        "Built and led the Experience Design team from zero inside a Fortune 500 biotech.",
        "Created the company's first design system, consolidating tooling across biology, chemistry, clinical, and exec knowledge management.",
        "Reported to and partnered with C-level on platform consolidation strategy.",
      ],
    },
  },
  present: "present",
  links: { ascent: "Ascent design system" },
  experiments: {
    wren: {
      stage: "in beta",
      description: "Articles you save become a short, private podcast you can listen to anywhere.",
    },
    olllo: { stage: "", description: "A career growth tracker for the people doing the work." },
  },
};

export const writing = {
  // Blurbs by the slug at the end of each post's address.
  blurbs: {
    "your-org-chart-decides-your-speed":
      "Structure beats willpower. How team topology sets the ceiling on how fast design can ship.",
    "execution-collapsed-direction-didnt":
      "AI is absorbing the production layer of design work. What's left, and why it matters more than ever.",
    "post-figma-design-real-ui-real-data":
      "What it means when the design tool stops being a separate place from the product itself.",
    "design-isnt-dead-it-just-needs-to":
      "The case for splitting product design into a craft track and a leadership track — and why both need to be senior.",
    "why-every-company-needs-a-ux-engineer":
      "The hybrid role that fixes the handoff problem — what it is, what it isn't, and who to hire.",
  } as Record<string, string>,
};

export const experience = {
  title: "Experience",
  lede: "Design engineering leadership across an operator-and-founder career. Outcomes are quantified where they can be.",
  currentExperiments: "Current experiments:",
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
  p1: "This site is hand-rolled in Next.js 15 (App Router) and React 19, with plain CSS modules and CSS custom properties. No design-system library, no CSS-in-JS, no build step beyond Next.js itself. Hosted on <vercel>Vercel</vercel>.",
  p2: "Three typefaces, served via <code>next/font/google</code> with the Latin subset only. <petrona>Petrona</petrona> carries display italic; body and UI use <funnel>Funnel Sans</funnel>; metadata and small labels use <dmmono>DM Mono</dmmono>.",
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
