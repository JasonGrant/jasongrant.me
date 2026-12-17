# Contract: Routes (013)

This file replaces the `/work` rows of
[011's routes contract](../../011-work-section/contracts/routes.md). Every row holds in all seven
locales: English at the root, the others under `/{locale}` (fr, de, es, pt, it, ko).
`/work/spike` is English only, as before.

## Addresses

| Address | Answers | Robots | Sitemap | Notes |
|---|---|---|---|---|
| `/` | Home | index | yes | Featured studies replace the company shelf |
| `/experience` | Experience | index | yes | The spine: roles with their top studies |
| `/writing`, `/colophon` | Unchanged | | | |
| `/work` | **308 → `/experience`** (same locale) | | no | research R2. Anchors are kept by the browser |
| `/work/<company>` | Company page while released, else 404 | index | yes, when released | `hi-marley`, `klaviyo`; `vertex` 404 until its first release |
| `/work/<company>/<slug>` | Brief or full study | follows state | when released | e.g. `/work/hi-marley/call-voicemail-cards` |
| `/work/hi-marley/app-shell` | Full study, unlisted | noindex | no | Was `/work/app-shell` |
| `/work/klaviyo/internationalization` | Full study, released | index | yes | Was `/work/internationalization` |
| `/work/hypoth`, `/work/hypoth/<product>`, `/work/hypoth/<product>/<study>` | Unchanged | | | Retired-domain redirects still land here |
| `/work/spike` | Unchanged (unlisted reference, English only) | | | |
| `/work/<old-slug>` (e.g. `/work/call-voicemail-cards`) | **404** | | no | No redirect (FR-008, research R7) |

## Route folders (each of `src/app/(en)`, `src/app/[locale]`, `src/app/ko`)

| Folder | Change |
|---|---|
| `work/(index)/` | Deleted |
| `work/[slug]/` | Deleted |
| `work/[company]/page.tsx` + `layout.tsx` | New: company page, `generateStaticParams` from the built company entries |
| `work/[company]/[slug]/page.tsx` + `layout.tsx` | New: briefs, `generateStaticParams` from built briefs `{ company, slug }` |
| `work/app-shell/` | Moved to `work/hi-marley/app-shell/` |
| `work/internationalization/` | Moved to `work/klaviyo/internationalization/` |
| `work/hypoth/[[...path]]/` | Unchanged |
| `work/spike/` | Unchanged (English tree only) |

An unknown `company` or `slug` calls `notFound()`, as `[slug]` does today. `dynamicParams` stays
on, for the reason recorded in 011 (spike T002).

## Redirect

In `next.config.mjs`, `redirects()`:

```text
/work                          → /experience            permanent (308)
/:locale(fr|de|es|pt|it|ko)/work → /:locale/experience  permanent (308)
```

No other redirect is added.

## Trail

| Page | Trail |
|---|---|
| Company page | Experience › Hi Marley |
| Study | Experience › Hi Marley › title |
| Hypoth product | Experience › Hypoth › olllo |
| Hypoth study | Experience › Hypoth › olllo › title |

Each step but the last is a link. Experience links to `/experience`; a company step links to its
company page.
