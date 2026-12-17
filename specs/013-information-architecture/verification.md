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
