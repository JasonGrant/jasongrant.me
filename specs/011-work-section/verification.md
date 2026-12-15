# Verification: part A

Checked 2026-12-13 on isolated production builds of the working tree. The index, the studio, Olllo
and the six moved studies were set to `released` in those builds only. In the repo they are still
`unlisted`, until T107.

## Automated checks

| Check | Result |
|---|---|
| Types and Biome | Clean |
| `check-work-registry.mjs`, part A released | Pass: 9 released, 3 unlisted, 8 draft, 144 pages, 922 links |
| `check-work-registry.mjs`, states as committed | Pass: 0 released, 12 unlisted, 8 draft, 397 links |
| `check-longform.mjs --build` | Pass: six studies match their sources, 106 built pages checked |
| `check-header.mjs` | Pass: 378 layouts, no overlap, nothing clipped |
| `redirects/build.mjs` | 27 bulk rows, 3 single rules, 10 fallback rules |
| `check-ask-jason-bundle.mjs`, `off` and `private` | Pass |
| `check-inspect-data.mjs` | Pass: 13 components, 23 tokens |
| axe, English | Pass: 355 scans, no violations |
| axe, German | Pass: 210 scans, no violations |
| axe, Korean | Pass: 210 scans, no violations |
| axe, pages edited after that run, 375px and 1440px, three themes | Pass: 42 scans, no violations. Includes the Wren draft and a throwaway brief |
| Lighthouse, English, 16 pages, three runs each | Pass on mobile and desktop. CLS 0 on every page. Scores below |

## Translations

| Check | Result |
|---|---|
| Method (T087) | Model agents in the session, one per language. Jason chose this on 2026-12-13 |
| `check-translations.mjs` | Pass in French, German, Spanish, Portuguese, Italian and Korean |
| Read by a second reader | The section pages and the post-mortem in all six languages, and two more studies in Korean. The other studies were reread only by the agent that wrote them |
| Korean fonts | 860 characters in two files per typeface. On 75 repeat views: web fonts on every one, no text in two typefaces, no layout shift |
| axe, all six languages | Pass: 1,260 scans, no violations |
| Lighthouse, Korean and German, mobile | Pass: ten pages each, three runs. CLS 0 on every page. Scores below |
| Korean and German by eye (T094) | Index, studio, product page and studies on desktop and phone: translation note, images note, trail and header in place, nothing cut off |

## Klaviyo studies (part B), measured while unlisted

Checked on a build with the four briefs and the internationalization study set to `released`.

| Check | Result |
|---|---|
| `check-longform.mjs` | Each brief matches its approved text in `content-source/klaviyo/` word for word |
| Numbers | Every figure in the briefs is in the record's public case studies. Jason's corrections of 2026-12-13 are the only additions, and the record needs entries for them before a release |
| Translations | `check-translations.mjs` passes. All four briefs were read in all six languages by a second reader |
| axe | The four briefs, the study, `/work` and `/experience`, in seven languages, three themes and two widths: 294 scans, no violations |
| Registry | 14 released, 172 pages, 1,723 links agree. With the states as committed: 0 released, 16 unlisted |
| Lighthouse, mobile | Briefs 95 or 96. Internationalization 93 (92 before this feature). App Shell 94 (was 92). CLS 0 |
| Demonstration | Works by keyboard, and its first state is in the HTML without scripting |

The first run failed the speed gate: every study on `/work/[slug]` downloaded the interactive parts
of all of them. `src/components/work/lazy.tsx` now loads them only where they are shown, which took
the route from 179 kB to 147 kB.

## Release candidate, 2026-12-13

What part A ships: 17 released pages, 2 unlisted (App Shell and the replica reference) and 1 draft
(the accessibility study). Run on a production build of the released states.

| Check | Result |
|---|---|
| Types and lint (`src`, `scripts`, `redirects`) | Clean |
| `check-work-registry.mjs` | Pass: 193 pages, 2,007 links |
| `check-longform.mjs --build` | Pass: 157 built pages, 12 studies match their sources |
| `check-translations.mjs` | Pass in six languages |
| `check-header.mjs` | Pass: 378 layouts |
| axe, new and changed pages | 353 scans, seven languages, three themes, two widths, and the two new demonstrations in every state: no violations |
| The two new demonstrations | Work by mouse and by keyboard, hold their height, and fit 320 px |
| Ask Jason bundle (`off` and `private`) and inspect data | Pass |
| Lighthouse, mobile, medians of three | Home 95, Work 96, Experience 96, Wren 96, the six briefs 95, Internationalization 92. All inside the gate, CLS 0 |

