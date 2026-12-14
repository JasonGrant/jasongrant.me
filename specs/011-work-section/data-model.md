# Data model: Work section (011)

Everything is a typed module in the repo. Nothing is stored at run time.

## WorkEntry (`src/content/work/index.ts`, type in `src/content/work/types.ts`)

One row for everything that can appear under `/work`.

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Stable key, for example `olllo/the-honest-post-mortem`, `internationalization` |
| `path` | string | English path, for example `/work/hypoth/olllo/the-honest-post-mortem` |
| `kind` | `"index" \| "studio" \| "product" \| "longform" \| "brief" \| "full" \| "reference"` | Picks the page component. `reference` is the existing `/work/spike` page, English only |
| `group` | `"hypoth" \| "klaviyo" \| "hi-marley" \| "vertex"`, optional | Grouping on the index. Absent for the index itself and for `reference` |
| `parent` | id, optional | Drives the trail. Absent for top-level studies |
| `period` | `{ from: YearMonth; to: YearMonth }`, optional | Shown on the index. Absent for the index itself and for `reference` |
| `state` | `"draft" \| "unlisted" \| "released"` | See Transitions |
| `published` | date string, optional | Original publication date (moved studies) |
| `firstPublishedOn` | string, optional | `"hypoth.ai"` for the six moved studies |
| `backs` | list of control ids and result ids, optional | Which configuration-bar popovers and home results point here |
| `imagesInEnglish` | boolean | True shows the screens note in other languages |

