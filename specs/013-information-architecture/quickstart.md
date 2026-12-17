# Quickstart: Information Architecture (013)

How to build, check and release this feature, and how to add a case study once it has shipped.

## 1. Before any code: Jason's approvals

Recorded in the private packet `~/Repos/cortex/docs/site-013-approval-packet.md` (research R10).
Items 1, 2 and the bullet removals in 3 were approved on 2026-12-17. The company ledes and new
labels are still to be written there and approved before release.

1. **The constitution amendment**, 2.4.0 → 3.0.0 ([constitution-amendment.md](./constitution-amendment.md)).
   Approved and applied 2026-12-17.
2. **Ranks and the three featured studies** ([data-model.md](./data-model.md), last section).
3. **Copy**:
   - the Experience bullets to remove (§2);
   - the company page ledes for Hi Marley and Klaviyo;
   - the labels "Selected work", "All N <company> case studies", "More from <company>" and
     "All experience and case studies".

## 2. Experience bullets that a released study already states (FR-005)

Approved for removal on 2026-12-17. Each one's result opens the study named.

| Role | Bullet (start) | Study that carries it |
|---|---|---|
| Hi Marley | "Rebuilt settings with deep links, search…" | Fidelity by Intent |
| Hi Marley | "Moved design from static mockups to a coded prototype…" | Fidelity by Intent |
| Hypoth | "Decided to stop Olllo in March 2026…" | The Honest Post-Mortem |
| Klaviyo | "Founding product manager, designer and architect of the Ascent design system…" | The Ascent Design System |
| Klaviyo | "Led design strategy for internationalization…" | Internationalization at Klaviyo |
| Klaviyo | "As PM and designer of the free-to-paid experiments…" | Free-to-Paid Experiments |
| Klaviyo | "My org's engagement score rose…" | People Systems for a Growing Design Org |
| Klaviyo | "Rewrote the career ladder…" | People Systems for a Growing Design Org |

These stay, because no released study states them:
- the app shell (that study is unlisted until after the January 2027 rollout);
- adjusters and AI agents;
- the two libraries onto one;
- the customer forum prototype;
- the OKR;
- the team growth;
- every Vertex bullet;
- the remaining Hypoth and Klaviyo bullets.

When a later study is released, its matching bullet is removed in the same PR.

## 3. Build and check locally

Never run `next build` while `next dev --turbopack` is running: they share `.next`. Use an
isolated `distDir` to verify.

```bash
npm run build
```

```bash
node scripts/check-work-registry.mjs
```

```bash
node scripts/check-duplication.mjs
```

```bash
node scripts/check-translations.mjs
```

```bash
node scripts/gate-urls.mjs --list
```

Expect, in `--list`:
- `/work/hi-marley` and `/work/klaviyo` at 95;
- no `/work` line;
- each moved study at its new address.

## 4. After merge

- **Ask Jason**: rebuild the chat export in Cortex so its answers cite the new addresses.
- **Company decks**: search the private deck sources in Cortex (`~/Repos/cortex/decks/`) for
  `/work/` links. Republish any deck that links a study, per
  [012's quickstart](../012-company-decks/quickstart.md) §3, in Jason's Terminal.
- **Presentation deck**: `src/content/deck/close.ts` links are updated in this PR. Nothing else
  to do.

## 5. Adding a case study after 013 (the routine this feature sets up)

1. Write the brief: content module `src/content/work/<slug>.ts` and English text in the
   catalog, as in 011.
2. Add its registry entry:
   - `id`, `path: /work/<company>/<slug>`, `kind: "brief"`, `state: "unlisted"`;
   - `group` and `parent: "<company>"`;
   - `period`, `themes` (one to three), and a `rank` if it belongs in the top three.
3. Get approval, then translate (`scripts/translate.mjs`) and run the checks in §3.
4. Release:
   - set `state: "released"`;
   - if it's the company's first release, set the company entry to `released` too (Vertex's
     first study does this);
   - remove any Experience bullet the study now states.
5. Nothing else changes. The study's card on Experience, the company page, the palette, the
   sitemap and the gate lists all follow from the entry.
