# Verification: Company decks (012)

## MVP: Phases 1–3 (2026-12-15)

**Environment**:
- a local production build with `DECK_STORE=fixture`, `DECK_SLUG=ci`, the CI placeholder
  secrets, and Ask Jason on with its stand-in;
- served with `next start -p 3100`;
- every deck is fictional (`src/content/decks-example/`).

### Routing and access (T017, T028): curl against the build

| # | Check | Result |
|---|---|---|
| 1 | 008 slide `/deck/ci/intro/cover` | 200, unchanged (still built ahead of time) |
| 2 | `/company-deck/example` directly | 404 |
| 3 | Door `/deck/example` | Shows "Example Ltd". 0 role names or slide text in its HTML. `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex` |
| 4 | Wrong passphrase | 303 → `/deck/example?e=wrong&via=cv` |
| 5 | `Blue-Harbour` | 303 → `/deck/example/design-lead?u=1`. Sets `deck_design-lead` and `deck_via`. |
| 6–7 | Deck address after unlock | 307 → first slide |
| 8 | Slide unlocked | All 4 slides in the document, 3 of them `hidden` |
| 9 | Slide without cookie | 307 → door, with `next` set to that slide |
| 10–12 | Film: with cookie / `Range: bytes=0-99` / no cookie | 200 / 206 with `Content-Range` and `Cache-Control: private, max-age=3600` / 404 |
| 13 | `design-lead` unlock opening `research-lead` | 307 → door |
| 14 | `r42` for job `R-0042` | 303 → `research-lead` |
| 15–16 | Retired role; retired door | "This deck has been retired" |
| 17 | Unknown company | Neutral door, "Enter your passphrase" |
| 18 | `?u=1` with no cookie (cookies off) | 303 → `/deck/example?e=cookies` |
| 19 | Unknown slide | 404, with "That slide isn't in this deck" |
| 20 | `next=https://evil.example/x` | Ignored: sent to the deck's own first slide |
| 21 | `next=/deck/example/design-lead/links` | Kept |
| 22 | Throttle: 11 wrong tries | Door says to wait. The right passphrase is refused while throttled. |
| 23 | Door while holding one unlock | 307 → that deck |

### In the browser (T028)

- **Keyboard:** type the passphrase, press Return; → and PageDown move forward, PageUp goes
  back, End goes to the last slide. The address, the document title (`<slide> · Example Ltd`) and
  the live region ("Slide 4 of 4: Thank you for reading") all follow.
- **Films:**
  - A click swaps in the video from the protected media address, and it plays.
  - Leaving the slide pauses it, and returning finds it where it stopped.
  - **Bug found and fixed:** React 19 rewrote each slide's `innerHTML` on every render, because
    the `{__html}` object was new each time. That reset a playing film. The objects are now
    memoized once per deck.
- **No site chrome** on deck pages: no header, Ask Jason, configuration bar or palette.
- **Stage size**, the slide box against the bar:

  | Window | Slide box |
  |---|---|
  | 1280×720 | 1195×672, letterboxed at the sides |
  | 1440×900 | 1440×810 |
  | 1920×1200 | 1920×1080 |

  In every case the slide sits fully above the bar.
- **JavaScript off** (Playwright): `R-0042` through the form opens `research-lead`. The current
  slide renders at a stepped zoom, and the bar's next link moves to the next slide.
- **Console:** no errors.

### Accessibility and layout shift (early scan before T054)

axe, with the WCAG 2.1 A and AA tags, found **0 violations** on:
- the door;
- the door after a wrong passphrase;
- the first, image and last slides;
- the not-found slide;
- the retired deck;
- the retired door;
- the neutral door.

Layout shift on the first slide is **0**.

### Checks

- `npx tsc --noEmit`: clean.
- Biome: clean on every new file.
- `scripts/check-decks.mjs`: passes. That covers the normalization table, cookie round trips
  (cross-company and cross-role rejected), and the fixture registry, manifests and passphrases.

### Not yet checked

- Safari: film playback and seeking from the store. This needs a Mac Safari pass. Range answers
  are proven in Chromium (206).
- VoiceOver (T057).
- Lighthouse (T056).
- The phone stack (US6).
- Everything that needs the private store or the Pro plan (T033, T046, T060).

### Changes from the plan, kept deliberately

1. **Own stage, not 008's `Stage`.**
   - 008's stage scales to the full window, so the bar would have covered the bottom of every
     slide.
   - `CompanyDeckShell` has its own pre-paint scale script that leaves 48px for the bar.
   - 008's files are untouched.
2. **Redirects, not error statuses, from the unlock handler.**
   - A route handler can't render the door component, so a wrong passphrase and a throttled
     door answer 303 to the door with `?e=wrong` or `?e=wait`, not 401 or 429.
   - The cookies-off case is caught by the middleware: `?u=1` arriving without the unlock cookie.
3. **Retired pages answer 200, not 410.** App Router pages can't set a 410. The media handler
   still answers 404 for retired decks, so nothing of a retired deck is served.
4. **Slides are wrapped.** Each slide is a `div` with `role="group"` and
   `aria-roledescription="slide"` wrapping the published `<section>`. The current slide comes
   from `useSelectedLayoutSegment()`, so no extra context is needed.
