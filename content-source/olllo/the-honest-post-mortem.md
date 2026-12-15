---
number: "01"
title: "The Honest Post-Mortem"
thesis: "I shipped a product people validated as solving a real pain. Even with the price gate removed, almost none of them showed up to use it. Here's what I missed about wanting a thing versus doing it."
tag: "Product judgment"
publishedAt: "2026-04-15"
---

## I Shipped a Real Problem and Nobody Showed Up

A post-mortem of olllo, a performance-review and accomplishment-tracking tool I built solo across four months and shut down in March 2026.

![Cohort A retention curve. Week zero starts at 90%, drops to 50% by week one — a 40-point cliff annotated in coral — then 40% at week two, 30% at week three, and a flat tail at 30% (three of ten) through week four.](/olllo/the-honest-post-mortem/images/olllo-post-mortem-the-cliff.png)

---

### Opening

People told me it was a real problem. Every conversation. Performance reviews that felt arbitrary. 1:1s that surfaced nothing. The 9pm panic of trying to reconstruct six months of work the night before a self-review was due.

I built olllo to solve that. It works. People who tried it said it works. Even with the price gate removed, almost none of them showed up to use it consistently.

This is the part of the case study where I was supposed to have a clean answer for why. I don't. What I have is a set of signals I read correctly, a set I explained away, and a decision made in March 2026 to stop building and start writing about what I learned.

The closest analogue is the fitness or weight-loss app. People articulate the goal cleanly. They will tell you, with care, that health is important. They will sign up. They will not, in numbers that build a business, show up to do the work. olllo lived in that category, and the signals were there in the data before I let myself read them.

---

### The bet

The hypothesis was simple. If you can't remember your work, you can't advocate for it, and your career compounds slower than your effort deserves. The script I wrote for the first YouTube video argues this cleanly: it names recency bias, it cites Kahneman, it frames the problem as memory rather than motivation. I believed it when I wrote it. I still believe it.

The user bet was that low-friction daily capture, reinforced by weekly reflection and quarterly summaries, would compound into a case file that made reviews, 1:1s, and compensation conversations dramatically less stressful.

The business bet was narrower: that enough people felt this pain acutely enough to pay roughly $8/mo on an annual plan ($96/year before the beta discount) for a tool that replaced the ad-hoc notes app or Google Doc they were already mismanaging.

The first bet was right about the pain and wrong about the behavior. Daily capture compounds only if you show up daily, and the cohort A retention says you mostly don't. The second bet rode on the first, and they fell together.

---

### What I built

Four months of solo work. Full architecture details live in [Solo Architecture](/olllo/architecture-and-technology); the short version:

- A Next.js 16 web app with onboarding, reflections, goals, and accomplishment tracking
- A React Native mobile app with voice capture that transcribes audio and extracts structured STAR-format entries
- A PWA for the in-between surface
- A multi-agent reflection flow using Claude Sonnet and Haiku across tiered calls
- Infrastructure most solo products skip: rate limiting, feature flags, email authentication, consent management, referral loops, waitlist, free-forever grants (the full growth-stack story is in [Growth Engineering](/olllo/growth-engineering-experiments))

40+ numbered feature branches shipped, each gated through a speckit workflow that required a spec, clarifications, a plan, tasks, and an analysis pass before implementation. The discipline story lives in [Culture as Code](/olllo/culture-as-code).

The thing worked. That's not in dispute.

---

### What 14 people said they wanted

The waitlist had 30 people. Fourteen filled out the survey, and the pattern in the responses was consistent enough that I should have read more meaning into it than I did.

The modal respondent was a senior individual contributor at an enterprise company — staff-level engineers and designers, plus a band of people in career transition. Two-thirds heard about olllo through LinkedIn or a direct referral; almost none arrived from a search or a content channel I had not personally seeded.

The pain they named was real and articulated cleanly: performance reviews, interviews and resume updates, weekly planning, and the recurring imposter-syndrome moment of "what have I actually been working on?" Six respondents cited reviews specifically. Seven cited interviews. Across role levels, the shape held.

What they said they wanted built was a clean record of wins they could search later, a promotion-ready career story, and weekly reflection prompts that surface patterns. Goal tracking and a thirty-second "capture a win" both rated highly. Across the four feature-interest scores, no single feature dominated — respondents wanted the whole shape, not one piece of it.

What they said would stop them is the section this post-mortem turns on. The top blockers, in order: _too much effort to capture things_, _I don't want another tool to maintain_, _I'm not sure what to write_, _I wouldn't remember to come back_. Privacy concerns scattered through. **Price was not in the top blockers. Habit and inertia were.** That should have been louder to me than it was.

