# Research: Information Architecture (013)

Decisions taken while planning, each with the reason and what else was considered. Codes (R1…)
are cited from the plan, data model and contracts.

## R1. Where studies render: one dynamic route for briefs, static folders for full studies

**Decision**
- Replace `work/[slug]` with two dynamic routes in each of the three route trees (`(en)`,
  `[locale]`, `ko`):
  - `work/[company]/page.tsx`: the company page;
  - `work/[company]/[slug]/page.tsx`: every brief.
- The two full studies keep a static route each, moved to `work/klaviyo/internationalization/`
  and `work/hi-marley/app-shell/`.
- `work/hypoth/[[...path]]` stays as it is: a static segment wins over `[company]`.
- `work/spike` (the unlisted, English-only replica-kit reference) stays where it is.

**Rationale**
- Feature 011 gave the full studies their own routes on purpose. A route loads the styles of
  everything it can show, so sharing one route cost every short study a round trip before it
  could paint. The same reason holds one level deeper.
- `[company]` and `[company]/[slug]` read the registry, so a new company or brief needs no new
  folder (FR-019).

**Verified 2026-12-17 (T001)**: in a production build of the English tree, `/work/hi-marley` and
`/work/klaviyo` rendered `[company]`, and `/work/hi-marley/app-shell` rendered the full study,
with the static folder beside the dynamic segment. R1 stands; the fallback isn't needed.

**What was checked (T-spike)**
- `/work/hi-marley` must still resolve to `[company]` once the static folder
  `work/hi-marley/app-shell/` exists beside it.
- Next.js matches against whole page routes, so it should. Confirm it in a build in all three
  trees before moving anything else. The fallback is to render full studies through
  `[company]/[slug]` with a dynamic import per study, and re-measure.

**Alternatives considered**
- One catch-all `work/[...path]` for everything: rejected. It loses the per-route style split
  and makes the Hypoth tree a special case inside it.
- Static folders per company (`work/hi-marley/[slug]`): rejected. Every new company would need a
  folder in three trees.

## R2. `/work` itself: a permanent redirect to Experience

**Decision**
- `/work` and `/{locale}/work` answer `308` to `/experience` and `/{locale}/experience`, from
  `redirects()` in `next.config.mjs`.
- The `work/(index)` route folders are deleted in all three trees, and so is the registry's
  `work` index entry.

**Rationale**
- FR-006: someone who trims a study address back to `/work` lands on the page that now holds
  the companies.
- The rule for old flat study addresses (FR-008, no redirects) doesn't apply here. `/work` is
  the parent of every study address, so it has to answer with something useful.
- Doing it in config keeps it out of the middleware, which only runs on `/deck`.

**Alternatives considered**
- Return 404 at `/work`: rejected, because a parent address that 404s reads as broken.
- Render Experience at `/work` too: rejected, because it would publish two addresses for one page.

## R3. The registry: companies become entries, studies become their children

**Decision**
- Add one entry per employer: `kind: "company"`, path `/work/<company>`.
- Each employer study gets `parent: <company>` and the path `/work/<company>/<slug>`.
- The Hypoth studio entry (`kind: "studio"`) already plays this part and keeps it.
- Three fields are added to study entries:
  - `rank`: order within the company;
  - `featured`: order on Home, 1–3;
  - `themes`: one to three theme ids.
- The existing parent rule (a child's path starts with its parent's path) already enforces the
  address shape.
- A new rule ties a company's state to its children: released if and only if at least one child
  is released, otherwise draft (not built), as spec edge cases require.
- The existing rule that a draft parent can't have built children is relaxed for company parents
  only. That lets an unlisted study sit under a company with nothing released. Its trail skips
  the unbuilt step, because `Trail` already shows built parents only.

**Rationale**
- The registry already drives:
  - the sitemap, the palette, the trail and the metadata;
  - the gate lists and the registry check.
- Making companies entries brings all of that to company pages for free (FR-019).
- Keeping state explicit but checked (rather than derived at run time) matches how 011 treats
  every other entry: the release is one visible word in a diff.

**Alternatives considered**
- Derive company pages from `group` with no entry: rejected. The trail, palette, metadata and
  gates all key off entries, and each would need a special case.

## R4. Experience: role cards replace the title list

**Decision**
- `RoleStudies` (titles, one to a line, shared by Home and Experience) is replaced on Experience
  by `RoleTopStudies`.
- `RoleTopStudies` shows up to three cards by rank, each with:
  - the title;
  - the one-sentence result (`EntryText.result`);
  - the dates.
