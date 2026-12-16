# Research: Company decks (012)

Phase 0 decisions. Each one gives the decision, the reasoning and what else was considered.
Nothing here names a real company: real decks are described as "a published deck", and the
fictional `example` company stands in for them.

## R1. Where `/deck/<company>` is routed, beside 008's `/deck/<secret>`

**Decision**:
- A small middleware, matched only on `/deck/:path*`, leaves 008's paths alone and rewrites every
  other `/deck/...` request to an internal route tree under `src/app/(en)/company-deck/`:
  - A path is left alone when its first segment equals `DECK_SLUG`.
  - `/deck/<company>/<role>/<slide>` becomes `/company-deck/<company>/<role>/<slide>`.
- The middleware does only routing, never authentication. Every page and handler checks the
  unlock itself, as Vercel's private-storage guidance says to.
- A request made to `/company-deck/...` directly is answered with a 404 by the same middleware.
  Its matcher includes that path. Rewritten requests carry an internal header, `x-company-deck: 1`,
  which the pages also require.

**Rationale**:
- 008's tree is `/deck/[secret]/[section]/[slide]`: statically generated, with
  `dynamicParams = false`. Company decks have the same shape (`[company]/[role]/[slide]`) but are
  rendered on request. One dynamic segment can't serve both without merging two unrelated route
  trees and making 008 dynamic.
- A rewrite keeps 008 byte-for-byte unchanged (FR-042, SC-009). It costs one edge function on
  `/deck` paths only.

**Alternatives considered**:
- Rename 008's folder to `[id]` and branch inside each page: this mixes static and dynamic
  rendering in one tree, and touches 008.
- Move 008 to a new path: this breaks links Jason has shared.
- Give company decks another prefix, such as `/d/<company>`: the spec and the CVs say
  `/deck/<company>`.

## R2. Private storage, and reading it without a new runtime dependency

**Decision**:
- **The store.** One private Vercel Blob store, connected to the `jasongrant-me` project.
- **Reading at runtime.** The site uses plain `fetch` against the store's private host with
  `Authorization: Bearer ${BLOB_READ_WRITE_TOKEN}`, through a two-function adapter
  (`readJson`, `readStream`) in `src/lib/decks/store.ts`.
- **Writing.** The publish script uses `@vercel/blob`, added as a **devDependency** only.
- **Fixture store.** A second adapter, chosen by `DECK_STORE=fixture`, reads the fictional
  `example` company from `src/content/decks-example/`. It's used for local development and CI.
- **Production.** It refuses to start with `DECK_STORE=fixture`. The build fails, as 009's private
  mode does.

**Rationale**:
- Vercel documents private blobs read on the server with the store token, or with OIDC, from a
  route handler that does its own authentication. That's this design.
- Plain `fetch` keeps the runtime free of a new package (constitution, Stack). It also lets media
  requests forward the browser's `Range` header unchanged (R7).

**Alternatives considered**:
- Cortex alone, pulled at build time: it needs a GitHub token in Vercel, and every publish needs
  a deploy. That breaks FR-026 and FR-041.
- A public Blob store with unguessable paths: media would be fetchable without an unlock, which
  breaks FR-021.
- Edge Config for the registry: one more product for something one JSON file does.

## R3. The registry, versioning and how quickly changes show

**Decision**:
- `decks/registry.json` lists every company and deck, with each deck's status, passphrase hash,
  unlock generation and current version id.
- Each published version is immutable under `decks/<company>/<role>/<version>/`. Media is
  content-addressed under `decks/<company>/<role>/media/` and shared across versions.
- Publishing uploads the new version first and rewrites the registry last, so a half-finished
  publish is never visible.
- Server reads use Next's data cache with `revalidate: 60`.

**Rationale**:
- Flipping one pointer makes republishing and retiring atomic.
- The 60-second cache bounds both the cost and the delay. A change shows within a minute, which
  meets SC-008's five minutes with room to spare.
- It also means no revalidation endpoint to secure.

**Alternatives considered**:
- Overwriting slides in place: a reader mid-deck could see half-old, half-new slides.
- An authenticated `revalidateTag` endpoint: another secret, for a gain of under a minute.

