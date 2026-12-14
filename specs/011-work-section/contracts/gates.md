# Contract: quality gates

## One source for the lists

`scripts/gate-urls.mjs` prints, from the registry, the URL list for each locale and the band
for each URL. The two Lighthouse configs read the English list, and `scripts/axe-check.mjs` reads
them all. No list is written by hand. `draft` entries are never in a
list, because no automated check may load a 404. The existing `/work/spike` reference page is a
registry entry of kind `reference`, `unlisted`, English only.

## Bands

| Pages | Performance | Accessibility | Best practices | SEO |
|-------|-------------|---------------|----------------|-----|
| Home, Work, Experience, Writing, Colophon | 0.95 | 0.95 | 0.95 | 0.95 |
| Studio, product and long-form pages under `/work/hypoth` | 0.95 | 0.95 | 0.95 | by state |
| Briefs | 0.95 | 0.95 | 0.95 | by state |
| Full interactive studies, and the reference page | 0.90 | 0.95 | 0.95 | by state |
| Deck | unchanged | | | |

SEO by state, for every kind of page under `/work`: 0.95 while the entry is `released`, off
while it is `unlisted`. An unlisted page is `noindex` by design and cannot pass the crawl audit.

CLS is 0 on every page. The home page's desktop LCP bound is unchanged.

## Coverage

Lighthouse runs in English only (Jason, 2026-12-14; constitution v2.1.0). axe runs on every built
page in English, in every color mode. In each other language axe runs on every built page too,
with one exception (plan decision D3, confirmed by Jason on 2026-12-13, and written into the
constitution amendment):

| Template | Pages | Outside English |
|----------|-------|-----------------|
| Long-form study under `/work/hypoth` (`LongformPage` with no demonstration) | The six moved studies and the Wren studies | One sampled study: `olllo/the-honest-post-mortem`, which has a table and figures |
| Everything else | Core pages, the index, studio, product pages, briefs, full studies | Every page |

The sampled study is named in `scripts/gate-urls.mjs`. If it is ever unlisted or removed, the
script fails until another is named.

## New checks

| Script | Where it runs | Asserts |
|--------|---------------|---------|
| `check-work-registry.mjs` | CI | The registry rules in data-model.md, and that no page links to a `draft` or `unlisted` entry |
| `check-longform.mjs` | CI | Each moved study equals its committed source except the differences spec FR-010 allows. The phrase and structure rules in contracts/work-content.md |
| `check-header.mjs` | CI | No header overlap at nine widths, seven languages, three themes, bar shown and hidden |
| `check-redirects.mjs` | By hand, not CI | contracts/redirects.md, against the live hosts |

The existing bundle check and inspect-data check are unchanged, and the wordmark keeps the
accessible name the bundle check looks for.

## Baseline

Before the header changes, record Lighthouse medians for the six existing pages in
`baseline.md`. After part A, record them again in `verification.md`. Core pages stay within one
point.

## Manual

Keyboard and VoiceOver on: the header at phone and desktop widths, the index, one long-form
page with a table and a figure description, the video's controls and captions, the trail, and
one page in each of German and Korean. Visual check of figures in all three themes. With
scripting off: the header links, the index and one moved study read in full.
