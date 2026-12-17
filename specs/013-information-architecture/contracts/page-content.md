# Contract: Page content and ownership (013)

What each page shows, in order, and what it must not repeat. This contract implements spec
FR-001 to FR-005 and FR-014 to FR-017. Where they overlap, it replaces the `/work` index section
of [011's work-content contract](../../011-work-section/contracts/work-content.md).

## Header

Navigation: **Experience**, **Writing**. The site name links Home. If a deck has been opened, the
deck return link (012) follows, last. There is no Work item.

## Home (`/`)

1. Hero: positioning. Company names link to `/experience#<company>`.
2. Now block (unchanged).
3. **Selected work**: `FeaturedWork`, up to three compact cards in `featured` order. Each card has:
   - the title, as a link;
   - the one-sentence result;
   - the company name.
4. Selected writing (unchanged).
5. A link to Experience ("All experience and case studies").

Home must not show: scope paragraphs, role titles and dates, or per-company study lists.

## Experience (`/experience`)

A lede, then one section per role, newest first, `id="<company>"`. Each section has:

1. A meta line: the mark, the company, the title, the dates and the stage. The company links to
   its company page when one is released; otherwise it links out to the company's site, as now.
2. The summary paragraph. For a role with a released company page (Hi Marley, Klaviyo), the
   company's intro shows at Skim, and the role's `skim` and `read` sentences join together at
   Read. Other roles (Hypoth, Vertex) keep `skim` at Skim and `read` at Read. The intro is the
   company entry's `result` in `workSection.entries`, so it exists once in the catalog (Jason,
   2026-12-17).
3. The results bullets: only those no released study states (FR-005; the list is in
   `quickstart.md` §2).
4. `RoleTopStudies`: up to three `StudyCard`s, titles at every depth and result and dates from
   Read, followed by "All N <company> case studies" when N
   is greater than 3. For Hypoth, the cards are its products, the link goes to `/work/hypoth`, and
   N counts its long-form studies. The "Current experiments" line is removed.
5. The resume block (unchanged), last on the page.

## Company page (`/work/<company>`)

1. The trail: Experience › Company.
2. The H1: the company name.
3. A one-line role summary: the title and dates, linking to `/experience#<company>`.
4. Every released study as a `StudyCard`: ranked ones first, then newest first. No pagination,
   and it must hold up with 20 studies or more.

The company page must not show the scope paragraph, the results bullets or the company's intro,
which opens the role on Experience. The intro is the page's search description (`<meta
name="description">`) only.

## Study page (`/work/<company>/<slug>`)

Unchanged above the fold, apart from the trail. At the end, **More from <company>**: up to three
`StudyCard`s from `moreFrom(entry)`, then "All <company> case studies". This replaces any
hand-placed `next` block that pointed at a study of the same company.

## StudyCard

One component, used by Experience, the company page and the end of a study:

| Part | Source | Notes |
|---|---|---|
| Title | `EntryText.title` | The link to the study. The only link on the card |
| Result | `EntryText.result` | One sentence |
| Dates | `period`, formatted per locale | Omitted when an entry has no period |

The compact form on Home drops the dates and adds the company name.

## Ownership check

`scripts/check-duplication.mjs` (contracts/gates.md) enforces the rule behind this contract. No
paragraph of 20 words or more may appear on two of `/`, `/experience` and the company pages, in
any locale.

A card's result sentence is a pointer, not ownership. Cards are excluded from the check by their
`data-card` attribute. Without that, the same study on Home and on Experience would always count
as a repeat.
