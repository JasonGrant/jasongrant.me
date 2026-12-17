# Contract: routes, metadata and search

> **Superseded in part by feature 013 (2026-12-17).** The `/work` index is gone: `/work` redirects to
> Experience, employer studies live at `/work/<company>/<slug>` under company pages, and Experience
> carries each role's top studies. For anything about `/work` itself, company pages or study
> addresses, see [013's contracts](../../013-information-architecture/contracts/).

## Addresses

English is at the root. Each address also exists under `/fr`, `/de`, `/es`, `/pt`, `/it` and
`/ko`.

| Address | Entry kind | State at part A | Indexable |
|---------|-----------|-----------------|-----------|
| `/work` | index | released | yes |
| `/work/hypoth` | studio | released | yes |
| `/work/hypoth/olllo` | product | released | yes |
| `/work/hypoth/olllo/<slug>` (six) | longform | released | yes |
| `/work/hypoth/wren` | product | draft until FR-020 is met | when released |
| `/work/hypoth/wren/<slug>` | longform | draft until each is approved | when released |
| `/work/internationalization` | full | unlisted | no |
| `/work/app-shell` | full | unlisted | no |
| `/work/<slug>` (new employer studies) | brief or full | draft | when released |
| `/work/spike` (existing reference page, English only) | reference | unlisted | no |

The six slugs are unchanged: `the-honest-post-mortem`, `culture-as-code`, `ai-product-craft`,
`architecture-and-technology`, `growth-engineering-experiments`,
`design-system-across-web-and-native`.

## By state

| | `draft` | `unlisted` | `released` |
|---|---|---|---|
| Built | no, 404 | yes | yes |
| Robots | n/a | `noindex, nofollow` | index, follow |
| Sitemap | no | no | yes, with seven alternates and `x-default` |
| `hreflang` alternates | n/a | no | yes |
| Linked from index, palette, home, popovers | no | no | yes |
| Named in a popover | no, the entry is hidden | yes, as text with the "unlisted today" badge | yes, as a link |

## Metadata

- Canonical is always the address on `https://jasongrant.me`, in the page's own language.
- A long-form page's metadata carries its original publication date and Jason as author.
- Title follows the site template. Description is the entry's result sentence.
- The social card for a work page uses the entry title and its group.

## Structured data

- Long-form page: `Article` with `headline`, `datePublished`, `author` (the site's Person),
  `inLanguage`, `isPartOf` (the site).
- Any page below `/work`: `BreadcrumbList` matching the trail.
- Site-wide: Hypoth as an organization Jason founded, with its page at `/work/hypoth` and a
  dissolution date. No link to a domain that no longer serves a site.

## Trail

Rendered above the title on every page below `/work`. A `nav` labelled "Breadcrumb" holding an
ordered list. Each parent is a link in the page's language. The current page is text with
`aria-current="page"`. It wraps, and never scrolls sideways.

## 404

An unknown address under `/work` renders the site's 404 in the tree's language. The copy names
the four listed pages.