5. **Reserved names.** A role can't be named `unlock` (the door's handler) and a slide can't be
   named `media`.
6. **With `DECK_STORE` unset there are no decks.** Production keeps deploying before Jason's
   store setup (T006). Only `fixture` is refused in production.

## US2: publishing (2026-12-15)

**Converter** (`scripts/lib/deck-convert.mjs`). The fixture is now produced by it:
- The fictional sources, in Claude's artifact format, are in `src/content/decks-example/source/`.
- Publishing them with `--store-dir … --version fixture` wrote `src/content/decks-example/decks/`.
- `check-decks.mjs` passes on that output.

What the converter did to the fictional design deck:
- The font names (`Petrona`, `'DM Mono'`, `'Funnel Sans'`) now point at the site's font
  variables.
- `/_blob/<id>` became the deck's protected media addresses.
- The film `<img data-video>` became a click-to-play button.
- `deck.css` is scoped to `.company-deck`.
- Speaker notes were removed and reported.
- Pictures gained `width`, `height`, `loading` and `decoding`.

**Publish rehearsal** against a production build serving a scratch store
(`DECK_FIXTURE_ROOT`, `--store-dir`, `--base http://localhost:3100`):

| Step | Result |
|---|---|
| First publish of a new fictional company | Published, and the check passed (door, 4 slides, 3 files) in under a second. Well inside SC-002. |
| Republish with a changed slide | The check passed. An existing unlock still opens the deck and sees the revised text. |
| `--new-passphrase` | Generation bumped. The old unlock is sent to the door. The check passed with the new passphrase. |
| `retire`, with its check | The slides show the retired notice and the media answers 404. The check passed. |
| `restore` | The door is live again. |
| A passphrase already used at the company | Refused: "That passphrase already opens design-lead." Nothing written. |
| Reserved company `owner` | Refused. Nothing written. |
| Check against an unreachable site | Reported as FAILED, with the reason. Exit code 2. |
| History copy (`manifest.json`, `media.json`) | Holds no passphrase, salt or hash |

**Bug found and fixed:** two publishes within the same second got the same version name, so
the second overwrote the first. On the Blob store, `allowOverwrite: false` would have failed
halfway through. Version names now never repeat.

**Leak check** (`scripts/check-deck-leaks.mjs`): passes on the repository's 1,016 tracked files.
A planted `{"format": "company-deck/1"}` file fails it. It now runs in CI.

**Not yet done:**
- T033, the rehearsal against a real private Blob store. It needs the store and the four deck
  variables in the Hypoth team (quickstart §1 steps 4–5). The Blob SDK path (`put`, `get` and
  `head` with `access: "private"`) hasn't run yet.
- `~/Repos/cortex/decks/README.md` and `.gitignore` are written but not committed. Cortex is on
  the `site-011-klaviyo-facts` branch, so they wait for Jason to say where.

## Vercel transfer (2026-12-15, Jason)

- `jasongrant-me` is now in the Hypoth team (`hypoth-ai`), with `jasongrant.me`,
  `www.jasongrant.me` (308 to the apex) and its deployments.
- Its environment variable names are all present (checked with the CLI, names only).
- `cortex-chat` is still in the Hobby team.
- The analytics query API still answers "Web Analytics not found", for page views as well as
  events. Web Analytics probably needs switching on again for the project in its new team.

## The real private store (2026-12-15)

**Setup.** Jason connected a private Blob store to `jasongrant-me` (Hypoth team) for Production,
Preview and Development, with the read-write token. He added `DECK_STORE`, `DECK_COOKIE_SECRET`
and `DECK_OWNER_SECRET` as Sensitive, and moved `cortex-chat` to the Hypoth team. After the move,
`api.jasongrant.me/api/health` answers `chat: ok`.

**Credentials for publishing.**
- Vercel pulls Sensitive variables as `[SENSITIVE]`, so the publish script now ignores
  placeholders.
- It signs in with `BLOB_READ_WRITE_TOKEN` when that is real. Otherwise it uses the pulled
  12-hour `VERCEL_OIDC_TOKEN` with `BLOB_STORE_ID`.
- That OIDC token is always issued for Development, so the store has to be connected to
  Development too. Before that, it was refused with a 403.

**Test publish of the fictional deck** to the real store, as `rehearsal-co/lead` with passphrase
`green lantern` (both fictional): published in 2 seconds, with 4 slides and 3 files.
`list` shows it live.

**Read back the way `src/lib/decks/store.ts` reads:**

| Request | Result |
|---|---|
| Registry, with the token | 200 |
| Slide, with the token | 200, and the content is right |
| Film with `Range: bytes=0-99` | **206**, `Content-Range: bytes 0-99/14636`, `Accept-Ranges: bytes`. The store honours ranges itself, so research R7's slicing fallback isn't needed. |
| Registry, without the token | 403 (the store is private) |

