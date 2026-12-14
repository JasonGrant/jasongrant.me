# Research: Work section (011)

Decisions made while planning, each checked against the repo on 2026-12-13. "Rejected" lists what
was weighed and why it lost.

## R1. Where the redirects are served

**Decision**: redirect rules at Cloudflare, which already holds DNS for hypoth.ai, wrenpod.com
and getolllo.com. `redirects/map.mjs` holds the table. `redirects/build.mjs` writes a bulk
redirect list for import and the short list of single redirect rules to enter by hand.
`scripts/check-redirects.mjs` requests the live addresses and is run by hand, outside CI.
Confirmed by Jason on 2026-12-13 (plan decision D1), in place of the planning default.

**Rationale**: the redirects cannot live in this site's Next config. Next 15.3.8 inserts its own
trailing-slash redirect ahead of custom redirects
(`node_modules/next/dist/lib/load-custom-routes.js`, the `redirects.unshift` calls under
`!config.skipTrailingSlashRedirect`), so `hypoth.ai/olllo/` would go to `hypoth.ai/olllo` and
only then to this site. hypoth.ai's sitemap lists the trailing-slash form, so those are the
addresses search engines hold. Rules at the DNS provider answer before any origin is reached,
keep the old hosts from ever serving this site's pages, need no second hosting project, and
leave mail alone: the rules act on proxied web records, and mail records are DNS-only.

Checked in Cloudflare's documentation on 2026-12-13:

- The Free plan allows 10 single redirect rules per zone, and 15 bulk rules, 5 bulk lists and
  10,000 URL redirects per account. Wildcard patterns are available on Free. Regular
  expressions are not.
- Both kinds of rule can return 308.
- Single redirects run before bulk redirects, and a redirect ends processing.
- A bulk entry can include subdomains, match subpaths and keep the rest of the path.
- The hostname's DNS record has to be proxied for a rule to apply.

Not stated there, so settled by the live check: whether a bulk entry matches its
trailing-slash form, how an exact entry ranks against a subpath entry, and whether a kept path
suffix keeps its trailing slash. The table lists both slash forms for every known address, and
contracts/redirects.md names the fallback if the unknown-path entry wins over an exact one.

**Rejected**:

- Rules in `next.config.mjs` with `has: host`. Two hops on trailing-slash addresses, and the old
  hosts would be aliases of the whole site.
- The same with `skipTrailingSlashRedirect: true`. It changes behavior for every address on the
  site to fix six hosts.
- Middleware. It runs after redirects, so the internal one still fires first.
- A second, redirect-only hosting project built from this repo. It would let CI check the rules
  without a network, at the cost of another project to keep and three domains to move between
  teams. Declined by Jason.
- Leaving the old sites up with a banner. FR-021 asks for redirects, and wrenpod.com's forms
  mislead visitors today.

## R2. Long-form content: typed modules, imported once

**Decision**: a `Longform` content type (data-model.md). `scripts/import-longform.mjs` reads a
Markdown original and writes two things: a structure module under `src/content/work/…` (blocks,
figure sizes, link targets) and an English text module under `src/i18n/messages/en/`. The six
hypoth.ai originals are committed under `content-source/olllo/` as the import source. The script
uses `marked`'s lexer, as a devDependency. Nothing parses Markdown at build or run time.

**Rationale**: the site has no MDX or Markdown renderer installed. It translates through typed
catalogs checked by `satisfies Messages`, and `scripts/translate.mjs` works a file at a time.
Converting once keeps one translation path, keeps the text pages free of new client code, and
lets `check-longform.mjs` prove the moved text equals its source (SC-006). The originals are
plain Markdown with a small vocabulary: headings, paragraphs, lists, four tables, two code
fences, blockquotes, images, rules.

**Rejected**:

- `@next/mdx` or `next-mdx-remote`. A runtime and a second way to author and translate, for
  content that will be edited rarely.
- Stretching `CaseStudy`. It has no table or code block, renders every link with
  `target="_blank"`, and assigns depth by block id. Changing it risks the two shipped studies.
- A hand-written Markdown parser. Less code to depend on, more to get wrong, for a dev-time tool.

## R3. One file of English text per study

