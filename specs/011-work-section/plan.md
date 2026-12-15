# Implementation Plan: Work section, with Hypoth and Wren moved in, public case studies and a header that navigates

**Branch**: `011-work-section` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/011-work-section/spec.md`, the decisions recorded
under its Clarifications on 2026-12-13, and a read of the repo as it stands (constitution v1.6.0,
feature 010 merged, Ask Jason live in `private` mode and answering from the wider record).

## Summary

`/work` becomes the fourth listed page. Under it sit the studio page, the Olllo and Wren pages,
the six Olllo studies moved from hypoth.ai, new Wren studies, and employer studies released one
at a time. The header gains links to Work, Experience and Writing, and Configure moves into the
header row. Every hypoth.ai, wrenpod.com and getolllo.com address redirects in one step.

The approach: one registry of work entries drives the index, the sitemap, the palette, the
popovers, the gate lists and the trail. Long-form pages (moved studies, Wren studies, briefs) use
a new typed content model imported once from Markdown, so no Markdown or MDX runtime is added.
Redirects are set at Cloudflare, which already holds DNS for the three old domains, from a table
kept in this repo and confirmed by a live check run by hand. They are not in the site's Next
config, because Next places its own trailing-slash redirect ahead of custom ones and would add a
hop.
The constitution needs a MAJOR amendment, v1.6.0 to v2.0.0, before part A merges.

What changed against the spec's working assumptions:

| Spec or outline | Now | Why |
|-----------------|-----|-----|
| Redirect rules in `next.config.mjs`, matched on host | Redirect rules at Cloudflare, generated from a table in `redirects/` | Next 15.3.8 puts an internal trailing-slash redirect before custom redirects, so `hypoth.ai/olllo/` would take two hops, and hypoth.ai's sitemap lists the trailing-slash form. Jason chose Cloudflare over a second hosting project (research R1) |
| The old domains attach to this site's project | They stay at Cloudflare and attach to no project | The old hosts never serve this site, and mail records are untouched (FR-066) |
| Studies carry MDX | Typed content modules, imported once | The site has no Markdown runtime and translates through typed catalogs (R2) |
| A moved figure keeps its long text alternative as `alt` | Short `alt`, full text in a "Figure description" disclosure | Alternatives run 100 to 250 words, and the disclosure can be translated while the image stays English (R4) |
| Gates run on every URL in every locale | Every page in every locale, except long-form studies under `/work/hypoth`: all of them in English, one sampled study elsewhere | The matrix triples otherwise. Confirmed by Jason (D3) |
| A null chat source needs handling | Already plain text on the site | `SourcesRow` renders a source with no URL as text today. The rest of FR-067 and FR-068 is in the chat service (R12) |
| The 404 page is localized | It is English in five locales | `[locale]/not-found.tsx` renders English. Fixed here (R13) |

## Technical Context

**Language/Version**: TypeScript 5.8.2, React 19.0.0, Next.js 15.3.8 App Router, Node 24 in CI
**Primary Dependencies**: no runtime dependency added. `sharp` (already a dependency) for image
conversion at import time. One devDependency, `marked`, used only by the import script
**Storage**: files in the repo. Content modules under `src/content/work/`, catalogs under
`src/i18n/messages/`, media under `public/work/`. No database, no new service
**Testing**: per Principle III, no functional suites. `tsc`, Biome, `scripts/axe-check.mjs`,
Lighthouse CI, `scripts/check-ask-jason-bundle.mjs`, plus three new checks in CI
(`scripts/check-header.mjs`, `scripts/check-longform.mjs`, `scripts/check-work-registry.mjs`) and
one run by hand against the live hosts (`scripts/check-redirects.mjs`). Manual keyboard and VoiceOver, visual check
**Target Platform**: Vercel. Static pages plus the existing `/api/og`. Cloudflare redirect rules
for the three old domains
**Project Type**: Web (single Next.js app)
**Performance Goals**: Lighthouse 95+ in all four categories on `/work` and every page under
`/work/hypoth`, in English (Jason, 2026-12-14). axe covers every locale, with long-form studies
sampled outside English (decision D3). Full interactive studies keep their 90 performance band. Core
pages stay within one point of the baseline taken before the header changes
**Constraints**: CLS 0, including when Configure appears in the header. No new type size. Flat
surfaces. The 720px measure for prose, with tables scrolling inside their own wrapper on narrow
screens. No third-party script or embed. WCAG 2.1 AA in three color modes
**Scale/Scope**: 6 routes per locale today. Part A adds 9 (`/work`, the studio, Olllo and six
studies), so 15 per locale and 105 URLs, or 16 and 112 once Wren's page is released. Parts B to D
add up to 11 more (four Wren studies and the seven new employer studies in FR-031), for up to 27
per locale. About 17,500 words of moved prose, 42 figures, 24 campaign slides, 3 screenshots, one
video. Three old domains, six host forms, about 30 known addresses

No NEEDS CLARIFICATION items remain. Seven decisions made at planning were settled by Jason on
2026-12-13 and are listed under "Decisions confirmed".

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Checked against constitution v1.6.0, then in force. v2.0.0 was approved and applied on
2026-12-13. The feature did not pass v1.6.0 and was not meant to: the
spec calls for a MAJOR amendment. The draft is [amendment-draft.md](./amendment-draft.md). Task
T001 ratifies it, and nothing in part A merges before it.

| Rule | Status | Resolution |
|------|--------|------------|
| I. Accessibility, AA in every mode | Passes with work | Header links in a `nav` with `aria-current`. Tables are real tables with header cells. Video has captions and a transcript. Every figure has a short `alt` and a full description. Trail is a `nav` with an ordered list |
| II. Performance, 95+ | Passes with work | Figures are sized, lazy below the fold and served as AVIF or WebP. The video loads nothing until asked. No new client code on long-form pages beyond the chrome they already carry. `/work` and `/work/hypoth/**` take the full 95 band with SEO on |
| II. `/work/[slug]` exception | Needs rewording | The exception covers full interactive studies only. A released study asserts SEO, because it is indexable (contracts/gates.md) |
| III. No functional tests | Passes | The four new scripts are checks of the same kind as `axe-check.mjs`, not suites |
| IV. Single column, flat, four type sizes | Passes with one addition | Figures sit on a single-hairline plate with a fixed light ground, as a framed device. Image galleries on `/work` pages use a grid. Both are named in the amendment. No type size is added |
| IV. Configuration bar, "one floating Configure button" | Needs rewording | Configure becomes a header control. The docked-width reservation and the `data-bar` rules are unchanged, so nothing shifts |
| IV. Replica craft, scoped to `/work/[slug]` | Needs rewording | Scope widens to study and product pages under `/work`, so a brief can carry a demonstration and the Wren page can carry its preview in part D |
| V. Three pages only, no portfolio pages | **Fails by design** | Amendment: four listed pages, and `/work` is a public section |
| V. Founder work is linked directly | **Fails by design** | Amendment: hosted here, in the past tense |
| V. Coherence with sibling properties | **Fails by design** | Amendment: retired when the siblings close |
| V. Re-sanitize to a fictional brand before listing | **Fails by design** | Amendment: no logo or product mark, labelled as a recreation, company named in prose (spec FR-036) |
| V. Proprietary screens never published | Passes | Unchanged for employers. A new clause allows real screens of Jason's own products, with no other person's data |
| V. Ask Jason speaks only from public writing | Needs rewording | Amendment: public writing and the public record of his work |
| Stack: MDX for on-site authored content | Needs a note | Typed content modules are accepted beside MDX, as the two existing studies already are |
| Stack: no new runtime dependency or third-party script | Passes | `marked` is a devDependency used by one script. The video is served from the site |
| Workflow: gates per locale and color mode | Passes with a clause | Sampling for same-template long-form pages outside English, confirmed as D3 and written into the amendment |
| Workflow: external cleanup of hypoth.ai DNS | Needs rewording | Replaced by the redirect check |

**Post-design re-check** (after Phase 1): the design adds no violation beyond the rows above.
Every "fails by design" and "needs rewording" row has a clause in the amendment draft. Two
things the design had to respect and does: the docked bar's width reservation is untouched, and
the bundle check's page marker (`aria-label="jasongrant.me — …"` on the wordmark) is kept.

## How the spec's requirements are checked

| Requirements | Check |
|--------------|-------|
| FR-001 to FR-005, FR-047 to FR-056 (section, header, navigation) | `check-work-registry.mjs` (every released entry is in the index and the sitemap, index, studio and product entries are in the palette, and no unreleased one is linked anywhere). `check-header.mjs` (no overlap from 320px to 2560px, seven locales, bar shown and hidden). Manual keyboard and VoiceOver pass |
| FR-006 to FR-015 (moved pages) | `check-longform.mjs` (moved text equals the committed source except approved corrections, links rewritten, author block gone). Grep gate for present-tense product words and old domains. Visual check in three themes |
| FR-016 to FR-020, FR-027 (Wren) | Grep gate: no `form`, no waitlist or beta wording, no request to Wren hosts. The Wren entry stays `draft` until Jason confirms the testers were told |
| FR-021 to FR-026, FR-065, FR-066 (redirects) | `check-redirects.mjs`, run by hand against the real hosts before and after each switch. Not part of CI |
| FR-028 to FR-037 (employer studies) | Registry state per study. Review checklist in quickstart for each release: sources, recreation label, no logo, artifact re-review |
| FR-038 to FR-046 (approval and record) | Each release PR names the packet items it relies on. Site copy is compared with the record's public wording for the facts it states |
| FR-057, FR-058 (languages) | Type check (`satisfies Messages`). `translate.mjs --audit`. The screens note renders wherever an English-only image appears |
| FR-059, FR-060 (search, metadata) | Lighthouse SEO on released pages. Structured data validated by hand for one page of each kind |
| FR-061 to FR-063 (release, gates) | CI matrix from the registry. Baseline and after-run recorded in `baseline.md` and `verification.md` |
| FR-067, FR-068 (chat) | Site side by reading `SourcesRow`. The rest is checked in the chat service's own repository |

## Decisions confirmed

Made at planning and settled by Jason on 2026-12-13.

| # | Decision | Outcome |
|---|----------|---------|
| D1 | Where redirects live | **Cloudflare.** Redirect rules on the three zones, entered from files generated from the table in `redirects/`, and confirmed by a live check run by hand outside CI. The planning default, a second redirect-only hosting project, was declined |
| D2 | Long-form content format | Typed modules, imported once from the Markdown originals, which are committed as the import source |
| D3 | Gate coverage for long-form pages | Long-form studies under `/work/hypoth` are gated in full in English and by one sampled study in each other language. Every other page is gated in every language (contracts/gates.md) |
| D4 | Olllo video storage | In the repo if the compressed file is 20 MB or less. A larger file needs a separate decision |
| D5 | Image formats | AVIF beside WebP for `next/image` |
| D6 | Wren's working preview | Part D. Part A ships still screens, masked, and the pipeline diagram |
| D7 | Chat wording (packet E13) | Approved as proposed. The change is made in the chat service |

## Project Structure

### Documentation (this feature)

```text
specs/011-work-section/
├── plan.md               # this file
├── research.md           # R1 to R16
├── data-model.md         # registry, long-form content, redirect table
├── quickstart.md         # run, import, translate, verify
├── amendment-draft.md    # constitution v1.6.0 to v2.0.0
├── baseline.md           # Lighthouse medians before the header changes
├── verification.md       # results of the checks before each release
├── contracts/
│   ├── routes.md         # addresses, metadata, sitemap, structured data
│   ├── work-content.md   # long-form blocks, study top, figures, video
│   ├── header-nav.md     # header, Configure, palette, rail, footer, 404
│   ├── redirects.md      # the table, hop rule, order of switching
│   ├── gates.md          # URL lists, bands, new checks
│   └── chat-sources.md   # what the site and the chat service each owe
├── checklists/requirements.md
└── tasks.md              # from /speckit-tasks, not created here
```

### Source Code (repository root)

```text
src/
├── content/work/
│   ├── index.ts                      # the registry (data-model.md)
│   ├── types.ts                      # WorkEntry, Longform, blocks
│   ├── hypoth/studio.ts              # experiments, principles (structure only)
│   ├── hypoth/olllo/<slug>.ts        # six imported studies (structure, figures, links)
│   ├── hypoth/wren/<slug>.ts         # Wren studies, added in part D
│   └── <slug>.ts                     # one module per employer brief
├── content/studies/                  # unchanged model for full interactive studies
├── components/work/
│   ├── LongformPage.tsx              # renders a Longform
│   ├── blocks/{Figure,Table,Code,Quote,Video,Gallery}.tsx
│   ├── StudyTop.tsx                  # result, why, part, company and period
│   ├── Trail.tsx                     # links to parents
│   ├── WorkIndex.tsx                 # the /work page body
│   ├── StudioPage.tsx  ProductPage.tsx   # the studio, and the Olllo and Wren pages
│   ├── WorkChrome.tsx                # ChromeShell with sections and the trail
│   ├── figures/WrenPipeline.tsx      # how an episode was made
│   ├── wren/Preview.tsx              # part D
│   └── RecreationLabel.tsx
├── components/pages/
│   ├── WorkIndexPage.tsx  WorkTreePage.tsx   # shared by the three route trees
│   └── StudyRoute.tsx                # branches: full study or long-form brief
├── components/chrome/
│   ├── TopBar.tsx                    # adds NavLinks and the Configure slot
│   ├── NavLinks.tsx                  # client, marks the current section
│   └── ConfigureButton.tsx           # client, moved out of ConfigBar
├── app/(en)/work/(index)/{layout,page}.tsx
├── app/(en)/work/hypoth/[[...path]]/{layout,page}.tsx
├── app/[locale]/work/…  app/ko/work/…        # the same four files in each tree
├── i18n/messages/<locale>/work.ts                    # index, studio, Olllo, Wren
├── i18n/messages/<locale>/work-<product>-<slug>.ts   # one file per long-form study
├── i18n/messages/<locale>/work-<slug>.ts             # one file per employer brief
└── lib/{work.ts,workMetadata.ts,workJsonLd.tsx}

content-source/olllo/*.md             # the six originals, as the import source
content-source/olllo/corrections.json # approved corrections to the moved studies
content-source/wren/*.md              # approved Wren drafts, part D
public/work/hypoth/{olllo,wren}/…     # figures, slides, screenshots, video, captions
redirects/{map.mjs,build.mjs,cloudflare-bulk.csv,cloudflare-rules.md}   # the table, and what to enter at Cloudflare
scripts/{import-longform,check-longform,check-redirects,check-header,
         check-work-registry,gate-urls}.mjs
```

**Structure Decision**: one Next.js app, as today. New pages follow the existing pattern of thin
route files in three trees over shared page components. One optional catch-all route per tree
serves everything under `/work/hypoth`, with its static params read from the registry, so the
tree count costs twelve thin files and not thirty. Employer briefs reuse `/work/[slug]`. The
redirect table lives in the repository, and the rules themselves live at Cloudflare.

## Build order

Each step leaves the site releasable. Parts match FR-061.

1. **Amendment.** Ratify v2.0.0 (T001). Record the Lighthouse baseline before any header change.
2. **Registry and model.** `WorkEntry`, `Longform`, the registry with every new entry in `draft`
   and the two existing studies in `unlisted`, and `check-work-registry.mjs`.
3. **Import.** Commit the six originals, write `import-longform.mjs`, generate the six studies,
   convert the figures, and add `check-longform.mjs` with the approved corrections.
4. **Pages.** `/work`, the studio page, the Olllo page with its video and galleries, then the
   long-form renderer. New pages are held `unlisted` while they are built and checked. Wren's
   page is built and left in `draft`.
5. **Header and navigation.** Links, Configure, palette, rail, trail, footer line, 404. Add
   `check-header.mjs`.
6. **Existing copy.** The packet's E items and X items, popovers, structured data, social
   cards, the unlisted study's language dates and the deck's status line.
7. **Languages.** Translate, hand-edit each locale index, rebuild the Korean font subset,
   localize the 404, render the screens note.
8. **Gates.** Generate URL lists from the registry, correct the `/work` bands, run everything,
   record results.
9. **Part A release.** After the gates pass and Jason confirms the people who tested Wren have
   been told (FR-020), flip the index, the studio, Olllo and the six studies to `released`.
   Wren's page follows as soon as its copy is settled.
10. **Redirects.** Generate the Cloudflare list and rules from the table, and Jason enters them.
    Switch wrenpod.com and getolllo.com when their pages are live, then hypoth.ai once the moved
    pages are indexed. Run the live check before and after each switch.
11. **Part B.** Klaviyo studies, one release each, starting with internationalization.
12. **Part C.** Hi Marley studies. App Shell waits for the rollout and a first result.
13. **Part D.** Wren studies as Jason clears each draft, then the working preview.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Redirect rules held outside the repo, at Cloudflare | One-step redirects for trailing-slash addresses, old hosts that never serve this site, and no second hosting project | Rules in `next.config.mjs` take two hops for the addresses search engines hold. The table in `redirects/` stays the source of truth, and the live check confirms the rules match it |
| A second content model beside `CaseStudy` | Six long text studies with tables, code and 42 figures, plus briefs | `CaseStudy` has no table or code block, opens every link in a new tab, and keys depth by block id. Stretching it would touch the two shipped studies |
| An optional catch-all route under `/work/hypoth` | Five page shapes in three route trees | Fifteen page files and up to fifteen layouts that differ only in a lookup |
| A registry with three states | Unapproved content must not be reachable, and unlisted studies must stay reachable | A boolean `listed` cannot tell "not linked" from "not built" |
