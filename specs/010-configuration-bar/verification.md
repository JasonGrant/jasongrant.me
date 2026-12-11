# Verification log: feature 010

Recorded 2026-12-11 from a production build of the branch (`NEXT_PUBLIC_ASK_JASON=on`, stand-in
API) served locally. CI and the Vercel preview run the same checks; the manual passes are Jason's.

## Automated, run locally

| Check | Result |
|-------|--------|
| `tsc --noEmit`, `biome check src` | Clean |
| Ask Jason bundle check, `off`, `private`, `on` builds | All pass; `on` finds the bar's Ask Jason row on all 42 chrome pages |
| `scripts/check-inspect-data.mjs` | 13 inspectable components and 23 token names are real |
| axe, WCAG 2.1 AA, `--locale` shard (7 languages x 6 pages x 3 themes x 6 bar states) | fr, de, es, pt, it, en (145 scans incl. deck and Ask Jason states): 0 violations. ko, en and de rerun on the final build: 0 violations |
| Lighthouse desktop, home pages | 100 in en and de, LCP 0.65 s; ko 100, LCP 0.67 s (target: under 1.0 s) |
| Lighthouse mobile, medians of 3 | en home 95 (baseline 97), de 96, ko 95 / 94 / 91 (studies are held to 90) |
| Layout sweep, 5 widths x 3 languages x 3 themes, bar open and Gates tab open | No horizontal overflow, bar docks from 1100 px, overlay below, Ask Jason clears the bottom bar |
| Routes | `/xx/experience`, `/fr/nope`, `/ko/nope`, `/nope`, `/en` all 404; `/work/spike` 200; deck redirects and 404s as before |
| Head | Seven `hreflang` alternates plus `x-default`, self canonical, studies `noindex, nofollow` in every language, sitemap has 28 URLs |
| Scripting off | All depth levels are in the HTML and `html.js` is added only by script, so nothing is hidden |

## Known gaps against the spec

- English mobile Lighthouse is 2 points under the baseline (95 against 97): the "within one point"
  line in quickstart step 4 is not met. The bar ships about 50 KB more script and 40 KB more HTML;
  the bottom bar, panels and simulations already load on demand. Worth a look in CI, where the
  median of more runs is steadier.
- Korean mobile on the study pages (91) meets the 90 their exception allows; the Korean home page
  is 95 and Experience is 94.
- Layout shift is 0.0001 to 0.0002 on every page, all of it from the Ask Jason entry bar's
  retyping caret (spec 009, present on `main`).
- Safari and Firefox were not checked for the 200% zoom simulation (T044).

## Left for Jason

T003 follow-up on the preview (deck mutation on Vercel), T062 preview step, T063 keyboard and
VoiceOver pass in English and Korean, T066 copy sign-off (including the draft popover wording and
`hypoth.ai` links), reading each language's home page (T020), T070 the pull request and merge.