- It ends with "All N <company> case studies" when a company has more than three.
- Ties and unranked studies fall back to newest first.
- For Hypoth, the cards are its two products, Wren and Olllo, which replace the "Current
  experiments" line. The link reads "All 6 Hypoth case studies" and goes to `/work/hypoth`.
- The card is the same one the company page uses: `StudyCard`, extracted from today's
  `WorkIndex` item.

**Rationale**
- Spec FR-004 and FR-015.
- One card component for Experience, the company page and the end of a study keeps the three
  identical and gated once.

## R5. Home: three featured studies replace the company shelf

**Decision**
- `WorkShelf` (every role, scope paragraph and study list) is replaced by `FeaturedWork`: up to
  three compact cards ordered by `featured`, each with title, result and company.
- The hero's company names, which link to `#hi-marley` and so on on Home, link to
  `/experience#<company>` instead.
- The left rail's "Work" item becomes "Selected work", pointing at the new section.

**Rationale**
- Spec FR-003 and FR-014.
- The hero anchors would otherwise point at sections that no longer exist.

## R6. Navigation, palette and trail

**Decision**
- `NavLinks` drops the Work item, leaving Experience and Writing. The `chrome.nav.work` string is
  removed from every catalog.
- The palette lists:
  - company pages, the studio and products, as today;
  - every released study, grouped under its company (FR-021).
- The trail starts with a fixed first step, Experience, then the entry's parents from the
  registry: Experience › Hi Marley › study (FR-013).

**Rationale**: with no index entry, the trail needs a root that isn't in the registry, and
Experience is the page `/work` now leads to.

## R7. Old flat addresses

**Decision**
- Nothing is added. `/work/call-voicemail-cards` reaches `[company]` with an unknown company,
  which calls `notFound()`.
- No redirect is written, as decided by Jason on 2026-12-16.
- `dynamicParams` stays on, as in 011: with it off, a miss skips `not-found.tsx` under two root
  layouts.

## R8. Checks

**Decision**
- `check-work-registry.mjs` changes as follows:
  - A released study must be linked from its company page.
  - A released company page must be linked from `/experience`.
  - It still fails on any link into `/work/…` that nothing answers.
  - It fails on any internal link to `/work` itself, which now redirects (FR-010).
- `gate-urls.mjs` needs no structural change: it reads the registry. The deleted index simply
  drops out, and company pages join at the 95 band.
- A new `scripts/check-duplication.mjs` (SC-001):
  - extracts the visible paragraphs of `/`, `/experience` and every company page in each locale
    from the build;
  - fails on any paragraph of 20 words or more that appears on two of them.
  - It runs in CI beside the registry check.

**Rationale**: the constitution has no functional tests (Principle III). Build-output checks are
how 011 and 012 enforce structure, and this follows them.

## R9. Themes

**Decision**
- `THEMES` in `src/content/work/index.ts` holds a fixed list of eleven theme ids, each with an English
  label for authors.
- The registry assertion requires one to three known themes on every `brief`, `full` and
  `longform` entry. Nothing renders them (FR-020).
- The labels aren't in the message catalog, because no visitor sees them.

**Rationale**: tagging the eleven existing studies now costs minutes, and keeps theme browsing
a later UI change only.

## R10. Copy changes and their approval

**Decision**
- The copy this feature changes is limited to:
  - Experience: removing results bullets that a released study already states;
  - Home: the featured section heading;
  - the new labels "All N … case studies" and "More from …";
  - the company page lede.
- Every wording, with its basis, goes to Jason in a private packet,
  `~/Repos/cortex/docs/site-013-approval-packet.md`, before release.
- English lands first. `scripts/translate.mjs` regenerates the six other catalogs, and
  `check-translations.mjs` confirms them.

**Rationale**: approvals live outside the public repo (constitution, Principle V). The packet
pattern is 011's.

## R11. Constitution amendment

**Decision**
- Principle V moves from four listed pages to three (Home, Experience, Writing).
- `/work` is redefined: it is no longer "an index" but the address space for company pages,
  case studies and founder work, and it leads to Experience.
- The Workflow & Quality Gates example `/work/[slug]` becomes `/work/<company>/<slug>`.
- Proposed version: **3.0.0 (MAJOR)**, because it removes a listed page. That mirrors 2.0.0,
  which was MAJOR for admitting one.
- The text is in [constitution-amendment.md](./constitution-amendment.md). Jason approved it on
  2026-12-17 and it was applied the same day, on top of 2.4.0.

**Alternatives considered**: MINOR (2.4.0), on the reading that no principle is removed.
Rejected because the page list is the load-bearing part of Principle V, and its rationale says so.
