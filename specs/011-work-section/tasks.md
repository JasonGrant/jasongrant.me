# Tasks: Work section, with Hypoth and Wren moved in, public case studies and a header that navigates

**Input**: Design documents from `/specs/011-work-section/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md,
amendment-draft.md

**Tests**: None. Constitution Principle III forbids functional suites. Verification tasks map to
the quickstart steps, the contracts and the spec's success criteria.

**Organization**: Four releases (FR-061). Part A is Setup, Foundational, US1, US2, US3, the page
half of US4, US6, US7 and Polish. Parts B and C are the study tasks in US5, one pull request
each. Part D is the Wren studies in US4. Redirect switches follow their pages.

**Tasks only Jason can close**: T001 (approve the amendment), T020 (corrections to the moved
studies), T030 (the Olllo video file), T037, T038 and T062 (enter the Cloudflare rules), T057
and T058 (Wren's reason, unit and wording), T060 (testers told), T063 (clear each Wren draft),
T068 (artifact review), the approval inside each study task T070 to T078, T087 (how to
translate), T104 (VoiceOver pass), T108 (merge).

**Where unapproved copy lives**: draft copy and packet items (A, E, S, W, X and so on) are in the
private approval packet, `~/Repos/cortex/docs/site-011-approval-packet.md`. This repository is
public. A task that says "from packet item …" copies only text Jason has approved.

**States**: every new entry starts `draft` (not built). While a page is being built and checked
it is `unlisted` (built, not linked, not indexed). T107 flips part A's pages to `released`.

**Implementation notes (2026-12-13)**:

- `/work` gets its metadata from `src/lib/workMetadata.ts` like every page under it, so `ListedPage`
  in `src/lib/metadata.ts` did not need a new member (T042).
- The shared page components are in one file, `src/components/pages/WorkPages.tsx` (T017).
- Two of the 24 campaign slides told people to join the waitlist at an address that is closed.
  They are left out (FR-014), so the page shows 22 (T031).
- The Olllo page leaves the video section out until the file exists (T030).
- The first pass of `check-longform.mjs` caught the importer dropping a list inside a quote. It
  reads the Markdown by its own rules for that reason.
- Demonstrations reach `LongformPage` as a prop from `/work/[slug]` (T016, T066). Importing the
  demo registry there added 16 kB of script to every page under `/work/hypoth`.
- No brief exists yet, so the brief route was checked with a throwaway one in a scratch build.
- The recreation label is on the internationalization study's two walkthroughs and its email flow,
  and shows only once that study is released (T067). The App Shell images are real screenshots or
  diagrams.
- Wren's player screen has bars in place of two episode titles, which came from other people's
  articles. The queue screen used is the empty one (T056).
- Check the video's keyboard controls when it is added (T030). They could not be part of T101.
- Three figures contradict the corrected text: the model tiers in AI Product Craft, and the gateway
  and monorepo figures in Architecture & Technology. They need redrawing (T020).
- Translation (T087) was done by one model agent per language in this session, from shared rules.
  `scripts/check-translations.mjs` compares every string with the English: items, links, code,
  numbers and leftovers. It runs in the `work-checks` job.
- The Korean text passed Google's limit of about 800 characters per font subset. Past it Google
  sends its full font in 124 parts, and the script kept the first. The set is now two files per
  typeface, and the script stops if a reply is not one file (T093).
- Korean web fonts were never shown on the live site: the files were served with `max-age=0`, so
  they always missed the first paint. They now have hashed addresses and a one-year cache, and
  returning visitors preload them.
- Post-mortem figure 2 says price ranked "6th of 7" while its own bars put it last. It joins the
  figures to redraw.
- Part B, 2026-12-13: Jason approved all five Klaviyo texts with changes. The four briefs (T071 to
  T074) are built and `unlisted`. Their approved text is in `content-source/klaviyo/`, and
  `check-longform.mjs` compares the pages with it. T070's opening and corrections are in the study,
  which is also still `unlisted`. Each task stays open until its study is released: the new facts
  need entries in the record first (FR-040, FR-041), listed in the packet.
- The internationalization study no longer shows the audit spreadsheet, whose full-size image had
  internal page addresses and per-page accessibility counts. `AuditSheet.tsx` stands in, with
  invented rows and the recreation label (T068). The private deck still uses the original image.
- The recreated screens carry a plain block where the company's mark was (T069). The deck uses the
  same components, so it shows the block too.
- A table cell longer than 18 characters wraps. Before, a table of phrases hid its last column.
- Culture as Code figure 4: the description says three files are tagged ALWAYS, and the image shows
  four. The fix waits for Jason's approval.
- T106 is done for constitution v2.0.0.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1 to US7, from spec.md

## Path Conventions

Single Next.js app. Source under `src/`, scripts under `scripts/`, CI in `.github/workflows/`,
the redirect table under `redirects/`, import sources under `content-source/`.

---

## Phase 1: Setup

**Purpose**: Make the feature legal under the constitution, fix the baseline, and prove the
routing before anything depends on it.

- [X] T001 Apply `specs/011-work-section/amendment-draft.md` to `.specify/memory/constitution.md` as v2.0.0, with the Sync Impact Report prepended, after Jason approves the text
- [X] T002 Record Lighthouse medians (mobile and desktop) for the six existing pages on a production build in `specs/011-work-section/baseline.md`, before any header change
- [X] T003 [P] Add `marked` as a devDependency in `package.json` and turn on AVIF beside WebP under `images.formats` in `next.config.mjs`
- [X] T004 Spike the routing in all three trees: add a throwaway `work/hypoth/[[...path]]/{layout,page}.tsx` under `src/app/(en)`, `src/app/[locale]` and `src/app/ko`; confirm static params, `<html lang>`, no clash with `work/[slug]` or `work/spike`, the 404 for an unknown path, and that `src/app/[locale]/layout.tsx` still has the locale when `[...missing]` calls `notFound()`; note the results in `specs/011-work-section/research.md` (R6, R13)
- [X] T005 [P] Copy the six originals from `~/Repos/hypoth/src/content/olllo-case-studies/*.md` to `content-source/olllo/`, unchanged, and their images from `~/Repos/hypoth/public/olllo/<slug>/images/` to `content-source/olllo/images/<slug>/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The registry, the long-form model and renderer, the routes and the gate lists.
Every story needs them.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T006 Rename the home page's role list to free the name: `src/content/work.ts` becomes `src/content/roles.ts`, the `WorkEntry` type in `src/types/content.ts` becomes `RoleEntry`, and `src/components/home/WorkEntry.tsx` becomes `RoleEntry.tsx`, with every import updated
- [X] T007 Define `WorkEntry`, `Longform`, `StudyTop` and the block union in `src/content/work/types.ts` per `data-model.md`
- [X] T008 Create the registry in `src/content/work/index.ts` with every entry from `contracts/routes.md`: new entries in `draft`, the two existing studies in `unlisted`, and the existing `/work/spike` page as kind `reference`, `unlisted`; add the assertions in `data-model.md` (unique ids and paths, reserved slug `hypoth`, parents exist)
- [X] T009 [P] Add registry helpers in `src/lib/work.ts`: entry by path, children, trail, released entries by group, and state-aware `notFound`
- [X] T010 [P] Write `scripts/check-work-registry.mjs` (the registry rules, and a scan of built HTML that fails if any page links to a `draft` or `unlisted` entry) and add it as a step in `.github/workflows/quality.yml`
- [X] T011 Create the English catalog `src/i18n/messages/en/work.ts` (index, entries, studio, olllo, wren, trail, labels) and wire it into `src/i18n/messages/en/index.ts`; add a copy to each of `src/i18n/messages/{fr,de,es,pt,it,ko}/` and their `index.ts` so the type check passes until US7 translates them
- [X] T012 [P] Write `src/lib/workMetadata.ts`: title, description from the result sentence, canonical, robots by state, `hreflang` alternates for released entries, and article dates for long-form pages (`contracts/routes.md`)
- [X] T013 [P] Write `src/lib/workJsonLd.tsx`: `Article` for long-form pages and `BreadcrumbList` for any page below `/work`
- [X] T014 [P] Build `src/components/work/Trail.tsx` and its CSS module: a `nav` with an ordered list, links in the page's language, the current page as text
- [X] T015 [P] Build the block components in `src/components/work/blocks/`: `Figure.tsx` (plate, sizes, short alt, description disclosure, link to full size), `Table.tsx` (caption, header cells, labelled focusable scroll wrapper), `Code.tsx` (labelled focusable scroll wrapper), `Quote.tsx`, `Gallery.tsx`, `Video.tsx` (controls, `preload="none"`, poster, captions track, transcript disclosure), each with a CSS module, per `contracts/work-content.md`
- [X] T016 Build `src/components/work/StudyTop.tsx` and `src/components/work/LongformPage.tsx`: render a `Longform` with catalog text, resolve link markers through `links`, feed level 2 headings to the section rail, render `demo` blocks through the existing demo registry in `src/components/work/StudyPage.tsx`, and render the `next` block as the one closing link
- [X] T017 Build `src/components/work/WorkChrome.tsx` (`ChromeShell` with sections, and `Trail` above the title on every page below `/work`), and the shared page components `src/components/pages/WorkIndexPage.tsx` and `src/components/pages/WorkTreePage.tsx`; `WorkTreePage` picks the component by entry kind and falls back to a title and trail for a kind whose component is not built yet
- [X] T018 Replace the spike with the real routes: `work/(index)/{layout,page}.tsx` and `work/hypoth/[[...path]]/{layout,page}.tsx` under `src/app/(en)`, `src/app/[locale]` and `src/app/ko`, with static params from the registry and the locale guard used by `src/app/[locale]/work/[slug]/page.tsx`
- [X] T019 Write `scripts/gate-urls.mjs` (URL lists and bands from the registry, SEO by state, the sampled long-form study named, per `contracts/gates.md`) and make `lighthouserc.desktop.json`, `lighthouserc.mobile.json`, `.github/workflows/quality.yml` and `scripts/axe-check.mjs` read it

**Checkpoint**: the catch-all resolves registry paths in three languages through the fallback
component, a `draft` entry returns 404, and the gate lists come from the registry.

---

## Phase 3: User Story 1 - An old hypoth.ai link finds the same page (Priority: P1) MVP

**Goal**: The studio page, the Olllo page and the six studies exist under `/work/hypoth`, and
the redirect table for hypoth.ai and getolllo.com is ready to enter.

**Independent Test**: `check-longform.mjs` passes, each of the eight pages renders with the
expected title and date while `unlisted`, and `redirects/build.mjs` produces the Cloudflare
files for both domains.

- [X] T020 [US1] Record the approved corrections for the moved studies (packet items F10 to F14) in `content-source/olllo/corrections.json`, after Jason says which value is right for each
- [X] T021 [US1] Write `scripts/import-longform.mjs`: `marked` lexer to `Longform` structure and an English text module; it rewrites internal links, removes the author block, unlinks any domain that no longer serves a site, moves each image's text into the figure's `description` with a proposed short `alt`, records figure sizes, converts images to WebP with `sharp`, reports flattened nesting, and fails on any `[JASON:` or `[FIGURE:` placeholder
- [X] T022 [US1] Write `scripts/check-longform.mjs` and add it as a step in `.github/workflows/quality.yml`: (a) rebuild each moved study's text from `content-source/` and compare it with the catalog, allowing only the differences in spec FR-010; (b) enforce "What the build may not contain" in `specs/011-work-section/contracts/work-content.md` on the built HTML
- [X] T023 [P] [US1] Import `the-honest-post-mortem` into `src/content/work/hypoth/olllo/the-honest-post-mortem.ts`, `src/i18n/messages/en/work-olllo-the-honest-post-mortem.ts` and `public/work/hypoth/olllo/the-honest-post-mortem/`, then edit each figure's short `alt`
- [X] T024 [P] [US1] Import `culture-as-code` into `src/content/work/hypoth/olllo/culture-as-code.ts`, `src/i18n/messages/en/work-olllo-culture-as-code.ts` and `public/work/hypoth/olllo/culture-as-code/`, then edit each figure's short `alt`
- [X] T025 [P] [US1] Import `ai-product-craft` into `src/content/work/hypoth/olllo/ai-product-craft.ts`, `src/i18n/messages/en/work-olllo-ai-product-craft.ts` and `public/work/hypoth/olllo/ai-product-craft/`, then edit each figure's short `alt`
- [X] T026 [P] [US1] Import `architecture-and-technology` into `src/content/work/hypoth/olllo/architecture-and-technology.ts`, `src/i18n/messages/en/work-olllo-architecture-and-technology.ts` and `public/work/hypoth/olllo/architecture-and-technology/`, then edit each figure's short `alt`
- [X] T027 [P] [US1] Import `growth-engineering-experiments` into `src/content/work/hypoth/olllo/growth-engineering-experiments.ts`, `src/i18n/messages/en/work-olllo-growth-engineering-experiments.ts` and `public/work/hypoth/olllo/growth-engineering-experiments/`, then edit each figure's short `alt`
- [X] T028 [P] [US1] Import `design-system-across-web-and-native` into `src/content/work/hypoth/olllo/design-system-across-web-and-native.ts`, `src/i18n/messages/en/work-olllo-design-system-across-web-and-native.ts` and `public/work/hypoth/olllo/design-system-across-web-and-native/`, then edit each figure's short `alt`
- [X] T029 [US1] Register the six study text files in `src/i18n/messages/en/index.ts` and, as English copies for now, in each of `src/i18n/messages/{fr,de,es,pt,it,ko}/index.ts`; add the "First published on hypoth.ai" line with the entry's original date to the long-form header in `src/components/work/LongformPage.tsx`
- [ ] T030 [US1] Get the original Olllo video from Jason, compress it to 720p at 20 MB or less, write a captions file and a transcript, and add `olllo.mp4`, `olllo-poster.webp` and `olllo.en.vtt` under `public/work/hypoth/olllo/` (if it will not fit in 20 MB, stop and ask, per plan decision D4) **Status 2026-12-13**: part A ships without the video, by Jason's decision.
- [X] T031 [US1] Copy the 24 campaign slides (1200px WebP) and the 3 screenshots from `~/Repos/hypoth/public/olllo/` to `public/work/hypoth/olllo/slides/` and `public/work/hypoth/olllo/screens/`, write an `alt` for each in `src/i18n/messages/en/work.ts`, and confirm none shows another person's name, address or content (FR-015)
- [X] T032 [US1] Build the studio page: structure in `src/content/work/hypoth/studio.ts`, copy from packet item D1 in `src/i18n/messages/en/work.ts`, component `src/components/work/StudioPage.tsx`, with depth levels per research R10 and no bios, credits, addresses or call for builders (FR-006, FR-007); the Wren row gives its dates and that it closed, with no reason until T057 is closed
- [X] T033 [US1] Build the Olllo page: copy from packet item D2 in `src/i18n/messages/en/work.ts`, component `src/components/work/ProductPage.tsx` with the result first, what it did, the video, the study index with a recommended first read, then slides and screenshots at depth 3 (FR-008, FR-012 to FR-014)
- [X] T034 [US1] Set the studio, Olllo and the six studies to `unlisted` in `src/content/work/index.ts` so they build for checking, add their result sentences to `src/i18n/messages/en/work.ts`, and add the work pages to the social card's `Page` union and copy in `src/app/api/og/route.tsx`
- [X] T035 [P] [US1] Write the redirect table for hypoth.ai and getolllo.com in `redirects/map.mjs` and the generator `redirects/build.mjs`, producing `redirects/cloudflare-bulk.csv` and `redirects/cloudflare-rules.md` in both the normal and the fallback form (`specs/011-work-section/contracts/redirects.md`)
- [X] T036 [P] [US1] Write `scripts/check-redirects.mjs` per `specs/011-work-section/contracts/redirects.md`: live requests without following redirects, every known address on both host forms and both slash forms, one request over `http` and one with a query string per domain, one 308 to the expected target with the query kept, target answers 200, a report for one path that never existed, and `--domain` to check one
- [ ] T037 [US1] After T062 (wrenpod.com has switched), and once the search criterion in `specs/011-work-section/contracts/redirects.md` is met or thirty days have passed since T108: Jason confirms the hypoth.ai web records are proxied and enters the root rule and the bulk list at Cloudflare from `redirects/cloudflare-rules.md` and `redirects/cloudflare-bulk.csv`; run `scripts/check-redirects.mjs --domain hypoth.ai` before (it should fail) and after, switch to the fallback rules if any known address fails, and send a test message to confirm mail still arrives **Status 2026-12-13**: waits for about thirty days after T108. wrenpod.com and getolllo.com go first.
- [ ] T038 [US1] With T062: Jason confirms the getolllo.com web records are proxied and enters its rule at Cloudflare from `redirects/cloudflare-rules.md`; run `scripts/check-redirects.mjs --domain getolllo.com` before and after
- [ ] T039 [US1] Thirty days after T037: search for the moved studies under their new addresses, confirm the old addresses no longer return a page of their own (SC-010), and record the result in `specs/011-work-section/verification.md`

**Checkpoint**: the eight moved pages build and match their sources.

---

## Phase 4: User Story 2 - From home to proof in one click (Priority: P1)

**Goal**: The header links to Work, Experience and Writing, `/work` lists everything released,
and the home page, palette and popovers point at pages on this site.

**Independent Test**: with the part A pages released locally, a first-time visitor reaches any
released study from the home page in two clicks by mouse, keyboard and touch, without the
palette.

- [X] T040 [US2] Build `src/components/chrome/NavLinks.tsx` (client, `usePathname`, `aria-current="page"`, a mark that does not rely on color) and place it in `src/components/chrome/TopBar.tsx` inside a `nav` labelled "Primary"; add the labels to `src/i18n/messages/en/chrome.ts`; style in `src/components/chrome/TopBar.module.css` at the 13px size with 24px hit areas, 44px on touch, wrapping to a second row below 720px (`specs/011-work-section/contracts/header-nav.md`)
- [X] T041 [US2] Build the index: `src/components/work/WorkIndex.tsx` with groups in contract order, depth 1 to 3 per entry, released entries only, and under Hypoth the studio, then each product with every released study listed beneath it; page copy and `meta.work` in `src/i18n/messages/en/work.ts` and `src/i18n/messages/en/pages.ts`; set the index entry to `unlisted` in `src/content/work/index.ts` so it builds
- [X] T042 [US2] Add `work` to `ListedPage` and `ROUTE` in `src/lib/metadata.ts`, and build `src/app/sitemap.ts` from the registry: every released entry, with seven alternates and `x-default`
- [X] T043 [US2] Update `src/content/palette.ts`: add Work, and Hypoth, Olllo and Wren as pages on this site when released (studies stay out of the palette); remove the three external entries; add labels in `src/i18n/messages/en/chrome.ts`
- [X] T044 [US2] Add section lists for `/work` and for studio and product pages through `src/components/work/WorkChrome.tsx` and `src/components/chrome/LeftRail.tsx`, with labels in `src/i18n/messages/en/chrome.ts`
- [X] T045 [US2] Add the ask line before the links in `src/components/chrome/Footer.tsx` with copy from packet item E9 in `src/i18n/messages/en/chrome.ts`
- [X] T046 [US2] Rewrite the 404 intro in `src/i18n/messages/en/chrome.ts` to name the four listed pages (packet item E10)
- [X] T047 [US2] Link the home and Experience entries to pages on this site: the Hypoth entry and its experiments in `src/content/roles.ts`, `src/components/home/Hero.tsx`, `src/components/home/NowBlock.tsx` and `src/components/home/HypothExperiment.tsx` point at `/work/hypoth`, `/work/hypoth/olllo` and `/work/hypoth/wren` (each only when released, read from the registry), and a role lists its released studies in `src/components/home/RoleEntry.tsx`
- [X] T048 [US2] Add `{ kind: "work", id }` to `PopoverEntry` in `src/components/config/InfoPopover.tsx` (link when released, text with the "unlisted today" badge when unlisted, hidden when draft); remove `moves` and its badge string; in `src/i18n/messages/en/config.ts` convert the three existing `unlisted` entries (Depth and Language to `internationalization`, Inspect to `app-shell`) and repoint the Theme, Gates and Ask Jason popovers at the moved Olllo studies

**Checkpoint**: no page on the site links to hypoth.ai or wrenpod.com.

---

## Phase 5: User Story 3 - The header works at every width (Priority: P2)

**Goal**: Configure is a control in the header's row and nothing overlaps at any width.

**Independent Test**: `scripts/check-header.mjs` passes at nine widths, in seven languages and
three themes, with the bar shown and hidden.

- [X] T049 [US3] Move the Configure button out of `src/components/config/ConfigBar.tsx` into `src/components/chrome/ConfigureButton.tsx` (client), rendered in `src/components/chrome/TopBar.tsx` between the shortcut hint and the portrait; move the focus-return ref with it through `src/components/config/ConfigProvider.tsx`; keep `aria-expanded` and `aria-controls`
- [X] T050 [US3] Replace the fixed positioning in `src/components/config/ConfigBar.module.css` with in-row rules in `src/components/chrome/TopBar.module.css`: shown below 1100px, hidden from 1100px unless `html[data-bar="hidden"]`, no layout shift on load
- [X] T051 [P] [US3] Hide the shortcut hint under `(hover: none), (pointer: coarse)` in `src/components/chrome/CmdKTrigger.tsx` and its styles, leaving the footer's trigger and the portrait's palette action as they are
- [X] T052 [US3] Write `scripts/check-header.mjs` (Playwright, production build): at 320, 375, 414, 768, 1024, 1099, 1100, 1440 and 2560px, in seven languages and three themes, bar shown and hidden, assert no two header controls' boxes intersect and none is clipped; add it as a step in `.github/workflows/quality.yml`
- [X] T053 [US3] Confirm `scripts/check-ask-jason-bundle.mjs` still finds chrome pages by the wordmark's accessible name, and that the bar's docked-width reservation in `src/components/shell/ChromeShell.module.css` is unchanged

**Checkpoint**: the header holds at 320px in German and Korean.

---

## Phase 6: User Story 4 - An honest record of Wren (Priority: P2)

**Goal**: One Wren page with no form and no present-tense claim, wrenpod.com redirected to it,
then Wren's own studies.

**Independent Test**: every known wrenpod.com address lands on the Wren page in one step, and
the page contains no form, no waitlist wording and no request to a Wren host.

- [X] T054 [US4] Build the Wren page with `src/components/work/ProductPage.tsx`: the question, how it worked, tones and voices, how an episode was made, the period, that it closed, and the data statement, from packet item D3, in `src/i18n/messages/en/work.ts`; no form, no pricing, no docs, no sample episode, and no reason for closing until T057 is closed (FR-016 to FR-018, FR-020, FR-027)
- [X] T055 [P] [US4] Draw "how an episode was made" as a flat figure in `src/components/work/figures/WrenPipeline.tsx` with a text equivalent, and add it to the Wren page
- [X] T056 [P] [US4] Prepare Wren's still screens: copy the iPhone screens from `~/Repos/wren/marketing/public/docs/` to `public/work/hypoth/wren/screens/`, masking saved article titles and leaving out the sign-in screens (FR-015, FR-019)
- [X] T057 [US4] Jason settles the wording of the closing reason (packet section W); then add the reason to the Wren page and the studio page in `src/i18n/messages/en/work.ts` and to the Hypoth entry in `src/i18n/messages/en/pages.ts` **Done 2026-12-13**: Jason approved the wording. It is on the Wren page, the studio page and the Hypoth entry, in seven languages.
- [X] T058 [US4] Jason picks the unit for Wren's numbers (packet item W-a) and confirms the CarPlay and "each week" wording (W-b, W-c); update `src/i18n/messages/en/work.ts`, write an `alt` for each screen from T056 there, and update the Wren line in `src/i18n/messages/en/pages.ts` **Done 2026-12-13**: 22 testers and at least 98 episodes, "weekly or on demand", and no CarPlay.
- [X] T059 [P] [US4] Add the wrenpod.com rule and its known addresses to `redirects/map.mjs` and regenerate `redirects/cloudflare-rules.md`
- [X] T060 [US4] Jason confirms the people who tested Wren have been told it closed (FR-020); record the date in `specs/011-work-section/verification.md`. This gates T107 as well as Wren's own page
- [ ] T061 [US4] After T060, and once T058 is closed: set Wren's page to `released` in `src/content/work/index.ts`, deploy, and confirm `/work/hypoth/wren` answers 200 in production **Status 2026-12-13**: set to `released`. Confirm the live address after the merge.
- [ ] T062 [US4] After T061: Jason confirms the wrenpod.com web records are proxied and enters the rule at Cloudflare from `redirects/cloudflare-rules.md`; run `scripts/check-redirects.mjs --domain wrenpod.com` before (it should fail) and after, and send a test message to confirm mail still arrives
- [ ] T063 [US4] Part D, once per study: Jason fills the placeholders in a draft under `~/Repos/wren/docs/case-studies/site/` and approves it; build each figure from its `[FIGURE:` brief into `public/work/hypoth/wren/<slug>/` and replace the brief in the draft with the image and its description; copy the draft to `content-source/wren/`; import it with `scripts/import-longform.mjs` into `src/content/work/hypoth/wren/<slug>.ts` and `src/i18n/messages/en/work-wren-<slug>.ts`; register it in `src/content/work/index.ts` as `released`; translate it **Status 2026-12-13**: held until after launch, by Jason's decision.
- [ ] T064 [US4] Part D: add the study index and a recommended first read to the Wren page in `src/i18n/messages/en/work.ts` once the first Wren study is released (FR-064)
- [ ] T065 [US4] Part D: rebuild the app preview (queue, player, settings) as `src/components/work/wren/Preview.tsx` inside a replica frame on the Wren page, with Jason's own essay titles in the queue (FR-019, plan decision D6)

**Checkpoint**: wrenpod.com no longer shows a form to anyone.

---

## Phase 7: User Story 5 - A claim leads to the study behind it (Priority: P2)

**Goal**: Employer studies released one at a time, each opening with its result.

**Independent Test**: each released study can be read alone: its first screen states a result
with a date, and every figure in it traces to the record's public wording.

The drafts for T071 to T075 can be written at the same time. Their releases are separate pull
requests, because each one edits the registry.

- [X] T066 [US5] Bring `/work/[slug]` into the Work section: in `src/components/pages/StudyRoute.tsx` and `src/lib/studyMetadata.ts`, branch on entry kind so a brief renders through `LongformPage`, read `state` from the registry in place of `listed`, render `Trail`, add `workJsonLd` and, for released entries, `hreflang` alternates; remove the hard-coded slug unions there and in `src/i18n/messages/en/studies.ts`
- [X] T067 [P] [US5] Build `src/components/work/RecreationLabel.tsx` ("Recreated for this study.") and render it wherever a released study shows a recreated screen, in `src/components/work/StudyPage.tsx` and `src/components/work/LongformPage.tsx`
- [X] T068 [US5] Part B, internationalization: Jason reviews the audit image and the social-post image under `public/work/` again for a public page; crop, replace or remove the post image if it names a person (FR-035, FR-037, research R16)
- [X] T069 [US5] Part B, internationalization: remove logos and product marks from the recreated screens under `src/components/work/replica/` and `src/components/work/demos/`, and add the recreation label (the language dates are corrected earlier, in T081)
- [X] T070 [US5] Part B, internationalization: put the result-first top on the study from packet item S1 as approved (Jason confirms or cuts the three phrases marked there) in `src/content/studies/internationalization/index.ts`, set the entry to `released` in `src/content/work/index.ts`, confirm the Language and Depth popovers now link to it, and translate **Done 2026-12-13**: released with part A, by Jason's decision, in one pull request.
- [X] T071 [US5] Part B, Ascent: draft the brief in the packet from item S2 and the record's public wording, get Jason's approval, then add `src/content/work/ascent-design-system.ts` and `src/i18n/messages/en/work-ascent-design-system.ts`, register and release it, point the Theme and Inspect popovers at it in `src/i18n/messages/en/config.ts`, and translate **Done 2026-12-13**: released with part A, by Jason's decision, in one pull request.
- [X] T072 [US5] Part B, design quality at scale: draft from packet item S3, get Jason's approval, add `src/content/work/design-quality-at-scale.ts` and `src/i18n/messages/en/work-design-quality-at-scale.ts`, register, release and translate **Done 2026-12-13**: released with part A, by Jason's decision, in one pull request.
- [X] T073 [US5] Part B, free-to-paid experiments: draft from packet item S4, build the one demonstration (two variants side by side, recreated, invented data) in `src/components/work/demos/FreeToPaidVariants.tsx`, get Jason's approval, add `src/content/work/free-to-paid-experiments.ts` and `src/i18n/messages/en/work-free-to-paid-experiments.ts`, register, release and translate **Done 2026-12-13**: released with part A, by Jason's decision, in one pull request.
- [X] T074 [US5] Part B, people systems: draft from packet item S8 and its notes, get Jason's approval, add `src/content/work/people-systems.ts` and `src/i18n/messages/en/work-people-systems.ts`, register, release and translate **Done 2026-12-13**: released with part A, by Jason's decision, in one pull request.
- [X] T075 [US5] Part C, fidelity by intent: draft from packet item S5 (no code-activity counts), build the one demonstration (a prototype screen with a visible flag toggle, generic brand, invented data) in `src/components/work/demos/PrototypeFlag.tsx`, get Jason's approval, add `src/content/work/fidelity-by-intent.ts` and `src/i18n/messages/en/work-fidelity-by-intent.ts`, register, release, link it from the App Shell study's handoff line in `src/content/studies/app-shell/index.ts`, and translate **Done 2026-12-13**: released with part A. The link from the App Shell study moves to T078, because that study is unlisted.
- [ ] T076 [US5] Part C, accessibility audit: when Jason has supplied the evidence and the record holds public wording for it, draft from packet item S7 within the limits it sets, get approval, add `src/content/work/accessibility-audit.ts` and `src/i18n/messages/en/work-accessibility-audit.ts`, register, release, point the Accessibility popover at it in `src/i18n/messages/en/config.ts`, and translate **Status 2026-12-13**: skipped for now. The evidence hasn't been supplied.
- [X] T077 [US5] Part C, call and voicemail cards: when the record is updated, decide with Jason whether it becomes a brief (packet item S9); if so, draft, approve, add `src/content/work/call-voicemail-cards.ts` and `src/i18n/messages/en/work-call-voicemail-cards.ts`, register, release and translate **Done 2026-12-13**: Jason approved a brief. Built with `src/components/work/demos/VoiceCard.tsx` and released with part A.
- [ ] T078 [US5] Part C, App Shell: keep the entry `unlisted` in `src/content/work/index.ts`; after the shell has reached customers and a first result exists, write the result-first top with Jason in `src/content/studies/app-shell/index.ts`, remove logos and marks from its recreations, re-review its design-spec exports and captions, then release (FR-032)
- [ ] T079 [US5] With each release above, follow "Releasing a study" in `specs/011-work-section/quickstart.md` and note each step in the release PR: the record entry's text is clean before it is marked public and new facts have public wording (FR-040, FR-041); the chat service gives the study's page as the source URL and the chat is rebuilt; five people read the first screen for thirty seconds (SC-003); and the site and the record's public export are searched for any packet item Jason declined (FR-043, SC-007) **Status 2026-12-13**: the record, the chat links and the search for declined items are done. Chat rebuild and the five-person reading test come after the merge.

**Checkpoint**: every configuration-bar popover that names evidence on this site links to a
released page or shows plain text.

---

## Phase 8: User Story 6 - Every claim approved, and the record matches (Priority: P2)

**Goal**: Existing copy the move makes untrue is corrected, the site follows the record where
they disagreed, and each release names its approvals.

**Independent Test**: for any sentence on a new or changed page, the approved packet item behind
it can be named, and no page describes Hypoth, Olllo or Wren as live.

- [X] T080 [US6] Apply the approved copy changes E1 to E8 and E12 from the packet to `src/i18n/messages/en/pages.ts` (headline, context, Now block, Hypoth entry, experiments, site description, social text, and the new Experience line E12 as worded there) and the Ask Jason popover in `src/i18n/messages/en/config.ts`; new copy uses "designed and engineered", never "solo", credits no one else, and states no reason for Wren's closing until T057 is closed (FR-020, FR-044, FR-045)
- [X] T081 [US6] Bring the live copy in line with the record for packet items X1 to X10 in `src/i18n/messages/en/pages.ts`, using the record's public wording; for X1 also correct `src/content/studies/internationalization/index.ts` and the deck content under `src/content/deck/`; item X11 is handled as the packet says (FR-042, FR-043)
- [X] T082 [P] [US6] Update the duplicate description and the Hypoth URL in `src/content/site.ts`, and describe Hypoth as founded and closed, with its page here and a dissolution date, in `src/components/chrome/JsonLd.tsx` and `src/components/chrome/HomeJsonLd.tsx`; drop any link to a domain that no longer serves a site (FR-060)
- [X] T083 [P] [US6] Change Olllo's status line in the deck content under `src/content/deck/` (packet item E11)
- [X] T084 [P] [US6] Chat sources on the site: localize on-site source links and move "From" and "(opens in new tab)" into `src/i18n/messages/en/ask.ts` in `src/components/ask/SourcesRow.tsx`, and make the stand-in's disclosure in `src/components/ask/scenarios.ts` match the service's approved wording (`specs/011-work-section/contracts/chat-sources.md`)
- [X] T085 [US6] Add a section to `.github/pull_request_template.md` (create it if absent) for the packet items a change relies on, the record entries it touches, and a line confirming no unapproved copy is in the change (FR-038 to FR-040)
- [X] T086 [US6] In the chat service, not this repo: rename the three entry ids that carry internal names, and merge the approved disclosure wording; record the pull request links in `specs/011-work-section/verification.md` (`specs/011-work-section/contracts/chat-sources.md`). Source URLs for released studies are set per release, in T079 **Done 2026-12-13**: renamed in the Cortex pull request, which also links seven record entries to their pages. The disclosure was already in place.

**Checkpoint**: the site and the record state the same facts.

---

## Phase 9: User Story 7 - The new pages in seven languages (Priority: P3)

**Goal**: Every new page that is built, in all seven languages, with the notes the rest of the
site carries.

**Independent Test**: every new page renders in all seven languages with no missing string, and
the language control keeps the visitor on the same page.

- [X] T087 [US7] Decide with Jason how to translate: the metered `scripts/translate.mjs --locale <code>` (it needs his go-ahead to run), or model agents in the session as feature 010 did; note the choice in `specs/011-work-section/verification.md`
- [X] T088 [P] [US7] Localize the 404 in the five-locale tree: provide the locale from `src/app/[locale]/layout.tsx` through a small client context and render `NotFoundPage` from it in `src/app/[locale]/not-found.tsx`, so the static HTML is in the tree's language (research R13)
- [X] T089 [P] [US7] Render the screens note (`study.screensNote` in `src/i18n/messages/en/studies.ts`) once near the top of any page whose entry has `imagesInEnglish`, in `src/components/work/LongformPage.tsx`, `src/components/work/ProductPage.tsx` and `src/components/work/StudyPage.tsx`, in languages other than English (FR-058)
- [X] T090 [US7] Translate `work.ts` and the chrome, config, pages and ask changes into `src/i18n/messages/{fr,de,es,pt,it,ko}/`, and hand-edit each locale's `index.ts`
- [X] T091 [US7] Translate the six study files, one file at a time, into `src/i18n/messages/{fr,de,es,pt,it,ko}/work-olllo-<slug>.ts`, including figure descriptions and table cells, leaving code untouched
- [X] T092 [US7] Run `scripts/translate.mjs --audit` and fix strings still identical to English in `src/i18n/messages/{fr,de,es,pt,it,ko}/`
- [X] T093 [US7] Rebuild the Korean font subset with `scripts/build-ko-fonts.mjs` after the Korean text lands
- [X] T094 [US7] Check one index, one product page and one study in German and in Korean: the translation note, the screens note, the trail and the header labels, with no clipping; note the result in `specs/011-work-section/verification.md`

**Checkpoint**: 105 addresses render, 15 in each language (112 and 16 once Wren's page is
released).

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Run every gate on a production build, release part A, and record the result.

- [X] T095 Run `npx tsc --noEmit` and Biome across `src/` and `scripts/`; fix everything
- [X] T096 [P] Run `scripts/check-work-registry.mjs`, `scripts/check-longform.mjs`, `scripts/check-header.mjs` and `node redirects/build.mjs` (no diff)
- [X] T097 Run axe through `scripts/axe-check.mjs` on the generated list: zero violations in three themes, with the bar open and each bottom-bar tab open
- [X] T098 Run Lighthouse CI with `lighthouserc.mobile.json` and `lighthouserc.desktop.json` against the lists and bands from `scripts/gate-urls.mjs`; CLS 0 everywhere
- [X] T099 Compare the six existing pages with `specs/011-work-section/baseline.md`: each within one point; record both runs in `specs/011-work-section/verification.md`
- [X] T100 [P] Run `scripts/check-ask-jason-bundle.mjs` for the `off` and `private` builds, and `scripts/check-inspect-data.mjs`
- [X] T101 Keyboard pass per quickstart step 10 (header links, Configure and focus return, the trail, a table's scroll wrapper, a figure description, the video's controls), then with scripting off read the header links, the index and one moved study in full; note the result in `specs/011-work-section/verification.md`
- [X] T102 Visual check per quickstart step 12 in dark, light and high contrast: figures on their plates, the header at 375px and 1440px, the index at each depth; note the result in `specs/011-work-section/verification.md`
- [X] T103 [P] Validate structured data by hand for one page of each kind (index, studio, product, long-form study) produced by `src/lib/workJsonLd.tsx`, and view each page's social card from `src/app/api/og/route.tsx`
- [ ] T104 VoiceOver pass per quickstart step 11 (Jason, or with Jason); note the result in `specs/011-work-section/verification.md`
- [X] T105 Walk the spec's success criteria SC-002 and SC-004 to SC-009 and note the result for each in `specs/011-work-section/verification.md` (SC-003 is run per study in T079, SC-001 in T037, T038 and T062, SC-010 in T039)
- [X] T106 Cite constitution v2.0.0 in `CLAUDE.md`'s plan block, `specs/011-work-section/spec.md` and `specs/011-work-section/plan.md`, and correct the `--only` flag to `--locale` in `specs/010-configuration-bar/quickstart.md`
- [X] T107 Release part A, after T060 and after T095 to T104 pass: set the index, the studio, Olllo and the six studies to `released` in `src/content/work/index.ts`, then run `scripts/check-work-registry.mjs` and `scripts/gate-urls.mjs` again so the released pages are gated with SEO on **Done 2026-12-13**: states set and the gates run again with the released pages. T104 is still open: Jason does the VoiceOver pass on the preview.
- [X] T108 Open the part A pull request using `.github/pull_request_template.md`, naming the packet items it relies on; Jason merges it **Done 2026-12-13**: opened. Jason merges it.
- [ ] T109 After the merge: submit the sitemap in Search Console, start the thirty-day clock for T037, and record in `specs/011-work-section/verification.md` the date each redirect goes live and that the three domains stay registered for at least twelve months after (FR-025)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup** (T001 to T005): first. T001 blocks the part A merge, not the build.
- **Foundational** (T006 to T019): after Setup. Blocks every story.
- **US1, US2**: after Foundational. Both are P1 and together are part A's core.
- **US3**: after US2, because both change `TopBar.tsx` and its CSS.
- **US4**: its page (T054 to T059) needs T022, T032, T033 and T035 from US1. Its release and
  redirect (T060 to T062) wait on Jason. T063 to T065 are part D.
- **US5**: T066 and T067 after Foundational and T048. Each study task waits on its own approval.
- **US6**: T080 and T081 after US1 and US2, since they change the same catalogs.
- **US7**: after the English copy for part A is final (US1, US2, US4's page, US6).
- **Polish**: after everything in part A. T107 also needs T060.

### User Story Dependencies

- **US1** needs no other story. It is the MVP: eight pages that match their sources.
- **US2** needs US1's pages to have something to list.
- **US3** needs US2's header links in place.
- **US4** needs US1's product page, check script and redirect generator (T022, T033, T035,
  T036).
- **US5** needs the foundation and T048 for popover links.
- **US6** touches copy every other story reads. Do it once US1 and US2 are stable.
- **US7** comes last in part A, and again after each later release.

### Within a story

- The import script (T021) before the six imports (T023 to T028). The check (T022) after them.
- A page is `unlisted` while it is built. The flip to `released` is T107 for part A, T061 for
  Wren, and the last step of each study task.
- Redirects: wrenpod.com (T062) before hypoth.ai and getolllo.com (T037, T038). A switch always
  follows its target page being live.
- No page says Wren has closed before T060. No page gives the reason before T057.

### Parallel Opportunities

- T003 and T005 during Setup.
- T009, T010, T012, T013, T014 and T015 once T007 and T008 exist.
- T023 to T028: six imports, six sets of files.
- T035 and T036 beside the page work in US1.
- T051 in US3. T055, T056 and T059 in US4. T067 in US5.
- T082 to T084 in US6. T088 and T089 in US7.
- T096, T100 and T103 in Polish.

---

## Parallel Example: User Story 1

```bash
# After T021, import the six studies together:
Task: "Import the-honest-post-mortem ... (T023)"
Task: "Import culture-as-code ... (T024)"
Task: "Import ai-product-craft ... (T025)"
Task: "Import architecture-and-technology ... (T026)"
Task: "Import growth-engineering-experiments ... (T027)"
Task: "Import design-system-across-web-and-native ... (T028)"

# Beside them:
Task: "Write the redirect table and generator ... (T035)"
Task: "Write scripts/check-redirects.mjs ... (T036)"
```

---

## Implementation Strategy

### MVP first (User Story 1)

1. Setup and Foundational.
2. US1 through T034: eight pages, matching their sources, built `unlisted`.
3. Stop and check: `check-longform.mjs`, the pages in three themes, one page in German.

At that point the moved studies exist at their new addresses, reachable by direct link and not
yet indexed.

### Part A

Add US2 and US3 (the header and the index), US4's page left in `draft`, US6's copy, US7's
translations, then Polish. T107 releases the pages once the gates pass and Jason has told
Wren's testers. One pull request, merged by Jason. Wren's page is released and wrenpod.com
switched as soon as T058 and T060 are done.

### Parts B, C and D

One pull request per study. Klaviyo first, in the order internationalization, Ascent, design
quality, free-to-paid, people systems. Hi Marley next. Wren's studies as Jason clears each
draft.

### What can block

- T001: the amendment text needs Jason's approval.
- T030: the video file.
- T057, T058, T060: Wren's closing reason, its numbers, and the note to its testers. T060 blocks
  the part A release.
- T087: the translation method.
- Every study approval in US5, and the evidence for T076.
