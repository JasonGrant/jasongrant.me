# Implementation Plan: Configuration bar and full-site localization

**Branch**: `010-configuration-bar` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/010-configuration-bar/spec.md`, plus the planning
packet of 2026-12-10, rebased onto the repo as it stands (constitution v1.5.0, feature 009
shipped in `private` mode) and the five clarify answers of 2026-12-11.

## Summary

Add a right-hand configuration bar to every listed page and study, a shared bottom bar with
closable tabs, and the whole site in seven languages. The bar is a client island over static
pages. Localization uses prefixed static routes, typed message catalogs and one `Intl`
formatter module, with no new runtime dependency. Two new color modes (Light, High contrast)
join the single dark theme the site ships today. The release has no flag: merging publishes
everything. The constitution needs a MINOR amendment, v1.5.0 to v1.6.0, before the PR merges.

What changed against the packet:

| Packet (10 December) | Now | Why |
|----------------------|-----|-----|
| Amendment v1.4.0 | v1.6.0 | v1.4.0 and v1.5.0 went to Ask Jason |
| One 15px chrome type size | 13px and 17px only | Clarify answer 5 |
| 009 "floating button" in a shared `#fabs` slot | 009's bottom-centre input rides above the bottom bar; its panel covers the bar | 009 as shipped; clarify answers 2 and 3 |
| Ask Jason row hidden "if 009 slips" | Row follows `useAskArmed()` | 009 is live in `private` mode; clarify answer 1 |
| Tab feet drawn with `radial-gradient` | Inline SVG corner pieces | Avoids asking for a gradient exception |
| Info popovers link to unlisted studies | Unlisted studies are named, not linked | Principle V: unlisted routes are not linked from navigation (research R14) |
| "Three themes" assumed to exist | Light and High contrast are new work | `tokens.css` holds one dark set; `globals.css` pins `color-scheme: dark` |
| Flag not discussed | No flag | Clarify answer 4, FR-032 |

## Technical Context

**Language/Version**: TypeScript 5.8.2, React 19.0.0, Next.js 15.3.8 App Router, Node 24 in CI
**Primary Dependencies**: none added. `Intl` (built in); `next/font/google` for Noto KR
**Storage**: `localStorage` for theme, Ask Jason off and bar hidden; `sessionStorage` for the last
simulation and the release-gate status; the URL for locale; nothing server-side
**Testing**: Per Principle III, no functional suites. `tsc`, Biome, `scripts/axe-check.mjs`
(Playwright + axe), Lighthouse CI, `scripts/check-ask-jason-bundle.mjs`, manual keyboard and
VoiceOver, visual check
**Target Platform**: Vercel. Static pages plus the existing `/api/og`
**Project Type**: Web (single Next.js app)
**Performance Goals**: Lighthouse 95+ on every page in every locale (studies per their
exception); homepage cold load under 1s with the bar present; core-page scores within one point
of the pre-feature run
**Constraints**: CLS 0; no shadows, gradients or backdrop blur in the new chrome; the four
existing type sizes only (`--fs-hero`, `--fs-h2`, `--fs-body` 17px, `--fs-meta` 13px), with
chrome on 13px and 17px; WCAG 2.1 AA in three color modes; the page column keeps its 720px
measure
**Scale/Scope**: 6 routes today (4 listed pages, 2 unlisted studies) x 7 locales = 42 URLs, of
which 36 are new and 24 of those are indexed (the 12 localized study URLs stay `noindex`, as
their English originals are). 7 controls. About 270 chrome message keys plus all page and study
copy. `/deck` and `/work/spike` are out of scope.

No NEEDS CLARIFICATION items remain. Four decisions made at planning are listed under
"Decisions confirmed" below.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Checked against constitution v1.5.0.

