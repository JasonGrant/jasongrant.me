# Proposed constitution amendment: 2.3.0 → 3.0.0

**Status**: waiting for Jason's approval. It is applied with `/speckit-constitution` before the
013 PR merges, never before approval (research R11).

**Why MAJOR**:
- It removes one of the listed pages that Principle V names, the Work index, and redefines what
  `/work` is.
- 2.0.0 was MAJOR for admitting that page, so removing it is the same size of change.

## Changes

### 1. Principle V, first paragraph

Current:

> Content structure: four listed pages, Home (`/`), Work (`/work`), Experience
> (`/experience`) and Writing (`/writing`), plus an optional `/colophon`. No
> `/about`, no `/contact`. `/work` is a public section: an index, and under it
> case studies and the record of founder work, all governed by the Work section
> rules below.

Proposed:

> Content structure: three listed pages, Home (`/`), Experience (`/experience`) and Writing
> (`/writing`), plus an optional `/colophon`. No `/about`, no `/contact`. Experience is the one
> page that walks through each role and its proof. `/work` is not a page: it sends visitors to
> Experience, and under it live one page per company (`/work/<company>`), that company's case
> studies (`/work/<company>/<slug>`) and the record of founder work (`/work/hypoth/…`), all
> governed by the Work section rules below.

The rest of the paragraph (the two deck exceptions, localized variants) is unchanged.

### 2. Principle V, Required, the Experience bullet

Current:

> A downloadable resume PDF remains the long-form artifact for recruiters;
> the Experience page is the public-facing chronological proof.

Proposed:

> A downloadable resume PDF remains the long-form artifact for recruiters; the Experience page
> is the public-facing chronological proof, and shows each role's top case studies with a link
> to all of them. Each kind of information has one owning page; others link to it rather than
> repeat it.

### 3. Principle V, Work section rules

Add after "pages under `/work` MAY nest up to three levels":

> A company page is released while its company has at least one released study, and is not
> built otherwise. An unlisted study MAY sit under a company page that is not built.

### 4. Workflow & Quality Gates

Current:

> Unlisted routes (e.g., `/work/[slug]` case studies)

Proposed:

> Unlisted routes (e.g., `/work/<company>/<slug>` case studies)

### 5. Principle V, Rationale

Current:

> The Work section is admitted because proof one click from home is the positioning:
> every entry opens with its result, and nothing unapproved is reachable.

Proposed:

> The Work section is admitted because proof one click from home is the positioning: Home
> features three studies directly, every entry opens with its result, and nothing unapproved is
> reachable. Experience and the Work section are one story told once, role by role, so no page
> repeats another.

### 6. Sync impact report (top of file)

- Version change: 2.3.0 → 3.0.0.
- Modified principle: V. Content Discipline (three listed pages; `/work` leads to Experience;
  company pages).
- Templates: no change.
- Follow-up: CLAUDE.md cites the constitution version.
