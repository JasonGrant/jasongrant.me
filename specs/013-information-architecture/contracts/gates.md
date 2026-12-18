# Contract: Gates and checks (013)

The constitution's Workflow & Quality Gates apply unchanged. This file lists what 013 adds or
changes. URL lists still come from the registry (`scripts/gate-urls.mjs`).

## Pages gated

| Page | Gates 3 and 7 (axe, visual) | Gates 4 and 5 (Lighthouse, CLS) | Band |
|---|---|---|---|
| `/`, `/experience` | All locales, both color modes | English, both profiles | 95 |
| `/work/hi-marley`, `/work/klaviyo` | All locales, both color modes | English, both profiles | 95 |
| Moved briefs and full studies | As in 011 | As in 011 | Unchanged (95 brief, 90 full) |
| `/work` | Not gated: it's a redirect | | |

`gate-urls.mjs` picks up company pages through `kind: "company"` at the 95 band, with no other
change. The `index` kind and its entry are gone.

## Checks (CI, after `next build`)

| Script | Change | Fails when |
|---|---|---|
| `check-work-registry.mjs` | Updated (research R8) | A released study isn't linked from its company page; a released company page isn't linked from `/experience`; any page links to `/work` itself or to a `/work/…` address nothing answers; a draft is built |
| `check-duplication.mjs` | **New** | A paragraph of 20 words or more (cards excluded) appears on two of `/`, `/experience` and the company pages, in any locale |
| `check-translations.mjs` | Unchanged | A key is missing in any locale |
| `check-redirects.mjs` | Unchanged | Retired-domain redirects stop landing on `/work/hypoth/…` |
| `tsc`, Biome | Unchanged | |

The registry assertions in `data-model.md` run at build time, inside `tsc` and `next build`.

## One-off verification (not committed)

**SC-006, 20 studies.**
1. In a throwaway local branch, add 20 fictional briefs under `klaviyo`, reusing one existing
   study's content.
2. Build, then run Lighthouse on `/work/klaviyo` and `/experience`.
3. Record the scores and a screenshot of each in the PR.
4. Delete the branch.

**SC-004, click depth.**
- From `/experience`, every released study is one click away (a card) or two (All N, then the
  card).
- From Home it's at most one click more (the Experience link).
- Check this by hand once, against the release list.

## Manual (gates 6 and 7)

Do a keyboard and VoiceOver pass on:
- the header with two items;
- Home's featured cards;
- one Experience role with "All N";
- a company page;
- a study's trail and "More from" block.

Then check in a browser that `/work`, `/fr/work` and `/work#klaviyo` land on the Experience
section with the same anchor.