| Rule | Status | Resolution |
|------|--------|------------|
| I. WCAG 2.1 AA in every shipped color mode | Pass with work | Two new modes ship. Each token pair is contrast-checked before use; axe runs per mode and locale. |
| I. Keyboard, names, reduced motion | Pass | Tabs pattern, `role="switch"`, native radio groups, focus return, all chrome motion instant under reduced motion. |
| II. Lighthouse 95+, CLS 0 | Pass with work | Pages stay static; depth is not persisted; theme is set before paint; Korean fonts use `display: "optional"`; the bar reserves its width in CSS, not after hydration (research R13). |
| II. Fonts self-hosted | Pass | Noto KR through `next/font`, loaded on `/ko` only. |
| III. No functional test suites | Pass | Verification only. |
| IV. Single column, no sidebars | **Violation** | Amendment: named exception "Configuration bar" as site chrome. |
| IV. Max four type sizes | Pass | Chrome uses 13px and 17px. No fifth size. |
| IV. Color modes: dual or single | **Violation** | The rule names two modes. Amendment: a high-contrast mode MAY ship beside light and dark. |
| IV. Theme toggle 150 to 200ms | Pass | 180ms color cross-fade. |
| IV. No gradients, shadows | Pass | Prototype shadows and blur removed (FR-028). Tab feet are SVG, not gradients. Color-vision simulation uses SVG color-matrix filters on the page, which are not a painted gradient or shadow. |
| IV. No grid layouts on the homepage | **Violation (narrow)** | The Language table and Gates panel are grids inside chrome that appears on the homepage. Covered by the bar exception. |
| IV. Motion only by exception | **Violation** | Dial, sliding tab shape, panel height and depth reveal are new motion. All are started by the visitor. Covered by the bar exception. |
| IV. Ask Jason widget exception (d), (e) | Pass with work | 009's surfaces keep their own rules. This feature only moves the input up by the bottom bar's height and recentres it; see `contracts/ask-jason-toggle.md`. |
| V. Three pages only | **Violation** | Amendment: localized variants of permitted routes are the same pages. |
| V. Unlisted studies not linked from navigation | Pass after change | Popovers name unlisted studies without linking them (research R14). |
| V. Visual coherence with sibling properties | Pass | Same families and restraint. The light mode is new; the siblings are dark only and are closing. |
| Stack: runtime dependencies, third-party scripts | Pass | None added. The Gates tab makes one `fetch` to the GitHub API on the visitor's action; it loads no script (research R9). |
| Gates 3, 4, 7: "every changed page in every shipped color mode" | Pass with work | Matrix grows to 42 URLs and three modes; CI is sharded by locale. |
| Gate note: Ask Jason bundle check | Pass with work | The row renders only when armed, as the command-palette item does today. The bundle check gains the row's data attribute as a marker. |

Five violations, all carried by one amendment. Draft text: [amendment-draft.md](./amendment-draft.md).
The amendment is task one; nothing merges before it.

**Post-design re-check (after Phase 1)**: no new violations. The design removed two the packet
carried (the fifth type size and the gradient-drawn tab feet) and found one it had missed (links
to unlisted studies).

## How the spec's requirements are checked

The spec describes behavior and keeps tool names out (checklist, 2026-12-11). This table is where
each requirement meets the tooling.

| Spec wording | Tool or technique | Where |
|--------------|-------------------|-------|
| Right language declared; equivalents in all seven languages (User Story 2, FR-018) | `<html lang>`, `hreflang` alternates with `x-default`, canonical, `noindex` robots meta, sitemap entries | research R1, R11; contracts/routes-i18n.md |
| A missing string fails the build (FR-014, SC-003) | Typed catalogs, `satisfies Messages`, `tsc` | research R2 |
| One shared formatter; word counts by language rules (FR-011, FR-015) | `Intl` APIs, `Intl.Segmenter` | research R3 |
| Korean typefaces, whole-word breaks, no faked italic, no movement (FR-017) | Noto Serif KR and Noto Sans KR through `next/font`, `display: "optional"`, `word-break: keep-all` | research R4 |
| System preferences, saved choice, applied before first paint (FR-012) | `prefers-color-scheme`, `prefers-contrast: more`, a blocking inline script, `localStorage` | research R5 |
| Contrast ratios (FR-013) | WCAG 2.1 AA, checked per token pair | tasks T022 |
| Accessible tabs pattern (FR-006) | ARIA `tablist`, `tab`, `tabpanel` | contracts/bottom-bar.md |
| Component names, files and props in the page (FR-022) | `data-c`, `data-file`, `data-props`; computed styles mapped to `tokens.css` names | research R7; tasks T048, T051 |
| Quality scores, accessibility scan, layout shift (SC-001, SC-002, FR-024 to FR-026) | Lighthouse CI, axe through Playwright, the layout-shift observer; GitHub Actions status | research R9, R12; contracts/gates.md |
| Main content visible in under one second (SC-004) | Largest Contentful Paint in the Lighthouse desktop run, under 1.0s | tasks T062 |
| Automated and manual gates before merge (FR-032) | CI on a production build at `localhost:3000`; Vercel preview of the same commit with `NEXT_PUBLIC_ASK_JASON=on` and the stand-in API | quickstart.md |
| The widget's availability and switch (FR-027, FR-030) | `useAskArmed()`, `useAskJasonEnabled()` | contracts/ask-jason-toggle.md |