**`DECK_BLOB_BASE` is now optional.** The store's address equals `https://<BLOB_STORE_ID without
"store_", lower case>.private.blob.vercel-storage.com`, which was checked against the real
store. `store.ts` derives it when `DECK_BLOB_BASE` is unset, and the build guard accepts either.

**T033 finished on 2026-12-16:** the preview walk-through is below, and `rehearsal-co/lead` is
retired, so nothing fictional answers at `/deck/rehearsal-co` once this merges.

## Preview walk-through against the real store (2026-12-15, PR #20)

- **First preview: every door was neutral.** The new store-read warning in the server log said:
  "couldn't read decks/registry.json (HTTP 400); address DECK_BLOB_BASE, MALFORMED".
  - The hand-entered `DECK_BLOB_BASE` wasn't a bare store address, and it overrode the correct
    derived one.
  - Jason removed it from Production and Preview. The site now derives the address from
    `BLOB_STORE_ID`.
- **Preview `6785d61`**, with the fictional `rehearsal-co/lead`, passphrase `green lantern`:
  - the door names the company;
  - the secondary **Visit jasongrant.me** button links to
    `/?utm_source=deck&utm_campaign=rehearsal-co`;
  - a wrong passphrase gets a 303 with `e=wrong`;
  - `Green-Lantern` gets a 303 to the deck, then a 307 to the first slide;
  - the slide renders;
  - the film answers 206 to a byte range;
  - without the unlock, the film answers 404 and the slide redirects to the door with `next`.
- **Door design change** at Jason's request: a secondary, outlined **Visit jasongrant.me** button
  beside **Open the deck**. On the neutral door it links to `/` without tags.
- **Retired 2026-12-16** at Jason's word: see "Rehearsal deck retired" below.
- **After Jason removed `DECK_BLOB_BASE` from Production and Preview**, a redeployed preview
  (`dpl_7BibWoyUoYoFv6XkhkjXTBFzAxfJ`, now the branch alias) still opens the fictional door. The
  store address derived from `BLOB_STORE_ID` works on Vercel. No deck variable depends on a
  hand-typed address any more.

## Jason's feedback on the preview (2026-12-16)

- **Full screen kept focus.** After clicking **Full screen** and pressing →, the slide changed but
  the button drew a focus ring. Bar controls clicked with a mouse now give up focus; pressed from
  the keyboard they keep it.
  - Checked in the browser: after a click on Full screen and →, focus is on the body and the
    slide changed. With the button focused from the keyboard and Enter pressed, focus stays on it.
- **No all caps.** The site dropped all caps in 010 (`2f1ce02`). The bar, the door's labels and
  the not-found slide now use sentence case and normal tracking. Slide content is untouched; the
  fictional fixture's cover labels are still capitals because its artifact sets them.
- **"Jason Grant · jasongrant.me" read as repetitive.** It is now *Jason Grant · Home*, in the bar,
  on the door and on the retired notice.
- **A way back to the deck** (FR-044). Each slide shown sets `jg_deck` at `/`. The header adds a
  *Deck* link, translated in every language, to the last slide seen.
  - Checked in the browser:
    - no link before any deck is opened;
    - *Deck* on `/` and *Présentation* on `/fr/experience`, both pointing at the last slide;
    - the link opens that slide;
    - the retired `example/ops-lead` notice clears a cookie pointing at it, and the link goes.
  - Local production build: the site's pages are still static (○ and ●).
  - `scripts/check-header.mjs` now runs with the link showing: 378 layouts, no overlap, nothing
    clipped.
  - axe: 0 violations on the 9 deck pages. CLS on the first slide is 0.
  - `tsc`, Biome on the changed files, `check-translations`, `check-decks` and `check-deck-leaks`
    pass.

## No all caps in slides either (2026-12-16)

Jason chose to take all caps out of the slides too (FR-027a).
- **What the publisher does:**
  - drops `text-transform: uppercase` and small caps from slide styles and `deck.css`;
  - in the same place, drops any positive letter spacing set alongside them, so the text shows as
    typed;
  - keeps negative heading tracking;
  - lists each change under "Removed or changed";
  - lists text typed in capitals under "To fix in the artifact", without changing it.
- **Fixture regenerated with it:** every slide that set caps is reported. No `uppercase` is left in
  `decks/`, and `check-decks` now fails if any comes back.
- **In the browser:** no element on the 4 slides of `example/design-lead` computes to uppercase or
  small caps.
- **Checks:**
  - `check-decks`, including new cases for these rules, passes;
  - `check-deck-leaks` passes;
  - `tsc` passes;
  - axe finds 0 violations on the 9 deck pages.

## Rehearsal deck retired (2026-12-16, T033)

- `npm run deck:publish -- retire --company rehearsal-co --role lead` marked the deck retired in
  the real store's registry. `list` shows it as `retired`.
- The command's own check runs against jasongrant.me, which doesn't serve company decks until this
  PR merges, so it reported "the deck still answers as live". That is expected before merge. The
  check was repeated by hand on the branch preview (`baacb97`):
  - `/deck/rehearsal-co/lead/cover` shows "This deck has been retired".
  - `/deck/rehearsal-co` shows the retired notice and no passphrase field (FR-039). The first
    fetch still showed the door: the site's 60-second registry cache, as the quickstart says.
  - Its picture and film answer 404.
- The deck's files stay in the store under its version, so `restore` can bring it back.

## US3: one company, two roles (2026-12-16, T036–T037)

**T036, in `check-decks` on the fixture.** The unlock handler's matching moved into
`matchPassphrase` (`access.ts`), so the check runs the rules the routes use:
- `blue harbour` and `Blue-Harbour` open `design-lead`; `R-0042`, `r42` and `#42` open
  `research-lead`.