## R4. Passphrases: normalization and hashing

**Decision**:
- **Normalize** by lowercasing, then removing spaces, hyphens, underscores and `#`.
  - A job-number passphrase (`kind: "job"`) also drops a leading `r`, `jr` or `req` and leading
    zeros.
- **Hash** with `scrypt` from `node:crypto` (N=2^14, r=8, p=1, 32-byte key), using a 16-byte
  random salt for each deck.
- **Compare** with `timingSafeEqual`.
- **Shared code.** The same normalization module is used by the server and the publish script.
  Node 24 runs the TypeScript file directly.
- **Checking normalization.** `scripts/check-decks.mjs` runs a fixed table of inputs. Like the
  other check scripts, it's a script, not a test suite (Principle III).

**Rationale**:
- No dependency. A company has a handful of decks, so trying each salt costs about 50 ms per
  deck per attempt, which is fine.
- A slow hash keeps a leaked registry from yielding passphrases by brute force. Short phrases
  would fall quickly to a fast hash.

**Alternatives considered**:
- SHA-256 with a pepper: fast, so offline guessing is cheap.
- bcrypt or argon2 packages: a native or wasm dependency for no gain over `scrypt`.

## R5. The unlock cookie

**Decision**:
- **One cookie per deck:**
  - name `deck_<role>`;
  - path `/deck/<company>`;
  - `HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`;
  - value `v1.<role>.<expiry-unix>.<generation>.<hmac>`.
- **The HMAC** is HMAC-SHA256 over `<company>|<role>|<expiry>|<generation>`, keyed with
  `DECK_COOKIE_SECRET` (at least 32 characters, never committed). The company is in the signed
  text, so a cookie can't be moved between companies.
- **`generation`** is a number on the deck in the registry:
  - Republishing keeps it, so existing unlocks stay valid (FR-032).
  - Changing the passphrase on purpose bumps it, which ends every existing unlock.
- **Retirement** is checked on every request against the registry. A valid cookie for a retired
  deck still gets the retired notice.

**Rationale**:
- Scoping the path to the company lets the door see that company's unlocks (FR-008) and no
  other company's.
- The cookie holds no identity (FR-025).

**Alternatives considered**:
- A server-side session store: it needs a database for 30-day flags.
- A JWT library: a dependency for one HMAC.

## R6. Wrong-passphrase throttling

**Decision**:
- **A signed attempts cookie per browser.** `deck_tries`, path `/deck/<company>`, holds a count
  and the start of the window, signed with the same secret.
- **The limit.** After 10 failures in 10 minutes, the door refuses for 5 minutes (FR-007).
- **Known gap.** Clearing cookies resets the count. That's accepted, and the spec says why: the
  passphrase is a gate, not a secret.

**Alternatives considered**:
- Per-IP counting in Redis: a store and personal data (IP addresses) for little gain.
- Vercel Firewall rate limits: they can't tell a wrong passphrase from a right one.

## R7. Serving images and films

**Decision**:
- `GET /deck/<company>/<role>/media/<file>` checks the unlock and the deck's status.
- It then fetches the blob, forwarding the browser's `Range` header, and streams the answer
  back, with the status (200 or 206), `Content-Range`, `Accept-Ranges`, `Content-Type`,
  `Content-Length`, `ETag` and `X-Content-Type-Options: nosniff`.
- The cache header is `Cache-Control: private, max-age=3600`. It's never cached on the CDN.
- **Changed 2026-12-16 (constitution v2.3.0).** Most readers are in the UK, and the function
  and the store are both in `iad1`, so every film crossed the Atlantic on every view. Films and
  GIFs are now served for a live deck without an unlock, kept at Vercel's edge (tagged per
  deck, cleared by `retire`) and in the browser for 30 days. Pictures stay behind the unlock,
  kept by the browser only. Measured on a preview: the edge caches a 9.9 MB film and serves
  byte ranges from it as `206 HIT`; it doesn't cache a 10.2 MB one. Signed Blob links were
  considered and dropped: each is new and lasts 5 minutes, so neither the browser nor the door
  could reuse one.