![Horizontal bar chart of the seven survey blockers tagged HABIT, OTHER, or PRICE. Too much effort to capture things 10 of 14 (HABIT). I don't want another tool to maintain 8 of 14 (HABIT). I'm not sure what to write 7 of 14 (HABIT). I wouldn't remember to come back 7 of 14 (HABIT). Privacy concerns 4 of 14 (OTHER). Not sure I'd trust the AI 3 of 14 (OTHER). Price 2 of 14 (PRICE). Three callout cards underneath: habit blockers are four of the top four (none about cost), price ranked sixth of seven (removing the price gate did not change the shape of the curve), and the pattern reads as vitamin rather than painkiller — people articulated the pain but not the willingness to do the work.](/olllo/the-honest-post-mortem/images/olllo-post-mortem-what-stopped-users-survey.png)
The magic-wand answers, paraphrased: _"Identify a career path and prepare for success." "Keep me engaged with itself — too often the things I want to work on peter off." "Push me to develop the habit." "Help me organize my energy toward highest impact, for me, not my company."_ Read as a set, those wishes describe a coaching product more than a tracking product. olllo was a tracking product.

The survey was a clear, useful read. The feature priorities were visible. So was the willingness-to-engage signal — and it was thinner than I let myself see at the time.

---

### The signals I saw clearly

The numbers, as of March 2026:

![Combined-cohort funnel across six steps. Step one waitlist signups: 30 of 30 (top of funnel). Step two survey completions: 14 of 30 (47% kept). Step three account created: 11 of 30 (37% kept). Step four onboarded: 5 of 30 (45% kept). Step five active at week four: 3 of 30 (60% kept). Step six paid conversion: 0 of 30 (0% kept). Three callout cards underneath frame the funnel as top-of-funnel 30 to 14 (strong from a personal network), activation 11 to 5 (half of accounts never reached value), and habit 5 to 3 (seven of ten had stopped logging by week four).](/olllo/the-honest-post-mortem/images/olllo-post-mortem-funnel.png)
| Metric | Value |
| ------------------------------------------------------------------------ | --------- |
| Waitlist signups | 30 |
| Survey completions | 14 (47%) |
| Cohort A — invited (no payment, n=10): created → onboarded → active@1mo | 9 / 5 / 3 |
| Cohort B — invited (Stripe gate, n=20): created → onboarded → active@1mo | 2 / 0 / 0 |
| Paid conversions | 0 |

![Side-by-side cohort funnels. Cohort A (price gate removed, n=10) on the left: invited 10, account created 9, onboarded 5, active at one month 3, paid 0. Cohort B (Stripe gate, $48/yr beta, n=20) on the right: invited 20, account created 2, onboarded 0, active at one month 0, paid 0. The footer card frames the read: 90% drop at the credit-card field in cohort B, 70% drop by week four in cohort A. Price was the visible failure. Commitment was the deeper one.](/olllo/the-honest-post-mortem/images/olllo-post-mortem-cohort-a-vs-b.png)
The split between cohorts was the natural experiment, and the cohort B funnel — eighteen of twenty users walking away at the credit-card field, the two who entered a card never finishing onboarding — is the readable answer to "will people pay for this." [Growth Engineering](/olllo/growth-engineering-experiments) covers the cohort design and instrumentation in detail. The post-mortem-relevant version: even with the price gate removed, half of cohort A onboarded and three of ten were still logging weekly a month later. That number is real product-fit signal in a tiny sample, and not a number any product gets to build a business on.

![Two-column composition. On the left, the Starter beta pricing card: "Everything you need to track and grow your career." $96/year crossed out, $48/year as the beta price. 60-day free trial, 50% off for 12 months, 2 months free with annual plan. Feature checklist: unlimited accomplishments, career goal tracking, weekly AI-powered reflections, STAR story generation, export your data anytime, priority email support. A coral pill underneath reads "18 / 20 walked away here." CTA: Join Waitlist. On the right, three stacked panels: "What it took to commit" (60-day free trial before any charge, 50% off retail locked for a year, two extra months free on annual, cancel anytime), "The reading" in coral (the price was not the wall, the commitment was), and "Stripe gate · Result" (2 cards entered, 0 finished onboarding, 0 paid).](/olllo/the-honest-post-mortem/images/olllo-post-mortem-beta-offer.png)
![Retention curve by weekly signup cohort. Five lines — Week 1 of beta (Dec 16, 20%), Week 2 (Dec 23, 18%), Week 3 (Jan 13, 20%), Week 4 (Jan 27, 20%), Week 5 (Feb 17, 22%) — track active usage across subsequent weeks. All five lines start at 100% at week zero, separate at weeks one and two as onboarding changes shift the early number, then converge into a shaded "convergence" band at week three. By week four every cohort lands within a tight range around a 22% floor across all five cohorts.](/olllo/the-honest-post-mortem/images/olllo-post-mortem-retention-by-cohort.png)
Read without flinching, that funnel says: strong top-of-funnel from a personal network, a hard wall at the credit-card gate, and — when the gate is removed — engagement so thin that seven of the ten free cohort had stopped logging by week four. Zero paid conversions on either path. The price was the visible failure. The habit was the deeper one.

The qualitative signal was consistent. I captured it in a note to myself: _"People identify it as a pain point to keep track of accomplishments and prep for 1:1s and reviews, but they don't seem willing to invest in it."_ That sentence is the whole post-mortem in miniature. Acknowledgment without investment is the category-definition of a vitamin rather than a painkiller — the workout-app pattern, the weight-loss-app pattern, the nutrition-tracker pattern. People articulate the goal, sign up to solve it, and don't reliably show up to do the work. I wrote the sentence and kept building.

