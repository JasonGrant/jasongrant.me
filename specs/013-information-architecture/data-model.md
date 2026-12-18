# Data Model: Information Architecture (013)

Everything here lives in the work registry, `src/content/work/index.ts`, and its types in
`src/content/work/types.ts`. Feature 011's data model
([../011-work-section/data-model.md](../011-work-section/data-model.md)) still holds. This file
lists only what changes.

## WorkKind

| Kind | Change |
|---|---|
| `index` | **Removed.** No entry has it; `/work` redirects to Experience (research R2). |
| `company` | **New.** An employer's page at `/work/<company>`. |
| `studio` | Unchanged. Hypoth's page plays the company page's part for founder work. |
| `product`, `longform`, `brief`, `full`, `reference` | Unchanged. |

## WorkEntry: new and changed fields

| Field | Type | Applies to | Rule |
|---|---|---|---|
| `path` | string | all | Employer studies move to `/work/<company>/<slug>`. The slug is kept. |
| `parent` | string | `brief`, `full` | **Now required**: the company entry's id. |
| `rank` | positive integer, optional | `brief`, `full`, `product`, `longform` | Order within the company: 1 is first. Unique among siblings. Unranked entries come after ranked ones, newest first. |
| `featured` | 1, 2 or 3, optional | `brief`, `full`, `longform` | Order on Home. Each value is used at most once across the registry. Only released entries show. |
| `themes` | 1–3 `ThemeId` | `brief`, `full`, `longform` | **Required.** Every id must be in `THEMES` (in the registry file). Not rendered (FR-020). |

`group` stays, so Experience and the palette can still ask "which company" in one step. For an
employer study it MUST equal `parent`.

## Company entries (new)

| id | path | state at ship | Children at ship |
|---|---|---|---|
| `hi-marley` | `/work/hi-marley` | released | `call-voicemail-cards` (released), `fidelity-by-intent` (released), `app-shell` (unlisted, full), `accessibility-audit` (draft) |
| `klaviyo` | `/work/klaviyo` | released | `internationalization` (full), `ascent-design-system`, `design-quality-at-scale`, `free-to-paid-experiments`, `people-systems` (all released) |
| `vertex` | `/work/vertex` | draft | none yet |
| `hypoth` (studio, existing) | `/work/hypoth` | released | `olllo`, `wren` (products) |

## ThemeId (new, `THEMES` in `src/content/work/index.ts`)

There are eleven ids, matching the eleven deck themes. Each has an English label for authors
only:

`complex-products`, `design-in-code`, `ai-people-can-check`, `design-systems`, `quality-bar`,
`teams`, `direction`, `measured-results`, `from-zero`, `product-and-engineering`, `research`.

## Registry assertions (added to `assertRegistry`)

The build fails, naming the entry, when:

1. An employer `brief` or `full` entry has no `parent`, or its parent isn't a `company`.
2. A `company` entry is `released` while none of its children is released, or isn't
   `released` while one is.
3. Two siblings share a `rank`, or two entries share a `featured` value.
4. A `brief`, `full` or `longform` entry has fewer than one or more than three themes, or a theme
   that isn't in the list.
5. An entry other than `spike` or a company or studio sits directly under `/work`.

The existing rule "built, but its parent is a draft" no longer applies when the parent is a
`company` (research R3). An unlisted study may sit under a company that isn't built.

## Derived views (`src/lib/work.ts`)

| Function | Returns | Used by |
|---|---|---|
| `companyStudies(companyId)` | Released children: by `rank`, then newest first | Company page, Experience, study footer |
| `topStudies(companyId, n = 3)` | The first `n` of the above, plus the total count | Experience (`RoleTopStudies`) |
| `featuredStudies()` | Released entries with `featured`, in order, at most three | Home (`FeaturedWork`) |
| `moreFrom(entry, n = 3)` | `companyStudies` of the entry's company, without the entry itself | End of every study (FR-017) |
| `parentsOf(entry)` | The registry parents only; the fixed Experience root is added by `Trail` | Trail |
| `releasedByGroup()` | **Removed** along with the index | |

## State transitions

Nothing changes for studies: draft, then unlisted, then released, and back.

A company page has no transitions of its own. Its state follows its children and is checked by
assertion 2. Releasing a company's first study therefore means changing two words in one diff:
the study's state and the company's.

## Ranks and featured studies at ship (approved by Jason, 2026-12-17)

| Company | Rank 1 | Rank 2 | Rank 3 | Others |
|---|---|---|---|---|
| Hi Marley | Fidelity by Intent | From Sprawl to One Shared Voice Card | | |
| Klaviyo | Internationalization at Klaviyo | Free-to-Paid Experiments | The Ascent Design System | Design Quality at Scale, People Systems |
| Hypoth | olllo | Wren | | |

For Home, in order:

1. Internationalization at Klaviyo (France up more than 65%)
2. Free-to-Paid Experiments (3.95% to 4.50%)
3. Fidelity by Intent (settings reached every customer)

The order puts the measured results first.