- Nothing opens with a retired deck's phrase, another company's phrase, an empty passphrase, at
  the retired `example-closed` door, or at an unknown company.
- A `design-lead` unlock opens `design-lead`, not `research-lead`, even renamed to
  `deck_research-lead`. Copied to a second company with the same role, its signature fails.
- Three deliberate breaks were each caught, then undone: the signature without the company, a
  matcher that tries every company, and access that ignores the cookie.

**T037, by hand against the local production build (fixture store), with fresh cookie jars.**

| Case | Result |
|---|---|
| `blue harbour` at `example` | 303 to `design-lead`, unlock for `design-lead` only |
| `R-0042` and `r42` at `example` | 303 to `research-lead` |
| `night ferry` and `blue harbour` at `example-closed` | 303 back to the door with `e=wrong`, no unlock |
| `design-lead` unlock, `research-lead` slide | 307 to the door with `next` |
| `research-lead` unlock, `design-lead` film or picture | 404 |
| `research-lead` unlock renamed `deck_design-lead` | 404 |
| No cookie, any file | 404 |

**What it found: one unlock trapped the visitor.** The door sent anyone holding one unlock
straight into that deck, even arriving from a link to another role. So a recruiter who opened
the first role's deck could not type the second role's passphrase for 30 days. Jason chose to
show the door instead, listing the decks they hold beside the passphrase field (FR-008, US1
scenario 5, US3 scenario 4, `contracts/routes.md`). A link to a slide of a held deck still
opens directly.

After the change, on a rebuilt server:
- One unlock, bare door: 200, *Your decks* lists Design lead, and the field reads *Passphrase for
  another deck*.
- In the browser, `R-0042` typed there opens `research-lead/cover`, and the door then lists both.
- `next` for a held deck: 307 to that slide. `next` for another role: the door.
- axe: 0 violations on 11 pages, now including the door with one and two decks held. CLS 0.
- `tsc`, `check-decks` and `check-deck-leaks` pass.

## US4: from the deck to the site (2026-12-16, T038–T040)

**What changed.**
- `src/lib/decks/links.ts` rewrites slide links at serve time:
  - links to jasongrant.me become site-relative, gain `utm_source=deck&utm_campaign=<company>`
    and stay in the same tab;
  - other sites open in a new tab, untagged.
- The bar was already tagged. The door's *Jason Grant · Home* link and both links on the retired
  notice were plain `/`, and are now tagged too. The neutral door stays untagged.

**`check-decks` §7.** It covers:
- the home page;
- a kept query and fragment;
- `www.` and a replaced campaign;
- site-relative paths;
- another site;
- a look-alike host (`jasongrant.me.example.com`);
- in-page anchors;
- kept attributes;
- every link on the fixture's closing slide.

Letting any host count as the site was caught, then undone.

**By hand, local production build with the fixture store:**
- The closing slide's two site links read `/?utm_source=deck&utm_campaign=example` and
  `/work?utm_source=deck&utm_campaign=example`, with no `target`. `example.com` has
  `target="_blank"` and `rel="noopener noreferrer"` and no tags.
- Clicking *jasongrant.me/work* opened `/work?utm_source=deck&utm_campaign=example` in the same
  tab.
- **Independent test:** from the picture slide, *Jason Grant · Home* opened
  `/?utm_source=deck&utm_campaign=example` in the same tab.
- Door, retired door (`example-closed`) and retired deck (`ops-lead`) link home with their
  company's tags. The neutral door (`/deck/nobody`) links to `/`.
- axe: 0 violations on 11 pages; CLS 0. `tsc`, `check-decks` and `check-deck-leaks` pass.

**Not yet seen:** the tagged visits in Vercel's analytics. That belongs to US5 (T046), once this
is on a deployment with real visits.

## US5: the reading funnel and the owner flag (2026-12-16, T041–T045)

**What's built.**
- `SiteAnalytics` replaces `<Analytics />` in every route tree. Its `beforeSend` drops every
  page view and event while `jg_owner=1` is set, and any `/deck/owner/` address.
- `/deck/owner/<secret>` and `/off` set and clear the flag. Any other secret gets an empty 404.
- The unlock handler sends `deck_unlock` and `deck_unlock_failed` after the response.
- `DoorEvent` sends `deck_door` on a live door.
- `useDeckEvents` sends `deck_slide`, `deck_complete`, `deck_film`, `deck_exit` and `deck_time`.
- `check-decks` §8 covers the time bands at each edge, the channel and owner cookies read exactly,
  and `owner` being reserved.

**Scripted walk, local production build, `window.va` stubbed to record.** As a visitor, starting
at `/deck/example?via=cv`: a wrong passphrase, then `blue harbour`, then →, →, play the film, →,
←, →, six seconds, then *Jason Grant · Home*. Every event arrived once:

| Event | Values |
|---|---|
| `deck_door` | `example`, `cv`. Once: the door's reload after the wrong passphrase sent nothing. |
| `deck_unlock_failed` (server log) | `example`, `cv` |
| `deck_unlock` (server log) | `example/design-lead`, `cv` |
| `deck_slide` | n = 1, 2, 3, 4. Going back to 3 sent nothing new. |
| `deck_film` | `example/design-lead`, `film` |
| `deck_complete` | `example/design-lead`, `cv` |
| `deck_exit` | `example/design-lead`, 4 |
| `deck_time` | `example/design-lead`, `lt30s` |

**The owner, in a fresh browser.**
- `/deck/owner/not-the-secret` gave an empty 404, and `/company-deck/owner/<secret>` gave 404.
- The right secret gave a 303 to `/`, setting `jg_owner=1` on `/`.
- The same walk sent **no** browser events and printed no server events.
- `/off` gave a 303 and cleared the cookie.

**Elsewhere.** A passphrase posted to the neutral door (`/deck/nobody`) or the retired
`example-closed` printed no server event. axe: 0 violations on 11 pages. `tsc`, Biome on the
changed files, `check-decks` and `check-deck-leaks` pass.

**On the branch preview (`d15a1b7`, on Vercel, so the real analytics script runs):**
- Analytics loads through `SiteAnalytics`: `script.js` 200, and the home page's page view
  posted (`/_vercel/insights/view` 200).
- With `jg_owner=1` set by hand (the production secret isn't on this machine; the route itself
  was checked locally), neither a full load of `/experience` nor a click through to `/work` sent
  anything. The script still loaded.
- With the flag cleared, `/writing` posted its page view again.
- No deck is live in the real store, so the deck events wait for T046.

**Still to do (T046, after merge, on production):**
- see each event arrive in Vercel through `aggregate_events`;
- confirm the owner flag keeps a real browser out;
- confirm `deck_time` arrives from Safari.

## US6: the phone stack (2026-12-16, T047–T050)

**Scripted with Playwright against the local production build (fixture store),** phones as touch
devices at 3× density.

| Size | Mode | Slides shown | Slide size | Sideways overflow | Banner | CLS |
|---|---|---|---|---|---|---|
| 375×812 portrait | stack | 4, none `hidden` | 375×213 (16:9 plus hairlines) | no | yes | 0 |
| 390×844 portrait | stack | 4, none `hidden` | 390×221 | no | yes | 0 |
| 812×375 landscape | stage | 1 | 581×327 | no | no | 0 |
| 844×390 landscape | stage | 1 | 608×342 | no | no | 0 |
| 1440×900 laptop | stage | 1 | 1440×810 | no | no | 0 |

In the stack, at both phone sizes:
- scrolling to the end sent `deck_slide` for n = 1 to 4, then `deck_complete` with `via=cv`;
- tapping the film put the video in place and sent `deck_film` naming its slide;
- opening `/links` brought slide 4 fully into view. The page can't scroll far enough to put it
  at the top.

**Pinch zoom.**
- The viewport is `width=device-width, initial-scale=1`, with no maximum scale.
- `touch-action` computes to `auto` on the page, the body, a slide and its section.
- Publishing now drops any `touch-action` from slide styles, and `check-decks` checks that.

Playwright can't pinch, so a real phone should still try it once, with the manual passes (T057).

**Found and changed while checking.**
- **The bar's count goes in the stack.** It first followed the top slide in view, but about three
  slides are on screen at once, so at the end it read "2 / 4". Worse, it's a live region, so a
  screen reader would announce it on every scroll. Each stacked slide is already labelled
  "n of 4", so the count and arrows are hidden in stack mode. The bar keeps the home link.
- **Two-word capitals are now reported.** The fixture's picture slide had "JASON GRANT" typed in
  capitals, which the publisher missed because it reported only runs of three or more words.
  - It now reports any run of two or more capitalised words with one of four letters or more.
    Acronym runs such as "AI UX" or "CEO AND CTO" still pass.
  - The fixture's two cases were retyped as "Jason Grant", and no fixture slide now has typed
    capitals.

**Checks.**
- axe at 375×812: 0 violations on the door, the stack, and the stack opened at `/links`.
- axe at a laptop size: 0 violations on 11 pages.
- `tsc`, Biome on the changed files, and `check-decks` pass.

## US7: retiring and restoring (2026-12-16, T052–T053)

**`restore` gained a check.** It waits up to 2 minutes for the door to show the passphrase field
and the first slide, without an unlock, to redirect to the door. Before, only `retire` was
checked.

**Locally, against the fixture** (the fixture folder has the store's layout, so the commands ran
with `--store-dir`; the registry was put back afterwards):
- `retire example/design-lead`: check passed.
- With a valid `design-lead` cookie signed for it, the picture slide showed the retired notice and
  the picture answered 404. `blue harbour` went back to the door with `e=wrong`, and `R-0042`
  still opened `research-lead`.
- `restore example/design-lead`: check passed. The same cookie got the slide (200) and the
  picture (200) again, and `blue harbour` opened the deck.
