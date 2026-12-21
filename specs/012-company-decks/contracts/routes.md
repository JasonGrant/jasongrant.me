# Contract: routes (012)

All public addresses are under `/deck`. The middleware (research R1) rewrites them to
`src/app/(en)/company-deck/…`, except paths whose first segment equals `DECK_SLUG`. Those are
feature 008's and pass through untouched.

Every response below carries these, unless the row says otherwise:
- `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` and matching metadata;
- no Open Graph or Twitter card;
- `Cache-Control: private, no-store` for HTML.

None of the routes is in the sitemap, the command palette, any navigation surface or
`robots.txt`.

## Addresses

| Method and address | Who gets what |
|---|---|
| `GET /deck/<company>` | **Door.** See the door rules below. |
| `POST /deck/<company>/unlock` | **Unlock.** The form posts `passphrase`, `via` and `next`, as `application/x-www-form-urlencoded`. See the unlock rules below. |
| `GET /deck/<company>/unlock` | **Only with `DECK_STORE=fixture`** (never production, which the build refuses): the same unlock from query parameters, so the Lighthouse gate can open a slide with a real cookie. Anywhere else: **404**. |
| `GET /deck/<company>/<role>` | Unlocked: **303** to the first slide. Otherwise: **303** to `/deck/<company>?next=<this path>`. |
| `GET /deck/<company>/<role>/<slide>` | Unlocked and live, known slide: **the deck at that slide**. Unlocked and live, unknown slide: the deck's not-found slide (**404**) with a link to the first slide. Retired: the retired notice (**200** as built). Otherwise: **303** to the door with `next`. |
| `GET /deck/<company>/<role>/media/<file>` | **A picture or caption file** (`.vtt`, `text/vtt; charset=utf-8`, added 2026-12-16), unlocked and live: the file, **200** or **206**, with `Range` support (research R7) and `Cache-Control: private, max-age=2592000, immutable`. **A film or GIF** (`.mp4`, `.gif`), live, with or without an unlock: the same, with `Cache-Control: public, max-age=2592000, immutable`, `Vercel-CDN-Cache-Control: max-age=31536000` and `Vercel-Cache-Tag: deck-media-<company>-<role>`; it reads the registry fresh (past the 60-second cache and the store's own), because its answer may be kept at the edge. Otherwise: **404** with no body and `no-store`. It never redirects. |
| `GET /deck/owner/<secret>` | The secret matches `DECK_OWNER_SECRET`: set `jg_owner=1`, then **303** to `/`. Otherwise: **404**. No HTML in either case. |
| `GET /deck/owner/<secret>/off` | The secret matches: clear `jg_owner`, then **303** to `/`. Otherwise: **404**. |
| `GET /company-deck/...` (direct) | **404**. Only reachable through the rewrite. |

**The door** (`GET /deck/<company>`):

| Situation | Response |
|---|---|
| A live company, `next` is a slide of a deck the visitor holds | **303** to `next` |
| A live company, one or more valid unlocks | The door, with those decks only under *Your decks* and the passphrase field for another deck. Changed 2026-12-16: one unlock used to send a 303 into that deck, which left no way to type a second role's passphrase. |
| A live company, no unlock | The door |
| A retired company | The retired notice, **200**. As built: App Router pages can't send 410, and nothing of the deck is served. |
| An unknown or reserved company | The neutral door: no name, and any passphrase fails |

**Unlock** (`POST /deck/<company>/unlock`):

| Situation | Response |
|---|---|
| Throttled (10 failures in 10 minutes) | **303** to the door with `?e=wait`. As built: a route handler can't render the door, so it redirects instead of answering 429. |
| The passphrase matches a live deck of this company | Set `deck_<role>` and `deck_via`, then **303** to `next` if it's that deck's slide, else its first slide. Server event: unlock. |
| No match | Increment `deck_tries`, then **303** to the door with `?e=wrong` (with `?e=wait` once the limit is reached). As built, a redirect instead of 401. Server event: failed unlock. |

## What a visitor without an unlock can see

**The door's HTML** may include:
- the company name and tagline;
- the label and hint;
- the form;
- the home link;
- the choice list (titles only of decks the visitor already holds unlocks for).

It **must not** include role slugs, deck titles of decks not unlocked, slide ids, slide counts,
or anything from a manifest.

**The door's JavaScript** is the shared site bundle plus one small client module, which sends the
door event. No deck data is in any client bundle. Slides reach the browser only in the HTML and
RSC payload of an unlocked deck page.

## Door markup

Form fields:

```html
<form method="post" action="/deck/<company>/unlock">
  <label for="deck-pass">Passphrase</label>
  <input id="deck-pass" name="passphrase" type="text" autocomplete="off"
         autocapitalize="none" spellcheck="false" required aria-describedby="deck-hint deck-error">
  <input type="hidden" name="via" value="cv|email|linkedin|other|direct">
  <input type="hidden" name="next" value="/deck/<company>/<role>/<slide>">  <!-- only when present -->
  <button type="submit">Open the deck</button>
</form>
```

- The field is **uncontrolled**. That avoids the production keystroke-loss bug class seen in
  009.
- `type="text"`, not `password`, because the passphrase is printed on a CV. A masked field
  only causes typos.
- The error message is in `#deck-error` with `role="alert"`.
- The hint is in `#deck-hint`.
- The cookies-off message shows when the unlock answer is followed by a door request without the
  unlock cookie. The handler adds `?cookies=0` to tell the door.

## The deck shell

- **Landmarks.** `main` holds the stage. The bar is a `nav` named "Deck controls".
- **The bar**, left to right:
  - a link, *Jason Grant · Home*, to `/?utm_source=deck&utm_campaign=<company>`;
  - previous, then `n / N` in an `aria-live="polite"` region, then next;
  - full screen.

  A control clicked with a mouse (`event.detail > 0`) gives up focus; one pressed from the
  keyboard keeps it. No all caps in the bar or on the door.
- **The way back** (FR-044): each slide shown sets `jg_deck=<company>/<role>/<slide>` at `/` for
  30 days. The site header's `NavLinks` reads it after hydration and adds *Deck* (`chrome.nav.deck`)
  as its last link, a plain `<a data-deck-return>`. A retired notice clears it when it points
  under the retired address. `scripts/check-header.mjs` runs every layout with the link showing.
- **Each slide** is a `div` with `role="group"`, `aria-roledescription="slide"` and
  `aria-label="<n> of <N>: <title>"`, wrapping the published `<section>`. Only the current slide is
  unhidden in stage mode.
- **Stack mode** (US6, FR-018) applies under `(max-width: 899px) and (orientation: portrait)`:
  - a banner, *Best viewed on a laptop, or turn your phone sideways.*, sits above the slides;
  - every slide shows, full width at 16:9, scaled by `--cstack-scale` (set before first paint
    with `--cdeck-scale`), with a hairline between slides. Once scripting runs no slide is
    `hidden`, so screen readers get them all;
  - the bar keeps only the home link: the arrows and the `n / N` count go, because several slides
    are in view at once and a live count would be announced on every scroll;
  - a slide address, or a key, scrolls that slide into view;
  - turned sideways, the phone gets stage mode.

  Pinch zoom is the browser's own: the viewport sets no maximum scale, and publishing drops any
  `touch-action` from slide styles.
- **Films** (FR-014–FR-014l, research R10, added 2026-12-16):
  - a film starts muted, with captions, when its slide becomes current, or, in the stack, when
    its slide is the topmost at least half in view; it pauses when that stops being true;
  - its player holds a `<video>` without native controls, a captions `<track>` the browser
    doesn't draw, and a black bar under the film: *Pause film*/*Play film*, the current caption,
    *Captions* (`aria-pressed`, shown only while sound is on and the film has captions) and one
    sound button reading *Sound on* or *Sound off* (Jason, 2026-12-16);
  - with no room under the film, the bar covers the film's bottom edge;
  - sound and captions are one setting for the deck, in memory only, off on every load;
  - under reduced motion, Save-Data or 2G, a film shows its still and play button until clicked;
  - the buttons follow the deck bar's focus rule and use sentence case; on the stage they are 56
    slide pixels and never under 28 on screen, and in the stack 32 on screen, icons only.
- **Reserved names:** a role can't be named `unlock` and a slide can't be named `media`, because
  both are routes.
- **Cookies off:** the unlock handler adds `?u=1` to its redirect. When that arrives without the
  unlock cookie, the middleware sends the visitor to the door with `?e=cookies`.
- **The document title** is `<slide title> · <company name>`.
- **Keys**, as 008's `useDeckKeyboard`, minus R and Esc, which have nothing to act on here:
  - → / ↓ / Space / PageDown: next
  - ← / ↑ / Shift+Space / PageUp: previous
  - Home, End: first and last
- **Links inside slides** to `jasongrant.me` (or `www.`) or to site-relative paths become
  site-relative, gain `utm_source=deck` and `utm_campaign=<company>` (replacing any earlier
  `utm_campaign`), keep their own query and fragment, carry `data-deck-exit`, and open in a new
  tab with `rel="noopener"` (FR-019, FR-020; same tab until 2026-12-21). Site-relative keeps a preview's links on the preview. Links to other
  sites are unchanged and open in a new tab with `rel="noopener noreferrer"`. In-page `#` links
  are left alone. Done at serve time by `src/lib/decks/links.ts`, so republishing isn't needed.
- **The door's and the retired notice's** links home carry the same tags. The neutral door names
  no company, so its links are untagged.

## Coexistence with 008

The middleware's matcher is `['/deck/:path*', '/company-deck/:path*']`. For a `/deck/...`
request, it reads `DECK_SLUG` at runtime with the same validation as `src/lib/deckSlug.ts`.
- When the first segment equals it, the request passes through with `NextResponse.next()`.
- When it doesn't, the request is rewritten.

008's files are unchanged. That includes `generateStaticParams`, `dynamicParams = false` and its
layouts.