**Rationale**:
- Safari won't play MP4 without byte-range answers. Forwarding `Range` to the store keeps the
  function a thin pipe.
- An hour of browser cache bounds how long a retired deck's media lingers on a device that
  already fetched it. The server stops serving it at once (SC-008 is about serving).

**To verify in implementation**: that the private Blob host returns 206 for `Range`. If it
doesn't, the handler slices the stream itself. Task T0xx covers this.

## R8. Turning artifact slides into site slides

**Decision**: the publish script converts the artifact's files (`project/deck.json`,
`project/deck.css`, `project/slides/*.html`, and the `/_blob/<id>` assets read through Claude's
artifact tools) into a bundle. The conversion steps:

1. **Sanitize** each `<section>` with `sanitize-html` (a devDependency), using an allowlist.
   - It keeps: `section`, `div`, `p`, `h1`–`h3`, `ul`, `ol`, `li`, `b`, `i`, `u`, `strong`, `em`,
     `span`, `br`, `a[href^=https:]`, `img`, `table` elements, `hr`, inline `svg` drawing
     elements, and the attributes `style`, `id`, `alt`, `data-video*`, `data-transition`, and
     `aria-*`.
   - It drops: `script`, `iframe`, `object`, `x-embed`, every `on*` attribute, `javascript:` and
     `data:` URLs, and any `url(` inside `style`.
   - Every removal goes into the publish report (FR-027).
   - An `<x-embed>` makes the publish fail, with the slide named. Live embeds aren't supported in
     company decks.
2. **Rewrite media**:
   - `/_blob/<id>` becomes `/deck/<company>/<role>/media/<sha256-12>.<ext>`.
   - Each `<img>` gains `width`, `height` (from its inline size), `loading="lazy"` (except on the
     first slide) and `decoding="async"`.
3. **Rewrite fonts**. Each `font-family` declaration maps the site's three families to its font
   variables:
   - `Petrona` → `var(--font-petrona)`
   - `DM Mono` → `var(--font-dm-mono)`
   - `Funnel Sans` → `var(--font-funnel-sans)`

   A family the site doesn't host makes the publish fail (FR-017, spec Assumptions). `faces`
   entries that link to Google Fonts are ignored.
4. **Rewrite films**. An `<img data-video=…>` becomes
   `<button type="button" class="deck-film" data-film="<media-url>" data-film-name="<name>"
   data-film-captions="<caption-url>" aria-label="Play film: <alt>">` wrapping the still. The
   name is the slide id, or `<slide id>-2` and so on for a slide's later films.
   `data-film-captions` is there only when the film has a caption file (R15). The button is the
   film's resting state: what shows without scripting, under reduced motion, and when a browser
   won't start the film. The client script (R10) swaps in the player. *(Amended 2026-12-16: the
   artifact's `data-video-start` is now ignored, since every film starts muted on its own; it
   used to be forced to "click".)*
5. **Scope the CSS**. `deck.css` is rewritten so that:
   - `:root` and `body` rules apply to `.company-deck`;
   - `section` rules apply to `.company-deck .slide`.

   Only plain rules and custom properties are allowed. Any at-rule fails the publish.
6. **Pick slide titles**. Each slide's title is the text of its first `h1`, `h2` or `h3`, or else
   its id. The title is used for the slide's name to screen readers and in the page title.
7. **Record the manifest**: slide order from `deck.json`'s `order`, titles, media list with
   sha256, and the source artifact's URL and version.

**Base slide CSS.** The artifact's own defaults are reproduced in
`src/components/company-deck/slide-base.css`, scoped to `.company-deck .slide`:
- a 1920×1080 `position:relative; overflow:hidden; box-sizing:border-box` canvas;
- `h1`, `h2`, `h3` and `p` with no margins, and default sizes of 96, 64, 44 and 32px at weights
  600, 600, 600 and 400.

SC-003's side-by-side check confirms the match against the artifact's Present view.

**Alternatives considered**:
- Rendering the artifact in an iframe from claude.ai: no privacy, no analytics, and still
  someone else's domain.
- Rebuilding each deck as typed React content, as 008 does: too slow for every application, and
  it puts content in the public repo.