- `restore example/ops-lead` in a copy of the store, while the server still read it as retired:
  the check failed after 2 minutes with "the deck still answers as retired" and exit code 2.

**On the real store, against the branch preview (`426a7fe`), through a share link.** The
fictional `rehearsal-co/lead` was used, with its fictional passphrase sent from a file.

| Step | Result |
|---|---|
| Before | The door showed the retired notice. |
| `restore --no-check` | The door asked for the passphrase, and the slide redirected to it (307), **68 s** later. |
| The passphrase | 303 into the deck; slide 200; picture and film 206 to a byte range |
| `retire --no-check` | For that unlocked browser: the slide showed the retired notice and the picture answered 404 **51 s** later. The film also answered 404, and the door showed the retired notice. |
| After | `list` shows `rehearsal-co/lead retired`. |

SC-008 asks for under 5 minutes; both directions took about a minute, set by the site's 60-second
registry cache.

## Films ahead of the door (2026-12-16, T067–T071)

**Why.** Most readers are in the UK, and both the function and the private store are in `iad1`
(Washington DC). Every film crossed the Atlantic on every view, through the function, with no
edge caching. The first real deck carries 11 MB, 9 MB of it in two films. Jason's master deck
carries 115 MB, with about 30 films, three of them 21, 15 and 9.5 MB. Neither has a GIF.

**Locally, against the fixture:**
- Without an unlock, the film answered 200 with the new cache headers and the edge tag; the
  picture answered 404. A `Range` request to the film answered 206.
- The door with two live decks loaded no deck media. With `research-lead` retired in a copy, so
  one deck was live, the door loaded only that deck's film.
- After the unlock, the deck loaded both pictures and the film in slide order.
- The film the door had loaded was reused by the deck from the browser's cache: no network
  fetch.
- With the deck retired, the film answered 404.
- Publishing a film made with its index at the end reported "film rearranged to start playing
  sooner (same picture)", and the published copy starts at once. A 12.1 MB film was listed under
  "To fix in the artifact".
- `check-decks` §9 checks the index-order test on hand-built boxes and the fixture's film,
  without ffmpeg.

**On the branch preview, with a fictional deck `rehearsal-co/films` (passphrase from the
environment, fictional) and generated test films:**

| Film | 1st request | 2nd | 3rd |
|---|---|---|---|
| 3.2 MB | MISS | HIT | HIT |
| 9.9 MB | MISS | HIT | HIT |
| 10.2 MB | MISS | MISS | MISS |

- Byte ranges from the start, middle and end of the cached film came back as `206` with
  `x-vercel-cache: HIT`, which is what Safari needs.
- A picture without an unlock: 404.
- In a browser with an on-disk cache:
  - the door loaded the 9.9 MB film while the passphrase was typed;
  - after the unlock, the deck took the film from the browser's cache;
  - pictures came from the network, as they need the unlock.

  Playwright's default contexts cache in memory with a small per-file limit, and fetched it
  again from the edge, which still answered `HIT`.
- `retire` on the real store printed "Its films are gone from the edge cache". The cached film
  answered **404 immediately**, and again at 3 s and 7 s (`x-vercel-cache: REVALIDATED`). The
  fresh registry read meant it didn't wait out the 60-second cache.
- `rehearsal-co/films` is retired; `list` shows both rehearsal decks retired.

**Not measured:** time from a UK connection. Every request here came from near Washington.

## Polish gates (2026-12-16, T054–T058)

**T054, axe.** `scripts/axe-check.mjs` now scans the company decks in English, at desktop and
375×812. It unlocks through the form with the fixture passphrase. Run on its own against the
fixture build: **16 scans, 0 violations**. They cover:
- the door, and the door after a wrong passphrase;
- the first slide (the stack on a phone);
- the film playing, and the last slide (desktop);
- the door listing the deck held;
- the retired `ops-lead`, the retired `example-closed` and the neutral `/deck/nobody`.

**T055 and T056, Lighthouse**, local, with the Lighthouse CI the gates use. Desktop ran with its
preset; mobile at CPU slowdown 4.6 (memory note). Three runs each:

| Page | Preset | Perf | A11y | BP | CLS |
|---|---|---|---|---|---|
| `/deck/example` | desktop | 100 | 100 | 100 | 0 |
| `/deck/example/design-lead/cover` | desktop | 100 | 100 | 100 | 0 |
| `/deck/example/design-lead/picture` | desktop | 100 | 100 | 100 | 0 |
| `/deck/example` | mobile | 98 | 100 | 100 | 0 |

- **First plan changed.** `gate-urls.mjs` first unlocked the slides with a `Cookie` in
  Lighthouse's `extraHeaders`, as the contract said. Chrome sends such a header with the page
  but not with what the page loads. The pictures and the background loading answered 404, and
  Best Practices fell to 96 on console errors: the gate was measuring a broken slide.
- **The fix.** With `DECK_STORE=fixture` only, the unlock route also answers GET. The gate opens
  each slide through `/deck/example/unlock?passphrase=blue+harbour&next=…`, which sets a real
  cookie. Production refuses fixture mode at build time, and anywhere else the GET answers 404.
