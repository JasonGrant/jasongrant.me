---
description: "Task list for feature 012, company decks"
---

# Tasks: Company decks behind a passphrase

**Input**: Design documents from `specs/012-company-decks/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md),
[amendment-draft.md](./amendment-draft.md)

**Tests**: no test suites (constitution Principle III). Checking is done by:
- the two check scripts below, which are of the same kind as `axe-check.mjs`;
- the gates in [contracts/gates.md](./contracts/gates.md);
- the manual passes in [quickstart.md](./quickstart.md) §6.

**Privacy rule for every task**: never write a real company, role, tagline, passphrase or hash
in this repository, and never put one in a commit message, a PR or a CI log. Use the fictional
`example` and `example-closed` companies. Real decks are published only from a Claude session
(T066), and their records stay in Cortex.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: the user story from spec.md (US1–US8)

## Path conventions

- **App code:** `src/` at the repository root.
- **Scripts:** `scripts/`.
- **Private records:** `~/Repos/cortex/`, outside this repo.

---

## Phase 1: Setup

**Purpose**: the rule change, the dependencies and the environment the rest relies on.

- [X] T001 After Jason approves `specs/012-company-decks/amendment-draft.md`:
  - apply it to `.specify/memory/constitution.md` as v2.2.0, prepending its Sync Impact Report;
  - change the CLAUDE.md SPECKIT block to cite v2.2.0;
  - change the plan's Constitution Check heading to cite v2.2.0.

  No company-deck code merges before this.
- [X] T002 [P] Add the devDependencies `@vercel/blob` and `sanitize-html` and the script
  `"deck:publish": "node scripts/deck-publish.mjs"` in `package.json`, then run `npm install` so
  `package-lock.json` updates. Check that neither package is imported from `src/`.
- [X] T003 [P] Make sure `.gitignore` covers `.env*.local`, which includes `.env.decks.local`
  (it already does). Add a comment there naming `.env.decks.local` as the publish script's token
  file.
- [X] T004 [P] In `next.config.mjs`, fail the build when either of these holds, following the
  existing `ASK_JASON_PREVIEW_SECRET` pattern:
  - `VERCEL_ENV === "production"` and `DECK_STORE === "fixture"`;
  - `DECK_STORE === "blob"` and `DECK_COOKIE_SECRET` is shorter than 32 characters,
    `DECK_OWNER_SECRET` is shorter than 24, or `DECK_BLOB_BASE` or `BLOB_READ_WRITE_TOKEN` is
    missing.

  With `DECK_STORE` unset there are no decks and every door is the neutral one, so production
  keeps deploying before Jason's setup (T006). Never print either secret.
- [X] T005 [P] Add `DECK_STORE=fixture`, `DECK_COOKIE_SECRET=ci-placeholder-not-a-secret-000000`
  and `DECK_OWNER_SECRET=ci-owner` to every build step's `env` in
  `.github/workflows/quality.yml`, beside the existing `DECK_SLUG: ci`.
- [X] T006 *(Done 2026-12-15; analytics confirmed through the API 2026-12-16, see verification.md: both projects moved, Web Analytics on, private store connected for Production, Preview and Development, and the deck secrets added. The analytics query API still answered 404 right after it was switched on.)* Jason, outside the code, at any time before T033, does `quickstart.md` §1 steps 1–5:
  - transfer `jasongrant-me` to the Pro team, then `cortex-chat`, and check each;
  - create the private Blob store;
  - add `DECK_STORE`, `DECK_BLOB_BASE`, `DECK_COOKIE_SECRET` and `DECK_OWNER_SECRET` for
    Production and Preview.

  Afterwards, Claude confirms read access with the Vercel MCP connection (`get_project` and a
  page-views query).

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: the data types, the stores, cookies and passphrases, the fictional fixture, and the
middleware that lets company decks share `/deck` with 008.

**⚠️ CRITICAL**: no user-story work starts until this phase is complete.

- [X] T007 [P] Create `src/lib/decks/types.ts`:
  - the `Registry`, `Company`, `Deck`, `Manifest`, `CompanySlug` and `RoleSlug` types, exactly
    as `data-model.md` §2–§3;
  - `assertRegistry()` and `assertManifest()`, which return `null` on anything malformed instead
    of throwing;
  - `isReservedCompany(slug)`, covering `owner`, `ci`, `dev` and the runtime `DECK_SLUG`.
- [X] T008 [P] Create `src/lib/decks/passphrase.ts`:
  - `normalize(input, kind)`, as research R4;
  - `hashPassphrase(input, kind)`, returning `{ kind, salt, hash }` with scrypt N=2^14, r=8, p=1
    and a 32-byte key;
  - `verifyPassphrase(input, entry)`, using `timingSafeEqual`.

  Use `node:crypto` only, and no TypeScript-only syntax, so Node 24 can import it from
  `scripts/`.
- [X] T009 [P] Create `src/lib/decks/cookies.ts`:
  - `signUnlock` and `verifyUnlock` for `v1.<role>.<exp>.<generation>.<hmac>`, with the HMAC
    over `company|role|exp|generation`;
  - `signTries` and `verifyTries` for `<count>.<windowStart>.<hmac>`;
  - cookie option builders: path `/deck/<company>`, `HttpOnly`, `Secure`, `SameSite=Lax`, and
    the max-ages in `data-model.md` §4.

  The key is `DECK_COOKIE_SECRET`. Same constraints as T008.
- [X] T010 Create `src/lib/decks/store.ts` (depends on T007) with
  `readRegistry()`, `readManifest(company, role, version)`, `readSlide(…)`, `readCss(…)` and
  `fetchMedia(company, role, file, rangeHeader)`, and two adapters:
  - **blob:** `fetch(${DECK_BLOB_BASE}/<path>)` with `Authorization: Bearer
    ${BLOB_READ_WRITE_TOKEN}`. JSON and HTML reads use `next: { revalidate: 60 }`. Media reads
    send `Range` and are `cache: "no-store"`.
  - **fixture:** reads from `src/content/decks-example/decks/…` with `node:fs`.

  `DECK_STORE` picks the adapter. A missing or invalid registry yields an empty registry.
- [X] T011 Create `src/lib/decks/access.ts` (depends on T007, T009 and T010):
  - `resolveCompany(company)` returns `live | retired | unknown`, plus name and tagline when
    live;
  - `unlockedDecks(company, cookieJar)` returns the live decks whose cookie verifies, whose
    generation matches and whose status is `live`;
  - `requireDeck(company, role, cookieJar)` returns `ok | retired | locked | unknown`, as
    `contracts/routes.md`.
- [X] T012 Create the fictional fixture `src/content/decks-example/decks/` in the publish format
  of `data-model.md` §1–§3 and §6:
  - **`example`**:
    - `design-lead` (four slides), `phrase`, "blue harbour";
    - `research-lead` (three slides), `job`, "R-0042";
    - `ops-lead` (two slides), retired.
  - **`example-closed`**: one retired role.
  - Slides are hand-written `<section>` HTML in the artifact format, using the site's three
    font variables and one shared image. The first `design-lead` slide has one film button,
    and the media holds a short, silent, clearly fictional clip under 300 KB.
  - Every name, tagline and line of copy is invented. Put a `README.md` in the folder saying
    so, and listing the two passphrases.
- [X] T013 Create `src/middleware.ts`, with the matcher `['/deck/:path*', '/company-deck/:path*']`:
  - `/company-deck/*` → `404`;
  - `/deck/<DECK_SLUG>/…` → `NextResponse.next()`;
  - any other `/deck/…` → rewrite to `/company-deck/…`, with the request header
    `x-company-deck: 1`.

  Read `DECK_SLUG` with the same validation as `src/lib/deckSlug.ts`. Do no authentication here
  (research R1).
- [X] T014 [P] Create `src/app/(en)/company-deck/layout.tsx`:
  - metadata with `robots` set to noindex, nofollow, noarchive, nosnippet and noimageindex;
  - no `openGraph` and no `twitter`;
  - title `"Deck"`;
  - a plain `<main>` wrapper with the upright Petrona variable, as
    `src/app/(en)/deck/layout.tsx`;
  - none of the site chrome.

  Every page under it calls a shared `assertRewritten()` (`headers().get("x-company-deck")`),
  which ends in `notFound()` when the header is missing.
- [X] T015 [P] Create `src/components/company-deck/slide-base.css`, scoped to
  `.company-deck .slide`:
  - a 1920×1080 canvas: `position:relative; overflow:hidden; box-sizing:border-box`;
  - `h1`, `h2`, `h3` and `p` with no margins, at 96/64/44/32px and weights 600/600/600/400;
  - `img { display:block }`;
  - the deck's default background and text colour, taken from the fixture's `deck.css`
    variables.
- [X] T016 Create `scripts/check-decks.mjs` (depends on T008, T009 and T012), which exits 1 on
  any failure:
  - the normalization table in `contracts/gates.md`;
  - the cookie sign and verify round trip, including rejecting a cookie whose company was
    changed;
  - that every fixture registry entry and manifest passes `assertRegistry` and `assertManifest`.

  Add it as a step in `.github/workflows/quality.yml`.
- [X] T017 Run a production build with the fixture env vars, on a separate `distDir` (see the
  memory note on `next build` versus `next dev`). Confirm:
  - every 008 gate URL (`/deck/ci/...`) still renders;
  - `/company-deck/example` answers 404;
  - `/deck/example` reaches the new tree.

  Record this in `specs/012-company-decks/verification.md` (create it).

**Checkpoint**: types, stores, cookies, the fixture and routing exist. 008 is unchanged.

---

## Phase 3: User Story 1 - A recruiter opens the deck from the CV and reads it to the end (Priority: P1) 🎯 MVP

**Goal**: the door, the passphrase, and a chrome-free deck on the 16:9 stage with the bar,
keyboard controls and films, served only to an unlocked browser.

**Independent Test** (spec US1):
1. In a clean browser at 1440×900, open `/deck/example`.
2. Enter `Blue-Harbour`.
3. Visit every slide with → only.

Confirm each slide has its own address, no site chrome shows, and the film plays with sound when
clicked.

- [X] T018 [P] [US1] Create `src/components/company-deck/Door.tsx` and `Door.module.css`, a
  server component, with the markup in `contracts/routes.md` "Door markup":
  - the "Prepared for <name>" line, the tagline, an **uncontrolled** `type="text"` field with a
    label, the hint `#deck-hint`, the error `#deck-error` (`role="alert"`) and the button
    *Open the deck*;
  - the home link at the top left;
  - variants: `live`, `neutral` (no name), `error`, `throttled` and `cookies-off`.

  Use only the site's flat tokens: no gradient, no motion.
- [X] T019 [US1] Create `src/app/(en)/company-deck/[company]/page.tsx` (depends on T011 and T018):
  - read `via` and `next` from `searchParams`, mapping `via` to the allowed values;
  - with exactly one valid unlock, send a **303** to that deck's first slide, or to `next` when
    `next` is one of its slides; *(changed 2026-12-16 at Jason's word: the door now lists the
    held deck beside the passphrase field, and only `next` for a held deck redirects; see FR-008)*
  - for a retired company, render the retired notice with status 410. This is a placeholder
    until T052.
  - for an unknown or reserved company, render the neutral door;
  - otherwise render the live door.

  Set `Cache-Control: private, no-store` and `X-Robots-Tag`. The HTML must not include any role
  slug, deck title or slide data (contracts/routes.md).
- [X] T020 [US1] *(Wrong and throttled answers are 303 redirects to the door with `?e=`; see verification.md, change 2.)* Create `src/app/(en)/company-deck/[company]/unlock/route.ts` (depends on T008,
  T009 and T011), a `POST` that reads `application/x-www-form-urlencoded`:
  - Throttle check: when `deck_tries` holds 10 or more failures inside 10 minutes, render the
    door with the wait message and status 429.
  - Otherwise try `verifyPassphrase` against each **live** deck of **this** company:
    - **match:** set `deck_<role>` with the current generation and a 30-day expiry, clear
      `deck_tries`, set `deck_via`, then **303** to `next` if it's that deck's slide, else its
      first slide, adding `?cookies=0` to the door address used to detect cookies being off;
    - **no match:** increment `deck_tries`, then render the door with the error and status 401.
  - For an unknown or reserved company, always answer no match.
  - Never log the passphrase.
- [X] T021 [US1] Create `src/app/(en)/company-deck/[company]/[role]/page.tsx`. Unlocked: **303**
  to the first slide. Otherwise: **303** to `/deck/<company>?next=<path>`.
- [X] T022 [P] [US1] Create `src/components/company-deck/DeckBar.tsx` and `DeckBar.module.css`,
  a `nav` with `aria-label="Deck controls"` holding:
  - a *Jason Grant · Home* link to `/` (US4 adds the tags, T040);
  - previous;
  - `n / N` in an `aria-live="polite"` region;
  - next;
  - a full-screen toggle using the Fullscreen API, hidden when unsupported.

  Every control can be reached by keyboard, with a visible focus ring.
- [X] T023 [US1] *(Done as `CompanyDeckShell.tsx`, with its own stage sized for the bar; see verification.md, change 1.)* Create `src/components/company-deck/DeckShell.tsx` and `DeckShell.module.css`, a
  client component (depends on T022). It receives `company`, `role`, `slides` (`{id, title,
  html}`), `css` and `currentId`. It:
  - mounts 008's `Stage`, from `src/components/deck/Stage.tsx`, unmodified;
  - renders every slide as
    `<section class="slide" aria-roledescription="slide" aria-label="n of N: title">` with the
    sanitized HTML, adding `hidden` on every slide except the current one;
  - injects the deck's scoped CSS in a `<style>`, and wraps everything in `.company-deck`;
  - wires 008's `useDeckKeyboard` with `onReset: null` and Esc as a no-op;
  - navigates with `router.push` to `/deck/<company>/<role>/<id>`;
  - prefetches the next slide;
  - updates `document.title` to `<slide title> · <company name>`;
  - leaves 008's components unchanged.
- [X] T024 [US1] Create `src/app/(en)/company-deck/[company]/[role]/layout.tsx` (depends on T011
  and T023), a server component:
  - call `requireDeck`: when locked, **redirect** to the door with `next`; when retired, render
    the retired notice (410) (T052 finishes it); when unknown, `notFound()`;
  - otherwise load the manifest, `deck.css` and every slide's HTML through `store.ts`, and mount
    `DeckShell`.
- [X] T025 [US1] *(The current slide comes from `useSelectedLayoutSegment()`; see verification.md, change 4.)* Create `src/app/(en)/company-deck/[company]/[role]/[slide]/page.tsx` (depends on
  T024):
  - render a small client `<CurrentSlide id=…>` that sets the current slide in a context that
    `DeckShell` provides, so the layout and every slide stay mounted between slides;
  - for an unknown slide id, render the deck's not-found slide, *That slide isn't in this deck*,
    with a link to the first slide, and status 404.
- [X] T026 [US1] Create
  `src/app/(en)/company-deck/[company]/[role]/media/[file]/route.ts` (depends on T010 and T011):
  - **When the request may be served:** `requireDeck(...) === "ok"` and the file name matches
    `^[a-f0-9]{12}\.(webp|png|jpe?g|gif|svg|mp4)$`.
  - **Otherwise:** 404 with no body.
  - **When it is served:** `fetchMedia`, forwarding `Range`, then stream back the status (200 or
    206), `Content-Type`, `Content-Length`, `Content-Range`, `Accept-Ranges`, `ETag`,
    `X-Content-Type-Options: nosniff` and `Cache-Control: private, max-age=3600`.
  - **If the store ignores `Range`** (research R7): answer 206 by slicing the stream, and note it
    in `verification.md`.
- [X] T027 [P] [US1] Create `src/components/company-deck/films.ts`, a delegated click handler for
  `button.deck-film`:
  - swap in `<video src controls playsinline autoplay>`, with the image as poster;
  - pause it when the current slide changes;
  - if it fails to play, put the image back with *The film couldn't play.*

  Wire it into `DeckShell`.
- [X] T028 [US1] *(Done; Jason's Safari film pass 2026-12-16, see verification.md.)* Manual check, recorded in `verification.md`:
  - the independent test above, at 1440×900, 1280×720 and 1920×1200;
  - with JavaScript disabled, the door unlocks and the first slide renders;
  - a slide or media address with no cookie redirects or answers 404;
  - the door's HTML and JavaScript contain no fixture slide text (FR-021);
  - in Safari, the fixture film plays and seeks.

**Checkpoint**: US1 works end to end against the fixture.

---

## Phase 4: User Story 2 - Jason publishes a deck for a new company without changing the site (Priority: P1)

**Goal**: a Claude-session procedure and a script that turn an artifact into a live deck in
private storage, with no deploy and no repository change.

**Independent Test** (spec US2):
1. Publish a second fictional role under `example` to a **preview** Blob store.
2. Open it through the preview deployment's door.
3. Republish with one slide changed.

Confirm the update appears within two minutes and `git status` shows no change.

- [X] T029 [P] [US2] Create `scripts/lib/deck-convert.mjs`. It exports
  `convertDeck({ sourceDir, company, role })`, which returns `{ manifest, css, slides: Map,
  media: [], report }`, following research R8 steps 1–7:
  - **Sanitize** with `sanitize-html`, using the allowlist in R8. Record every removed tag and
    attribute, by slide.
  - **Fail on** `<x-embed>`, an unsupported `font-family`, any CSS at-rule, or a referenced
    `/_blob/<id>` with no file in `source/media/`.
  - **Rewrite media** to `/deck/<company>/<role>/media/<sha256-12>.<ext>`. Add `width` and
    `height` from the inline size, and `loading="lazy"` on every slide but the first.
  - **Rewrite fonts:** `Petrona` → `var(--font-petrona)`, `DM Mono` → `var(--font-dm-mono)` and
    `Funnel Sans` → `var(--font-funnel-sans)`.
  - **Rewrite films** from `<img data-video data-video-start="click">` to
    `<button type="button" class="deck-film" data-film … aria-label="Play film: <alt>">`.
  - **Scope `deck.css`:** `:root` and `body` → `.company-deck`, `section` → `.company-deck
    .slide`.
  - **Titles:** the first `h1`–`h3` text, else the slide id.
- [X] T030 [US2] Create `scripts/deck-publish.mjs` (depends on T008, T029 and T002), with the
  `publish`, `retire`, `restore` and `list` commands, exactly as `contracts/publish.md`:
  - **Loading.** Load `.env.decks.local` without printing it. Read the passphrase from
    `DECK_PASSPHRASE` or a hidden TTY prompt, never from an argument.
  - **Checks before writing.** Run the reserved-name and slug checks. Check the passphrase for a
    clash across every deck of the company.
  - **Uploading.** Upload with `@vercel/blob` `put(..., { access: "private",
    addRandomSuffix: false, allowOverwrite: false })`, media first, then the version folder, then
    the registry with `allowOverwrite: true` (research R3).
  - **The check.** Run the check against `--base` and print the report. Exit 0, 1 or 2.
  - **Rehearsal.** Add `--store-dir <path>`, which writes to a local folder in the store layout
    instead of Blob, for rehearsals against a fixture copy.

  The script must never print the salt, the hash or the token.
- [X] T031 [P] [US2] Create `scripts/check-deck-leaks.mjs`, per `contracts/gates.md`. Run
  `git ls-files` and fail when any of these holds:
  - a file outside `src/content/decks-example/` contains `company-deck/1` or
    `company-deck-registry/1`;
  - any file contains `vercel_blob_rw_`;
  - `.gitignore` lacks `.env*.local`.

  Add it to `.github/workflows/quality.yml` before the build.
- [X] T032 [US2] *(The converter's output is now the fixture; its fictional sources are in `src/content/decks-example/source/`.)* Regenerate the fixture through the converter:
  - write the fictional `design-lead` source in the artifact format (`deck.json`, `deck.css`,
    `slides/*.html` and `media/`) to a scratch folder, outside the repo;
  - run `deck-publish.mjs publish --store-dir` into a temporary copy, and diff the result against
    `src/content/decks-example/decks/example/design-lead/`;
  - keep whichever is right, then fix the converter or the hand-written fixture until they
    match.
- [X] T033 [US2] *(Done 2026-12-16. Real store: publish, read-back and Range checked 2026-12-15; preview walk-through 2026-12-15; `rehearsal-co/lead` retired 2026-12-16 and checked on the preview. Republish and `--new-passphrase` were rehearsed on the local store; see verification.md.)* Rehearse against a **preview** Blob store (after T006):
  - publish a fictional role under a fictional company;
  - open it on a preview deployment;
  - republish with a changed slide;
  - change the passphrase with `--new-passphrase`, and confirm old unlocks end.

  Record the timings (SC-002) in `verification.md`. Delete the fictional entries afterwards.
- [X] T034 [US2] *(Done 2026-12-16: the quickstart is updated, and the Cortex `decks/` README and `.gitignore` are in Cortex PR #91, with the proposal.)* Add "Publishing a deck" to `specs/012-company-decks/quickstart.md` §3. Note what
  T032 and T033 changed, especially reading media in parts with `read_asset` and checking sha256.
  Create `~/Repos/cortex/decks/README.md`, explaining the folder (source, manifest, media list;
  never the passphrase or hash) and linking the quickstart. That file is in the private repo, so
  commit it there.

**Checkpoint**: a deck goes from artifact to live with one command, and the repo stays clean.

---

## Phase 5: User Story 3 - One company, two roles: the passphrase picks the deck (Priority: P2)

**Goal**: one door per company, routing by passphrase, with unlocks scoped to a single deck and a
single company.

**Independent Test** (spec US3):
- `blue harbour` opens `design-lead`, and `R-0042` and `r42` open `research-lead`.
- A `design-lead` unlock fetching `research-lead` slides is sent to the door.
- A passphrase entered at `example-closed`'s door opens nothing.

- [X] T035 [US3] *(Built with the door in Phase 3.)* In `src/app/(en)/company-deck/[company]/page.tsx`, a visitor with one or more
  valid unlocks gets the door with a list of **only** those decks: their titles, linking to each
  first slide, under *Your decks*. The passphrase field stays, for a further role.
- [X] T036 [US3] *(Done 2026-12-16. The unlock handler's matching moved into `matchPassphrase` in `access.ts`, so the check runs the same rules as the routes; three deliberate breaks were each caught.)* Check `requireDeck` and the media route refuse a valid cookie for another role
  of the same company. Check that a cookie copied to another company's path fails HMAC
  verification. Add both cases to `scripts/check-decks.mjs`.
- [X] T037 [US3] *(Done 2026-12-16; see verification.md. It found the door forwarding a one-unlock visitor into that deck, which Jason changed: FR-008.)* Manual check of the independent test above, recorded in `verification.md`.

**Checkpoint**: routing by passphrase is proven on the fixture.

---

## Phase 6: User Story 4 - From the deck to the full site (Priority: P2)

**Goal**: one visible way home from every slide, with every link to the site tagged with the
deck as its source and the company as its campaign.

**Independent Test** (spec US4): from any `example` slide, the bar link opens
`/?utm_source=deck&utm_campaign=example` in the same tab.

- [X] T038 [P] [US4] *(Done 2026-12-16. Site links also become site-relative and carry `data-deck-exit`; checked in `check-decks` §7.)* Create `src/lib/decks/links.ts`. It exports `tagSiteLinks(html, company)`,
  which rewrites links in a slide's HTML:
  - an `href` to `https://jasongrant.me/...` or a site-relative path gains
    `utm_source=deck&utm_campaign=<company>`, keeping any existing query, and opens in the same
    tab;
  - any other `https://` link gets `target="_blank" rel="noopener"`.

  Implement it as a string-safe attribute rewrite on the already-sanitized markup. Don't parse
  scripts.
- [X] T039 [US4] *(Done 2026-12-16.)* Apply `tagSiteLinks` in `[role]/layout.tsx` when slides load (depends on T024
  and T038).
- [X] T040 [US4] *(Done 2026-12-16. The bar was already tagged; the door's top link and the retired notice's links now are too. See verification.md.)* Tag the bar link in `DeckBar.tsx`, then run the independent test and record it.

**Checkpoint**: the deck leads back to the site, and the visit is attributed to the deck.

---

## Phase 7: User Story 5 - Jason sees how far readers got (Priority: P2)

**Goal**: the anonymous funnel in `contracts/events.md`, plus the owner opt-out.

**Independent Test** (spec US5): on a preview, a scripted walk through the `example` deck sends
each event once, with its two values. A browser with the owner flag set sends none.

- [X] T041 [P] [US5] *(Done 2026-12-16.)* Create `src/components/shell/SiteAnalytics.tsx`, a client component that
  renders `<Analytics beforeSend={…} />`:
  - while `document.cookie` holds `jg_owner=1`, it returns `null` for every event and page view;
  - otherwise it passes events through;
  - it also returns `null` for any URL whose path starts with `/deck/owner/`.

  In `src/components/shell/RootShell.tsx`, swap `<Analytics />` for `<SiteAnalytics />`, still
  only when `process.env.VERCEL` is set.
- [X] T042 [P] [US5] *(Done 2026-12-16. Shared in `src/lib/decks/owner.ts`; the secret is compared as two SHA-256 digests, and a secret under 24 characters never matches.)* Create `src/app/(en)/company-deck/owner/[secret]/route.ts` and
  `off/route.ts`. Compare `secret` with `DECK_OWNER_SECRET` using `timingSafeEqual`:
  - on a match, set or clear `jg_owner=1` (path `/`, one year, `Secure`, `SameSite=Lax`, not
    `HttpOnly`) and **303** to `/`;
  - otherwise, **404**.

  Return no HTML in either case. Make sure `isReservedCompany("owner")` holds.
- [X] T043 [US5] *(Done 2026-12-16, through `src/lib/decks/serverEvents.ts`; retired doors send nothing either.)* In the unlock route (T020), send the server events `deck_unlock {deck, via}` and
  `deck_unlock_failed {company, via}` with `track()` from `@vercel/analytics/server`:
  - skip them when the request carries `jg_owner=1`;
  - send nothing for the neutral door;
  - wrap them so an analytics failure never changes the response.
- [X] T044 [P] [US5] *(Done 2026-12-16. Not sent after a failed attempt.)* Create `src/components/company-deck/DoorEvent.tsx`, a tiny client
  component rendered only on the live door. It sends `deck_door {company, via}` once, on mount.
- [X] T045 [US5] *(Done 2026-12-16, as the `useDeckEvents` hook. Values in `src/lib/decks/eventValues.ts`, checked in `check-decks` §8.)* Create `src/components/company-deck/deckEvents.ts`, used by `DeckShell`, which
  sends:
  - `deck_slide {deck, n}` the first time each slide is current in this page visit;
  - `deck_complete {deck, via}` the first time the last slide is current, reading `via` from the
    `deck_via` cookie;
  - `deck_film {deck, film}` on a film's first `play`;
  - `deck_exit {deck, n}` when a tagged site link is clicked;
  - `deck_time {deck, band}` once, from visible time, on `pagehide` or the first
    `visibilitychange→hidden` after at least 5 seconds, with the bands in `contracts/events.md`.

  Never send typed text.
- [ ] T046 [US5] After T006 and the merge, on production:
  - walk a temporary fictional deck;
  - confirm each event and value in Vercel through `aggregate_events` within a day;
  - set the owner flag, walk again, and confirm nothing new arrives (SC-005, SC-006);
  - confirm `deck_time` arrives from Safari (research R12). If it doesn't, switch to sending on
    `visibilitychange→hidden` only.

  Record all of this in `verification.md`.

**Checkpoint**: the funnel is measurable, and Jason's own visits don't count.

---

## Phase 8: User Story 6 - Someone opens a deck on their phone (Priority: P3)

**Goal**: a readable stacked view on narrow portrait screens, with pinch zoom and a banner.

**Independent Test** (spec US6): at 375×812, the banner shows, the slides stack at 16:9 full
width, nothing overflows sideways, pinch zoom works, and a film plays when tapped. Turning the
phone sideways gives stage mode.

- [X] T047 [US6] *(Done 2026-12-16 in `CompanyDeckShell.module.css`, `DeckBar.module.css` and the shell. The bar's count goes too in stack mode, not only the arrows: see verification.md.)* In `DeckShell.module.css` and `slide-base.css`, under
  `(max-width: 899px) and (orientation: portrait)`:
  - drop `hidden` visually by showing every slide;
  - scale each slide by `--stack-scale` inside a wrapper with an aspect ratio of 16/9;
  - hide the stage's letterboxing and the previous and next buttons, keeping the home link and
    full screen;
  - show the banner, *Best viewed on a laptop, or turn your phone sideways.*

  Use JavaScript to remove the `hidden` attribute from every slide in stack mode, so screen
  readers get all slides.
- [X] T048 [US6] *(Done 2026-12-16: `--cstack-scale` is set by the shell's existing pre-paint script.)* Extend the pre-paint script so CLS stays 0 in both modes. 008's `Stage` script
  stays unchanged; add a sibling script in `DeckShell` that sets
  `--stack-scale = clientWidth / 1920` before first paint and on resize.
- [X] T049 [US6] *(Done 2026-12-16. Publishing also drops `touch-action` from slide styles, and `check-decks` checks the fixture for it.)* In stack mode, `deckEvents.ts` uses an `IntersectionObserver` (threshold 0.5)
  for `deck_slide` and `deck_complete`. Check that no deck style sets `touch-action: none` or
  limits zoom.
- [X] T050 [US6] *(Done 2026-12-16, scripted with Playwright, plus the in-app browser at 375×812.)* Manual check at 375×812 and 390×844, portrait and landscape, recorded in
  `verification.md`.

**Checkpoint**: phones get a usable view, and it's measured.

---

## Phase 9: User Story 7 - Jason retires a deck when the process ends (Priority: P3)

**Goal**: retired decks and doors explain themselves and serve nothing, with no deploy.

**Independent Test** (spec US7):
- `ops-lead` slide addresses show the retired notice, and its media answers 404, even with a
  valid cookie.
- `example-closed` shows a retired door with no field.
- `design-lead` still works.

- [X] T051 [P] [US7] *(Built in Phase 3 and used by the door and the deck layout; T052's 410 becomes 200, see verification.md, change 3.)* Create `src/components/company-deck/Retired.tsx`, which shows *This deck
  has been retired. Thank you for your interest.* with a link to jasongrant.me. Use the door's
  styles, and no company tagline.
- [X] T052 [US7] *(Done 2026-12-16, as 200 not 410: App Router pages can't send 410 (verification.md, change 3). The deck's layout covers every slide address, and the media route answers 404.)* Use `Retired` with status **410** in three places:
  - the door, for a retired company (replacing T019's placeholder);
  - `[role]/layout.tsx`, for a retired deck (replacing T024's placeholder);
  - `[slide]/page.tsx`.

  Confirm the media route answers 404 for a retired deck.
- [X] T053 [US7] *(Done 2026-12-16. `restore` gained its check; rehearsed on the real store against the preview, see verification.md.)* Implement the `retire` and `restore` commands in `deck-publish.mjs`, with their
  checks (410 on slides and 404 on media within 2 minutes). Rehearse on the preview store, and
  record SC-008's timing in `verification.md`.

**Checkpoint**: every story is complete against the fixture.

---

## Films ahead of the door (added 2026-12-16, at Jason's request)

**Goal**: films and GIFs load before they're needed, and UK readers get them from Vercel's edge
instead of from Washington. Jason chose to load them at the door too, outside the passphrase.

- [X] T067 Serve a live deck's films and GIFs without an unlock, cached at the edge and in the
  browser, tagged per deck; pictures stay behind the unlock, kept by the browser for 30 days
  (`media/[file]/route.ts`, `types.ts`, `access.ts`). Films read the registry fresh.
- [X] T068 The door loads a single live deck's films while the visitor types; the deck loads
  every picture and film in slide order after the unlock (`mediaPreload.ts`, `PreloadMedia.tsx`).
- [X] T069 `retire` deletes the deck's edge-cache tag; its check prefers a film.
- [X] T070 Publishing rearranges slow-starting MP4s and flags films over 10 MB.
- [X] T071 Verified locally and on the preview; see verification.md.
- [X] T072 *(Approved 2026-12-16.)* Jason approves constitution v2.3.0 (Principle V, Company decks, "Films ahead of the
  door") before the merge.

---

## Sound and captions (added 2026-12-16, User Story 8)

**Goal**: films start muted with captions as their slide opens, under one sound setting for the
whole deck (spec FR-014–FR-014l; SC1–SC8 in Jason's theme-slide planning doc). Decks are viewed
on jasongrant.me rather than as Claude Slides links, because Slides has no mute control or caption
tracks.

**Independent Test**: User Story 8's, on the fictional `example/design-lead` deck.

- [X] T073 [US8] Amend `spec.md`: FR-014 replaced (acceptance scenario 4 of US1 with it),
  FR-014a–FR-014l, User Story 8, the edge cases (no caption file, captions that fail, refused
  autoplay or sound, reduced motion, a phone), and FR-021, FR-028 and FR-033 (`deck_sound`). Mark
  the choices beyond SC1–SC8 as *proposed*. Update `research.md` (R8.4, R10, new R15),
  `data-model.md` (§1, §3 `captions`), `contracts/` (publish, routes, events, gates), `plan.md`
  and `quickstart.md` (§3 caption files, §5 `deck_sound`, §6 passes).
- [X] T074 [US8] Draft constitution v2.4.0: Principle IV, Presentation stage (g), since (c) bans
  motion on load and on scroll. Applied to `.specify/memory/constitution.md` with its status
  *pending Jason's approval* in the Sync Impact Report.
- [X] T075 [P] [US8] Converter (`scripts/lib/deck-convert.mjs`, research R15): read
  `captions/<film>.vtt`; `cleanCaptions` refuses a file that isn't WebVTT or a cue it can't read,
  removes `NOTE` and `STYLE` blocks, and reports cues over two lines or 42 characters a line,
  spelled-out numbers and typed capitals; store it content-addressed as `<sha256-12>.vtt`
  (`text/vtt`); add `data-film-captions` to the film's button and `captions` to the manifest's
  slide; report films without captions and caption files no film uses. `deck-publish.mjs`
  uploads the cleaned bytes and writes `captions` into the manifest.
- [X] T076 [P] [US8] `src/lib/decks/types.ts` (`.vtt` is a media file but not open media;
  `assertManifest` checks `captions`) and `store.ts` (`text/vtt` content type). Caption files are
  served under the unlock, like pictures (FR-014l).
- [X] T077 [US8] Player: `films.ts` becomes `createFilms(root, listeners)` (research R10), with
  the deck-wide sound and captions state, *Sound on* on the first film, the corner pause,
  captions and sound buttons, reduced motion and Save-Data, refused autoplay and refused sound,
  and stack mode's topmost film. `CompanyDeckShell.tsx` creates it once and tells it which slides
  show; `slide-base.css` styles the player with counter-scaled buttons; `deckEvents.ts` sends
  `deck_sound`.
- [X] T078 [US8] Fixture: a theme slide, `story`, in `example/design-lead`, with a placeholder
  film (a gradient and a quiet tone in place of a voice) and `captions/story.vtt`; the full-bleed
  `film` keeps no captions, so both paths are covered. Regenerated through the converter, keeping
  the registry and its passphrase hashes (fixture README).
- [X] T079 [P] [US8] Checks: `check-decks.mjs` §10 (caption cleaning and reporting, `.vtt`
  routing, the fixture's captions, `assertManifest`); `axe-check.mjs` scans the story film muted,
  after *Sound on*, and the film without captions.
- [X] T080 [US8] Verify on a production build with the fixture, in a browser with H.264 (Edge
  through Playwright): every acceptance scenario of User Story 8, reduced motion, refused
  autoplay and refused sound, failed film and failed captions, the unlock on caption files, the
  phone stack and its button sizes, the events; then axe and Lighthouse on the story slide.
  Recorded in `verification.md`.
- [X] T084 [US8] *(Jason, 2026-12-16, after the first build.)* One sound button, and captions in
  a black bar under the film instead of over the picture. `films.ts` drops the *Sound on* button
  over the first film and the corner buttons, and builds the bar: pause, the current cue (the
  track is `hidden`, so the browser draws nothing on the picture), *Captions*, and one button
  reading *Sound on* or *Sound off*. With no room under the film the bar covers its bottom
  edge. `slide-base.css` styles the bar; the converter reports a film without 80 slide pixels
  under it (`barCoversFilm`, checked in `check-decks` §10). Spec FR-014b, FR-014c, FR-014f and
  User Story 8 updated; verified again (verification.md).
- [X] T085 *(Jason, 2026-12-16.)* Lists in slides show their bullets again: `slide-base.css`
  restores the browser's list markers and indent that `reset.css` removes, at `:where()` weight
  so `deck.css` and inline styles still win. Guarded in `check-decks` §11 (SC-003).
- [ ] T081 [US8] **Jason approves** before the merge: constitution v2.4.0, and the spec's
  *proposed* choices (the setting isn't kept across visits; films wait for a click under reduced
  motion and Save-Data; the captions choice is deck-wide; captions on an upright phone are drawn
  at the slide's scale).
  - Constitution v2.4.0: approved by Jason on 2026-12-17 (recorded on branch
    `013-information-architecture`). The four proposed choices are still open.
- [ ] T082 [US8] Jason's manual passes, recorded in `verification.md`: Safari on a Mac and an
  iPhone (*Sound on* unmutes without a restart; the next film plays with sound, or plays muted
  with the setting shown off; low-power mode leaves the still and play button); VoiceOver on the
  film's buttons; and, with the first real narrated film, listening against its captions (SC6,
  SC8).
- [ ] T083 [US8] With the first real theme-slide deck (T066): the caption files come from the
  narration's ElevenLabs timestamps and sit in `source/captions/`; the publish report lists no
  caption problems and no narrated film without captions.

---

## Phase 10: Polish & Cross-Cutting Concerns (gates and launch)

- [X] T054 [P] *(Done 2026-12-16: 16 deck scans, desktop and 375×812, plus the film playing and the door listing a held deck.)* Extend `scripts/axe-check.mjs` with the company-deck pages in `contracts/gates.md`
  gate 3:
  - the door, and the door after a wrong passphrase;
  - the door at 375×812;
  - the first and last `design-lead` slides, unlocked through the form with the fixture
    passphrase;
  - the stack at 375×812;
  - the retired `ops-lead`;
  - the retired `example-closed`.
- [X] T055 [P] *(Done 2026-12-16. The slides open through a fixture-only unlock link instead of a Cookie header; see verification.md.)* Extend `scripts/gate-urls.mjs`:
  - add the door to both presets (95+, SEO off);
  - add two `design-lead` slides to desktop only (008 band);
  - give the slide URLs a `Cookie` header in `extraHeaders`, signed with `signUnlock` from the CI
    placeholder secret (T009).
- [X] T056 *(Done 2026-12-16: every deck page 98–100.)* Local Lighthouse on a production build with the fixture env vars, at a CPU slowdown of
  4.6 (memory note). Fix anything under its band. Record the scores in `verification.md`.
- [ ] T057 *(Scripted parts done 2026-12-16: keyboard, JavaScript off, and screenshots for the visual check. Jason's Safari and phone passes done 2026-12-16. Still Jason's: VoiceOver and the visual comparison against the source.)* Manual passes in quickstart §6, recorded in `verification.md`:
  - keyboard;
  - VoiceOver;
  - a visual comparison of every fixture slide against its source at 1920×1080, plus the door
    and the stack (SC-003);
  - Safari films;
  - on a real phone: the stack, pinch zoom and a tapped film (Playwright can't pinch; US6);
  - JavaScript off.
- [X] T057a *(Retired 2026-12-16 after the passes; see verification.md.)* For Jason's Safari and phone passes, the fictional `rehearsal-co/films` is live again in
  the real store (2026-12-16), opened on a preview through a share link. Retire it before the
  merge: `npm run deck:publish -- retire --company rehearsal-co --role films`.
- [X] T058 *(Done 2026-12-16.)* Run Biome and TypeScript. Run `scripts/check-decks.mjs` and
  `scripts/check-deck-leaks.mjs`. Search the whole diff for any real company, role, tagline or
  passphrase, and confirm there are none.
- [X] T059 *(Done 2026-12-16: description rewritten, PR #20 marked ready. VoiceOver and the visual side-by-side from T057 listed as not blocking.)* Open the PR for `012-company-decks`. In it:
  - fill the template's gate section from `verification.md`;
  - state that T001's amendment is included;
  - state that the production-only checks (T046, T060, T063) follow the merge.

  Squash-merge once Jason approves.
- [ ] T060 After the merge and T006: publish the fixture's `design-lead` to the **production**
  store under a temporary fictional company. Run the publish check, walk it, and complete T046.
  Retire it, and confirm SC-008 on production.
- [ ] T061 Update `specs/012-company-decks/spec.md` **Status** to *Shipped*, and mark the tasks
  done.
- [ ] T062 Update the memory note `company-decks-012.md`: what shipped, where the store and env
  vars are, and any changes to the publishing procedure.
- [X] T063 *(Done 2026-12-16, before the merge: the site's own events didn't need it.)* Confirm that page views and `link_click` events now appear for the site in Vercel,
  which proves the Pro move fixed the dropped events. Note it in `verification.md`.
- [ ] T064 Jason turns off public sharing of the original claude.ai deck artifact in Claude once
  its site version is live. Claude can't do this.
- [ ] T065 Update the proposal in `~/Repos/cortex/docs/site-012-company-decks-proposal.md`:
  mark it shipped and link the PR.
- [ ] T066 The first real deck, in a Claude session, following quickstart §3, after T060:
  - read the artifact Jason names into `~/Repos/cortex/decks/<company>/<role>/source/`;
  - Jason types the passphrase at the prompt;
  - check the report with Jason;
  - commit the history copy in Cortex;
  - give Jason the CV line.

  Nothing about this deck enters this repository.

---

## Dependencies & Execution Order

### Phase dependencies

- **Setup (Phase 1).** T001 gates merging, not writing code. T002–T005 can start at once. T006 is
  Jason's, and runs in parallel with everything up to T033 and T046.
- **Foundational (Phase 2).** It depends on T002. It blocks every story.
- **US1 (Phase 3).** It depends on Phase 2. It's the MVP.
- **US2 (Phase 4).** It depends on Phase 2. T032 depends on T012. T033 depends on T006. It can
  run alongside US1, except that T032's comparison needs US1's rendering to check by eye.
- **US3 (Phase 5).** It depends on US1 (T019, T020 and T024).
- **US4 (Phase 6).** It depends on US1 (T022 and T024).
- **US5 (Phase 7).** It depends on US1. T046 depends on T006 and the merge.
- **US6 (Phase 8).** It depends on US1 (T023). T049 depends on T045.
- **US7 (Phase 9).** It depends on US1. T053 depends on T030.
- **Polish (Phase 10).** It depends on every story. T060 and later follow the merge and T006.

### Within each story

The data and lib modules come first, then the server routes, then the client components, then
the manual check.

### Parallel opportunities

- **Phase 1:** T002, T003, T004 and T005.
- **Phase 2:** T007, T008 and T009 together, then T014 and T015 alongside T010–T013.
- **US1:** T018, T022 and T027 together.
- **US2:** T029 and T031 together.
- **US5:** T041, T042 and T044 together.
- **Polish:** T054 and T055 together.
- **Across stories, after US1:** US3, US4, US5 and US7 touch mostly different files. The
  exception is that `DeckShell.tsx` is shared by US5 and US6, so do those in sequence.

## Parallel example: User Story 1

```text
Task: "T018 Door.tsx and Door.module.css (server component, uncontrolled field)"
Task: "T022 DeckBar.tsx (nav, home link, count, previous and next, full screen)"
Task: "T027 films.ts (click-to-play swap, pause on slide change)"
```

## Implementation Strategy

### MVP (US1 only)

Phase 1 → Phase 2 → Phase 3. At that point the fixture deck works end to end locally and on a
preview. Stop and check it against the independent test.

### Incremental delivery

1. **US2 next.** Without it no real deck can ship, so it completes P1.
2. **US3 and US4,** which are small.
3. **US5,** measuring, whose checks need the Pro move.
4. **US6 and US7.**
5. **Gates, the PR and the merge.**
6. **Production rehearsal** (T060).
7. **The first real deck** (T066), published from a Claude session, never committed here.

## Notes

- Never edit `src/app/(en)/deck/**` or `src/components/deck/**`. They're imported only (FR-042).
- Verify against a **production build**, not dev. The door's uncontrolled field exists because
  of the production-only keystroke bug (memory note).
- Commit after each task or logical group. Never stage the tracked `.DS_Store` files.
