# Research: Configuration bar and full-site localization

Each decision records what was chosen, why, and what was rejected. R1 to R12 come from the
planning packet of 2026-12-10, corrected against the repo on 2026-12-11. R13 to R17 are new.

## R1. Localized routing

**Decision**: A static `src/app/[locale]` segment for the six non-English locales, with
`generateStaticParams` returning `fr de es pt it ko` and `dynamicParams = false`. English keeps
its unprefixed routes inside a `(en)` route group. Both trees render shared page components that
take a `locale`.

**Rationale**: Fully static output, no middleware, no dependency. `<html lang>` must be right in
the static HTML, so each tree has its own root layout: today's `src/app/layout.tsx` moves to
`src/app/(en)/layout.tsx`, and `src/app/[locale]/layout.tsx` sets `lang` from its param.

**Rejected**: Middleware rewriting `/` to `/en` (edge work on every request for no gain);
`next-intl` (a runtime dependency to justify, when the formatting it adds is already `Intl`);
setting `lang` from a client script (wrong in the HTML that crawlers and screen readers get
first).

**Spike result, 2026-12-11 (task T002, local production build; the Vercel preview check in T003
is still to do)**

Works: `/`, `/experience`, `/writing`, `/colophon`, both studies and `/work/spike` serve with
`lang="en"` and their own metadata; `/fr` to `/ko` serve with the right `lang`; the deck redirects
to its first slide, keeps its `noindex` metadata and its `lang="en"`; `robots.txt`, `sitemap.xml`
and `/api/og` are unchanged; every unknown URL returns 404.