Corrected in the moved studies' images and in their written descriptions: the model tiers (one
fallback, two retry counts), the AI gateway (two model versions), the package map (20 packages,
four months) and the survey (price came last). Culture as Code, figure 4: four files are marked
"always".

The deck shows a redrawn audit table with invented values. Two images left the deck and the site.

Not done: VoiceOver (T104), Lighthouse in French, Spanish, Portuguese and Italian (CI runs it), and
the five-person reading test (after launch).

## After the first CI run, 2026-12-14

Four Lighthouse jobs failed on the pull request. Each had a cause on the site, so the gate did not
change.

| Job | Cause | Fix |
|---|---|---|
| Desktop, English | The step dots in a deck slide were under 24px once the stage was scaled down. An image removed from that slide had hidden it in the average | Larger targets in both deck steppers |
| Desktop, Portuguese | The word count under the Depth dial wrapped to a second line where the bar's scrollbar takes up room, and moved the rows below it (0.0017) | The count stays on one line |
| Mobile, Portuguese and Italian | Every page was within a point of the bar, and the slowest runner fell under it | The four changes below |

1. `SiteLink` fetches a linked page when someone points at, focuses or touches the link. Before, each
   page fetched every page it linked to while it was loading.
2. The two full studies have routes of their own, so a short study no longer loads their styles.
3. The command palette's window loads once the page is idle.
4. The portrait asks for a 64 or 128 pixel image and no longer needs `next/image`.

Page weight before the text appears, compressed: Experience 285 to 250 KB, a short study 281 to
247 KB. Median mobile score in Portuguese here: 95 to 96 on the pages that failed.

Also changed: case studies on Experience are a list, one to a line, and Hypoth shows its six Olllo
studies. Lists that used a dash as a marker use a bullet.

Checked again: axe 311 scans with no violations, the palette and links by mouse and keyboard, the
header at 378 layouts, and no layout shift in seven languages with and without scrollbars.

## After the mobile Spanish job failed, 2026-12-14

One page scored 94 where the gate asks for 95. Every page was within a point of it, and the slowest
runner decided which one fell under. The gate did not change. What did:

1. **Fonts come from the repository** (`src/fonts`, through `next/font/local`). Next used to ask
   Google for them twice in each build. When the two answers differed, the names no longer matched and
   a typeface went missing with no error. One local build lost Funnel Sans that way. The live site was
   checked and had all three. `scripts/patch-next-font.mjs` is no longer needed and is gone.
2. **The upright heading font loads up front only on pages that show it.** Experience, Writing, Colophon
   and the short studies load three font files, not four.
3. **Each page carries its own styles** (`inlineCss`, `cssChunking: false`). They were five files that
   had to arrive first, and the build had merged the long studies' styles into the short ones.
4. **Less work at start-up.** The background glow runs only while the mouse moves, the word count waits
   until the page is idle, and the language tools are made when first used.

Style order can change what wins, so every kind of page was compared with the earlier build: 65 pairs,
and 28 more with something open. One rule depended on the order, the deck's audit table, and it now
doesn't. Its last row had been cut off. Pages reached by a click match pages opened directly.

## Korean, 2026-12-14

Those changes lifted six languages on GitHub's runners (mean mobile score up to 0.963) and dropped
Korean from 0.959 to 0.944, on a slower machine than before. Two causes:

- **Page size.** HTML arrives in bursts of about 15, 29 and 58 KB, and each costs a round trip. With
  its styles inside, Korean Writing was 46 KB compressed and now is 43. Out went article descriptions
  from the structured data (the page shows them) and the Korean font rules, which only a second visit
  uses: they now wait in `localStorage` with the fonts.
- **The runner had no Korean font**, so it searched for a fallback letter by letter. No Korean reader's
  device does that, and the first view relies on the system font by design.

The Korean font files are also fetched one at a time, two seconds after the page loads, not four at
once.