- **CI bug found and fixed.** The workflow gave the fixture settings only to its build steps.
  The server reads `DECK_STORE` and the cookie secret when it runs, so in CI the Lighthouse and
  axe servers would have shown only neutral doors. All three server steps now get them.

**T057, the parts a script can do**, all on the fixture build:
- **Keyboard:**
  - the door's Tab order is *Jason Grant · Home*, then the field, *Open the deck*, then *Visit
    jasongrant.me*;
  - Enter in the field unlocks;
  - →, Space and PageDown move on, and Home and End jump;
  - on the film slide, Tab reaches the film first, then the bar;
  - Enter plays the film and moves focus to it, with a 6 px ring.
- **JavaScript off:**
  - the form still unlocks;
  - one slide shows at a time;
  - the bar's *Next slide* link moves on, and the picture slide shows its picture.
- **Visual:** screenshots of the door and every fixture slide at 1920×1080, and the stack at
  375×812, were given to Jason for the side-by-side with the source.
- **Still Jason's:** VoiceOver, Safari films, a real phone (stack, pinch zoom, a tapped film),
  and that side-by-side.

**T058.**
- `tsc` passes.
- Biome passes on all 57 code files the branch changes. Biome on the whole repo still fails only
  on files outside this feature, as before.
- `check-decks` and `check-deck-leaks` pass.
- A sweep of the branch's diff (10,156 lines), every commit message and the PR description found
  none of Jason's application companies, nor the first deck's passphrase. The list was kept
  outside the repo.

## Jason's Safari and phone passes (2026-12-16, T028 and T057)

On the branch preview (`e1e46d5`, through a share link), with the fictional `rehearsal-co/films`
deck live in the real store: Jason reported that **Safari and mobile work great**. Safari covers
the 9.9 MB test film playing and seeking. The phone covers the stack, pinch zoom and a tapped
film. Still to do: VoiceOver, and the visual side-by-side with the source. Then retire
`rehearsal-co/films` (T057a).

**Test deck retired (T057a).** `retire` cleared the deck's edge tag. On the preview, the film
answered 404 at once. The door showed the retired notice within 10 s, and a slide opened with
the earlier unlock showed it too. `list` shows both `rehearsal-co` decks retired, so nothing
fictional answers at `/deck/rehearsal-co` once this merges.

## Analytics after the Pro move (2026-12-16, T006 and T063)

- **Jason's dashboard:** production Web Analytics for the last 24 hours shows 4 visitors and 27
  page views.
- **The query API agrees**, read with `vercel api` on `/v1/query/web-analytics/visits/aggregate`.
  The top pages match the dashboard: `/experience` and `/work/call-voicemail-cards`, 2 visitors
  each.
- **The site's own `link_click` events now arrive:** 19 since 1 December, from 3 visitors.
  On the Hobby plan they were sent but never recorded, so the Pro move fixed that (T063).
- **The MCP connector** still answers "Web Analytics not found" for this project, with the team
  and project IDs given exactly. The quickstart now reads the numbers through the CLI.
- **Deck events** (`deck_*`) can't appear until the feature is on production; that's T046.


## Sound and captions (2026-12-16, T073–T080)

**Environment**: a local production build with the fixture env vars (`decks-verify` in
`.claude/launch.json`, port 3100), driven by a Playwright script in Microsoft Edge, because
Playwright's own Chromium can't decode H.264. The film is the fixture's `story` placeholder: an
8-second gradient with a quiet tone standing in for a voice, and three invented cues.

### User Story 8 and the edge cases: 39 of 39 checks passed

| # | Check | Result |
|---|---|---|
| 1 | `story` opens (SC2) | Playing within a second, `muted`, track `showing`, 3 cues loaded |
| 2 | Controls while muted (SC3) | *Sound on* shown; sound button `aria-pressed=false`; captions button hidden; buttons 40×40 on screen |
| 3 | *Sound on* (SC3, SC4) | Unmuted without a restart (0.56 s → 1.27 s); track `hidden`; captions button shown; prompt gone; a mouse click leaves no focus |
| 4 | → to `film` (SC1, FR-014) | `story` paused; `film` plays with sound; it has no caption file, so no captions button and no prompt |
| 5 | ← back to `story` | Plays on from where it stopped, with sound |
| 6 | Captions button (SC4) | Track `showing`, `aria-pressed=true` |
| 7 | Sound button again (SC1, SC4) | Every film muted; captions show; *Sound on* back |
| 8 | Pause (FR-014d) | Paused, label *Play film*; still paused after → and ←; a click on the picture plays it |
| 9 | Keyboard (FR-014e) | Space on the focused sound button presses it and the slide stays; focus stays. Enter on *Sound on* moves focus to the film's sound button |
| 10 | Events | `deck_sound {deck: example/design-lead, film: story}` once; `deck_film` once per film |
| 11 | Reload (FR-014a) | Muted again, *Sound on* shown |
| 12 | Reduced motion (FR-014h) | The still and its play triangle, nothing plays; a click plays it muted with captions |
| 13 | Autoplay refused (FR-014i; `play()` stubbed to refuse without activation) | The still stays; a click plays it |
| 14 | Sound refused for the next film (`play()` stubbed to refuse sound) | It plays muted, and the sound button shows off |
| 15 | Caption file answers 404 | The film plays; with sound on, no captions button |
| 16 | Film answers 404 | The still comes back with "The film couldn't play." |
| 17 | Caption file without an unlock (FR-014l) | 404; with it, 200 `text/vtt; charset=utf-8`, `private, max-age=2592000, immutable` |
| 18 | Stack at 375×480 (FR-014k) | Out of view: nothing mounted. Half in view: plays muted with captions; buttons 32×32 on screen; a tap on sound unmutes; scrolled away: paused |