**Decision**: `src/i18n/messages/<locale>/work.ts` holds the index, studio and product pages.
Each long-form study has its own `work-<product>-<slug>.ts`, and each employer brief its own
`work-<slug>.ts`. Each locale's `index.ts` gains them
by hand, as it does today.

**Rationale**: `translate.mjs` sends a whole English file with `max_tokens: 32000`. Six studies
in one file would exceed that in several languages. It picks up new files in `en/` on its own.

**Rejected**: a separate tree outside `messages/`. It would need a second translation command
and would not be covered by the `Messages` type.

## R4. Figures and their descriptions

**Decision**: each moved figure becomes a `figure` block with a short `alt` (its first sentence,
edited where needed), the full original text as a `description`, and an optional caption. The
description renders in a "Figure description" disclosure under the figure and is translated.
Images are converted to WebP at import with `sharp`, stored under `public/work/hypoth/…` with
their pixel sizes recorded, and served through `next/image` with AVIF enabled. Each figure sits
on a plate with a fixed light ground and one hairline border, and links to its full-size file.

**Rationale**: the originals carry 100 to 250 words of alternative text per image. That is too
long for `alt` and too useful to hide: the charts stay in English in every language (FR-058),
and a translated description is the only way a French reader gets the chart's content. The
charts were drawn for a light page, so a fixed ground keeps them legible in all three themes.

**Rejected**: the full text in `alt` (unusable in a screen reader's image list, untranslatable
in practice). A click-to-zoom lightbox as on hypoth.ai (client code, a dialog, and focus
handling, for what a link does).

## R5. The Olllo video

**Decision**: a native `video` element with controls, `preload="none"`, a poster, a captions
track and a transcript in a disclosure. The file is compressed to 720p and committed under
`public/work/hypoth/olllo/` if it is 20 MB or less (decision D4).

**Rationale**: the constitution bars third-party scripts without approval, and the current host
is an account that is being wound down. `preload="none"` keeps the page's weight unchanged
until the visitor presses play. Captions and a transcript are required by Principle I.

**Rejected**: the existing embed (third party, depends on an account that is closing). A file
store (a new service, to be approved separately if the file is too large).

## R6. Routes

**Decision**: per tree, `work/(index)/{layout,page}.tsx` for `/work`, and
`work/hypoth/[[...path]]/{layout,page}.tsx` for everything under the studio. Static params come
from the registry. Employer studies, full or brief, stay on the existing `work/[slug]` route.
The slug `hypoth` is reserved.

**Rationale**: the app has three route trees so `<html lang>` and the Korean fonts are right in
static HTML. Five page shapes in three trees would be fifteen page files and as many layouts.
A static segment wins over `[slug]` in the router, as `(en)/work/spike` already shows. The
layout of a catch-all receives the path, so the rail's sections can come from content.

**Rejected**: explicit files for each shape (thirty thin files). Putting `/work` under `(main)`
(the same URL space split across two folders).

**Confirmed 2026-12-13** (task T004, checked on the real routes rather than a spike): every page is
static in all three trees, `<html lang>` is right, `/work/internationalization` and `/work/spike`
keep their own routes, and an unknown path or a draft is a styled 404.

## R7. One registry

**Decision**: `src/content/work/index.ts` lists every entry with a state of `draft`, `unlisted`
or `released` (data-model.md). The index page, sitemap, palette, popovers, trail, metadata and
the gate URL lists all read it.

**Rationale**: today `listed` has one consumer (`studyMetadata.ts`), and the gate URLs are
hard-coded in four places. A study's release has to change the index, the sitemap, the palette,
a popover, a home entry and the gate bands together, or FR-003 breaks. `draft` exists because
unapproved copy must not be reachable at a guessable address.

**Rejected**: a `listed` boolean on each content type (cannot express "not built").

## R8. Header and Configure

**Decision**: `TopBar` stays a server component and gains two client children. `NavLinks` reads
the pathname and sets `aria-current`. `ConfigureButton` is the button moved out of `ConfigBar`,
with the focus-return ref moved with it. Its visibility rules are the ones it has today (hidden
from 1100px unless `html[data-bar="hidden"]`), now applied in the header's flex row. Below
720px the links wrap to a second row. The shortcut hint hides under
`(hover: none), (pointer: coarse)`.