Text for an entry (title, one-sentence result, why it mattered, Jason's part) is in the catalog
under `work.entries[id]`, not here.

**Rules**, enforced by `scripts/check-work-registry.mjs` and by assertions at import:

- `id` and `path` are unique. No full or brief study may use the slug `hypoth`.
- A `parent` exists and is not `draft` unless the child is `draft` too.
- A `released` entry has a result sentence in every locale and appears in the index and the
  sitemap. Entries of kind `index`, `studio` and `product` also appear in the palette. Studies
  are reached through the index, not the palette.
- A `draft` or `unlisted` entry is linked from nowhere: not the index, sitemap, palette, home
  page, popovers or another page's prose.
- An entry with `firstPublishedOn` has `published`.

### Transitions

```text
draft ──(Jason approves its packet items)──▶ released
unlisted ──(approval, plus FR-036 and FR-037 for employer studies)──▶ released
released ──(a claim is withdrawn)──▶ unlisted
```

- `draft`: not built. The address returns 404. Used for anything with unapproved copy.
- `unlisted`: built, `noindex`, linked from nowhere. Today's two studies start here.
- `released`: built, indexable, in the sitemap, linked.

Wren's page stays `draft` until Jason confirms the people who tested Wren were told (FR-020).
App Shell stays `unlisted` until the shell has reached customers and a result exists (FR-032).

## Longform (`src/content/work/types.ts`)

The body of a moved study, a Wren study or a brief. Written by `import-longform.mjs` for
imported studies and by hand for briefs.

| Field | Type | Notes |
|-------|------|-------|
| `id` | WorkEntry id | |
| `top` | `StudyTop`, optional | Present on briefs and on Wren studies. Absent on moved studies until their second pass |
| `blocks` | `Block[]` | In reading order |
| `links` | map of tag to path or URL | Targets for inline link markers in the text, so a translation cannot change them |
| `corrections` | list of ids, optional | Approved corrections applied to a moved study (packet section F) |

**StudyTop**: `result`, `why`, `part`, `company`, `period`. All text is in the catalog.

**Block** is one of:

| Kind | Fields | Text in catalog |
|------|--------|-----------------|
| `heading` | `id`, `level` 2 to 4 | the heading. The shallowest level used more than once feeds the section rail |
| `paragraph` | `id` | one rich string. Markers: `<em>`, `<strong>`, `<code>`, and `<a1>`…`<an>` resolved through `links` |
| `list` | `id`, `ordered` | one rich string per item |
| `table` | `id`, column count, header row flag | a caption and a string per cell |
| `code` | `id`, `lang`, `text` | none. Code is not translated |
| `quote` | `id`, `list` when the passage is a bulleted list | one rich string per paragraph or item |
| `figure` | `id`, `src`, `width`, `height`, `full` | `alt`, `description`, optional `caption` |
| `gallery` | `id`, `items` (each a figure) | `alt` per item |
| `video` | `id`, `src`, `poster`, `captions`, `width`, `height` | `title`, `transcript` |
| `demo` | `id`, `demo`, `recreated` when it shows a rebuilt product screen | per the demo's own strings. Briefs only |
| `next` | `id`, `href` | the one next step |
| `rule` | `id` | none |

**Rules**:

- Block ids are unique within a study and stable across languages. Translations are keyed by
  block id, so a locale cannot add or drop a block.
- Every figure has a non-empty `alt` and `description`, and its pixel size.
- Markers do not nest. The import script flattens nesting and reports where it did.
- For a moved study, `check-longform.mjs` rebuilds the text from `content-source/` and compares
  it with the catalog. The only differences allowed are those in spec FR-010: listed
  corrections, rewritten internal links, the removed author block, unlinked dead domains,
  figure alternatives moved into descriptions, and flattened inline formatting.

## Text catalogs (`src/i18n/messages/<locale>/work.ts`, `work-<slug>.ts`)

The slice is called `workSection` in the catalog, because `work` already holds the home page's
roles. Long-form text is collected in `longform.ts` and keyed by registry id.

- `work.ts`: `index` (page copy), `entries[id]` (title, result, why, part), `studio`, `olllo`,
  `wren`, `trail`, `labels` (figure description, recreation label, first published on,
  transcript), and each brief's block text.
- `work-<product>-<slug>.ts` (for example `work-olllo-the-honest-post-mortem.ts`): one long-form
  study's block text, keyed by block id. The product in the name keeps an Olllo study and a
  Wren study with the same slug apart.
- `work-<slug>.ts`: one employer brief's block text.
- English is the source. Other locales `satisfy` the same type.

## Redirect rule (`redirects/map.mjs`)

| Field | Type | Notes |
|-------|------|-------|
| `domain` | string | `hypoth.ai`, `wrenpod.com` or `getolllo.com`. Each rule covers the apex and `www` |
| `from` | path, or `*` for every path | A known address is listed once here and expanded to both slash forms when built |
| `to` | absolute URL on jasongrant.me | English, canonical host, no trailing slash |
| `known` | boolean | True for addresses that existed. Known rules must answer in one step |
| `via` | `"single" \| "bulk"` | Which Cloudflare mechanism carries it (contracts/redirects.md) |

`redirects/build.mjs` turns the table into `redirects/cloudflare-bulk.csv` and
`redirects/cloudflare-rules.md`. `scripts/check-redirects.mjs` reads the same table, requests
every known address on the live hosts and compares the answers with it.

## PopoverEntry (`src/components/config/InfoPopover.tsx`)

```ts
type PopoverEntry =
  | { kind: "link"; label: string; href: string; local?: boolean }
  | { kind: "work"; id: WorkEntryId }       // new: link when released, text when unlisted, hidden when draft
  | { kind: "unlisted"; label: string };     // kept for evidence with no entry yet
```

`moves` is removed. The three existing `unlisted` entries that name the two studies become
`work` entries, so their badge and link follow the registry.

## Changes to existing types

- Client components never import the registry. `ChromeShell` passes them the built entries they may
  show, so a draft's name never reaches a browser.
- The home page's role list is renamed so the registry can use the name: `src/content/work.ts`
  becomes `src/content/roles.ts`, its `WorkEntry` type in `src/types/content.ts` becomes
  `RoleEntry`, and the component `src/components/home/WorkEntry.tsx` becomes `RoleEntry.tsx`.
- `CaseStudy` gains nothing. Its index data (group, period, state, result) moves to the
  registry, and `listed` is read from the registry's `state`.
- `ListedPage` and `ROUTE` in `src/lib/metadata.ts` gain `work`.
- The social card's `Page` union gains `work`.
- `Source` in the chat widget is unchanged: `url` is already `string | null`.
