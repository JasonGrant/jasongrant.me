# Implementation Plan: Information Architecture

**Branch**: `013-information-architecture` | **Date**: 2026-12-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/013-information-architecture/spec.md`

## Summary

Experience becomes the one page for roles and their proof, and the Work index goes away. The work
splits into four parts.

**1. Registry.** Companies become entries, and studies become their children.
- Employer studies move from `/work/<slug>` to `/work/<company>/<slug>` by adding company
  entries (`kind: "company"`) and a `parent` on each study.
- Each study gains:
  - `rank`, its order within the company;
  - `featured`, its order on Home;
  - `themes`, one to three ids from a fixed list.
- New registry assertions keep all of this honest at build time.

**2. Routes.** In each of the three route trees:
- `work/(index)` and `work/[slug]` are replaced by `work/[company]` and `work/[company]/[slug]`;
- the two full studies' folders move under their company;
- `/work` becomes a 308 to `/experience`;
- old flat study addresses are left to 404.

**3. Pages.**
- Home's company shelf becomes three featured cards.
- Experience's title lists become up to three cards per role, plus "All N <company> case
  studies".
- A company page lists every released study.
- Every study ends with "More from <company>".
- The header loses its Work item, and the trail starts at Experience.

**4. Checks.**
- `check-work-registry.mjs` is updated.
- A new `check-duplication.mjs` enforces "no paragraph on two pages".

**Approved by Jason on 2026-12-17.** Principle V named the Work index as a listed page, so this
needed a constitution amendment. 3.0.0 is now applied. He also approved the ranks, the three
featured studies and the Experience bullets to remove. The company ledes and new labels were
drafted and approved the same day.

## Technical Context

**Language/Version**: TypeScript 5.8 (strict) on Node 24 (Vercel) and Node 22 in CI. Scripts are
`.mjs`, loading the registry through `scripts/lib/load-ts.mjs`.

**Primary Dependencies**: Next.js 15.3 (App Router, static generation), React 19. No new
dependency.

**Storage**: none. The work registry (`src/content/work/index.ts`) and the message catalogs
(`src/i18n/messages/<locale>/`) are source files.

**Testing**: none (constitution Principle III). Checks run on the build output:
- `check-work-registry.mjs` (updated) and `check-duplication.mjs` (new);
- `check-translations.mjs` and `check-redirects.mjs` (unchanged);
- the gate lists from `gate-urls.mjs`;
- manual keyboard, VoiceOver and visual passes.

**Target Platform**: Vercel; every page in this feature is statically generated.

**Project Type**: web application (the existing single Next.js app with three route trees:
`(en)`, `[locale]`, `ko`).

**Performance Goals**:
- 95+ on all four Lighthouse categories, both profiles, for `/`, `/experience` and each company
  page. Full studies keep their 90 band.
- CLS 0.
- A company page with 20 studies still meets the band (SC-006).

**Constraints**:
- No new route segment outside `/work` and the existing pages.
- No redirect except `/work` → `/experience`.
- No study names beyond the released ones in this public repo.
- Copy changes need Jason's approval, recorded in Cortex.

**Scale/Scope**:
- Today: 2 employer companies with released studies (7 released studies, 1 unlisted, 1 draft),
  plus Hypoth.
- Designed for about 30 studies, up to about 14 under one company.
- Seven locales.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle / gate | Status | Notes |
|---|---|---|
| I. Accessibility (WCAG 2.1 AA) | Pass | The changes are new cards and lists built from existing primitives. Each card has one link: the title. "All N" is a plain link with the count in its text. The trail stays a `nav` with `aria-current`. Gate 3 runs on every changed page in all locales and both modes (contracts/gates.md). |
| II. Performance Budget | Pass | The changes are static pages and fewer sections on Home. The full studies keep their own routes, so they keep the style split that was the reason for them (research R1). Company pages join the 95 band. |
| III. Verification Without Functional Tests | Pass | Enforcement lives in build assertions and post-build scripts (research R8). There are no test files. |
| IV. Design-Engineer Craft | Pass | Cards and company pages reuse the Work section's existing styles. The spec rules out a visual redesign. |
| V. Content Discipline | Pass (3.0.0) | Principle V listed four pages, including the Work index. Amended to 3.0.0 on 2026-12-17 with Jason's approval ([constitution-amendment.md](./constitution-amendment.md)): three listed pages, `/work` leads to Experience, company pages. Everything else in V holds: unlisted and draft rules, recreations, no colleague or customer identities, and no code-activity counts in new copy. |
| Workflow & Quality Gates | Pass | Gate lists still come from the registry. Company pages are shipped pages for every gate. `/work` is a redirect, not a page. |
| Stack & Delivery | Pass | One `redirects()` entry in `next.config.mjs`. No new dependency. |

**Post-design re-check (after Phase 1)**: unchanged. The design introduces nothing beyond what the
amendment names. Company pages sit inside the three levels V already allows: `/work/hypoth/olllo/<study>`
stays the deepest address.

## Project Structure

### Documentation (this feature)

```text
specs/013-information-architecture/
├── spec.md
├── plan.md                      # this file
├── research.md                  # R1–R11
├── data-model.md                # registry changes, assertions, proposed ranks
├── constitution-amendment.md    # 3.0.0 text, approved and applied 2026-12-17
├── quickstart.md                # approvals, bullets to remove, checks, adding a study
├── contracts/
│   ├── routes.md                # addresses, folders, the one redirect, the trail
│   ├── page-content.md          # what each page shows and must not repeat
│   └── gates.md                 # pages gated, checks, one-off verifications
├── checklists/requirements.md
└── tasks.md                     # /speckit-tasks (not created here)
```

### Source Code (repository root)

```text
next.config.mjs                          # + redirects(): /work → /experience (all locales)

