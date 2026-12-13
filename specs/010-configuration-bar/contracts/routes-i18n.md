# Contract: Localized routes

## URL map

| English (unchanged) | Localized | Indexed |
|---------------------|-----------|---------|
| `/` | `/{locale}` | Yes |
| `/experience` | `/{locale}/experience` | Yes |
| `/writing` | `/{locale}/writing` | Yes |
| `/colophon` | `/{locale}/colophon` | Yes |
| `/work/{slug}` | `/{locale}/work/{slug}` | No (same as English, unlisted) |
| `/work/hypoth/…` (after the migration) | `/{locale}/work/hypoth/…` | Same as English |
| `/deck/…` | none | No |

`{locale}` is one of `fr de es pt it ko`. Any other prefix returns 404.

## Head tags on every in-scope page

- `<html lang="{code}">`
- `<link rel="alternate" hreflang="{code}" href="…">` for all seven locales
- `<link rel="alternate" hreflang="x-default" href="{English URL}">`
- Canonical points at the page's own locale URL
- Unlisted routes keep `noindex` in every locale

## Sitemap

Each indexed English page lists its six localized URLs as `xhtml:link` alternates and as entries
of their own. Unlisted routes stay out, as today.

## Switching language

Picking a locale navigates to the same route in that locale, preserving the hash. The
route trees share a pass-through top layout (`src/app/layout.tsx`), so this happens in place,
with no page load, and keeps the scroll position (research R1, changed 2026-12-12). Theme,
depth, open tabs and running tools are handed over in memory, and focus returns to the chosen
language option (research R17). Opening the Language tab prefetches the other six languages.

Turning Language off, or following "View the original", navigates to the English path.

## Redirect plan interplay

The hypoth.ai redirects in the content strategy target English paths only. Visitors reach a
localized Hypoth page through the Language control or `hreflang`.

## Gate URLs

`lighthouserc.mobile.json`, `lighthouserc.desktop.json` and `scripts/axe-check.mjs` add every
localized URL above, selected by a locale shard. The deck URLs stay as they are. `/work/spike`
is not localized.

## Counts

36 new URLs: 24 indexed (4 listed pages x 6 locales) and 12 unlisted (2 studies x 6 locales).

## Metadata

Title, description, Open Graph text, `og:locale` and JSON-LD are translated. `/api/og` images
stay English in this release (research R16).