---

### The signals I explained away

This is the section that matters.

The metric I kept reassuring myself about was the survey itself. Fourteen people answered fourteen questions with care — these were not the throwaway responses of people who were casually interested. The depth and specificity felt like signal. The mistake was treating well-articulated pain as adjacent to willingness to show up. They are different things, and the survey already told me so. Under _what would stop you from using olllo regularly_, the top answers were habit blockers, not pricing blockers: too much effort, another tool to maintain, wouldn't remember to come back. A tool that adds a daily capture ask is not solving those by being free; it is making them worse.

The pattern is visible in the git history. Every time the numbers were soft, I added a feature. Voice capture. Multi-agent reflection. Smarter summaries. Referral loops. Each one was defensible in isolation, and each one was a way of not confronting the base rate the survey had already drawn — that the people who articulated this pain most clearly were also articulating, in the same survey, why they would not show up daily to solve it.

![Horizontal timeline running December 2025 through March 2026, with a "Feature ships per week" bar chart above the axis and five numbered markers below. Marker 1 (W05, COULD HAVE CALLED, in coral): retention signal first readable — cohort A onboarding done, week-two drop visible. Marker 2 (W09, KEPT BUILDING): voice capture shipped. Marker 3 (W12, KEPT BUILDING): multi-agent reflection. Marker 4 (W14, KEPT BUILDING): referral loops. Marker 5 (W17, ACTUALLY CALLED): shutdown, March 2026. A coral-hatched band labeled "THE GAP · 12 WEEKS" stretches from marker 1 to marker 5. Three summary cards underneath frame Week 5 (signal was readable here), 12 weeks (voice capture, multi-agent reflection, referral loops — each defensible in isolation), and Week 17 (pulling the plug on a product I still believe in, because the market doesn't).](/olllo/the-honest-post-mortem/images/olllo-post-mortem-shutdown-gap.png)
There is a version of this product that would have worked. It probably does not include voice capture. It probably includes a conversation I did not have enough of: _"Would you pay $X today, before I build a single screen?"_ That conversation costs nothing and it would have told me in a few weeks what it took me four months and a cohort experiment to confirm.

---

### What I'd do differently

Test the habit before the tool. A cohort of ten people, with weekly fifteen-minute calls, asked to capture three accomplishments by the end of week one using nothing but a notes app. If the habit doesn't form for ten people who agreed to a call, it will not form for ten thousand who never will. This is the experiment that costs nothing, takes two weeks, and tells you whether the rest is worth building.

Pre-sell before build. A landing page, a Stripe checkout, a promise to refund if I don't ship in 60 days. If 30 people pay, there's demand. If 3 people pay, I know before writing a line of code. I had all the infrastructure to run this test and ran it too late.

Narrower ICP. Not "knowledge workers who have performance reviews." That is almost everyone. Something like "senior engineers at companies with formal promotion packets, actively prepping for a cycle in the next 90 days." Urgency is the filter that separates painkiller from vitamin, and I spent too long recruiting beta users who had the problem in principle rather than the problem this quarter.

Import over habit. The daily-capture habit is the product's largest ask and its largest conversion killer. A version that reads existing Slack, email, and calendar signal and pre-populates the case file would remove the cold start. The habit can come after the value is obvious, not before.

A willingness-to-pay experiment in month one, not month four. The hardest thing to un-know in solo building is the sunk cost of a working product. Ask the uncomfortable pricing question while the product is still cheap to kill.

A single activation event to optimize, not a funnel. Not "they used it in week one." Something sharper, like "they walked into a real 1:1 with notes this tool generated." Everything else is a proxy.

Measure with people first, instrumentation second. Fifteen-minute calls with the first ten or twenty users tell you more in a week than a drip system tells you in three months. The growth stack would have surfaced the demand thinness eventually; the calls would have surfaced it in week two. The full version of this lesson is in [Growth Engineering](/olllo/growth-engineering-experiments).

---

### What I'd still do the same

The problem framing. The memory-and-recall reframe holds up. The three video scripts still read as sharp product thinking and I'd use them to open any future pitch in the career-development space.

Shipping solo with team-grade discipline. Speckit, the constitution file, the merge gates. These kept me out of the classic solo trap of endless scope creep disguised as progress. Detailed in [Culture as Code](/olllo/culture-as-code).

Tiered model strategy with latency-first selection. Haiku for fast classification, Sonnet for interactive reasoning, no single-tier hammer. The UX stayed snappy across thirty-eight features (and the monthly AI bill stayed within reason as a side effect, but that was not what picked the model). Detailed in [AI Product Craft](/olllo/ai-product-craft).

Betting on the shutdown. The decision to stop is the judgment call I'm most confident in. Pulling the plug on a product I still believe in, because the market doesn't, is the skill I most want this portfolio to demonstrate.

---

### What I'm taking with me

A codebase I'd hire the person who wrote it. A set of product decisions I can defend in detail. A sharper read on the gap between "interesting problem" and "viable product."

If you're reading this as a hiring signal: the thing I want you to notice is not that olllo shipped. It's that it stopped.