## Decisions confirmed

These were not in the spec or the clarify session. Jason confirmed all four on 2026-12-11.

1. **Unlisted studies in the info popovers** are named with an "unlisted" badge and no link
   (research R14). The alternative is to publicize a study, which Principle V treats as its own
   recorded decision and which needs the fictional-brand pass first.
2. **Ask Jason on translated pages**: the widget's own labels are translated; answers come from
   the chat API in whatever language it replies in, and a line under the header says answers are
   written in English (research R15). The chat API is not changed by this feature.
3. **Social images** (`/api/og`) stay in English for every locale in this release; titles and
   descriptions in the page metadata are translated (research R16).
4. **Depth 1 on the home page** needs one result line per role. Until the content strategy's
   rewrites are approved, it uses the first sentence of each role's current public description
   (research R6).

## Project Structure

### Documentation (this feature)

```text
specs/010-configuration-bar/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── amendment-draft.md
├── checklists/requirements.md
├── contracts/
│   ├── routes-i18n.md
│   ├── config-bar.md
│   ├── bottom-bar.md
│   ├── gates.md
│   └── ask-jason-toggle.md
└── tasks.md                     # /speckit-tasks, not created here
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── (en)/                    # English, URLs unchanged
│   │   ├── layout.tsx           # root layout, <html lang="en"> (today's app/layout.tsx)
│   │   ├── not-found.tsx
│   │   ├── (main)/…             # pages become thin wrappers over shared page components
│   │   ├── work/[slug]/…
│   │   ├── work/spike/…         # unchanged, no bar
│   │   └── deck/…               # unchanged, no bar
│   ├── [locale]/                # fr de es pt it ko; generateStaticParams, dynamicParams = false
│   │   ├── layout.tsx           # root layout, lang from params; Noto KR for ko only
│   │   ├── not-found.tsx        # styled 404 text (shown client-side; see R1, option A)
│   │   ├── (main)/…             # same page components as English
│   │   └── work/[slug]/…
│   ├── api/og/…                 # unchanged
│   ├── robots.ts                # unchanged
│   └── sitemap.ts               # + localized entries and alternates for listed pages
├── components/
│   ├── shell/
│   │   ├── RootShell.tsx        # shared by both root layouts: fonts, pre-paint script, body
│   │   └── ChromeShell.tsx      # shared by (main) and work layouts: rail, top bar, footer,
│   │                            #   palette, AskJasonMount, ConfigBar, BottomBar
│   ├── pages/                   # HomePage, ExperiencePage, WritingPage, ColophonPage,
│   │                            #   StudyRoute: take a locale, used by both route trees
│   ├── config/
│   │   ├── ConfigProvider.tsx   # state, persistence, layout variables on <html>
│   │   ├── ConfigBar.tsx        # rows, dial, switches, theme group
│   │   ├── InfoPopover.tsx
│   │   ├── BottomBar.tsx        # tabs, sliding shape, minimize, height easing
│   │   ├── panels/              # LanguagePanel, AccessibilityPanel, InspectPanel, GatesPanel
│   │   ├── overlay/Overlay.tsx  # shared by Inspect, keyboard and screen-reader modes
│   │   ├── simulations/         # color vision, zoom, contrast, keyboard, screen reader
│   │   ├── gates/               # six live checks, release status fetch
│   │   ├── inspectable.ts       # data-c / data-file / data-props helper
│   │   └── Depth.tsx            # <Depth level={2}> wrapper used by page content
│   ├── ask/Bar.module.css       # + reads --dock-h and --bar-w (the only 009 file touched,
│   │                            #   with globals.css `.ask-reserve`)
│   └── chrome/
│       ├── LeftRail.tsx         # hides 1100 to 1279px while the bar is docked
│       └── CommandPalette.tsx   # + switch and theme commands (FR-029)
├── i18n/
│   ├── locales.ts               # codes, native names, prefixes, fonts, noindex
│   ├── format.ts                # the one Intl formatter module
│   ├── messages/en.ts           # source of truth, exports type Messages
│   ├── messages/{fr,de,es,pt,it,ko}.ts
│   └── t.ts                     # server and client lookup
├── content/…                    # prose moves into i18n/messages; structure and links stay
├── lib/askArmed.ts              # unchanged; the Ask Jason row reads it
└── styles/
    ├── tokens.css               # + [data-site-theme="light"] and ="contrast" token sets
    └── globals.css              # color-scheme per theme; --dock-h, --bar-w defaults
scripts/
├── axe-check.mjs                # + locales x themes x bar states, sharded
├── check-ask-jason-bundle.mjs   # + the row's marker
└── translate.mjs                # dev-time: regenerates catalogs from en.ts
lighthouserc.{mobile,desktop}.json   # + localized URLs, selected by locale shard
.github/workflows/quality.yml        # matrix by locale for Lighthouse and axe
```