**Found and fixed while checking:**
- The captions button had no icon: only the sound and pause icons were set on each render.
- In the stack, *Sound on* overlapped the corner buttons on a film about 170 pixels wide, and
  wrapped to two lines. There it now sits on one line, under the buttons and above the captions.
- **Captions shifted the layout.** Lighthouse found CLS 0.0056 on `story` (slides must hold 0):
  Chrome lays each new cue out at the top of the film, then snaps it to the bottom line, and
  counts the move. A layout-shift observer saw 0.006 a cue. The player now places cues by
  percentage, anchored by their top at 82% of the film's height, so a cue is laid out where it
  stays and a two-line cue grows downward. That holds unless the caption file sets its own
  line. The observer then saw no shifts across all three cues. *(Superseded the same day: the
  site now shows captions itself, in the bar under the film; see below.)*
- The axe gate runs Playwright's Chromium, which can't decode H.264: a film errors there and
  gives way to its still before it can be scanned. `axe-check.mjs` ignores media errors for its
  film scans only, with a comment saying why; the failure path is covered by row 16.

### Gates on the final build

| Gate | Result |
|---|---|
| TypeScript; Biome on the changed files | Clean |
| `check-decks.mjs` (with §10, captions); `check-deck-leaks.mjs` | Pass |
| axe, the company-deck section of `axe-check.mjs` (18 scans, the story film muted and after *Sound on*, the film without captions, the stack) | 0 violations |
| Lighthouse desktop (Edge headless, a single run each): `story` / `cover` / `picture` | Performance 100, Accessibility 100, Best Practices 100, CLS 0 on all three; `story` LCP 0.60 s, TBT 0 |
| The 39-check walk, rerun on the final build | 39 of 39 |

The full axe run across every page in seven languages takes over an hour; it runs in CI. Only
its deck section changed.

**Not changed, for Jason** (T081):
- Captions on an upright phone are drawn at the slide's scale: about 5 pixels high on a 375-wide
  screen, readable only by pinching in or turning the phone (turned sideways, the stage draws
  them about 9 pixels high). Muted by default makes that matter more than it did. An option, not built:
  in the stack, show the current caption as text under the slide.
- Lists in slides have no bullets: the site's `reset.css` sets `list-style: none` and
  `slide-base.css` doesn't restore it, so a `<ul>` in an artifact loses its markers on the site
  (SC-003). The fixture's theme slide shows it. It predates this change. *(Fixed the same day
  at Jason's request; see "Bullets in slides" below.)*

## One sound button, captions under the film (2026-12-16, T084)

Jason saw the first build and asked for one sound button instead of two (*Sound on* over the
first film and a sound button in every film's corner), and for the captions in a black bar under
the film rather than on the picture. Same environment as above, rebuilt.

| Check | Result |
|---|---|
| The walk, updated for the bar (42 checks) | 42 of 42 |
| Captions | In the bar, under the picture (the caption line starts at or below the film's bottom edge). One sound button per film, and no other control of the setting |
| The sound button | Reads *Sound on* while muted, *Sound off* with sound; 42 pixels high on screen at 1440×900; Enter on it keeps focus |
| The full-bleed `film` | No room under it: its bar covers its bottom edge, and the publish report says so |
| Phone stack, 375×480 | The bar fits under the story film; 32-pixel buttons, icons only |
| Layout shift, watched across all three cues | None (the caption line keeps two lines' height) |
| axe, the deck section | 18 scans, 0 violations |
| Lighthouse desktop, `story` and `film` | 100 / 100 / 100, CLS 0, LCP 0.59 s |
| `check-decks.mjs` §10, with `barCoversFilm`; `check-deck-leaks.mjs` | Pass |

## Bullets in slides (2026-12-16, T085)

The site's `reset.css` sets `list-style: none` and `padding: 0` on every list, so a `<ul>` or
`<ol>` in a published slide lost the markers and indent it has in the artifact (SC-003).
`slide-base.css` now puts back the browser's defaults inside slides: disc, then circle and square
when nested, decimal for numbered lists, and a 40px indent. They're written with `:where()`, so
they carry the lowest weight: a deck's own `deck.css` and its inline styles still decide.

| Check | Result |
|---|---|
| The fixture's `story` list | `list-style-type: disc`; its own inline `padding-left: 32px` kept |
| A list elsewhere on the site (the home page's section nav) | Still `none` |
| `check-decks.mjs` §11 (bullets and numbers restored in `slide-base.css`) | Pass |
| axe, the deck section | 18 scans, 0 violations |