The same day Jason limited Lighthouse to English, so only the English pages must reach the score
(constitution v2.1.0). axe still runs in all seven languages. These changes stay, because they make
the pages lighter for readers.

Splitting hydration with Suspense was tried and dropped: no gain, and it turned 404s into 200s.

Home is the heaviest page for this gate, at 44 to 48 KB. If it fails again, the text for the
configuration panels (about 2 KB) can load with the panels.

## By hand

| Check | Result |
|---|---|
| Keyboard | Header links, trail, entries and figure descriptions are reachable and work with Enter. Hiding the bar returns focus to Configure, and so does Escape on a phone. The video is not on the page yet |
| Scripting off | `/work`, the studio, Olllo, one study, `/fr/work/hypoth` and `/ko/work` show their full text and the three header links |
| Visual | The index at each depth, in dark, light and high contrast, and the header at 375px and 1440px |
| Structured data | Read on one page of each kind. Breadcrumbs on every page under `/work`, `Article` with the original date on a study, no retired domain. Not yet run through an outside validator |
| Social cards | All four kinds render. The name at the bottom right was almost invisible on every card, including the live ones: fixed |
| 404 | Right language for English, French, German, Portuguese and Korean, at any depth. Drafts are 404 |
| VoiceOver | Not done (T104, with Jason) |

## Success criteria

| Criterion | Result |
|---|---|
| SC-002, two clicks to a study | Pass on a 375px and a 1440px screen: home, Work, a study |
| SC-004, header never overlaps | Pass |
| SC-005, nothing described as live, no form | Pass. "Waitlist" appears only in the past tense. The only form is the site's own chat bar |
| SC-006, moved text matches | Pass. The five corrections Jason approved on 2026-12-13 are the only wording changes. Three figures still show the old values, because their words are part of the image |
| SC-007, every fact maps to an approved item | Pass for part A, read line by line in English on 2026-12-13. Two lines were corrected to match their approval. The intro on `/work` states no fact but is new wording, so Jason reads it before the merge |
| SC-008, gates on new pages, existing pages within a point | Pass. On mobile, `/` and `/experience` went from 96 to 95. The other four and all of desktop are unchanged. Mobile LCP is up by 0.23 s or less |
| SC-009, popovers link to released pages only | Pass in English and German. Theme, Gates and Ask Jason link to moved studies. None links to a retired domain |

SC-001, SC-003 and SC-010 belong to later tasks.

## Lighthouse, medians

Compare with [baseline.md](baseline.md). Run before the last small edits (table names, the card
color, the Wren draft and the brief route). Page weight is the same before and after them. Unlisted
pages score low on SEO because they are kept out of search on purpose.

### Mobile

| URL | Performance | Accessibility | Best practices | SEO | CLS | LCP (s) |
|---|---|---|---|---|---|---|
| `/` | 95 | 100 | 100 | 100 | 0.000 | 2.89 |
| `/work` | 96 | 100 | 100 | 100 | 0.000 | 2.74 |
| `/writing` | 96 | 100 | 100 | 100 | 0.000 | 2.82 |
| `/colophon` | 96 | 100 | 100 | 100 | 0.000 | 2.81 |
| `/experience` | 95 | 100 | 100 | 100 | 0.000 | 2.89 |
| `/work/spike` | 98 | 98 | 100 | 63 | 0.000 | 2.35 |
| `/work/hypoth` | 96 | 100 | 100 | 100 | 0.000 | 2.80 |
| `/work/app-shell` | 92 | 100 | 96 | 69 | 0.000 | 3.40 |
| `/work/internationalization` | 92 | 99 | 100 | 69 | 0.000 | 3.40 |
| `/work/hypoth/olllo` | 96 | 100 | 100 | 100 | 0.000 | 2.74 |
| `/work/hypoth/olllo/culture-as-code` | 95 | 100 | 100 | 100 | 0.000 | 2.89 |
| `/work/hypoth/olllo/ai-product-craft` | 95 | 100 | 100 | 100 | 0.000 | 2.87 |
| `/work/hypoth/olllo/the-honest-post-mortem` | 96 | 100 | 100 | 100 | 0.000 | 2.74 |
| `/work/hypoth/olllo/architecture-and-technology` | 95 | 100 | 100 | 100 | 0.000 | 2.96 |
| `/work/hypoth/olllo/growth-engineering-experiments` | 96 | 100 | 100 | 100 | 0.000 | 2.66 |
| `/work/hypoth/olllo/design-system-across-web-and-native` | 95 | 100 | 100 | 100 | 0.000 | 2.88 |

