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