src/content/work/
├── index.ts                             # company entries; parent/rank/featured/themes; new assertions; no index entry
├── types.ts                             # WorkKind: −index, +company; new fields; ThemeId
(THEMES: the eleven theme ids, in index.ts: the checks load it without runtime imports)

src/lib/
├── work.ts                              # companyStudies, topStudies, featuredStudies, moreFrom; −releasedByGroup; parentsOf without index
├── studyMetadata.ts                     # slugs from {company, slug}; OG url from entry.path
└── workMetadata.ts                      # company page metadata

src/app/{(en),[locale],ko}/work/
├── (index)/                             # DELETED
├── [slug]/                              # DELETED
├── [company]/page.tsx, layout.tsx       # NEW: company page
├── [company]/[slug]/page.tsx, layout.tsx# NEW: briefs
├── hi-marley/app-shell/                 # MOVED from app-shell/
├── klaviyo/internationalization/        # MOVED from internationalization/
└── hypoth/[[...path]]/                  # unchanged

src/components/
├── chrome/NavLinks.tsx                  # Experience, Writing (no Work)
├── chrome/CommandPalette.tsx            # studies grouped by company; company pages
├── home/FeaturedWork.tsx (+ .module.css)# NEW: replaces WorkShelf
├── home/WorkShelf.tsx, RoleEntry.tsx, RoleStudies.tsx  # REMOVED once unused
├── home/Hero.tsx                        # company links → /experience#<company>
├── experience/ExperienceEntry.tsx       # RoleTopStudies; no experiments line
├── experience/RoleTopStudies.tsx        # NEW
├── work/StudyCard.tsx (+ .module.css)   # NEW: extracted from WorkIndex
├── work/CompanyPage.tsx                 # NEW
├── work/MoreFrom.tsx                    # NEW: end of every study
├── work/Trail.tsx                       # Experience root
├── work/WorkIndex.tsx (+ .module.css)   # REMOVED
├── pages/WorkPages.tsx                  # −index; + company page
├── pages/BriefRoute.tsx, FullStudyRoute.tsx  # new paths
└── ask/scenarios.ts                     # internationalization URL

src/content/deck/close.ts                # study links to new addresses
src/content/roles.ts                     # unchanged structure
src/i18n/messages/{en,fr,de,es,pt,it,ko}/
├── chrome.ts                            # −nav.work; trail root label
├── pages.ts                             # Experience bullets removed (approved list); Home section
└── work.ts                              # company ledes; All N / More from labels; −index strings

scripts/
├── check-work-registry.mjs              # company-page and Experience links; no link to /work
└── check-duplication.mjs                # NEW (SC-001)

.specify/memory/constitution.md          # 3.0.0, applied 2026-12-17
```

**Structure Decision**: the existing single Next.js app.
- Every route change is repeated in the three route trees, as 010 and 011 do.
- Shared logic stays in `src/lib/work.ts` and the page components, so each route file stays a few
  lines.

## Phasing (input for /speckit-tasks)

1. **Spike (blocking).** Confirm that `work/[company]` still serves `/work/hi-marley` beside the
   static `work/hi-marley/app-shell/` folder, in all three trees (research R1).
2. **Approvals.** Amendment, ranks, featured studies and bullet removals: approved 2026-12-17.
   Still open: the company ledes and new labels, written in the Cortex packet and approved
   before release.
3. **Registry and routes (P1, Story 2).**
   - Types, themes, company entries, the moved paths and assertions.
   - Route folders in three trees, the `/work` redirect and the metadata.
   - Internal links: deck close slide, Ask scenarios, any `links` in long-form content.
4. **Pages (P1, Story 1).** Nav, trail, Home featured, Experience top studies, company page,
   StudyCard. Then remove `WorkIndex`, `WorkShelf`, `RoleEntry` and `RoleStudies`.
5. **Top studies (P2, Story 3).** Ranks, "All N", and "More from" at the end of studies.
6. **Themes (P3, Story 4).** Tag the eleven built entries and assert them.
7. **Copy and translation.** Approved English edits, then `translate.mjs` for six locales and a
   review.
8. **Checks and gates.**
   - Registry and duplication scripts in CI.
   - Gates 3–7 on changed pages.
   - The 20-study one-off.
9. **Release.** 3.0.0 is already applied. Open the PR. After merge: the Ask Jason export rebuild and any company-deck republish
   ([quickstart.md](./quickstart.md) §4).

## Complexity Tracking

| Item | Why it's needed | Simpler alternative rejected because |
|---|---|---|
| Constitution amendment (Principle V, 3.0.0, approved and applied) | The feature removes a listed page that V names | Keeping a `/work` index out of the nav would leave the duplication Jason asked to remove, and V would still call it a listed page |
| Two static full-study folders beside a dynamic `[company]` | Keeps the full studies' styles off every brief (011's measured reason) | One dynamic route for all studies re-adds a round trip to every brief |