## R9. How a deck page is put together

**Decision**:
- **Layout** (`company-deck/[company]/[role]/layout.tsx`):
  - checks the unlock;
  - loads the manifest and **every** slide's HTML (a deck is about 50 KB of markup);
  - renders the client shell (the stage, the bar, the keyboard and the phone stack), with every
    slide in the DOM.
- **Page** (`[slide]/page.tsx`): only names the current slide.
- **Navigating between slides** is Next `Link` and `router.push`, so each slide has its own
  address, and the layout and its slides stay mounted.
- **Stage mode** shows the current slide. The others are `hidden`, so they're out of the
  accessibility tree.
- **Stack mode** (R11) shows them all.

**Rationale**:
- One render covers both modes.
- Moving between slides fetches nothing, beyond images that load lazily.
- 008's stage component, scale script and `useDeckKeyboard` are reused as they are.

## R10. Films *(rewritten 2026-12-16 for sound and captions, FR-014–FR-014l)*

**Decision**: `films.ts` exports `createFilms(root, listeners)`, a small controller the shell
mounts once, so it lives as long as the deck stays open.

- **The deck's state.** Two booleans in the controller, never stored: `sound` (off) and
  `captions` (the visitor's captions choice while sound is on; off). A reload starts again from
  off (FR-014a).
- **Which films should play.** The shell tells the controller which slides are showing:
  - on the stage, the current slide;
  - in the stack, the slides at least half in view, from the observer it already runs for
    `deck_slide`, of which only the topmost film plays (FR-014k).

  Every other film is paused.
- **The player.** When a film should play, its `.deck-film` button is swapped for a
  `.deck-film-player` holding:
  - a `<video>` with the film, the still as poster, `muted`, `playsinline`, `preload="auto"`,
    no native controls, and a `<track kind="captions" srclang="en" label="English">` when the
    button has `data-film-captions`;
  - a black bar under the film (`.deck-film-bar`), the film's width: a pause button, the
    caption line, a *Captions* button (only while sound is on and the film has captions;
    `aria-pressed`) and the one sound button, which reads *Sound on* or *Sound off*.

  *(Changed 2026-12-16 after Jason saw the first build: it had a* Sound on *button over the
  deck's first film plus a sound button in every film's corner, and captions drawn by the
  browser over the picture. He asked for one sound button, and for captions in a bar under the
  film.)* When the slide has no room under the film, the player gets `.deck-film-over` and the
  bar covers the film's bottom edge; `place()` measures that on each showing and on resize,
  because the bar's height is partly in screen pixels.

  The swap happens on the first showing, and the player stays in the slide afterwards, so
  coming back resumes it. Native controls were rejected: their mute and captions buttons would
  each control only their own film, against SC1, and their look differs by browser.
- **Captions.** The track's `mode` is always `hidden`: the browser loads it and fires
  `cuechange`, but draws nothing over the picture. The bar shows the current cue's text (voice
  tags and other markup removed) while muted, and while sound is on only if the captions choice
  is on. The caption line keeps two lines' height whatever it holds, so a cue changing moves
  nothing (CLS 0; the browser's own captions shifted the layout as each cue snapped into place).
  The cost: the visitor's system caption style doesn't apply. A track that fails to load hides
  the captions button (FR-014c, FR-014f).
- **Sound on.** The sound button sets `sound`, then sets `muted = false` on every mounted video.
  That runs inside the click, which is the activation every browser asks for. A film that
  mounts later starts with `muted` set from `sound`. If its `play()` is refused with sound
  (`NotAllowedError`), it's muted and played again, and `sound` goes back to off (FR-014i).
- **When a film waits.** Under `prefers-reduced-motion: reduce`, Save-Data or a 2G connection
  (`frugal()` from `mediaPreload.ts`), and when a muted `play()` is refused, the button stays; a
  click on it mounts the player and plays it, inside that click (FR-014h, FR-014i).
- **Pause.** The pause button, or a click on the picture, toggles it, and marks a film the
  visitor paused so that showing its slide again doesn't restart it (FR-014d).
- **Focus.** Mouse clicks on the film's buttons blur them, as the bar's do; keyboard presses keep
  focus. The deck's Space shortcut already yields to a focused button (`useDeckKeyboard`).
- **Sizes.** On the stage the bar is 80 slide pixels high, its buttons 56 (42 on screen on a
  1440-wide laptop), and they never shrink under 28 on screen (`max()` with `--cdeck-scale`).
  In the phone stack the buttons are 32 on screen, from `--cstack-scale`, and show icons only;
  captions stay at the slide's scale (FR-014k). Publishing reports a film without 80 slide
  pixels under it (`barCoversFilm`).
- **Failure.** If the video fails to load, the button and its still come back with the line
  "The film couldn't play." (unchanged).
- **Events.** `deck_film` on a film's first `play` in the visit, as before; with autoplay it now
  says the film started, muted or not. `deck_sound` the first time sound goes on in the visit,
  named by the film it was turned on from.

## R11. Phones

**Decision**:
- **When stack mode applies.** `(max-width: 899px) and (orientation: portrait)` switches to stack
  mode.
- **Scaling.** Each slide is scaled to the container width by a `--stack-scale` variable, set
  before first paint by the same script that sets 008's `--deck-scale`. That keeps layout shift
  at 0.
- **The banner** is a static element above the stack.
- **Pinch zoom.** The viewport already allows zoom: `(en)/layout.tsx` sets no `maximumScale`.
  Nothing on deck pages may set `touch-action: none`.
- **Turned sideways**, the phone is a short landscape screen, and the stage mode fits it as it
  would on a laptop.

## R12. Measuring with Vercel Analytics

**Decision**:
- **Client events** use `track()` from `@vercel/analytics`, which is already installed: door,
  slide, complete, film, time, exit.
- **Server events** use `track()` from `@vercel/analytics/server`, called in the unlock handler:
  unlock and failed unlock. That way they're counted without JavaScript (FR-009).
- **Two values per event at most**, as contracts/events.md lists, to fit Pro's limit.
- **The channel** is checked against `cv | email | linkedin`, else `other`, and `direct` when
  missing. The door's form carries it to the unlock handler. The handler stores it in a
  `deck_via` session cookie (not `HttpOnly`, enum values only, path `/deck/<company>`), so the
  completion event can send it.
- **Time.**
  - A visibility-aware timer accumulates visible time.
  - It's sent once, on the first of `pagehide` or `visibilitychange→hidden` after at least 5
    seconds.
  - If the visitor comes back and leaves again, the band is not sent a second time.
- **Owner flag.**
  - `GET /deck/owner/<DECK_OWNER_SECRET>` sets `jg_owner=1` (path `/`, one year, not `HttpOnly`)
    and redirects to `/`.
  - `…/off` clears it.
  - A client wrapper around `<Analytics>` in `RootShell` uses `beforeSend` to drop **every**
    event and page view while the flag is set. That covers the whole site, which is a superset
    of FR-037.
  - The server-side `track()` calls skip when the request carries the cookie.
  - The owner handler returns a redirect with no HTML, so its secret path is never recorded as
    a page view.
- **Plan dependency.** Custom events need the Pro plan. On Hobby they're silently dropped, which
  explains why `link_click` has never shown up. Verification waits on Jason's project transfer.

**To verify in implementation**: that `track()` sent during `pagehide` arrives (it uses a
keepalive request). If it doesn't arrive in Safari, send on `visibilitychange→hidden` only.

**Alternatives considered**: own event log (B) and Umami or Plausible (C). Both were rejected in
the private proposal review.

## R13. Gates without real decks

**Decision**:
- **What CI builds with.** `DECK_STORE=fixture` and a placeholder `DECK_COOKIE_SECRET`. The
  `example` company has two roles, about four slides each, one image and one short film, and its
  passphrases are fictional.
- **Lighthouse (desktop).** It runs on `/deck/example`, the door, which takes the full 95 band on
  both profiles with SEO off. It also runs on two `example` slides, which take the 008 deck band.
  The slides are reached with a pre-signed cookie passed through `extraHeaders`. `gate-urls.mjs`
  computes it from the CI placeholder secret.
- **axe.** Its Playwright script unlocks through the door form, then scans the door, two slides,
  the stacked phone view and a retired role's notice.
- **`scripts/check-deck-leaks.mjs`** (FR-023) fails the build if:
  - any tracked file outside `src/content/decks-example/` holds the publish format's marker,
    `"format": "company-deck/1"`;
  - any file holds a `vercel_blob_rw_` token;
  - `.gitignore` stops listing the publish staging folder.

## R14. Where publishing runs

**Decision**: `scripts/deck-publish.mjs` (`npm run deck:publish`) does the conversion (R8), the
upload, the registry update and the check afterwards (FR-031). Claude runs it in a session,
following quickstart.md:

1. **Read the artifact** with Claude's artifact tools into a staging folder outside the repo:
   `~/Repos/cortex/decks/<company>/<role>/source/`. Media is read with `read_asset`, in parts for
   films, and checked against its sha256.
2. **Run the script** with the staging folder, company, role, name and tagline.
   - The passphrase is read from a TTY prompt or from `DECK_PASSPHRASE`, never from an argument.
   - The store token comes from `.env.decks.local`, pulled with `vercel env pull` and covered by
     `.env*.local` in `.gitignore`.
3. **Commit the history copy** to Cortex: the source slides, `deck.json`, `deck.css`, the media
   list and the manifest. It never holds the passphrase or its hash. Media files aren't committed;
   the store holds them, and the media list keeps their sha256.

Retiring and restoring are flags of the same script: `--retire` and `--restore`.

**Rationale**: artifacts can only be read through Claude's tools, and everything after that is
plain Node. Splitting at that line keeps the script runnable on its own.

## R15. Caption files in publishing *(added 2026-12-16, FR-014f–FR-014j)*

**Decision**:
- **Where they come from.** The deck's source folder gains `captions/<film name>.vtt`, one per
  narrated film, named like the film (`<slide id>`, or `<slide id>-2` for a slide's second).
  They're made with the narration, outside this repository, from ElevenLabs' per-character
  timestamps, and saved beside the slides when the artifact is read (quickstart §3). The
  artifact itself doesn't carry them: Claude Slides has no caption tracks, which is why the decks
  moved to the site.
- **How they travel.** Like any other media file:
  - content-addressed, `decks/<company>/<role>/media/<sha256-12>.vtt`, uploaded once and shared
    across versions;
  - listed in the manifest's `media` (and so in `media.json`) with `contentType:
    "text/vtt; charset=utf-8"`;
  - linked from the film's button by `data-film-captions`;
  - recorded per slide in the manifest as `captions: { <film name>: <file> }`, so the history
    copy says which file captions which film.

  Being in `media`, they're fetched by the publish check (FR-031), like every other file.
- **Who can fetch them.** Only an unlocked visitor, like pictures (FR-014l): the media route's
  open list stays `.mp4` and `.gif`. The browser fetches a `<track>` from the same origin with
  credentials, and the unlock cookie's path `/deck/<company>` covers the media path.
- **What publishing checks** (FR-014j). A file that doesn't start with `WEBVTT` stops the
  publish. `NOTE` and `STYLE` blocks are removed and reported: notes are private, as speaker
  notes are, and styles could load things. Reported under "To fix", published as they are:
  - a cue with more than two lines, or a line over 42 characters (SC7);
  - a number spelled out where captions want digits ("twenty", "hundred", "thousand",
    "million", "billion", "percent") (SC6);
  - text typed in capitals (the same rule as slides, FR-027a);
  - a caption file no film uses;
  - a film with no caption file (a film without a voice needs none).
- **What it can't check.** That the cue times come from ElevenLabs' timestamps (SC7) and that
  the words match the voice (SC8) are properties of how the file was made. The quickstart has
  the procedure, and the manual pass listens to one film against its captions.

**Alternatives considered**:
- Burning captions into the picture: against SC5, and they couldn't be turned off.
- A `data-video-captions` attribute naming an artifact blob: it would need the caption file
  uploaded to the artifact, which has no use for it, and an attribute Claude Slides doesn't
  define and might drop.
- Opening caption files like films, without an unlock: they're the script of the story in
  plain text; the films are open only because of their weight.
