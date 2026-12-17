# Tasks: Information Architecture (013)

**Input**: Design documents from `specs/013-information-architecture/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: None. The constitution has no functional tests (Principle III). Checking is done by
registry assertions at build time, the post-build scripts (`check-work-registry.mjs`, the new
`check-duplication.mjs`), the gates in contracts/gates.md, and manual passes.

**Three route trees**: every route task applies to `src/app/(en)`, `src/app/[locale]` (which
excludes `ko`) and `src/app/ko`, each as its own task so they can run in parallel.

**Never** run `next build` while `next dev --turbopack` is running: they share `.next`. Use an
isolated `distDir` to verify.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: US1 Experience is the spine · US2 Addresses and company pages · US3 Top studies ·
  US4 Themes

---

## Phase 1: Setup

- [X] T001 Spike (research R1, blocking): on a scratch branch, add an empty
  `src/app/(en)/work/[company]/page.tsx` that renders the param, and move
  `src/app/(en)/work/app-shell/` to `src/app/(en)/work/hi-marley/app-shell/`. Build with an
  isolated `distDir`, then confirm that `/work/hi-marley` renders `[company]` and that
  `/work/hi-marley/app-shell` renders the full study. Repeat for the `[locale]` and `ko` trees.
  Record the result in `specs/013-information-architecture/research.md` R1. If it fails, switch to
  R1's fallback before T009.
- [X] T002 [P] Record a baseline: run Lighthouse (both profiles) on `/`, `/experience` and
  `/work/klaviyo/…`'s current equivalents (`/work`, `/work/ascent-design-system`), and save the
  scores in `specs/013-information-architecture/verification.md`, so later runs can be compared.
- [X] T003 [P] (Drafted 2026-12-17 in the packet; waiting for Jason's approval.) Draft the copy still waiting for approval in
  `~/Repos/cortex/docs/site-013-approval-packet.md`, items C1–C3:
  - the Hi Marley and Klaviyo company page ledes, one or two sentences each about what the
    studies add up to, built only from facts already public on the site;
  - the labels "All N <company> case studies", "More from <company>" and "All experience and
    case studies".
  "Selected work" already exists (`home.workHeading`), so it needs no approval. Ask Jason to
  approve them before T046.

---

## Phase 2: Foundational (blocks every story)

**Purpose**: the registry and the study routes move together. Until both are done, studies 404.

- [X] T004 Update `src/content/work/types.ts`:
  - `WorkKind`: remove `index`, add `company`;
  - `WorkEntry`: add `rank?: number`, `featured?: 1 | 2 | 3` and `themes?: readonly ThemeId[]`;
  - import `ThemeId` from `./themes`.
- [X] T005 [P] Create `THEMES` in `src/content/work/index.ts`: export `THEMES` as a readonly array of the
  eleven ids in data-model.md, each with an English `label` for authors, and
  `type ThemeId = (typeof THEMES)[number]["id"]`. Add a comment saying the labels are never
  rendered.
- [X] T006 Update `src/content/work/index.ts` (data-model.md):
  - remove the `work` index entry;
  - add company entries `hi-marley` (released), `klaviyo` (released) and `vertex` (draft), each
    `kind: "company"`, path `/work/<id>`, `group: <id>`;
  - move every employer study to `/work/<company>/<slug>` with `parent: <company>`:
    `internationalization` → `/work/klaviyo/internationalization`,
    `app-shell` → `/work/hi-marley/app-shell`, and the same for `ascent-design-system`,
    `design-quality-at-scale`, `free-to-paid-experiments`, `people-systems`,
    `fidelity-by-intent`, `accessibility-audit` and `call-voicemail-cards`;
  - leave `spike` and everything under `/work/hypoth` unchanged.
- [X] T007 Update `assertRegistry` in `src/content/work/index.ts` with data-model.md assertions
  1, 2, 3 and 5. Relax "built, but its parent is a draft" when the parent's kind is `company`.
  Remove the `"hypoth"` reserved-slug check, which assertion 5 now covers.
- [X] T008 Update `src/lib/work.ts`:
  - add `companyStudies`, `topStudies`, `featuredStudies` and `moreFrom` per data-model.md. For
    now, sort by `rank` when present, then newest first;
  - remove `releasedByGroup` and `GROUP_ORDER`;
  - make `parentsOf` stop prepending the index;
  - make `releasedStudies(group)` read company children instead of groups. It's removed in T024
    once nothing uses it;
  - in `clientWork`, set `inPalette` for `company`, `studio` and `product` entries.
- [X] T009 Update `src/lib/studyMetadata.ts`:
  - `briefSlugs()` returns `{ company, slug }` from each built brief's path;
  - `studyMetadata(company, slug, locale)` looks the entry up by `/work/${company}/${slug}`, and
    builds the full study's Open Graph `url` from `entry.path`.
- [X] T010 Update `src/components/pages/BriefRoute.tsx`: `BriefRoute` and `BriefChrome` take
  `company` and `slug`, and look the brief up by `/work/${company}/${slug}`.
- [X] T011 Update `src/components/pages/FullStudyRoute.tsx`: look the entry up by a path map
  (`internationalization` → `/work/klaviyo/internationalization`, `app-shell` →
  `/work/hi-marley/app-shell`), not by `/work/${slug}`.
- [X] T012 [P] English tree: delete `src/app/(en)/work/[slug]/`. Create
  `src/app/(en)/work/[company]/[slug]/page.tsx` and `layout.tsx` from the old files, with params
  `{ company, slug }`. Move `src/app/(en)/work/app-shell/` to
  `src/app/(en)/work/hi-marley/app-shell/` and `src/app/(en)/work/internationalization/` to
  `src/app/(en)/work/klaviyo/internationalization/`.
- [X] T013 [P] Locale tree: the same as T012 in `src/app/[locale]/work/`. `generateStaticParams`
  is the locales without `ko`, times `briefSlugs()`.
- [X] T014 [P] Korean tree: the same as T012 in `src/app/ko/work/`.
- [X] T015 [P] Update internal links to studies:
  - `src/content/deck/close.ts`: `/work/internationalization` → `/work/klaviyo/internationalization`,
    and `/work/app-shell` → `/work/hi-marley/app-shell`;
  - `src/components/ask/scenarios.ts`: the internationalization URL;
  - any `links` map in `src/content/work/*.ts` and `src/content/studies/**` that points at a flat
    study address. Leave image paths under `public/work/` alone.
- [X] T016 Update `scripts/check-work-registry.mjs` so it understands the new tree:
  - replace "released page linked from /work" with "released study linked from its company page
    or studio/product page";
  - add "a released company page is linked from `/experience`";
  - add "no page links to `/work` itself";
  - drop the `index` special case.
  Build, then run it. Fix every failure except those that wait on US1 or US2 pages; list those in
  the task.

**Checkpoint**: `npm run build` passes, and every study loads at its new address in all seven
locales. `/work/call-voicemail-cards` returns 404.

---

## Phase 3: User Story 1, Experience is the spine (P1) 🎯 MVP

**Goal**: two navigation items. Home shows three featured studies. Experience carries each role's
studies as cards. No Work index.

**Independent test**: the header has Experience and Writing only, in every locale. `/work` and
`/fr/work` land on Experience. No paragraph of 20 words or more is on both Home and Experience.

- [X] T017 [P] [US1] Create `src/components/work/StudyCard.tsx` and `StudyCard.module.css`,
  extracted from the item markup and styles in `src/components/work/WorkIndex.tsx` and
  `WorkIndex.module.css`:
  - props are `entry`, `locale`, and `compact?: boolean`;
  - it shows the title (the only link), the `result` and the dates (contracts/page-content.md);
  - compact mode drops the dates and adds the company name;
  - the root element carries `data-card`.
- [X] T018 [US1] Update `src/components/chrome/NavLinks.tsx`: the links are Experience and
  Writing only. Remove the `work` lookup.
- [X] T019 [US1] Update `src/content/palette.ts`: drop the `chrome.nav.work` label branch.
  Remove `nav.work` from `src/i18n/messages/en/chrome.ts` and from the six other locales'
  `chrome.ts`.
- [X] T020 [US1] Add `redirects()` to `next.config.mjs`: `/work` → `/experience` and
  `/:locale(fr|de|es|pt|it|ko)/work` → `/:locale/experience`, both `permanent: true`
  (contracts/routes.md).
- [X] T021 [P] [US1] Delete `src/app/(en)/work/(index)/`, `src/app/[locale]/work/(index)/` and
  `src/app/ko/work/(index)/`. Remove `WorkIndexPage` and `WorkIndexChrome` from
  `src/components/pages/WorkPages.tsx`.
- [X] T022 [US1] Update `src/components/work/Trail.tsx`: always start with an Experience step
  linking to `localizedPath(locale, "/experience")`, labelled from
  `chrome.palette.items.experience`, then the built parents from `parentsOf`.
- [X] T023 [US1] Create `src/components/home/FeaturedWork.tsx` and `FeaturedWork.module.css`:
  - a section with `id="work"` and the heading `m.home.workHeading`;
  - up to three compact `StudyCard`s from `featuredStudies()`;
  - a closing link to `/experience`, using the approved label "All experience and case studies"
    (C3).
  Replace `WorkShelf` with it in `src/components/pages/HomePage.tsx`.
- [X] T024 [US1] Update `src/components/experience/ExperienceEntry.tsx`:
  - replace `RoleStudies` with the new `src/components/experience/RoleTopStudies.tsx`, which
    shows up to three `StudyCard`s from `topStudies(entry.id)`. For Hypoth, the cards are its
    products;
  - remove the "Current experiments" line and its `m.experience.currentExperiments` string, in
    all seven locales;
  - delete `src/components/home/WorkShelf.tsx`, `RoleEntry.tsx`, `RoleStudies.tsx` and their
    `.module.css` files, and `releasedStudies` in `src/lib/work.ts`, once nothing imports them.
- [X] T025 [US1] Update `src/components/home/Hero.tsx`: the `marley`, `klaviyo` and `vertex`
  link renderers point at `localizedPath(locale, "/experience#<company>")`, not `#<company>`.
- [X] T026 [US1] Remove the approved Experience bullets (quickstart.md §2) from the `results`
  arrays in `src/i18n/messages/en/pages.ts`, and fix the comment above `work` (the home page no
  longer reads `results`). Remove the same entries from the six other locales' `pages.ts`, by
  position, and check each removal against the English text it translated.
- [X] T027 [US1] Delete `src/components/work/WorkIndex.tsx` and `WorkIndex.module.css`, and the
  `workSection.index` strings that only the index used, in all seven locales. Keep any string
  `StudyCard` or the company page still reads.
- [X] T028 [P] [US1] Create `scripts/check-duplication.mjs` (contracts/gates.md):
  - read the built HTML of `/`, `/experience` and every built company page, in each of the seven
    locales;
  - collect the text of every `<p>` and `<li>` outside elements with `data-card`;
  - normalize whitespace;
  - fail with the page pair and the sentence when one of 20 words or more appears on two pages.
  Add it to the CI workflow beside `check-work-registry.mjs` in `.github/workflows/quality.yml`.
- [X] T029 [US1] Build and run `check-work-registry.mjs`, `check-duplication.mjs` and
  `check-translations.mjs`. Fix what they report.

**Checkpoint**: US1 is complete and usable on its own. Studies are reachable from Home and
Experience, and the Work index is gone.

---

## Phase 4: User Story 2, Addresses and company pages (P1)

**Goal**: `/work/hi-marley` and `/work/klaviyo` list every released study for the company. The
trail reads Experience › company › study.

**Independent test**: each company page lists exactly its company's released studies, in all
seven locales. `/work/vertex` is 404. Unlisted `app-shell` appears on no company page.

- [X] T030 [US2] Create `src/components/work/CompanyPage.tsx`:
  - the trail;
  - the H1 company name;
  - a role line (title and dates from `m.work.entries[id]`) linking to `/experience#<id>`;
  - the approved lede (C1/C2) from `workSection.entries[id].result`;
  - every study from `companyStudies(id)` as a `StudyCard`.
  Add `CompanyPagePage` and `CompanyChrome` to `src/components/pages/WorkPages.tsx`, using
  `WorkChrome`, with `notFound()` for an unknown or unbuilt company.
- [X] T031 [P] [US2] English tree: `src/app/(en)/work/[company]/page.tsx` and `layout.tsx`.
  `generateStaticParams` returns built company entries. Metadata comes from
  `workMetadata(entry.path, "en")`.
- [X] T032 [P] [US2] Locale tree: `src/app/[locale]/work/[company]/page.tsx` and `layout.tsx`, as
  T031 for the locales without `ko`.
- [X] T033 [P] [US2] Korean tree: `src/app/ko/work/[company]/page.tsx` and `layout.tsx`, as T031.
- [X] T034 [US2] Add the company entries' text to `src/i18n/messages/en/work.ts` under
  `workSection.entries`: `hi-marley` and `klaviyo`, each with `title` (the company name) and
  `result` (the approved lede). Confirm `src/lib/workMetadata.ts` gives company pages a title,
  description, canonical and alternates from them.
- [X] T035 [US2] Update `src/components/home/OrgName.tsx` (used by `ExperienceEntry`): when a
  role has a released company page or studio, the company name links to it; otherwise it links
  out, as now.
- [X] T036 [US2] Build and run `check-work-registry.mjs`. Every released study must be linked
  from its company page, and every company page from `/experience`. `node scripts/gate-urls.mjs
  --list` must show both company pages at 95 and no `/work` line.

**Checkpoint**: US1 and US2 together are the whole visible change.

---

## Phase 5: User Story 3, Top studies first (P2)

**Goal**: rank decides order everywhere. Experience shows three and "All N". Each study ends
with "More from <company>".

**Independent test**: changing one `rank` reorders Experience and the company page. A company
with more than three released studies shows "All N" with the right N. The 20-study one-off
holds the budget.

- [X] T037 [US3] Set the approved ranks and `featured` values in `src/content/work/index.ts`
  (data-model.md, last section). `featured`: 1 `internationalization`, 2
  `free-to-paid-experiments`, 3 `fidelity-by-intent`.
- [X] T038 [US3] In `src/components/experience/RoleTopStudies.tsx`, add the "All N <company>
  case studies" link after the cards when `topStudies` reports more than three. It goes to the
  company page, or `/work/hypoth` for Hypoth, where N counts the long-form studies. Add the
  approved label (C3) to `src/i18n/messages/en/work.ts` with a count placeholder.
- [X] T039 [P] [US3] Create `src/components/work/MoreFrom.tsx`:
  - the heading "More from <company>";
  - up to three `StudyCard`s from `moreFrom(entry)`;
  - a link to the company page.
  Render it at the end of `LongformPage` for briefs (`src/components/work/LongformPage.tsx`) and
  at the end of `StudyPage` for full studies (`src/components/work/StudyPage.tsx`). Add the
  approved label (C3) to `src/i18n/messages/en/work.ts`.
- [X] T040 [US3] (Nothing to remove: no content module uses a `next` block.) Remove any `next` block in a brief's content module under `src/content/work/`
  that points at a study of the same company, now that `MoreFrom` covers it.
- [ ] T041 [US3] The 20-study one-off (contracts/gates.md), on a throwaway local branch:
  1. Add 20 fictional `brief` entries under `klaviyo` that reuse `ascent-design-system`'s
     content.
  2. Build, then run Lighthouse on `/work/klaviyo` and `/experience`.
  3. Record the scores and a screenshot in `specs/013-information-architecture/verification.md`.
  4. Delete the branch.

---

## Phase 6: User Story 4, Themes recorded (P3)

**Goal**: every study carries one to three known themes, and nothing shows them.

**Independent test**: an unknown theme fails the build. Every brief, full and long-form entry
has themes.

- [X] T042 [US4] Add data-model.md assertion 4 to `assertRegistry` in
  `src/content/work/index.ts`.
- [X] T043 [US4] Tag every `brief`, `full` and `longform` entry in `src/content/work/index.ts`
  with one to three themes, matching how Jason's theme doc uses the project. Check by hand that
  no visitor-facing page renders a theme.

---

## Phase 7: Polish and cross-cutting

- [X] T044 (No `ANTHROPIC_API_KEY` in the session, so the few new strings were translated by hand in the
  catalogs' register; `check-translations.mjs` passes. Re-run `translate.mjs` if Jason wants model output.)
  Run `scripts/translate.mjs` for the six locales on the changed English files
  (`chrome.ts`, `pages.ts`, `work.ts`), review the output, then run `check-translations.mjs`.
- [X] T045 [P] Update `specs/011-work-section/contracts/routes.md` and `work-content.md` with a
  note at the top pointing to 013's contracts for `/work`, so the two don't contradict each
  other.
- [ ] T046 Gates 3–5 and 7 (contracts/gates.md):
  - axe, in all locales and both color modes, on `/`, `/experience`, both company pages, one
    brief and both full studies;
  - Lighthouse, both profiles, English, on the same pages;
  - CLS 0.
  Compare with T002's baseline. Record the results in `verification.md`.
- [ ] T047 Gate 6: a keyboard and VoiceOver pass on the header, Home's featured cards, one
  Experience role with "All N", a company page, and a study's trail and "More from". Check that
  `/work`, `/fr/work` and `/work#klaviyo` land on Experience at the right anchor. Record it in
  `verification.md`.
- [ ] T048 Jason reads Home, then Experience, and confirms neither repeats the other (SC-008).
  Record it in `verification.md`.
- [ ] T049 Open the PR from `013-information-architecture`, with a description that lists the
  approvals and their dates. Squash merge.
- [ ] T050 After merge:
  - rebuild the Ask Jason export in Cortex (`npm run build:chat`);
  - search `~/Repos/cortex/decks/` for `/work/` links, and republish any deck that links a
    study, per 012's quickstart §3, in Jason's Terminal.

---

## Dependencies

- **T001** (spike) blocks T012–T014.
- **Phase 2** (T004–T016) blocks every story: the registry and routes move together.
- **US1** (T017–T029) needs Phase 2. T017 (StudyCard) comes before T023, T024 and T030.
- **US2** (T030–T036) needs Phase 2 and T017. It can run beside the rest of US1.
- **US3** (T037–T041) needs US1's `RoleTopStudies` and `StudyCard`.
- **US4** (T042–T043) needs only Phase 2. It can run any time after it.
- **T003's approvals** block T023, T030, T034, T038 and T039 from landing their final copy. Code
  can use placeholders until then, but nothing merges before approval.
- **Polish** comes after the stories it checks.

## Parallel examples

- After T004: T005 and T006 can start (T006 imports the `ThemeId` type only).
- Phase 2 routes: T012, T013 and T014 together, then T015.
- US1: T017, T021 and T028 together, then T018–T020 and T022–T027.
- US2: T031, T032 and T033 together once T030 exists.
- US4 can run beside US2 or US3.

## Implementation strategy

1. **MVP is US1 on top of Phase 2.** It removes the repetition and the Work nav item, which is
   what Jason asked for first. The company pages (US2) follow straight after, so they ship in the
   same PR.
2. Ship **US1 and US2 together**: Experience's "All N" and the trail both point at company pages.
3. **US3 and US4** can land in the same PR or a follow-up. Neither changes an address.
