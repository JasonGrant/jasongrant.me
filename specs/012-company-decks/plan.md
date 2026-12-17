# Implementation Plan: Company decks behind a passphrase

**Branch**: `012-company-decks` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/012-company-decks/spec.md`

## Summary

Every job-application deck gets a door on jasongrant.me at `/deck/<company>`. The passphrase
printed on the CV opens that role's deck at `/deck/<company>/<role>/<slide>`, which plays on
008's 16:9 stage with a thin bar back to the site.

**Where decks come from.** Decks are written in Claude as slide artifacts. A publish script:
1. sanitizes them;
2. points their fonts at the site's own;
3. turns their films into players that start muted with captions (amended 2026-12-16: they were
   click-to-play);
4. uploads them to a **private Vercel Blob store**;
5. flips one registry file.

No deploy is needed and nothing goes in the public repo.

**How requests are served.**
- A middleware routes non-008 `/deck` paths to an internal route tree.
- Pages and a media handler check a signed, deck-scoped cookie against the registry on every
  request.

**Measuring.** Anonymous Vercel Analytics custom events, sent from the browser and from the
unlock handler, with at most two values each. They're recorded once the project moves to the Pro
team.

**Testing.** CI uses a fictional `example` company read from a fixture store.

## Technical Context

**Language/Version**: TypeScript 5.8 (strict), on Node 24 (Vercel) and Node 24 in CI. Scripts are
`.mjs`, importing shared `.ts` modules by type stripping.

**Primary Dependencies**:
- Already present: Next.js 15.3 (App Router), React 19, `@vercel/analytics` 1.6.
- New devDependencies, used only by the publish script:
  - `@vercel/blob`, for uploads;
  - `sanitize-html`, for the allowlist sanitizer.
- No new runtime dependency.

**Storage**:
- A private Vercel Blob store (registry, manifests, slides and media), read with `fetch` and the
  store token.
- A fixture store under `src/content/decks-example/` for development and CI.
- The history copy in Cortex, `~/Repos/cortex/decks/`.

**Testing**: none (constitution Principle III). Checking is done by:
- the gates in contracts/gates.md;
- two new check scripts, `check-deck-leaks.mjs` and `check-decks.mjs`;
- manual keyboard, VoiceOver, visual and Safari checks.

**Target Platform**: Vercel. Deck pages are rendered on request on the Node runtime. A
middleware runs on `/deck/*` only.

**Project Type**: web application (the existing single Next.js app).

**Performance Goals**:
- The door at 95+ on both Lighthouse profiles.
- Slides in the 008 band on desktop.
- CLS 0.
- The first slide shown within 1 second of a correct passphrase (SC-001).

**Constraints**:
- No deck content, company, role, tagline, passphrase or hash in the repo or in a client bundle
  served to a visitor without an unlock.
- No third-party script or font.
- No consent banner.
- Two values per analytics event.

**Scale/Scope**: tens of readers a month, a handful of live decks, about 15 slides and about
15 MB of media per deck.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Checked against constitution v2.1.0. The feature needs a MINOR amendment, v2.2.0. The draft is
[amendment-draft.md](./amendment-draft.md). Jason approved it on 2026-12-15 and T001 applied it;
the constitution is now v2.2.0, and every "fails by design" and "needs rewording" row below is
covered by it.

**v2.3.0 (approved by Jason, 2026-12-16).** Jason chose to load films ahead of the
passphrase. The passphrase door gains "Films ahead of the door": a live deck's films and GIFs may
be served without an unlock and kept at Vercel's edge, and retiring must clear them there.
Slides, titles and pictures stay behind the unlock.

**v2.4.0 (drafted 2026-12-16, awaiting Jason's approval).** Films start by themselves, muted
with captions, under one deck-wide sound setting (spec FR-014–FR-014l). That needs (g) in the
presentation-stage exception of Principle IV, since (c) says nothing animates on load or on
scroll. Bounded: muted until a click, captions while muted, visible pause, sound and captions
buttons, stopped when the slide is left, and a click to start under reduced motion.

| Rule | Status | Resolution |
|------|--------|------------|
| I. Accessibility, AA | Passes with work | The door has a labelled field, a hint and an alert. The bar is a named `nav`. Slides have `aria-roledescription` and labels. Hidden slides are out of the accessibility tree. Films are named; their pause, sound and captions buttons have names and pressed states, and films start muted with captions, never with sound (v2.4.0). The fixture is scanned unlocked, in stage and stack modes (contracts/gates.md). |
| II. 95+ on every page | Needs rewording | The door takes the full band with SEO off. Slides take 008's desktop band, measured on the fixture. Both are written into the amendment. |
| III. No functional tests | Passes | Two check scripts, of the same kind as `axe-check.mjs` |
| IV. Single column, flat, one stage exception | Needs rewording | The presentation-stage exception widens to company decks, plus the bar and the phone stack. Slides render as authored, inside the stage only. |
| V. Page limit; the one-deck exception | **Fails by design** | New named exception, *Company decks* |
| V. Unlisted rules (no sitemap, `noindex`, not in `robots.txt`) | Passes | Same as 008 (contracts/routes.md) |
| V. Content rules for unlisted studies | Passes | Applied by reference, and checked by Jason before each publish |
| Stack: content in MDX or typed modules | Needs a note | Company decks are the one kind of content kept outside the repo |
| Stack: no new runtime dependency or third-party script | Passes | Runtime reads use `fetch`. The two new packages are devDependencies for one script. No font is fetched from Google: slide font families are rewritten to the site's own. |
| Stack: analytics limited to Vercel | Passes | Vercel Analytics custom events. The plan move is Jason's (spec Assumptions). |
| Workflow: gates on every changed page | Passes with a clause | Run on the fictional company, unlocked through its door, plus the leak check |
| Privacy: no personal data in URLs | Passes | `via` is an enum of channels. Cookies hold no identity. Events hold no typed text. |

**Post-design re-check** (after Phase 1): the design adds no violation beyond the rows above.

- **Three design points check this:**
  - The repo's only publish-format content is the fixture, which the leak check enforces.
  - 008's route files are untouched, because the middleware passes its paths through.
  - The owner flag's secret path never becomes a page view, because it returns a redirect with
    no HTML.
- **One wording fix in the spec.** SC-007 now says the door is gated like an unlisted page (95+
  on three categories, with SEO off), not like a listed page. It's `noindex`, so the SEO
  category can't pass.

## How the spec's requirements are checked

| Requirements | Checked by |
|---|---|
| FR-001–009 (door, passphrase, throttle, no-JS) | axe script unlock flow; `check-decks.mjs` normalization table; manual: JavaScript off, 11 wrong tries |
| FR-010–018 (viewer, keys, films, chrome, fonts, phones) | axe at 1440 and 375 wide; Lighthouse; manual keyboard, VoiceOver and Safari film; visual comparison against the artifact (SC-003) |
| FR-019–020 (back to site) | manual: link targets carry the UTM tags; Vercel page views by `utmCampaign` |
| FR-021–025 (privacy) | `check-deck-leaks.mjs`; manual: fetch slide and media addresses without a cookie (expect redirect or 404); search the door's HTML and JavaScript for fixture slide text |
| FR-026–032 (publishing) | the publish script's own check (exit 0); publishing the fixture under a temporary company in production |
| FR-033–038 (measuring) | after the Pro move: walk the temporary deck and confirm each event in Vercel; repeat with the owner flag set |
| FR-039–041 (retiring) | fixture `ops-lead` and `example-closed` in axe; `retire` command's own check |
| FR-042–043 (008) | 008's existing gate URLs unchanged and passing; publish refuses reserved slugs |

## Project Structure

### Documentation (this feature)

```text
specs/012-company-decks/
├── spec.md
├── plan.md              # this file
├── research.md          # R1–R14
├── data-model.md        # store layout, registry, manifest, cookies, states
├── quickstart.md        # setup, local dev, publishing, retiring, reading numbers
├── amendment-draft.md   # constitution v2.2.0
├── contracts/
│   ├── routes.md        # addresses, door markup, shell, 008 coexistence
│   ├── events.md        # analytics events and values
│   ├── publish.md       # deck:publish commands and exit codes
│   └── gates.md         # CI and manual gates on the fixture
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── middleware.ts                              # NEW: /deck rewrite, /company-deck direct 404 (R1)
├── app/(en)/company-deck/
│   ├── layout.tsx                             # NEW: noindex metadata; no site chrome (like 008's deck layout)
│   ├── [company]/
│   │   ├── page.tsx                           # NEW: the door (neutral, live, retired, choice)
│   │   ├── unlock/route.ts                    # NEW: POST; scrypt check, cookies, server events, 303/401/429
│   │   └── [role]/
│   │       ├── layout.tsx                     # NEW: checks the unlock, loads manifest and slides, mounts the shell
│   │       ├── page.tsx                       # NEW: 303 to first slide
│   │       ├── [slide]/page.tsx               # NEW: names the current slide; 404 slide; 410 retired
│   │       └── media/[file]/route.ts          # NEW: unlock check, Range-forwarding stream (R7)
│   └── owner/[secret]/{route.ts,off/route.ts} # NEW: owner flag (R12)
├── components/company-deck/
│   ├── Door.tsx, Door.module.css              # NEW: server-rendered form; tiny client module for the door event
│   ├── DeckShell.tsx, DeckShell.module.css    # NEW: reuses 008's Stage and useDeckKeyboard; stage and stack modes
│   ├── DeckBar.tsx, DeckBar.module.css        # NEW: home link, previous, count, next, full screen
│   ├── films.ts                               # NEW: film players, deck-wide sound and captions (R10)
│   ├── deckEvents.ts                          # NEW: slide, complete, film, time, exit tracking (contracts/events.md)
│   ├── Retired.tsx                            # NEW: retired notice
│   └── slide-base.css                         # NEW: the artifact's canvas defaults, scoped (R8)
├── components/shell/
│   ├── RootShell.tsx                          # CHANGED: <Analytics> becomes <SiteAnalytics>
│   └── SiteAnalytics.tsx                      # NEW: beforeSend drops everything while jg_owner=1
├── lib/decks/
│   ├── types.ts                               # NEW: Registry, Deck, Manifest + asserts
│   ├── store.ts                               # NEW: blob (fetch + token, revalidate 60) and fixture adapters
│   ├── passphrase.ts                          # NEW: normalize, scrypt hash and verify (shared with the script)
│   ├── cookies.ts                             # NEW: sign and verify unlock and attempts cookies
│   ├── access.ts                              # NEW: resolve the visitor's unlocks against the registry
│   └── links.ts                               # NEW: UTM tagging for site links in slides
└── content/decks-example/                     # NEW: fictional fixture (data-model §6)

scripts/
├── deck-publish.mjs                           # NEW: publish, retire, restore, list (contracts/publish.md)
├── lib/deck-convert.mjs                       # NEW: sanitize, rewrite media, fonts, films and CSS (R8)
├── check-deck-leaks.mjs                       # NEW: FR-023
├── check-decks.mjs                            # NEW: normalization, cookies, fixture validation
├── axe-check.mjs                              # CHANGED: unlock and scan the fixture
└── gate-urls.mjs                              # CHANGED: door and slide URLs; signed cookie header

.github/workflows/quality.yml                  # CHANGED: DECK_* env on builds; leak and deck checks
.specify/memory/constitution.md                # CHANGED by T001: v2.2.0
package.json                                   # CHANGED: deck:publish script; two devDependencies
```

**Structure Decision**: one app, as in every earlier feature.
- Company decks live in their own route tree (`company-deck`) and component folder, so 008's
  `src/app/(en)/deck` and `src/components/deck` stay untouched apart from imports.
- The shell imports 008's `Stage` and `useDeckKeyboard` rather than copying them.

## Build order

1. **Amendment.** T001 applies v2.2.0 after Jason approves the draft. Jason's Pro transfer and
   Blob store setup (quickstart §1) can happen in parallel. They block only the production checks
   in step 8.
2. **Foundations**: `lib/decks/*`, the fixture, the middleware, and `check-decks.mjs`. 008's
   gate URLs are re-run to prove it's untouched.
3. **US1 and US3 (P1, P2):**
   - the door;
   - the unlock handler;
   - the deck layout and shell (stage mode);
   - the media handler;
   - films.

   Visual comparison against the artifact.
4. **US2 (P1):** `deck-convert.mjs`, `deck-publish.mjs` and `check-deck-leaks.mjs`. Rehearsed
   against the fixture store with a local folder adapter, then against a preview store.
5. **US4 and US5 (P2):** UTM tagging, the bar link, `deckEvents.ts`, `SiteAnalytics` and owner
   routes, and the server events.
6. **US6 and US7 (P3):** stack mode, the banner, and the retired notices.
7. **Gates:** `axe-check.mjs`, `gate-urls.mjs` and `quality.yml`; then local Lighthouse at a 4.6×
   slowdown (memory note) and manual passes.
8. **After merge and the Pro move:**
   - publish the fixture under a temporary company in production, and confirm the publish check,
     the events, the owner flag and Safari films;
   - retire it;
   - then publish the first real deck from a Claude session, following quickstart §3.

## Complexity Tracking

| Addition | Why needed | Simpler alternative rejected because |
|---|---|---|
| Middleware on `/deck/*` | Lets company decks share `/deck` with 008's static secret route without touching it | Merging both into one dynamic route makes 008 dynamic and couples two unrelated trees (R1) |
| Pages rendered on request plus a private store | Content must stay out of the public repo, and publishing must not need a deploy | Building from Cortex needs a GitHub token in Vercel and a deploy per change (R2) |
| Two devDependencies | Safe HTML sanitizing and Blob uploads, in the publish script only | A hand-written sanitizer is the riskiest part to get wrong. The REST upload API is undocumented beyond the SDK. |