### Desktop

| URL | Performance | Accessibility | Best practices | SEO | CLS | LCP (s) |
|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.000 | 0.68 |
| `/work` | 100 | 100 | 100 | 100 | 0.000 | 0.64 |
| `/writing` | 100 | 100 | 100 | 100 | 0.000 | 0.68 |
| `/colophon` | 100 | 100 | 100 | 100 | 0.000 | 0.61 |
| `/experience` | 100 | 100 | 100 | 100 | 0.000 | 0.68 |
| `/work/spike` | 100 | 98 | 100 | 63 | 0.000 | 0.51 |
| `/work/hypoth` | 100 | 100 | 100 | 100 | 0.000 | 0.59 |
| `/work/app-shell` | 100 | 100 | 100 | 69 | 0.000 | 0.75 |
| `/work/internationalization` | 100 | 99 | 100 | 69 | 0.000 | 0.71 |
| `/work/hypoth/olllo` | 100 | 100 | 100 | 100 | 0.000 | 0.64 |
| `/work/hypoth/olllo/culture-as-code` | 100 | 100 | 100 | 100 | 0.000 | 0.66 |
| `/work/hypoth/olllo/ai-product-craft` | 100 | 100 | 100 | 100 | 0.000 | 0.63 |
| `/work/hypoth/olllo/the-honest-post-mortem` | 100 | 100 | 100 | 100 | 0.000 | 0.66 |
| `/work/hypoth/olllo/architecture-and-technology` | 100 | 100 | 100 | 100 | 0.000 | 0.66 |
| `/work/hypoth/olllo/growth-engineering-experiments` | 100 | 100 | 100 | 100 | 0.000 | 0.59 |
| `/work/hypoth/olllo/design-system-across-web-and-native` | 100 | 100 | 100 | 100 | 0.000 | 0.61 |

### Mobile, Korean and German

| URL | Performance | Accessibility | Best practices | SEO | CLS | LCP (s) |
|---|---|---|---|---|---|---|
| `/ko` | 95 | 100 | 100 | 100 | 0.000 | 2.90 |
| `/ko/work` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/ko/writing` | 96 | 100 | 100 | 100 | 0.000 | 2.81 |
| `/ko/colophon` | 95 | 100 | 100 | 100 | 0.000 | 2.92 |
| `/ko/experience` | 94 | 100 | 100 | 100 | 0.000 | 2.99 |
| `/ko/work/hypoth` | 97 | 100 | 100 | 100 | 0.000 | 2.66 |
| `/ko/work/app-shell` | 92 | 100 | 96 | 69 | 0.000 | 3.40 |
| `/ko/work/internationalization` | 92 | 99 | 100 | 69 | 0.000 | 3.40 |
| `/ko/work/hypoth/olllo` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/ko/work/hypoth/olllo/the-honest-post-mortem` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/de` | 95 | 100 | 100 | 100 | 0.000 | 2.88 |
| `/de/work` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/de/writing` | 96 | 100 | 100 | 100 | 0.000 | 2.81 |
| `/de/colophon` | 96 | 100 | 100 | 100 | 0.000 | 2.81 |
| `/de/experience` | 96 | 100 | 100 | 100 | 0.000 | 2.81 |
| `/de/work/hypoth` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/de/work/app-shell` | 92 | 100 | 96 | 69 | 0.000 | 3.40 |
| `/de/work/internationalization` | 92 | 99 | 100 | 69 | 0.000 | 3.40 |
| `/de/work/hypoth/olllo` | 96 | 100 | 100 | 100 | 0.000 | 2.73 |
| `/de/work/hypoth/olllo/the-honest-post-mortem` | 96 | 100 | 100 | 100 | 0.000 | 2.74 |

## Dates to record

| Event | Date |
|---|---|
| Wren's testers told it closed (T060) | Confirmed by Jason on 2026-12-13 |
| wrenpod.com switched (T062) | |
| hypoth.ai switched (T037) | |
| getolllo.com switched (T038) | |
| The three domains stay registered until at least twelve months after the last switch | |
