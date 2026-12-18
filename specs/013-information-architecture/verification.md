# Verification: Information Architecture (013)

## T001 Routing spike (2026-12-17)

A production build of the English tree with `work/[company]/page.tsx` beside a static
`work/hi-marley/app-shell/` folder:

- `/work/hi-marley` and `/work/klaviyo` rendered `[company]`.
- `/work/hi-marley/app-shell` rendered the full study.

Research R1 stands, so the fallback isn't needed.

## T002 Baseline, before any 013 change (2026-12-17)

Local Lighthouse CI, production build of `origin/main` at 800b694, filesystem output only.
- Mobile ran at `cpuSlowdownMultiplier` 4.6, to match GitHub's slowest runner.
- Each run takes the representative of three.
- Columns: performance, accessibility, best practices, SEO.

| Page | Mobile | Desktop |
|---|---|---|
| `/` | 96 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/experience` | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work` (index, removed by 013) | 96 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/ascent-design-system` (brief) | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/internationalization` (full) | 92 · 99 · 100 · 100 | 100 · 99 · 100 · 100 |

The full study's band is 90 on performance (feature 011).

## After 013: addresses (2026-12-17, production build of d6d7ab2's tree)

| Request | Answer |
|---|---|
| `/`, `/experience` | 200 |
| `/work`, `/fr/work` | 308 to `/experience`, `/fr/experience` |
| `/work/hi-marley`, `/work/klaviyo`, `/ko/work/klaviyo` | 200 |
| `/work/vertex` | 404 (no released study) |
| `/work/hi-marley/call-voicemail-cards`, `/work/klaviyo/internationalization`, `/work/hi-marley/app-shell` | 200 |
| `/work/call-voicemail-cards` (old flat address) | 404, no redirect (FR-008) |

Post-build checks:
- `check-work-registry.mjs`: 18 released, 2 unlisted, 2 draft. 200 pages and 1,922 links agree.
- `check-duplication.mjs`: no repeats across 140 paragraphs of 20 words or more, on Home, Experience
  and both company pages, in 7 languages. It reads `<main>` only and skips cards.
- `check-translations.mjs`: all six locales match the English structure.
- `gate-urls.mjs --list`: both company pages at 95, every study at its new address, no `/work`.

## After 013: axe (T046, gate 3)

A scratch Playwright run of `@axe-core/playwright` with the repo's tags (WCAG 2.0 and 2.1, A and
AA):
- Pages: `/`, `/experience`, `/work/hi-marley`, `/work/klaviyo`, two briefs and an olllo study.
- All 7 languages and all 3 themes (dark, light, contrast).
- With the bar closed, at the default depth and at Everything.

Result: **294 scans, 0 violations.**

The repository's `axe-check.mjs` needs the CI gate build (deck placeholder, Ask Jason stand-in, deck
fixture). It runs in CI on the PR, across every page and bar state.

## After 013: Lighthouse (T046, gates 4 and 5)

The same setup as the baseline. Columns: performance, accessibility, best practices, SEO.

| Page | Mobile | Desktop |
|---|---|---|
| `/` | 96 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/experience` | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/hi-marley` | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/klaviyo` | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/klaviyo/ascent-design-system` (brief) | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/work/klaviyo/internationalization` (full, band 90) | 92 · 99 · 100 · 100 | 100 · 99 · 100 · 100 |

The first run scored accessibility 98 on `/` and `/experience`, because of `heading-order`: the
cards' `h3` had no `h2` above them on those pages. With the cards made `h2` there, both are back
to 100. The full study's 99 is unchanged from the baseline. Every score matches or beats the
baseline. CLS is 0 throughout (gate 5).

## SC-006: 20 more studies under one company (T041)

This ran in a throwaway worktree, since removed and never committed:
- 20 fictional Klaviyo studies were added beside the five real ones, by cloning the Ascent card.
- The company page carried 25 cards.
- The Klaviyo role on Experience still showed three cards, then "All 25 Klaviyo case studies".

| Page | Mobile | Desktop |
|---|---|---|
| `/work/klaviyo` with 25 studies | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| `/experience` | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## Keyboard (T047, gate 6, the keyboard half)

A scripted Tab pass in Playwright on `/`, `/experience` and `/work/hi-marley`:

- Focus moves in reading order: rail, header (Experience, Writing), then content.
- Home: Hero's company links go to Experience, then the three featured cards, then "All experience
  and case studies", then writing.
- Experience: each company name, its cards, then "All N" where it applies. Vertex links out,
  because it has no company page yet.
- Company page: the trail, the role line back to Experience, then each card.

Every focused element showed a focus ring.

Still to do, by Jason: the VoiceOver pass, and reading Home and then Experience for repeats
(T048).

## Company intros lead Experience (Jason, 2026-12-17)

What changed:
- On Experience, Hi Marley and Klaviyo open with their company intro at Skim. The role's own
  sentences join at Read.
- Study titles show at every depth, with results from Read. Before this, Skim showed no studies.
- The intro is gone from the company page's body. It stays as the page's search description.

Checks:
- `check-duplication.mjs`: no repeats, across 127 paragraphs.
- Registry and translation checks pass.
- axe on `/experience` and both company pages, at Skim, Read and Everything, in 7 languages and
  3 themes: 189 scans, 0 violations.

## Wayshell product page (Jason, 2026-12-17)

Copy approved in the Cortex packet (C4) and released at `/work/hypoth/wayshell`. It is linked from
the studio page, and it is the third Hypoth card on Experience. The Experience bullet it covers
("Built a third, a Mac app about the terminal…") is removed in all seven languages (FR-005).

- Registry: 19 released, 2 unlisted, 2 draft. 207 pages and 1,991 links agree.
- `check-duplication.mjs`: no repeats. Translations match.
- axe on `/work/hypoth/wayshell`, `/work/hypoth` and `/experience`, at Skim, Read and
  Everything, in 7 languages and 3 themes: 189 scans, 0 violations.
- Lighthouse, mobile and desktop: `/work/hypoth/wayshell` 97/100, `/experience` 97/100,
  `/work/hypoth` 96/100. Accessibility, best practices and SEO are 100 on all of them.