**Structure Decision**: One Next.js app. `src/app/layout.tsx` moves to `src/app/(en)/layout.tsx`
and a second root layout at `src/app/[locale]/layout.tsx` sets `lang` per locale. Both route
trees render the same page components from `src/components/pages/`. The existing
`src/components/work/localeFormat.ts` stays as the internationalization study's fixed demo
sample; it is not the site formatter.

## Build order

One release, built in an order that keeps every step checkable:

1. **Amendment v1.6.0** committed, with its Sync Impact Report.
2. **Route spike** (research R1): two root layouts, one translated page, deck still working.
   Built (T002). Known trade-off, accepted 2026-12-11: 404 pages are Next's client-rendered error
   shell, with no `lang` and no server HTML (R1, option A). Stop and rethink if route resolution
   does not behave on a Vercel preview.
3. **Catalogs and formatter**: move English copy into `en.ts`, add `format.ts`, replace every
   hand-formatted value. English output must not change.
4. **Themes**: light and high-contrast token sets, pre-paint script, per-mode axe.
5. **Bar shell and bottom bar**: provider, rows, popovers, tabs, layout variables, Ask Jason
   coexistence.
6. **Controls**: Depth, Language, Accessibility, Inspect, Gates, in that order.
7. **Translations** generated and committed for six locales; Korean fonts.
8. **Gates**: CI matrix, bundle check, manual passes on the preview in seven locales (FR-032).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Sidebar on content pages | The bar is the feature: each control is a skill shown working | The command palette hides the controls; a visitor has to see them |
| Third color mode | The Accessibility simulator's "more contrast" needs a real mode to switch to, and Theme offers it directly | A simulated filter would fake the thing the control claims to show |
| Grids inside chrome on the homepage | The Language table compares seven locales across nine formats | A list cannot be scanned across both axes |
| Visitor-started motion in chrome | Dial, tabs and height changes need continuity to read as one surface | Instant changes make the bottom bar jump under the Ask Jason input that rides on it |
| Seven locales on every route | Full-site localization is the demonstration | A stored language preference on one URL hides the pages from search and sharing |
| Two root layouts | `<html lang>` must be correct in static HTML for each locale | One root layout cannot know the locale without making pages dynamic |
