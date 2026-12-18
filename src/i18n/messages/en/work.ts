// The Work section: the company pages, the studio page, the olllo and Wren pages, and one title and
// one-sentence result per entry (specs/011-work-section). Long-form studies have a file each.
// Strings only, no imports, so scripts and the edge runtime can read it directly.

export const workSection = {
  /** Title and one-sentence result for every built entry, by registry id. */
  entries: {
    // Company pages: the title is the company, the result is the page's lede (feature 013).
    "hi-marley": {
      title: "Hi Marley",
      result:
        "Rebuilding an insurance claims platform in stages: explore in Figma, decide in a coded prototype, finish proven patterns in production code.",
    },
    klaviyo: {
      title: "Klaviyo",
      result:
        "Four years leading design as the org grew from 12 people to 80: the systems, reviews and people practices that held quality, and the experiments and languages that moved the business.",
    },
    hypoth: {
      title: "Hypoth",
      result:
        "My studio for AI products. I took two to beta, closed both, and published what the first one taught.",
    },
    olllo: {
      title: "olllo",
      result:
        "A weekly career reflection. Thirty people joined the waitlist, three were still using it after a month, and nobody paid.",
    },
    wren: {
      title: "Wren",
      result: "Saved articles, turned into a narrated episode, weekly or on demand.",
    },
    wayshell: {
      title: "Wayshell",
      result:
        "A native Mac app that made Claude Code legible for product managers and designers. I built it to a working prototype and didn’t release it.",
    },
    "olllo/the-honest-post-mortem": {
      title: "The Honest Post-Mortem",
      result:
        "I shipped a product people validated as solving a real pain. Even with the price gate removed, almost none of them showed up to use it. Here's what I missed about wanting a thing versus doing it.",
    },
    "olllo/culture-as-code": {
      title: "Culture as Code · Speckit + Enforcement",
      result:
        "I built the guardrails a team of 10 would need, for a team of 1, because shipping solo is when discipline compounds fastest.",
    },
    "olllo/ai-product-craft": {
      title: "AI Product Craft",
      result:
        "AI features only feel good when the model, the latency, the reliability, and the UX are designed together, not layered.",
    },
    "olllo/architecture-and-technology": {
      title: "Architecture & Technology",
      result:
        "A solo-built Turborepo with 38 shipped features across web, native mobile, and PWA runs on a handful of load-bearing decisions.",
    },
    "olllo/growth-engineering-experiments": {
      title: "Growth Engineering Experiments",
      result:
        "I built the growth stack (waitlist, surveys, drip sequences, free-forever grants) and even the free cohort didn't show up. Here's the instrumentation story.",
    },
    "olllo/design-system-across-web-and-native": {
      title: "Design System Across Web + Native",
      result:
        "Keeping a PWA, a Next.js web app, and an Expo native app visually consistent without a design team is a systems problem, not a components problem.",
    },
    internationalization: {
      title: "Internationalization at Klaviyo",
      result:
        "Klaviyo went from English only to seven languages by October 2024. French shipped first, in Q2 2024. That quarter France was the company’s fastest-growing country in new business, up more than 65% on the quarter before, and the CFO tied the trend to the French launch.",
      why: "Klaviyo went public in September 2023 with an English-only product, when about 31% of its revenue was international.",
      part: "I led design strategy as one of the initiative’s three owners. I ran the readiness audit, wrote the language rules into the design system, designed the language settings and oversaw the design of the email translation flow. I also specified the number formatting that engineers built.",
    },
    "ascent-design-system": {
      title: "The Ascent Design System",
      result:
        "By July 2023, two years in, Ascent had replaced 81% of about 2,700 legacy form components at Klaviyo. It missed its bigger goal: 90% of all work built with the system by the end of 2022.",
      why: "Years of growth had left debt in tech, usability and consistency. You could tell who had designed each part of the app.",
      part: "I was its founding product manager, designer and architect. I hired the two teams behind it from zero and built the documentation site myself.",
    },
    "design-quality-at-scale": {
      title: "Design Quality at Scale",
      result:
        "In the second half of 2024 I made the final call on more than 160 design reviews at Klaviyo. Product, design and engineering told me they felt better supported. Nobody measured whether the product got better.",
      why: "The design org grew from 12 people to 80. Designs had started to mirror the org chart, which left the app with inconsistent patterns.",
      part: "I owned design quality and rebuilt the review process three times. A lead designer reviewed with me, and the final decision was mine.",
    },
    "free-to-paid-experiments": {
      title: "Free-to-Paid Experiments",
      result:
        "One experiment raised 7-day free-to-paid conversion for new accounts by 14%, from 3.95% to 4.50%. I ended the other after about two weeks, because it was lowering activation.",
      why: "Raising free-to-paid conversion was a top priority for Klaviyo’s Performance Marketing team in 2024, and earlier experiments hadn’t moved it.",
      part: "I was the product manager and the designer. I wrote the PRDs, designed each experiment and ran the work with one engineering intern, on the new Web Experience team, which I had helped make the case for.",
    },
    "people-systems": {
      title: "People Systems for a Growing Design Org",
      result:
        "Engagement in my organization at Klaviyo went from 83% in September 2023 to 92% in fall 2024, 22 points above the company average. Five or six people answered each question, so I read it as a signal and no more.",
      why: "The September 2023 survey had flagged fairness in performance reviews, and the career ladder had gray areas that designers and managers kept hitting.",
      part: "I wrote the career ladder, the trackers that went with it and the promotion guidance the design leadership team used to calibrate.",
    },
    "fidelity-by-intent": {
      title: "Fidelity by Intent",
      result:
        "New settings, built to the structure of a coded prototype, reached every Hi Marley customer in November 2025. A year later, other engineers had built two-thirds of the settings pages on the same framework. The way of working behind them has no measured outcome yet.",
      why: "Static Figma handoffs meant engineers translated pictures and stakeholders reacted to screenshots. Nothing could show a real flow with data and state.",
      part: "I set the model, built the prototype, and wrote a significant amount of the settings front end myself.",
    },
    "call-voicemail-cards": {
      title: "From Sprawl to One Shared Voice Card",
      result:
        "The call card I designed and built shipped at Hi Marley in November 2026, and a second team has started using the component. The first insurance carrier is due to turn it on in December. Nobody has measured its effect yet.",
      why: "Adjusters needed to open a call on a case and see its summary, transcription and recording. The conversation already drew voice content four different ways.",
      part: "I designed the card family and built the component myself. The call feature, its data and the phone integration belong to other teams.",
    },
    "app-shell": {
      title: "App Shell Evolution at Hi Marley",
      result: "A redesigned application shell with room for what the platform does next.",
    },
  },

  groups: {
    "hi-marley": "Hi Marley",
    klaviyo: "Klaviyo",
    vertex: "Vertex",
    hypoth: "Studio",
  },

  labels: {
    breadcrumb: "Breadcrumb",
    figureDescription: "Figure description",
    viewFullSize: "View full size",
    transcript: "Transcript",
    firstPublished: "First published on {place}, {date}.",
    table: "Table: {caption}",
    code: "Code sample",
    recreated: "Recreated for this study.",
    startHere: "Start here",
    period: "{from} to {to}",
    screensNote: "The images on this page contain English text.",
    /** After a role's top studies on Experience, and on a study's last section. */
    allStudies: "All {count} {company} case studies",
    moreFrom: "More from {company}",
  },

  studio: {
    headline: "A studio for the questions I couldn’t stop thinking about.",
    intro: [
      "Hypoth was my studio for AI products, from June 2025 to December 2026. Each product tested one written question. I designed and engineered two of them to beta, closed both, and published what the first one taught.",
      "The interesting AI products won’t come from people guessing what AI is good at. They’ll come from people asking specific questions and being willing to be wrong in public.",
    ],
    experimentsHeading: "Experiments",
    experiments: {
      olllo: {
        code: "H-01",
        name: "olllo",
        question: "Can a weekly reflection do more for a career than a yearly review?",
        status: "Closed",
        note: "",
      },
      wren: {
        code: "H-02",
        name: "Wren",
        question:
          "Can the read-later list you never get to become the podcast you actually finish?",
        status: "Closed",
        note: "I closed it because the numbers didn’t work. Nobody had paid, every free user cost money each month, and I didn’t believe people would pay a price that covered it.",
      },
      wayshell: {
        code: "H-03",
        name: "Wayshell",
        question: "Can the scariest app on your Mac become the most useful one?",
        status: "Prototype, not released",
        note: "While I was building it, Claude Code was becoming the one surface for changes, usage and the terminal that Wayshell set out to be. The idea stopped being distinct, so I stopped.",
      },
    },
    principlesHeading: "Principles",
    principles: [
      {
        title: "I wrote the question first.",
        body: "Every experiment began as one written sentence, committed enough to test against a defined bar. If I couldn’t write it, I didn’t build it.",
      },
      {
        title: "I shipped narrow.",
        body: "One hypothesis per product. Strong opinions about who it was for and what success looked like. No platforms, no suites.",
      },
      {
        title: "I published the result.",
        body: "Whether the hypothesis held or didn’t, I wrote down what happened. The honest post-mortem was part of the work, not a footnote.",
      },
    ],
    modelHeading: "How it worked",
    model: [
      {
        title: "Hypothesis first, code second.",
        body: "The sentence sat at the top of the repository, above any code.",
      },
      {
        title: "Small, with the discipline of ten.",
        body: "Spec gates. Doc gates. Test gates. A constitution file enforced on every change.",
      },
      {
        title: "A time-boxed experiment with a bar set in advance.",
        body: "Each experiment got a defined window and a defined success bar before any code was written. When the window ended, the question got answered: continue or close.",
      },
      {
        title: "Public post-mortems, not pivot stories.",
        body: "If the hypothesis didn’t hold, the page said so, in detail, with numbers.",
      },
    ],
  },

  olllo: {
    headline: "Can a weekly reflection do more for a career than a yearly review?",
    intro: [
      "Not as a product people came back to. Thirty people joined the waitlist. Of twenty who were asked for a card, two created an account and none finished setup. Of ten invited with no payment, nine created an account, five finished setup and three were still using it a month later. Nobody paid.",
      "I decided to stop in March 2026, closed olllo to users that May, and published six case studies on what the build taught.",
    ],
    didHeading: "What olllo did",
    did: [
      {
        title: "Captured work while it was fresh.",
        body: "People logged wins, learnings and rough notes the moment they happened. There was no daily streak to break.",
      },
      {
        title: "Asked for five minutes on Friday.",
        body: "Three short prompts, and the week was recorded. The ritual was short enough to keep.",
      },
      {
        title: "Read back the long arc.",
        body: "Quarterly and yearly views assembled themselves from what people wrote.",
      },
      {
        title: "Stayed private by default.",
        body: "Nothing left olllo unless the person chose to send it.",
      },
    ],
    videoHeading: "olllo in use",
    videoTitle: "A walkthrough of olllo",
    studiesHeading: "Six case studies",
    studiesIntro:
      "Six views of the same build. Each one stands alone. Short on time? Read The Honest Post-Mortem first.",
    screensHeading: "Inside the app",
    screens: {
      "weekly-reflection":
        "A finished weekly reflection in olllo, with wins that match a goal, other wins and challenges.",
      "star-accomplishment":
        "olllo turning a short chat about a fixed login bug into a situation, task, action and result story.",
      "career-goals":
        "olllo drafting a six-month career goal with signals of progress and success criteria.",
    },
    slidesHeading: "The campaign",
    slidesIntro:
      "A sample of the slides I posted to LinkedIn while the waitlist was open, not in their original order.",
    slides: {
      mission: "Our mission: help every professional grow with clarity, confidence, and support.",
      "big-growth": "Big growth comes from small moments.",
      "42-percent": "42% higher goal achievement is reported by people who write down their goals.",
      "your-work":
        "Your work. Your story. Your data. olllo is designed for employees, not their managers.",
      "quarter-ends": "Freeze at review time? olllo is for you.",
      "pop-quiz": "Review time shouldn’t feel like a pop quiz.",
      "tip-reflect-weekly":
        "Tip: reflect weekly, not yearly. Take five minutes every Friday to reflect.",
      "good-manager": "A good manager helps you track progress. A great system does too.",
      "employee-first-1": "Your data. Your story.",
      "employee-first-2":
        "olllo is employee-first, so your growth travels with you throughout your career.",
      "founder-1": "Why I’m building olllo, with a photo of Jason Grant.",
      "founder-2":
        "I kept seeing colleagues’ wins get scattered across tools, weeks blur together, and review season turn into a scramble.",
      "founder-3":
        "I wanted to create something that feels like a supportive manager, in a weekly habit.",
      "olllo-map-1": "olllo is a simple map.",
      "olllo-map-2": "Origin: where you started.",
      "olllo-map-3": "Listen, learn, lift: how you grow, week by week.",
      "olllo-map-4": "Outcome: where you’re going.",
      "olllo-map-5": "Because progress isn’t one big moment, it’s the weeks in between.",
      "visible-goals-1": "Make your goals visible.",
      "visible-goals-2":
        "With olllo, you can capture the goal in seconds, log progress as it happens, and check in weekly.",
      "visible-goals-3":
        "Because goals don’t fail from lack of ambition. They fail when they’re invisible.",
      fades: "olllo helps you capture your impact, before it fades.",
    },
  },

  wayshell: {
    headline: "Can the scariest app on your Mac become the most useful one?",
    intro: [
      "I never found out. I built Wayshell to a working prototype in June 2026, and its validation plan was never run.",
      "It was a native Mac app that made Claude Code legible for product managers and designers: a real terminal underneath, with a product they could read on top. It ran Claude Code itself, on their own Claude account.",
      "While I was building it, Claude Code was becoming the one surface for changes, usage and the terminal that Wayshell set out to be. The idea stopped being distinct, so I stopped.",
    ],
    didHeading: "What it did",
    did: [
      {
        title: "Set up in minutes.",
        body: "A signed Mac app to download. You connected your own Claude account and reached a first useful result in a sample project, with nothing else to install.",
      },
      {
        title: "Kept you oriented and safe.",
        body: "It always showed which folder and branch you were in, caught a destructive command before it ran, gave you an escape that always worked, and kept your work safe when something failed.",
      },
      {
        title: "Explained itself.",
        body: "A help panel listed commands in plain words. Errors said what went wrong and what to do next. You could write to Claude like a person and come back to earlier conversations.",
      },
      {
        title: "Showed what Claude was doing.",
        body: "What it was working on right now, a safe way to stop it, a before-and-after of every file it changed, whether a pending action was safe, and how much of your usage was left.",
      },
    ],
    screensHeading: "The app",
    screens: {
      workspace:
        "Wayshell open on its own repository: the file tree, a before-and-after of CLAUDE.md since the conversation started, and the Help panel describing commands like ls and cd in plain words.",
    },
  },

  wren: {
    headline: "Can the read-later list you never get to become the podcast you actually finish?",
    intro: [
      "For the people who tried it, yes. Wren ran as a private beta from April 2026, with 22 testers and at least 98 episodes, and I closed it that December.",
      "It turned the articles a person had saved into a narrated episode, weekly or on demand. Testers said it made a backlog feel cleared.",
      "I closed it because the numbers didn’t work. Nobody had paid, every free user cost money each month, and I didn’t believe people would pay a price that covered it.",
    ],
    didHeading: "How it worked",
    did: [
      {
        title: "Save.",
        body: "People saved anything worth reading, from essays to newsletters, through the iPhone share sheet, by email or with a Chrome extension.",
      },
      {
        title: "Wait.",
        body: "Wren turned the list into a script shaped around what they had saved, then narrated it.",
      },
      {
        title: "Listen.",
        body: "The episode was ready for a walk or a commute.",
      },
    ],
    tonesHeading: "Four tones, nine voices",
    tones: [
      { title: "Default", body: "Balanced and conversational." },
      {
        title: "Casual & Witty",
        body: "A friend with a wry smile. Dry asides, light irreverence.",
      },
      { title: "Direct & Sharp", body: "Plain words. Short sentences. The point first." },
      { title: "Energetic", body: "Vivid verbs and a fast pace. Never breathless." },
    ],
    voices:
      "The tone changed how the script was written. The voice changed who read it: Alloy, Ash, Coral, Echo, Fable, Nova, Onyx, Sage or Shimmer. Sensitive topics kept a plain register whatever tone was picked.",
    pipelineHeading: "How an episode was made",
    pipeline: [
      { title: "Sort", body: "Each article went to a topic." },
      { title: "Plan", body: "Articles became chapters, each with a word budget." },
      { title: "Write", body: "One chapter at a time, from its own articles." },
      { title: "Assemble", body: "The joins were edited and repeated facts cut." },
      {
        title: "Open",
        body: "The introduction came last, so it could say what the episode really held.",
      },
      {
        title: "Check",
        body: "The script was scanned for stock AI phrases and abbreviations the voice would misread.",
      },
      { title: "Narrate", body: "A voice model read the finished script." },
    ],
    screensHeading: "The app",
    screens: {
      "queue-empty":
        "Wren’s empty queue, with three ways to save: email, the share sheet and Chrome.",
      player: "Wren’s player, with two episodes in their topic colors. The titles are blanked out.",
      tone: "The tone setting, with Casual & Witty chosen.",
      voice: "The voice setting, with Nova chosen from nine voices.",
      "format-time": "The format setting: one episode at a chosen length, or one per topic.",
    },
    dataHeading: "What happened to the data",
    data: "Wren’s services are shut down. Every account, saved article and episode has been deleted. Nothing on this page collects anything.",
  },
};
