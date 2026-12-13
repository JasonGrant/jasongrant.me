# Tasks: Configuration bar and full-site localization

**Input**: Design documents from `/specs/010-configuration-bar/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: None. Constitution Principle III forbids functional suites. Verification tasks map to
the quickstart steps and the spec's success criteria.

**Organization**: One release with no feature flag (FR-032). Setup carries the amendment and the
route spike. Foundational builds what every story needs: localized routing, catalogs, the
formatter, the provider, the bar shell and the bottom bar. US1 to US6 then build one control
each. Polish runs the full gate matrix on a preview before the merge.

**Tasks only Jason can close**: T001 (approve the amendment text), T003 (go or no-go on the
route spike), T020 (read the translations), T063 (VoiceOver pass), T066 (copy sign-off), T070
(merge).

**Implementation notes (2026-12-11)**: catalogs are folders, `src/i18n/messages/<locale>/` with
`chrome.ts`, `pages.ts`, `config.ts`, `ask.ts`, `studies.ts` and `index.ts`, not single files, so each
fits in one translation pass. English study prose stays in `src/content/studies` and the English
`studies` catalog section is extracted from it (`src/content/studies/localize.ts`). The two layout CSS
modules became `src/components/shell/ChromeShell.module.css`. The six catalogs were machine
translated by model agents in this session (no API key here for `scripts/translate.mjs`); Jason
reads each language's home page before sign-off (T020).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1 to US6, from spec.md

## Path Conventions

Single Next.js app. Source under `src/`, scripts under `scripts/`, CI in `.github/workflows/`.

---

## Phase 1: Setup

**Purpose**: Make the feature legal under the constitution and prove the routing before anything
depends on it.

- [X] T001 Amend `.specify/memory/constitution.md` from v1.5.0 to v1.6.0 using `specs/010-configuration-bar/amendment-draft.md`; prepend its Sync Impact Report, update the version line and Last Amended date, and change the version cited in `CLAUDE.md`
- [X] T002 Route spike (research R1): move `src/app/layout.tsx` to `src/app/(en)/layout.tsx`, move `(main)`, `work` and `deck` under `src/app/(en)/`, add `src/app/[locale]/layout.tsx` with `generateStaticParams` (`fr de es pt it ko`), `dynamicParams = false` and `lang` from params, and one placeholder page at `src/app/[locale]/page.tsx`
- [X] T003 Check the spike on a Vercel preview and record the results at the top of `specs/010-configuration-bar/research.md` R1: `/experience` and `/deck/…` still resolve, `/xx/experience` returns 404, a URL matching neither tree gets a styled 404 (client-rendered is accepted, R1 option A), the deck's `<html>` mutation still works. Stop here if any fails
- [X] T004 [P] Create `src/i18n/locales.ts` with the Locale fields in data-model.md (code, native name, prefix, fonts, quarter function, `noindex`, `ogLocale`), ordered `en fr de es pt it ko`
- [X] T005 [P] Capture the pre-feature Lighthouse scores for the six English URLs, mobile and desktop, from a build of `main` (not this branch), into `specs/010-configuration-bar/baseline.md` (the "within one point" comparison in quickstart step 4)

**Checkpoint**: Amendment committed. Routing proven. English site unchanged.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Everything all six stories stand on.

**⚠️ CRITICAL**: No user story work starts until this phase is complete.

### Routes and shell

- [X] T006 Extract `src/components/shell/RootShell.tsx` (font classes, head elements, body, analytics) from `src/app/(en)/layout.tsx` and use it from both root layouts
- [X] T007 Extract `src/components/shell/ChromeShell.tsx` from `src/app/(en)/(main)/layout.tsx` and `src/app/(en)/work/[slug]/layout.tsx` (rail, top bar, footer, palette, `AskJasonMount`, click tracker), keeping the `ask-reserve` logic
- [X] T008 Create shared page components in `src/components/pages/` (`HomePage.tsx`, `ExperiencePage.tsx`, `WritingPage.tsx`, `ColophonPage.tsx`, `StudyRoute.tsx`), each taking a `locale`; make the English pages under `src/app/(en)/` thin wrappers
- [X] T009 Mount the localized wrappers under `src/app/[locale]/(main)/` and `src/app/[locale]/work/[slug]/`, with `generateStaticParams` for slugs, and add `not-found.tsx` to both root layouts (localized under `[locale]`)

### Catalogs and formatting

- [X] T010 [P] Write `src/i18n/format.ts` (research R3): number, signed percent, month and year, year range, lists, plurals, units, currency, compact number, compact currency, quarter, and a word counter on `Intl.Segmenter`
- [X] T011 Create `src/i18n/messages/en.ts` exporting `messages` and `type Messages`, and `src/i18n/t.ts` for server lookup and for passing key subsets to client components (research R2)
- [X] T012 Move page and chrome prose into `en.ts` from `src/content/site.ts`, `work.ts`, `now.ts`, `writing.ts` and `palette.ts` and from the components under `src/components/chrome/`, `home/`, `experience/` and `writing/`; essay titles and product names stay in `src/content` and render with `lang="en"`
- [X] T013 Move the two studies' prose from `src/content/studies/internationalization/index.ts` and `src/content/studies/app-shell/index.ts` into `en.ts`; leave everything inside `.replicaFrame` untouched (non-goal)
- [X] T014 Move the Ask Jason widget's own strings from `src/content/ask.ts` and `src/components/ask/` into `en.ts`, and add the "answers are written in English" line shown on non-English pages (research R15)
- [X] T015 Make dates structured in `src/content/work.ts` and `src/types/content.ts` (`{ from, to }`), and replace every hand-formatted number, percentage, date, range and list on in-scope routes with calls to `src/i18n/format.ts` (FR-015)
- [X] T016 Confirm the English HTML of all six routes is unchanged apart from the date dashes, by diffing a production build before and after T011 to T015

### Head, sitemap, note

- [X] T017 Add per-locale metadata in both root layouts and page wrappers: translated title, description, Open Graph text, `og:locale`, JSON-LD, self canonical, seven `hreflang` alternates plus `x-default`; unlisted studies stay `noindex` in every locale (contracts/routes-i18n.md, research R16)
- [X] T018 [P] Extend `src/app/sitemap.ts` with the 24 localized listed URLs and their alternates
- [X] T019 Create `src/components/chrome/TranslationNote.tsx` (machine-translation note with "View the original") and render it first in the page column on every non-English page

### Translations

- [X] T020 Write `scripts/translate.mjs` (dev-time, model and key from environment variables), generate `src/i18n/messages/{fr,de,es,pt,it,ko}.ts`, each `satisfies Messages` with a machine-translated header. Run it again after T026 to T030 add the chrome strings. From here on, any task that adds or changes a key in `en.ts` ends by rerunning the script and committing the six catalogs, so `tsc` stays clean (analysis H1). Jason reads each locale's home page before sign-off
- [X] T021 Add Noto Serif KR and Noto Sans KR to `src/lib/fonts.ts` (`preload: false`, `display: "optional"`), apply them only in `src/app/[locale]/layout.tsx` for `ko`, add `word-break: keep-all` and no synthetic italic for `:lang(ko)` in `src/styles/globals.css`, and confirm `scripts/patch-next-font.mjs` handles both families (research R4)

### Themes

- [X] T022 Add `[data-site-theme="light"]` and `[data-site-theme="contrast"]` token sets to `src/styles/tokens.css`, each value annotated with its contrast ratio; text pairs at 4.5:1 or better, UI pairs at 3:1 or better (research R5)
- [X] T023 Make `color-scheme` and the ambient texture in `src/styles/globals.css` and `src/components/chrome/BackgroundFX.module.css` follow the theme, and audit every `*.module.css` for hard-coded colors that bypass tokens
- [X] T024 Add the pre-paint script to `src/components/shell/RootShell.tsx`: theme (saved, else `prefers-contrast: more`, else `prefers-color-scheme`), `data-ask="off"`, the hidden-bar flag, and the scripting marker used by Depth

### Provider, bar and bottom bar

- [X] T025 Create `src/components/config/ConfigProvider.tsx` with the state, persistence and transitions in data-model.md, publishing `--bar-w` and `--dock-h` on `<html>`, and mount it in `ChromeShell.tsx`
- [X] T026 Create `src/components/config/ConfigBar.tsx` and `ConfigBar.module.css`: 296px, docked from 1100px with the width reserved by a media query, overlay below with a floating Configure button, Escape and Hide, focus return, server-rendered row frames, 13px and 17px type only (contracts/config-bar.md, research R13)
- [X] T027 Shift the page column for the docked bar in `src/app/(en)/(main)/layout.module.css` and `src/app/(en)/work/[slug]/layout.module.css` without narrowing the 720px measure, and hide the left rail from 1100px to 1279px while docked in `src/components/chrome/LeftRail.module.css`
- [X] T028 [P] Create `src/components/config/InfoPopover.tsx` with the close button exactly over the info button, focus handling, and entries typed as link, unlisted (named, no link) or gap (FR-003, FR-004, research R14)
- [X] T029 Create `src/components/config/BottomBar.tsx` and `BottomBar.module.css`: ARIA tabs, arrow keys, Delete to close, separate close buttons, sliding active shape with SVG feet, Minimize and Expand with chevron, height easing that continues from the current height, a tab row that scrolls sideways on narrow screens and scrolls the active tab into view, reduced-motion fallbacks (contracts/bottom-bar.md, research R10)
- [X] T030 Carry the open tabs, front tab and minimized flag through one language navigation in `sessionStorage` in `ConfigProvider.tsx` (research R17)

**Checkpoint**: All seven locales render every in-scope route. `tsc` fails if a key is removed
from any locale. The bar and an empty bottom bar work by keyboard in three themes.

---

## Phase 3: User Story 1 - Depth (Priority: P1) 🎯 MVP

**Goal**: The page opens at the 30-second layer and the dial opens the rest in place.

**Independent Test**: With every switch off, each depth shows the right blocks, the readout
matches the visible word count, nothing shifts on load, and with scripting off every depth shows.

- [X] T031 [US1] Create `src/components/config/Depth.tsx` and the collapse rules in `src/styles/globals.css`: all levels in the HTML, levels 2 and 3 `hidden` and `inert` when scripting is on, eased height on change, instant under reduced motion (FR-009, FR-010, research R6)
- [X] T032 [US1] Tag the home page blocks in `src/components/pages/HomePage.tsx` and `src/components/home/*`: depth 1 is the headline and the first sentence of each role's description; depth 2 adds the hero paragraph, full role text, Now block and writing shelf; depth 3 adds detail bullets
- [X] T033 [P] [US1] Tag `src/components/pages/ExperiencePage.tsx`, `WritingPage.tsx` and `ColophonPage.tsx` so depth 1 reads on its own
- [X] T034 [P] [US1] Tag study blocks in `src/components/work/StudyPage.tsx` using a `depth` field added to the block types in `src/content/studies/types.ts`
- [X] T035 [US1] Build the Depth row in `ConfigBar.tsx`: a native radio group drawn as a three-stop dial, with the word count and reading time readout from `format.ts` (FR-011)
- [X] T036 [US1] Build the Theme row in `ConfigBar.tsx`: a native radio group with swatches, saved choice, 180ms color cross-fade (FR-012, FR-013)
- [X] T037 [US1] Fill the Depth and Theme info popovers from contracts/config-bar.md, showing the gap where there is no evidence yet; then rerun `scripts/translate.mjs` for this story's new keys and confirm `tsc` is clean

**Checkpoint**: User Story 1 works alone and CLS is 0 on every route.

---

## Phase 4: User Story 2 - Language (Priority: P1)

**Goal**: A visitor reads the whole site in one of seven languages, with correct formats.

**Independent Test**: Every route renders in all seven locales with no untranslated strings,
correct formatting and `lang`, and the Language tab shows one comparison table.

- [X] T038 [US2] Build the Language row and its transitions in `ConfigBar.tsx` and `ConfigProvider.tsx`: on opens the tab and keeps the page's language; off navigates to the English path (data-model.md)
- [X] T039 [US2] Create `src/components/config/panels/LanguagePanel.tsx`: segmented control with English first, navigation to the same route in the chosen locale preserving the hash, focus returned to the chosen option on arrival
- [X] T040 [US2] Add the comparison table to `LanguagePanel.tsx`: locales as rows, formats as columns, the page's locale marked, compact number and currency columns labelled as samples (FR-016)
- [X] T041 [US2] Fill the Language info popover and rerun `scripts/translate.mjs` for this story's new keys, then check German and Portuguese labels wrap without clipping in the bar and tab row (spec edge case "Copy length")

**Checkpoint**: User Stories 1 and 2 work on every route in every locale.

---

## Phase 5: User Story 3 - Accessibility simulator (Priority: P2)

**Goal**: A non-specialist sees what five access needs look like, and what was done about each.

**Independent Test**: Each mode starts, narrates, can be switched and stops cleanly, and leaves
the page exactly as it was.

- [X] T042 [US3] Create `src/components/config/overlay/Overlay.tsx`, the shared overlay over the page column redrawn on resize, scroll and state change (research R7)
- [X] T043 [P] [US3] Create `src/components/config/simulations/colorVision.tsx`: four SVG color-matrix filters applied to the page column only (research R8)
- [X] T044 [P] [US3] Create `src/components/config/simulations/zoom.ts` and `contrast.ts`: 200% zoom on the page column, using CSS `zoom: 2` on the column with the narrow layout forced, and checked in Safari, Chrome and Firefox before settling on it (fall back to a scale variable on the type and spacing tokens if any of the three misbehaves); more contrast switches to the high-contrast theme and restores the previous one (FR-020)
- [X] T045 [US3] Create `src/components/config/simulations/keyboard.tsx`: numbered focus order from the real focusable elements, Previous and Next; turns Inspect off
- [X] T046 [US3] Create `src/components/config/simulations/screenReader.tsx`: stops built from landmarks, headings, lists, links and text, captions, Next, Previous, Next heading, Next link, and "Speak aloud" only where speech synthesis exists (FR-021); turns Inspect off
- [X] T047 [US3] Create `src/components/config/panels/AccessibilityPanel.tsx` and the Accessibility row: segmented control with color vision first, "Simulation" label, one narration sentence and one "What I did" line per mode, last mode remembered for the session (FR-019, FR-020); then rerun `scripts/translate.mjs` for this story's new keys

**Checkpoint**: Each simulation leaves no trace when stopped, in all three themes.

---

## Phase 6: User Story 4 - Inspect (Priority: P2)

**Goal**: A reviewer sees real component names, files, props and tokens on the page.

**Independent Test**: Every inspectable component shows a file path that exists and token names
that exist in `src/styles/tokens.css`.

- [X] T048 [US4] Create `src/components/config/inspectable.ts` and add `data-c`, `data-file` and public `data-props` to the components under `src/components/home/`, `experience/`, `writing/`, `primitives/` and `chrome/` (FR-022)
- [X] T049 [US4] Draw component boxes and name tags in `Overlay.tsx` and handle selection by pointer and keyboard
- [X] T050 [US4] Create `src/components/config/panels/InspectPanel.tsx` and the Inspect row: empty state, then file, props, size, type token, color token and spacing from computed styles mapped back to token names, updating on theme change, plus "Show the grid" (FR-023); then rerun `scripts/translate.mjs` for this story's new keys
- [X] T051 [P] [US4] Write `scripts/check-inspect-data.mjs` to assert every `data-file` exists and every token name is in `tokens.css`, and add it to `.github/workflows/quality.yml`

**Checkpoint**: Inspect works beside the color-vision simulation and is turned off by keyboard and screen-reader modes.

---

## Phase 7: User Story 5 - Gates (Priority: P2)

**Goal**: A visitor runs six checks on the page and sees the latest CI result.

**Independent Test**: The live checks agree with the CI axe run on the same page, and the release
section shows the real latest run or says it is unavailable.

- [X] T052 [P] [US5] Create the six checks in `src/components/config/gates/checks.ts` (layout shift on page content only, lowest text contrast, smallest text, heading order, link names, declared language) per contracts/gates.md and research R12
- [X] T053 [P] [US5] Create `src/components/config/gates/releaseStatus.ts`: fetch the latest completed "Quality Gates" run on `main` after the tab opens, cache in `sessionStorage`, return null on any error (research R9)
- [X] T054 [US5] Create `src/components/config/panels/GatesPanel.tsx` and the Gates row: paced run with progress and counter, totals and elapsed time in the page's locale, release thresholds, run status and link, the "unavailable" fallback, and the one-line GitHub note (FR-024, FR-026); then rerun `scripts/translate.mjs` for this story's new keys

**Checkpoint**: Gates runs on every route in every locale and never errors without a network.

---

## Phase 8: User Story 6 - Ask Jason switch (Priority: P3)

**Goal**: Where the widget is available, a visitor can turn it off, and the two features share
the screen.

**Independent Test**: Toggling the switch shows and hides 009's input through
contracts/ask-jason-toggle.md; with the widget unavailable the bar has six rows.

- [X] T055 [US6] Add the Ask Jason row to `ConfigBar.tsx`, rendered only when `useAskArmed()` is true, with `data-config-ask-row`, plus `useAskJasonEnabled` and `useSetAskJasonEnabled` in `ConfigProvider.tsx` storing only the off choice (FR-027, FR-030); then rerun `scripts/translate.mjs` for the row's new keys
- [X] T056 [US6] Honor the switch in 009: hide the input under `html[data-ask="off"]` in `src/components/ask/Bar.module.css`, close an open panel from `src/components/ask/AskJasonRoot.tsx` when it turns off, and hide the palette item in `src/components/chrome/CommandPalette.tsx`
- [X] T057 [US6] Make the input ride above the bottom bar: add `var(--dock-h, 0px)` to `bottom` and centre in `100% - var(--bar-w, 0px)` in `src/components/ask/Bar.module.css`, and add `--dock-h` to the `.ask-reserve` padding in `src/styles/globals.css` and the two `layout.module.css` files (FR-031)
- [X] T058 [US6] Set the stacking order (bar and bottom bar 18, below 009's 19, 20 and 30), make the bar `inert` and close popovers while the chat panel is open, and minimize the bottom bar when the chat sheet opens under 768px, in `ConfigProvider.tsx` and `ConfigBar.module.css`
- [X] T059 [US6] Add `data-config-ask-row` to the markers in `scripts/check-ask-jason-bundle.mjs` and confirm the `off` and `private` builds pass

**Checkpoint**: All six stories work together, with the widget on, off and private.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: The full gate matrix on a preview, in seven locales, before the merge (FR-032).

- [X] T060 [P] Add a command for each switch and each theme to `src/content/palette.ts` and `src/components/chrome/CommandPalette.tsx` (FR-029)
- [X] T061 Extend `scripts/axe-check.mjs` to loop locales, themes and bar states (closed, open, each tab) with a `--locale` shard, extend `lighthouserc.mobile.json` and `lighthouserc.desktop.json` with the localized URLs, and add a locale matrix to both jobs in `.github/workflows/quality.yml`
- [ ] T062 Run the automated gates in CI on a production build: the axe matrix (882 scans) and Lighthouse (42 URLs per preset); fix to zero violations, 95+ per category, CLS 0, desktop Largest Contentful Paint under 1.0s on every locale's home page (SC-004), and within one point of `specs/010-configuration-bar/baseline.md`. Then confirm the Vercel preview of the same commit is built with `NEXT_PUBLIC_ASK_JASON=on` and `NEXT_PUBLIC_ASK_JASON_API=standin`, and spot-check Lighthouse there on the home page in English and Korean (FR-032)
- [X] T063 Manual keyboard pass and VoiceOver smoke test in English and Korean on the Vercel preview (quickstart steps 7 and 8)
- [X] T064 Visual check in three themes, in English, German and Korean, at 390px, 768px, 1100px, 1280px and 1440px (quickstart step 9), including the Ask Jason coexistence checks in step 10
- [X] T065 Route and head-tag checks on the preview (quickstart steps 11 to 13): localized 404, unknown prefix, deck and `/work/spike` unchanged, `hreflang` set, `noindex` on localized studies, scripting-off rendering
- [X] T066 Copy sign-off: confirm nothing tagged `[not public yet]` in the content strategy ships in any locale, and that every popover link points at a public page
- [X] T067 [P] Re-verify research R11 against Google Search Central's current guidance on machine-translated pages and record the date checked in `specs/010-configuration-bar/research.md`
- [X] T068 [P] Update `src/components/pages/ColophonPage.tsx` copy in `en.ts`: the bar, three themes, seven locales, the machine-translation policy, and the Korean typefaces
- [ ] T069 Amend spec.md Status and close out: update `specs/010-configuration-bar/checklists/requirements.md` and move 010 to "Prior features" wording in `CLAUDE.md` when shipped
- [ ] T070 Open the PR with the amendment, the gate results and the popover-link decision recorded in its description; squash merge after Jason's review, which publishes the feature

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 first. T005 measures `main`, so it can run at any time before T062. T002 then T003; T003 is a stop-or-go gate. T004 in parallel.
- **Foundational (Phase 2)**: needs Phase 1. Blocks every story.
- **User stories (Phases 3 to 8)**: each needs Phase 2.
- **Polish (Phase 9)**: needs every story, because the release is all-or-nothing.

### Within Phase 2

- T006 → T007 → T008 → T009 (same files, in order).
- T011 → T012, T013, T014 (all edit `en.ts`; do them in sequence) → T015 → T016.
- T020 needs T012 to T015, and runs again after T026 to T030. T021 needs T009.
- T022 → T023 → T024. T025 needs T024. T026 → T027; T029 and T030 need T025.

### User Story Dependencies

- **US1 (P1)**: Foundation only.
- **US2 (P1)**: Foundation only. Needs T020 for real translations.
- **US3 (P2)**: Foundation. Its "more contrast" mode needs T022.
- **US4 (P2)**: needs T042 (the overlay) from US3.
- **US5 (P2)**: Foundation only.
- **US6 (P3)**: Foundation only. T057 and T058 need T029.

### Parallel Opportunities

- Phase 1: T004, T005.
- Phase 2: T010, T018 and T028 can run beside the route and catalog chains. T017 and T019 need T009 and T011.
- After Phase 2: US1, US2, US5 and US6 touch different panels and can run in parallel. They share `ConfigBar.tsx` for their rows, so add rows one at a time.
- Within stories: T033 and T034; T043 and T044; T052 and T053.

---

## Parallel Example: User Story 3

```text
Task: "T043 Create src/components/config/simulations/colorVision.tsx"
Task: "T044 Create src/components/config/simulations/zoom.ts and contrast.ts"
```

---

## Implementation Strategy

### One release, built in checkable steps

1. Phase 1: amendment and route spike. If the spike fails, stop and revisit research R1.
2. Phase 2: the English site must come out unchanged (T016) before any translation is generated.
3. US1 is the first thing worth looking at on a preview: the bar, Depth and Theme.
4. US2 next, because it carries the largest gate cost (seven locales).
5. US3 to US6 in priority order, or in parallel.
6. Phase 9 on the preview. Nothing is public until T070, and then all of it is.

### Why there is no shippable MVP

FR-032 rules out a flag, and the spec asks for one release. US1 is the smallest slice that can be
demonstrated on a preview, and it is not merged alone.

---

## Notes

- Do not run `next build` while `next dev --turbopack` is running; they share `.next`.
- Leave the tracked `.DS_Store` files alone.
- 009's flag, bundle guarantees and unprompted-motion limits do not change. Only T056 to T059 touch its files.
- Commit after each task or logical group.
