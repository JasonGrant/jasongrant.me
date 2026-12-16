# Contract: analytics events (012)

**What sends them.**
- Vercel Analytics, already installed.
- Events are sent from the browser with `track()` from `@vercel/analytics`, and from the unlock
  handler with `track()` from `@vercel/analytics/server`.

**Requirements.**
- Custom events need the Pro plan. They're recorded only once the project has moved (spec
  Assumptions).
- Each event carries **at most two** values. That's Pro's limit.

**What's never in an event:**
- the typed passphrase;
- a name, an email or any other text the visitor typed;
- the cookie value.

| Event | Sent from | When | Values |
|---|---|---|---|
| `deck_door` | client | the door renders (not for the neutral door, and not after a failed attempt, whose reload would count the visitor twice) | `company`, `via` |
| `deck_unlock` | server | a passphrase opens a deck | `deck`, `via` |
| `deck_unlock_failed` | server | a passphrase matches nothing (not for the neutral door or a retired one) | `company`, `via` |
| `deck_slide` | client | a slide is current for the first time in this page visit | `deck`, `n` (1-based) |
| `deck_complete` | client | the last slide is current for the first time in this page visit | `deck`, `via` |
| `deck_film` | client | a film's first `play` in this page visit, whether it started by itself (muted) or after a click | `deck`, `film` (slide id) |
| `deck_sound` | client | the deck's sound is turned on for the first time in this page visit, by *Sound on* or a film's sound button (added 2026-12-16) | `deck`, `film` (slide id of the film it was turned on from) |
| `deck_time` | client | once per page visit, on `pagehide` or the first `visibilitychange→hidden` after at least 5 seconds of visible time | `deck`, `band` |
| `deck_exit` | client | a link to a jasongrant.me page is followed from a deck | `deck`, `n` |

**Values.**

| Value | Format |
|---|---|
| `deck` | `<company>/<role>`, for example `example/design-lead` |
| `via` | `cv`, `email`, `linkedin`, `other` or `direct`. It comes from `?via=` on the door, through the form, then the `deck_via` cookie. |
| `band` | `lt30s`, `30s-2m`, `2-5m`, `5-15m` or `gt15m`, counting visible time only |
| `n` | an integer |

**Rules.**
- **"This page visit"** means one load of the deck's layout. A reload starts a new visit. That's
  accepted: it inflates slide counts only for people who reload.
- **The stacked phone view** sends `deck_slide` when a slide is at least half visible for the
  first time. `deck_complete` fires when the last slide does.
- **Owner flag.** While `jg_owner=1` is set, `beforeSend` drops every client event and page
  view, and the server events are skipped.
- **Server events** are sent after the response (`after()`), so analytics can neither slow nor
  fail an unlock. Off Vercel they go nowhere; `DECK_EVENTS_LOG=1` prints them instead.
- **Page views** happen as usual. A deck slide's page view path is its address. The owner route
  sends no page view, because it returns a redirect with no HTML.

**Reading the numbers.** Query Vercel's analytics through the Vercel CLI's
`/v1/query/web-analytics/events/aggregate` (quickstart.md §5; the MCP connector's
`aggregate_events` can't read this project). A sample query, slides
reached for one deck:
- `by: ["eventData/n"]`
- `filter: "eventName eq 'deck_slide' and eventData/deck eq 'example/design-lead'"`