**Rationale**: the fixed button sits outside the page column and covers the portrait at phone
widths. In the row it cannot overlap anything. `data-bar` is set before paint, so the button's
presence is decided in CSS and nothing shifts. The wordmark keeps its `aria-label`, because
`check-ask-jason-bundle.mjs` finds chrome pages by it.

**Rejected**: a menu button on phones (hides three links behind a tap). Moving the links into
the palette only (that is today's problem).

## R9. Popover evidence

**Decision**: a popover entry may be `{ kind: "work", id }`. It renders as a link when the
registry says the entry is released, and as plain text with the "unlisted today" badge when it
is not. The `moves` field and its badge are removed.

**Rationale**: FR-034 ties a popover's link to release state. Reading the registry means a
release changes one line.

## R10. Depth on the new pages

**Decision**: the index, studio and product pages tag blocks with `data-depth`. Level 1 is the
result and the list. Level 2 adds what the product did, the video and the study index. Level 3
adds galleries and the operating model. Long-form studies carry no `data-depth`, so they show in
full at every setting.

**Rationale**: the dial hides tagged blocks only, and needs no registration. The spec keeps the
moved studies out of the dial for this feature.

## R11. Languages

**Decision**: translate with `scripts/translate.mjs --locale <code>`, one study file at a time,
then rebuild the Korean font subset. `[locale]/not-found.tsx` is localized. The existing
`study.screensNote` string is rendered wherever a page shows an image that contains English
text. Released pages get `hreflang` alternates through the same helper the listed pages use.

**Rationale**: found while reading the repo: the 404 is English in five locales, the screens
note is in every catalog and rendered nowhere, and `studyMetadata` sets a canonical with no
alternates. The translate script's flag is `--locale`, not `--only` as 010's quickstart says.

## R12. Ask Jason

**Decision**: on the site, localize on-site source links and move the two hard-coded English
strings in `SourcesRow` into the catalog. Update the local stand-in's disclosure to match the
service. Everything else in FR-067 and FR-068 is a change in the chat service: source URLs for
released studies, titles and ids with no internal names, and the disclosure text
(contracts/chat-sources.md).

**Rationale**: `SourcesRow` already renders a source with no URL as plain text. The disclosure
shown in the panel header comes from the service's health response, so the site cannot change
it. The site appends only the "Answers are written in English" line.

## R13. The 404 page

**Decision**: the copy names four pages. The five-locale tree renders it in its own language:
`[locale]/layout.tsx`, which has the locale, provides it through a small client context, and
`[locale]/not-found.tsx` renders `NotFoundPage` from that context, so the static HTML is
localized. Confirmed 2026-12-13: the 404 renders in the tree's language at any depth. As before
this feature (010, R1), Next renders a not-found page in the browser, so its words are not in
the first HTML.

**Rationale**: today that file renders English, with a comment that the locale is not known
there. `ko/not-found.tsx` hard-codes one language, which does not work for five.

## R14. Gate lists and bands

**Decision**: `scripts/gate-urls.mjs` prints the URL lists and bands from the registry, and the
Lighthouse configs, the workflow and `axe-check.mjs` read them. `/work` and `/work/hypoth/**`
take the listed-page band. Full interactive studies keep performance 0.9. Any page under `/work`
asserts SEO while released and not while unlisted. A header overlap check runs at nine widths in seven languages.

**Rationale**: today every `/work/…` address gets performance 0.9 with SEO off, which would let
an indexed text page ship with a broken SEO score. The lists live in four files. Nothing
automated runs below 1440px wide, so SC-004 has no check.

## R15. Structured data and search

**Decision**: a long-form page carries `Article` data with its original publication date and
Jason as author, and nested pages carry a `BreadcrumbList`. The site-wide data describes Hypoth
with its page here and a dissolution date. Released pages are in the sitemap with alternates.

**Rationale**: FR-059 and FR-060. Search Console's change-of-address tool does not cover a move
into a path of another domain, so the redirects and the sitemap carry the move.

## R16. Images already in the repo

**Decision**: before the internationalization study is listed, the audit image and the image of
a social post under `public/work/` are reviewed again, and the post is cropped, replaced or
removed if it names a person (FR-035, FR-037).

**Rationale**: both were cleared for an unlisted page only.
