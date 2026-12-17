# Contract: gates (012)

**What CI builds with:**
- `DECK_STORE=fixture`
- `DECK_COOKIE_SECRET=ci-placeholder-not-a-secret-000000`, a fixed placeholder that is **not**
  the production value
- `DECK_OWNER_SECRET=ci-owner`
- `DECK_SLUG=ci`, as today

These are added to every build step in `.github/workflows/quality.yml`, and to every step that
starts the server (Lighthouse, and "Start Next.js" in the axe and work-check jobs), because the
server reads them when it runs.

| Gate | Company-deck pages | How |
|---|---|---|
| 1 TypeScript, 2 Biome | all new code | unchanged |
| 3 axe, zero violations | `/deck/example`; the door after a wrong passphrase; the door at 375×812; `/deck/example/design-lead/<first>` and `/<last>`; the first film slide playing muted, then after *Sound on* (added 2026-12-16); the same deck at 375×812 (stack mode); `/deck/example/ops-lead/<first>` (retired notice); `/deck/example-closed` | `scripts/axe-check.mjs` unlocks through the form with the fixture passphrase, then scans. There's one color mode: deck pages don't take the site's themes. |
| 4 Lighthouse, desktop | the door: Perf, A11y and BP 95+, SEO off. Three `example` slides (`cover`, `picture`, and `story`, whose film starts by itself; added 2026-12-16): Perf 90+, A11y and BP 95+, SEO off (008's band) | `scripts/gate-urls.mjs` adds the URLs. Each slide is opened through the fixture-only `GET /deck/example/unlock?passphrase=…&next=…`, so the browser holds a real cookie. (A `Cookie` in `extraHeaders`, the first plan, reaches the page but not its pictures, which then 404.) |
| 4 Lighthouse, mobile | the door only, at 95+ with SEO off | slides are exempt on mobile, as 008's are |
| 5 CLS 0 | the door; the slides in stage and stack modes | part of gate 4. The stack scale is set before paint. |
| 6 keyboard and VoiceOver | the door, the bar, slide navigation, and films with their sound, captions and pause buttons | manual, recorded in the PR |
| 7 visual | every `example` slide against its source artifact's Present view at 1920×1080 (SC-003); the door; the stack | manual, screenshots in the PR |
| 8 content rules | no real company, role, tagline, passphrase or hash in the repo | `scripts/check-deck-leaks.mjs`, a new CI step (FR-023) |

**New check scripts.** These are checks of the same kind as `axe-check.mjs`, not test suites
(Principle III).

- **`scripts/check-deck-leaks.mjs`** fails when:
  - a tracked file outside `src/content/decks-example/` holds `company-deck/1` or
    `company-deck-registry/1`;
  - a tracked file holds a `vercel_blob_rw_` token;
  - `.gitignore` no longer covers `.env*.local`.
- **`scripts/check-decks.mjs`** checks three things:
  - passphrase normalization, against a fixed table:
    - `"Blue  Harbour"`, `"blue-harbour"` and `"BLUEHARBOUR"` are all equal;
    - `"R-0042"`, `"r42"` and `"#42"` are all equal for `kind: job`;
    - `"R-0042"` and `"42"` are not equal for `kind: phrase`;
  - cookie signing round trips, and rejects a cookie moved to another company;
  - the fixture registry and manifests validate.

**What CI can't cover**, and the PR records by hand:
- the production check from the publish script (FR-031);
- custom events arriving in Vercel after the Pro move (SC-005);
- the owner flag suppressing events (SC-006);
- Safari film playback from the private store (research R7).
