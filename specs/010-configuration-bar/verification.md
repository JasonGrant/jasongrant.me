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

## Sign-off round, 2026-12-13

| Check | Result |
|-------|--------|
| T063 keyboard and VoiceOver, English and Korean | Done by Jason, on the local site rather than the Vercel preview |
| T066 copy sign-off | Done by Jason. The Ascent site is no longer public, so its link is removed from both popovers and Selected work |
| T064 screens: 2 pages x 3 languages x 3 themes x 5 widths | 90 of 90 without sideways scrolling or script errors, production build served locally |
| T064 Ask Jason with the bar, 5 language and width pairs | The input stays 8 to 13 px above the bottom bar, the chat covers the bar, the bar returns unchanged, and a phone minimizes the bottom bar |
| T065 routes, head tags, scripting off | Pass on the same build. Listed pages carry 8 alternates, studies are `noindex, nofollow` in every language, the sitemap has 28 URLs, and nothing is hidden without scripts |
| axe, all seven languages, now including full depth | 919 scans, 0 violations |
| The site's own six checks | 6 of 6 on the home page and both studies at 1440 px, and on the home page and App Shell at 390 px |

The layout shift from the chat cursor, listed above as a known gap, is fixed at its source.

**First CI run: mobile Lighthouse failed in five of seven languages (performance only). Two causes:**

- On load, the provider wrote its defaults to `<html>` before reading the stored and system theme,
  so a light-theme visitor saw light, dark, then a fade to light across the whole page. Nothing
  writes to `<html>` now until the choices are read (`ready` in `ConfigProvider`).
- The Korean fallback stack names the installed font "Noto Serif KR", which was also the web font's
  name, so devices without an Apple or Windows Korean font (Android, Linux, CI) fetched 173 KB on
  the first view. The web fonts are now named "Noto Serif KR Web" and "Noto Sans KR Web".

Measured locally at CI speed (benchmark index about 2,450, 4x slowdown): listed pages 96 to 97,
studies 91 to 92, total blocking time mostly under 50 ms (in CI it was up to 322 ms on listed
pages and 605 ms on a study). `main` scores 98 on home.

**Open:**

- Between 1100 and 1440 px the docked bar covers part of the wide study sections, including a
  control in an App Shell diagram. Deferred by Jason.
- The Vercel preview uses the project's `private` mode, so it hides Ask Jason; T062 asks for
  `on` with the stand-in.
- T062 closes when CI passes, T069 and T070 at the merge.