**Fails: the 404 page.** On `main` every 404 is server-rendered inside the root layout (full
HTML, `<html lang="en">`, the styled headline). With two root layouts and no top-level
`app/layout.tsx`, every 404 (`/nope`, `/work/nope`, `/deck/<wrong>`, `/xx/experience`) is Next's
client-rendered error shell: `<html id="__next_error__">`, no `lang`, an empty body until
scripts run, the styled text only inside the script payload. Status is still 404. Per-root
`not-found.tsx` files do not change it, and `dynamicParams = false` makes it worse (it skips
every `not-found.tsx` and shows Next's default text), so the spike replaced it with explicit
`notFound()` calls and a `[locale]/[...missing]` catch-all. Next 15.3.8 has no
`global-not-found`.

**Decision, 2026-12-11: option A.** Jason chose to accept the client-rendered 404 shell. The
translations are labelled machine output and English stays the default, so restructuring the
English tree through rewrites (B) to benefit the translated tree is not worth its risk. The
status code stays 404 and visitors with scripts see the styled page; the cost is that the 404
page has no `lang`, no server HTML and no no-script rendering. **Exit route**: a Next upgrade that
has `global-not-found` (C) restores server-rendered 404s without changing the route layout; it
needs its own constitution amendment and is a later item. **Guard**: no automated check may load
a 404 page (an accessibility scan would fail on the missing `lang`). **Open until T003**: the
Vercel preview may render 404s differently from the local production server; record what it does.

Options considered:

- **A.** Accept the client-rendered 404 shell. It costs the 404 page its `lang`, its server HTML
  and its no-script rendering. No other page changes.
- **B.** Rewrites instead of a second root layout: a static `rewrites()` entry in
  `next.config.mjs` maps `/experience` to `/en/experience`, with `[locale]` as the only root
  layout, so there is one tree, one `not-found.tsx` and server-rendered 404s. English URLs stay
  unchanged for visitors. Needs its own spike: the deck, `/api`, `robots.txt` and the sitemap
  must be excluded from the rewrite, and `/en/...` must redirect or 404.
- **C.** Upgrade Next to a version with `global-not-found` (15.4 or later, which I have not
  checked). The constitution lists a framework change as an amendment.

**T003 result, 2026-12-11 (preview deployment `jasongrant-94nn2waqq`, deployed with the Vercel CLI
from the working tree, no push)**: `/`, `/experience` serve `lang="en"`; `/fr` serves `lang="fr"`;
`/deck/<secret>` redirects (307) to `/deck/<secret>/intro/cover`, which is 200 with `lang="en"` and
the deck's `noindex, nofollow, noarchive, nosnippet, noimageindex` robots meta; `/xx/experience`,
`/nope`, `/work/nope` and `/deck/<wrong>` return 404 with the client-rendered error shell, the same
as the local build (so option A's cost is unchanged on Vercel). The deck's `<html>` mutation was
checked in the in-app browser against a local production server, not on the preview (the preview
sits behind Deployment Protection and a shareable link was not created): `html.deck-js` and
`--deck-scale` are set, `lang="en"`, no console errors. Still open: the same check on the preview
itself, if wanted.

**Still to prove** (earlier list; the first, second and fourth items are now covered above) (I have not run these on Next 15.3.8):

- Static segments (`/experience`, `/work`, `/deck`, `/api`) win over `[locale]`, and an unknown
  prefix such as `/xx/experience` returns 404.
- With two root layouts there is no single `src/app/not-found.tsx`. Each root layout gets its
  own, and a URL that matches neither tree still gets a styled 404 on Vercel.
- Moving between the two trees is a full page load, because the root layout changes. Theme
  survives through `localStorage`. Open tabs do not survive unless carried (R17).
- The deck's `<html>` mutation and `suppressHydrationWarning` still work from `(en)/layout.tsx`.

**Changed 2026-12-12: one pass-through layout above the trees.** Jason's screen recording showed
each language change as a full page load: the bottom bar left, the Ask Jason input dropped and
came back. `src/app/layout.tsx` now returns its children and nothing else, so Next treats the
trees as one app and moves between them in place. Each tree still renders its own `<html lang>`,
so the static HTML is unchanged. React clears `<html>`'s attributes in the swap, so
`src/components/shell/HtmlCarry.tsx` saves and restores what scripts put there before the new
page paints. Measured on a local production build: the words change 44 to 76ms after the click,
the bar and the input do not move, and Back returns to the previous language in place. The 404
pages behave as before (option A).

## R2. Message catalogs

**Decision**: `src/i18n/messages/en.ts` is the source and exports `type Messages`. Each other
locale is `satisfies Messages`, so a missing or misspelled key fails `tsc` (gate 1). A value is a
string or a small function that takes the formatter.

**Rationale**: The type checker is the completeness check (FR-014, SC-003). No JSON loader, no
runtime parsing.

**Rejected**: ICU MessageFormat strings (needs a parser dependency; the function form covers
plurals through `Intl.PluralRules`).

**Scope of the move**: prose in `src/content/work.ts`, `now.ts`, `writing.ts` (labels and
descriptions, not essay titles), `palette.ts`, `site.ts`, `ask.ts`, the two studies under
`src/content/studies/`, and page-level strings in components. Structure, ids and links stay in
`src/content`. Client components receive only the keys they use, passed from server components,
so seven catalogs never reach one page's scripts.

**Workflow**: `scripts/translate.mjs` (dev-time only, never in the build or CI) regenerates
non-English files from `en.ts`, keeps existing keys unless the English changed, and writes a
header saying the file is machine translated. Output is committed. The model and its key are
supplied by environment variables; pick the model when the script is written.

## R3. Formatting

**Decision**: `src/i18n/format.ts`: number, signed percent, month and year, year range through
`formatRange`, conjunction and disjunction lists, plurals, units, currency, compact number and
compact currency. Quarters use a per-locale function (`Q3 2026`, `T3 2026`, `2026년 3분기`).
Word counts use `Intl.Segmenter` (FR-011).

**Rationale**: One place for every value (FR-015). The Language tab calls the same functions, so
the table cannot drift from the page.

**Note**: dates in `work.ts` are strings today (`"2025 — present"`). They become structured
(`{ from: 2025, to: null }`) so the formatter can render them, which also removes the em dashes
the content strategy flags.

## R4. Korean typography

**Decision**: `Noto_Serif_KR` (500) and `Noto_Sans_KR` (400, 500) through `next/font/google`
with `preload: false` and `display: "optional"`, referenced only from `[locale]/layout.tsx` when
the locale is `ko`, appended to the display and body stacks. `word-break: keep-all`, no synthetic
italic (FR-017).

**Rationale**: CJK fonts are large. `optional` keeps CLS at 0; the system Korean font shows if
Noto misses first paint. The existing Latin fonts use `display: "swap"` and are not changed.

**Changed 2026-12-11 (implementation)**: next/font's Korean faces shipped about 250 `@font-face`
slices (230 KB of render-blocking CSS) and cost Korean mobile Lighthouse about 25 points, and
sharing one `[locale]` layout put that CSS on every language. So: Korean has its own route tree
(a static `/ko` segment that wins over `[locale]`), and the faces are self-hosted subsets
generated from the Korean catalog's own characters (`scripts/build-ko-fonts.mjs`, about 165 KB in
two woff2 files, committed under `public/fonts/ko/`). The first Korean view uses the system
Korean fonts; `KoreanFonts` warms the files after load and the next view turns them on before
first paint (`html.ko-fonts`), so nothing swaps after load. Rerun the script when Korean text
changes; a missing glyph falls back to the system font.

**Check**: `scripts/patch-next-font.mjs` (the build fix from PR #15) must be confirmed against
the two new families.

## R5. Themes

**Decision**: Add `[data-site-theme="light"]` and `[data-site-theme="contrast"]` token sets to
`tokens.css`, beside today's dark `:root` set. A blocking inline script in both root layouts
reads the saved theme, else `prefers-contrast: more`, else `prefers-color-scheme`, and sets the
attribute before paint. `color-scheme` in `globals.css` and the `themeColor` viewport value
follow the theme. Changes cross-fade colors in 180ms.

**Rationale**: The site ships one deliberate dark theme today, so this is new work: every token
needs a light and a high-contrast value with its contrast ratio recorded, as the dark set does.
Colors only, so no layout shift. A visitor whose system prefers light will now see light by
default, which is a visible change to the site for part of its audience.

**Limits**: `.replicaFrame` keeps `replica-tokens.css` in every theme. The ambient background
texture needs a light variant at or under the 6% ceiling, or is switched off outside dark.

## R6. Depth on static pages

**Decision**: Content blocks are wrapped in `<Depth level={n}>`. All levels render on the server.
A pre-paint attribute collapses levels 2 and 3 when scripting is on; without scripting they show
(FR-010). Collapsed blocks are `hidden` and `inert`. Depth is not persisted.

**Rationale**: Persisting depth would expand content after hydration, which is a layout shift on
load.

**Content**: depth 1 on the home page is the headline plus one result line per role. That line
does not exist as a field today. Until the content strategy's rewrites are approved, it is the
first sentence of each role's current `homeDescription`. Experience, Writing, Colophon and the
studies each need a tagging pass; the rule is that depth 1 alone must make sense.

**SEO note**: all depths are in the HTML, so crawlers read the full page.

**Changed 2026-12-12**: pages open at level 2, not 1. Measured on the English pages, level 1 showed
94 of 657 words on the home page and 96 of 1,610 on the App Shell study, so a visitor who missed
the dial would take that for the whole page. The default is still fixed in CSS before first paint
(`html.js` with no `data-depth-max` means level 2), so nothing shifts. The stops lost their time
labels ("30 seconds", "3 minutes") because the real times run from 10 seconds to 8 minutes by
page. On Experience, Writing and Colophon levels 2 and 3 were the same: no block was tagged 3.

**Changed 2026-12-12 (2): every item grows.** Jason asked for content that changes at each stop for
every item, the headline included. The rule: each level **adds** sentences and never swaps them, so
the HTML holds one copy of the text and reads correctly for crawlers, screen readers and visitors
without scripting. `Deepening` renders a heading or paragraph from up to three parts; levels may
nest (a paragraph inside a section), and `depth.ts` counts and animates only the outermost block
that changes. Studies set a level for each paragraph with `bodyDepth`, by position, in the English
source, so translations must keep the paragraph count. Facts come from Cortex and Jason's resume of
December 2026; a claim that neither supports is not on the page.

**Changed 2026-12-12 (3): motion.** Each block used to animate its own height for 720ms, and text
added inside a paragraph did not animate, so up to 76% of the movement landed in one frame. The
page now moves as one with transforms (first, last, invert, play). Measured over 24 changes on
three pages, no frame carries more than 16% of the movement, and all of it ends within 400ms.

## R7. Overlay engine

**Decision**: One absolutely positioned overlay above the page column, redrawn on resize, scroll
and state change through `requestAnimationFrame`. Inspect draws component boxes; keyboard mode
draws numbered focus order; screen-reader mode draws the current stop. Components declare
`data-c`, `data-file` and `data-props` through an `inspectable()` helper.

**Rationale**: One engine serves three modes. Shipping component names and file paths is fine
because the repository is public. A CI check asserts every `data-file` exists and every token
name shown exists in `tokens.css` (User Story 4's independent test).

## R8. Simulations

**Decision**: Color vision uses SVG `feColorMatrix` filters on the page container, not on the
chrome. Zoom doubles a size unit on the page and forces the narrow layout. More contrast switches
to the high-contrast theme and restores the previous one. Keyboard mode reads the real focusable
elements in DOM order. Screen-reader mode walks landmarks, headings, lists, links and text, and
can use `speechSynthesis` where it exists.

**Rationale**: Each effect uses the real mechanism, labelled a simulation.

**Watch**: a CSS `filter` on an ancestor changes how `position: fixed` children are placed. The
filter goes on the page column only; the bar, bottom bar, Ask Jason input and panel sit outside
it.

## R9. Release gate status

**Decision**: When the Gates tab opens, the client fetches the latest completed run of the
"Quality Gates" workflow (`quality.yml`) on `main` from the GitHub REST API (public repo, no
token), caches it in `sessionStorage`, and shows the conclusion, date and a link. Thresholds
show without it (FR-026).

**Rationale**: Real status with no build step and no secret. The request happens only after the
visitor opens the tab, so it never blocks rendering. It is a data request, not a third-party
script, so the stack rule on scripts does not apply; the visitor's IP does reach GitHub, which
the Gates tab says in one line.

**Rejected**: Writing scores into the build (a build cannot contain its own measurement); a
route handler that proxies GitHub (unauthenticated calls from shared hosting addresses are
rate-limited unpredictably, and a token is a secret to manage).

## R10. Bottom bar tabs

**Decision**: ARIA tabs. Each tab is a `role="tab"` button plus a separate close button. Left
and Right move, Delete closes. The active shape is one absolutely positioned element that slides
with `transform` and `width` (220ms). Its concave feet are two small inline SVG pieces filled
with the accent token. Panel height eases (320ms) and continues from the current height if
interrupted (FR-008).

**Changed from the packet**: the feet were `radial-gradient` masks. Gradients are banned outside
named exceptions, and 009 needed an amendment for its own gradient mask. SVG needs none.

## R11. Translated pages and search

**Decision**: Listed pages are indexed in every locale, with `hreflang` alternates, `x-default`
to English, a self canonical and a visible machine-translation note. Unlisted studies stay
`noindex` and out of the sitemap in every locale.

**Rationale**: The packet records that Google withdrew its guidance to block auto-translated
pages in June 2025 and judges pages by their value. I have not re-verified that date; check the
current Search Central page before merge. Prefixed URLs were chosen so the pages can be found
and shared.

**Fallback**: a per-locale `noindex` flag in `locales.ts`.

**Re-checked 2026-12-11 (T067)**: Google has dropped its old advice to block auto-translated pages
with robots.txt, and its spam policy on scaled content abuse lists automated translation only
where the result adds little or no value; it does not call AI translation spam as such
([Search Engine Journal](https://www.searchenginejournal.com/google-removes-robots-txt-guidance-for-blocking-auto-translated-pages/548870),
[Search Engine Roundtable](https://www.seroundtable.com/google-softens-automated-translation-stance-39579.html)).
The decision stands: index the listed pages, label them as machine translations, link to the
English original, keep `hreflang`. The exact current text on developers.google.com was not
retrievable in this check, so read the spam-policies page once before merge.

**Numbers**: 24 new indexed URLs (4 listed pages x 6 locales) and 12 new unlisted ones.

## R12. Layout-shift check

**Decision**: The in-page check drops layout-shift entries whose sources all sit inside the bar,
bottom bar, popovers or the Ask Jason surfaces (FR-025).

**Rationale**: Chrome resizes on input by design. Lighthouse measures load, where none of it is
open.

## R13. Docking without a shift on load

**Decision**: From 1100px the bar is docked by default and its 296px is reserved in CSS on the
first paint: `--bar-w` is set by a media query, not by script. The pre-paint script only clears
it when the visitor has hidden the bar (`jg.bar=hidden`). The bar's rows render on the server.

**Rationale**: If the column moved after hydration, CLS would not be 0 on every desktop load.

**Layout**: the column keeps `max-width: var(--measure)` and centres in the space left of the
bar. Between 1100px and 1279px the left rail hides while the bar is docked (spec edge case).

## R14. Popover links and unlisted studies

**Decision**: Info popovers link only to public pages: the colophon, Ascent, published essays,
and hypoth.ai pages while they are live. An unlisted study is named with an "unlisted" badge and
no link. Missing evidence is not shown (changed 2026-12-12, FR-004).

**Rationale**: Principle V lets `/work/[slug]` exist only while it is "not linked from primary
navigation"; a study joins the navigable site through the *Deliberate publicizing* step, which
requires a fictional-brand pass first. A bar on every page that links to the studies would
publicize them by the side door. The packet's `config-bar.md` listed those links; this corrects
it. When a study is publicized, its popover entry becomes a link in the same PR.

**Affects**: FR-003 says popovers "link to case studies marked public, unlisted or moving". Read
with Principle V, "unlisted" means named and badged.

## R15. Ask Jason on translated pages

**Decision**: The widget's own strings (placeholder questions, labels, disclosure, errors) move
into the catalogs like everything else. Answers come from the chat API unchanged. On non-English
pages one line under the panel header says answers are written in English.

**Rationale**: FR-014 covers every user-facing string on in-scope routes, and CI builds with the
widget on. The chat API lives in the private cortex repo and is not part of this feature.

**Open**: whether the API should answer in the page's language is a 009 question.

## R16. Metadata and social images

**Decision**: Titles, descriptions, Open Graph text and JSON-LD are translated per locale, with
`og:locale` set. The images from `/api/og` stay English in this release.

**Rationale**: The image route renders text with the Latin fonts it loads; Korean would need a
CJK font inside the image function, which is a size and latency cost better judged on its own.

## R17. Carrying state across a language change

**Decision**: Picking a language is a full navigation between root layouts (R1). Theme persists
through `localStorage`. The open tabs, front tab and minimized flag are written to
`sessionStorage` just before the navigation and read once on arrival, so the Language tab is
still open and focus returns to the chosen option (User Story 2, scenario 2). Depth resets to 1,
as on any navigation.

**Changed from the spec**: scenario 2 says the navigation "keeps the depth". With depth never
persisted (FR-009) that cannot hold without a shift on load. The plan keeps FR-009 and resets
depth; the spec scenario should be amended to say theme and tabs are kept.

**Changed 2026-12-12**: the navigation is in place (R1), so nothing goes through
`sessionStorage`. `ConfigProvider` hands its state to the next tree in memory. Depth is kept,
which is what the spec's scenario 2 first asked for: there is no page load, so no shift on load.

## R18. Ask Jason coexistence

**Decision**: `ConfigProvider` publishes two custom properties on `<html>`: `--dock-h` (the
bottom bar's current height, 0 when no tabs are open) and `--bar-w` (296px when docked, else 0).
009's `Bar.module.css` adds `var(--dock-h)` to its `bottom` and centres in the width left of the
bar. Z-order: page, then configuration bar and bottom bar (18), then 009's input (19, 20), then
009's panel (30). The panel therefore covers the bar with no extra work, and the bar is `inert`
while the panel is open. Open popovers close when the chat opens, because the top layer would
otherwise sit above the panel. Under 768px the bottom bar minimizes when the chat sheet opens.

**Rationale**: Clarify answers 2 and 3. Two CSS variables keep the features decoupled: 009 reads
them with a 0 fallback and works unchanged where this feature is absent (the deck).

**Row visibility**: the Ask Jason row renders when `useAskArmed()` is true, the same test the
command palette uses for its Ask Jason item (FR-030). In an `off` build that is a build-time
false. The bundle check gains the row's data attribute as a marker for `off` and `private`
first-load HTML.

**Motion**: `--dock-h` eases with the panel, so the input moves with the bar's edge. This is
movement of a 009 surface that its exception does not list; the amendment names it.
