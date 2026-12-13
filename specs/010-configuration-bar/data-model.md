# Data model: Configuration bar and full-site localization

All state is client-side. Nothing is stored on a server.

## ConfigState (React context, `ConfigProvider`)

| Field | Type | Default | Persisted | Notes |
|-------|------|---------|-----------|-------|
| `depth` | `1 \| 2 \| 3` | `2` | No | Not persisted, to keep CLS 0 (research R6) |
| `theme` | `"dark" \| "light" \| "contrast"` | system | `localStorage` `jg.theme` | Applied before paint |
| `locale` | `Locale["code"]` | from URL | URL | Never stored separately |
| `langOn` | `boolean` | `false` | No | On opens the Language tab only |
| `sim` | `SimulationId \| "off"` | `"off"` | No | |
| `lastSim` | `SimulationId` | `"cvd"` | `sessionStorage` | First mode when Accessibility turns on |
| `cvd` | `"protan" \| "deutan" \| "tritan" \| "mono"` | `"deutan"` | No | |
| `inspect` | `boolean` | `false` | No | |
| `grid` | `boolean` | `false` | No | |
| `selected` | `string \| null` | `null` | No | Element id of the inspected component |
| `gatesOn` | `boolean` | `false` | No | |
| `askJason` | `boolean` | `true` | `localStorage` `jg.ask=off` only | Read by spec 009. The row exists only when `useAskArmed()` is true |
| `dock.order` | `DockTabId[]` | `[]` | One navigation | Activation order. Handed over in memory across a language change only (research R17) |
| `dock.front` | `DockTabId \| null` | `null` | One navigation | |
| `dock.min` | `boolean` | `false` | One navigation | |
| `barOpen` | `boolean` | docked: `true`; overlay: `false` | `localStorage` `jg.bar=hidden` only | Docked bar can be hidden. Applied before paint |

Derived layout variables on `<html>`, read by spec 009 (`contracts/ask-jason-toggle.md`):
`--bar-w` (296px when docked, else 0) and `--dock-h` (the bottom bar's height, 0 with no tabs).

`DockTabId = "lang" | "a11y" | "inspect" | "gates"`

### Transitions

- `langOn: false to true`: add `lang` to `dock.order`, set it front. Locale unchanged.
- `langOn: true to false`: remove tab; if `locale ≠ en`, navigate to the English path.
- Pick locale `x`: navigate in place to the `x` path for the current route; the whole state is
  kept except gate results and the Inspect selection, which point at the old page.
- Chat panel opens (tablet, desktop): the bar becomes `inert` and open popovers close; state is
  otherwise untouched. Chat sheet opens (phone): `dock.min = true`, bar overlay closes.
- `sim: off to s`: add `a11y`, set front. If `s ∈ {kbd, sr}`, set `inspect = false` and remove
  its tab. If `s = contrast`, remember the theme and switch to `contrast`.
- `sim: s to off`: remove `a11y`. If `s = contrast`, restore the remembered theme.
- `inspect: false to true` while `sim ∈ {kbd, sr}`: stop the simulation first.
- Tab X or Delete: same as turning that switch off.

## Locale (`src/i18n/locales.ts`)

| Field | Example |
|-------|---------|
| `code` | `"ko"` |
| `native` | `"한국어"` |
| `prefix` | `"/ko"` (`""` for English) |
| `fonts` | `["Noto Serif KR", "Noto Sans KR"]` or `[]` |
| `quarter` | `(q, y) => \`${y}년 ${q}분기\`` |
| `noindex` | `false` |
| `ogLocale` | `"ko_KR"` |

Order: `en, fr, de, es, pt, it, ko`.

## Messages (`src/i18n/messages/*.ts`)

- `en.ts` exports `messages` and `type Messages = typeof messages`.
- Each other locale exports `messages satisfies Messages`.
- A value is a string or `(f: Formatter, ...args) => string`.
- Product names, essay titles and code identifiers stay English and render with `lang="en"`.

## InspectableComponent (DOM data attributes)

| Attribute | Example |
|-----------|---------|
| `data-c` | `WorkEntry` |
| `data-file` | `src/components/home/WorkEntry.tsx` |
| `data-props` | `{"id":"klaviyo","org":"Klaviyo","mark":"klaviyo"}` (public props only) |

## Simulation

| `id` | Effect | Turns Inspect off |
|------|--------|-------------------|
| `cvd` | SVG color matrix on the page | No |
| `zoom` | Doubles the size unit, single column | No |
| `contrast` | High-contrast theme | No |
| `kbd` | Numbered focus order overlay | Yes |
| `sr` | Page hidden, captioned stops | Yes |

## GateCheck

| `id` | Threshold | Measure |
|------|-----------|---------|
| `shift` | 0.000 | Layout-shift entries since load, page content only |
| `contrast` | 4.5:1 | Lowest token pair used for text |
| `small` | 13px | Smallest computed font size of visible text |
| `head` | One `h1`, no skipped levels | Visible headings in order |
| `links` | Every link | Visible links with an accessible name |
| `lang` | Matches the page | `document.documentElement.lang` against the route locale |

## ReleaseGateStatus (fetched, research R9)

`{ runId, conclusion, createdAt, url, jobs: [{ name, conclusion }] } | null`
