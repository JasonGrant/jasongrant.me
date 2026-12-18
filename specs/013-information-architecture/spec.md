# Feature Specification: Information Architecture

**Feature Branch**: `013-information-architecture`
**Created**: 2026-12-16
**Status**: Draft
**Input**: User description: "Create a spec for the information architecture. The home landing page, experience and work sections are very repetitive: all three repeat significant information. Items like /work/call-voicemail-cards are not what I expect, which would be /work/hi-marley/call-voicemail-cards. I also want to greatly expand the case studies (about 30 are planned), so should we have a page on /work/hi-marley/ that shows all, and just show the top ones on a previous page. This spec should not do the new case studies but provide the structure for the expansion."

## Context

Today three listed pages tell the same story three times:

- **Home** ("Selected work") shows every company with its role, dates, the full scope paragraph and the list of its case studies.
- **Experience** shows the same companies with the same scope paragraphs, word for word, the same case-study lists, and outcome bullets that restate results the case studies already open with (the navigation going from 10% of the page to 2.5%, Ascent's 81%, France up more than 65%).
- **Work** lists the same case studies a third time, grouped by the same companies.

Experience and Work are organised the same way, by company, so they are two views of one thing. This feature merges them: Experience becomes the one page that walks through each role and its proof, and the separate Work index page goes away. Work stays as the address space for company pages and case studies.

Employer case studies sit flat under `/work/<slug>`, while founder work already nests by company and product (`/work/hypoth/olllo/<study>`). The address doesn't say whose work it is, and a flat list won't hold the roughly 30 case studies planned (as many as 14 for one company).

This feature sets the structure: what each page is for, where each kind of information lives, the navigation, the address scheme, company pages and how "top" studies are chosen. Writing, approving and releasing the new case studies is a separate piece of work that this structure makes routine.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Experience is the spine, nothing repeats (Priority: P1)

A hiring manager lands on Home, then opens Experience. Home says who Jason is and shows his three strongest results. Experience walks through each role in order: what the job was, then the top case studies from it, then a link to all of them. They never reread a paragraph they've already read, and there is no second page listing the same companies.

**Why this priority**: This is the problem Jason named first, and it's visible to every visitor on every visit. It also decides what the company pages (Story 2) are allowed to contain.

**Independent Test**: In every locale, confirm the primary navigation shows Experience and Writing only, that `/work` sends visitors to Experience, and that no paragraph of 20 words or more appears on more than one of Home, Experience and the company pages.

**Acceptance Scenarios**:

1. **Given** a visitor on any page, **When** they look at the primary navigation, **Then** it shows Experience and Writing, and no Work item.
2. **Given** a visitor on Home, **When** they read the page, **Then** they see the positioning, the Now block, three featured case studies, selected writing and a way into Experience, and no company scope paragraph.
3. **Given** a visitor on Experience, **When** they read a role, **Then** they see the company, title, dates, a one-line company descriptor, the role's scope, the outcomes that no case study covers, the company's top case studies as cards and, when there are more, a link to all of them.
4. **Given** a visitor who types `/work` (or `/fr/work`), **When** the page loads, **Then** they are on Experience in the same language.

---

### User Story 2 - Addresses and company pages that say whose work it is (Priority: P1)

A visitor opens `/work/hi-marley/call-voicemail-cards` and can tell from the address that it's Hi Marley work. Removing the last part of the address, `/work/hi-marley`, opens a page that lists every released Hi Marley case study.

**Why this priority**: Jason named this directly, and the expansion depends on it: a company with 14 studies needs a page of its own, and the address scheme is cheapest to change now, while the flat addresses are only weeks old and nobody outside the site relies on them.

**Independent Test**: For every released and unlisted employer study, open `/work/<company>/<slug>` in every locale and confirm it serves the study, and that the old flat address returns 404; open each company page and confirm it lists exactly the company's released studies.

**Acceptance Scenarios**:

1. **Given** the released study "From Sprawl to One Shared Voice Card", **When** a visitor opens `/work/hi-marley/call-voicemail-cards`, **Then** the study loads, and `/work/call-voicemail-cards` returns the site's 404 page.
2. **Given** a French visitor, **When** they open `/fr/work/klaviyo/ascent-design-system`, **Then** the French study loads.
3. **Given** a visitor on `/work/hi-marley`, **When** the page loads, **Then** it lists every released Hi Marley study, and no unlisted or draft one.
4. **Given** a visitor on a study page, **When** they look at the trail, **Then** it reads Experience › Hi Marley › the study, and each step links to its page (Experience, then the company page).
5. **Given** the Hypoth studio, **When** the structure ships, **Then** its addresses (`/work/hypoth`, `/work/hypoth/olllo/…`, `/work/hypoth/wren`) are unchanged and it behaves as a company page.

---

### User Story 3 - Top studies first, all of them one click away (Priority: P2)

With 14 Hi Marley studies released, Experience still reads as a short page: the Hi Marley role shows its top three studies and a link reading "All 14 Hi Marley case studies". Jason decides which studies are on top, and changes that by editing one value per study, without touching any page.

**Why this priority**: It keeps Experience and Home short as the number of studies grows, which is the point of the expansion. It matters less until more studies are released, so it follows Stories 1 and 2.

**Independent Test**: Using a set of at least 20 fictional studies for one company in a test build, confirm Experience shows only that company's top three plus the "All N" link, the company page shows all 20 in the specified order, and changing one study's rank changes both pages.

**Acceptance Scenarios**:

1. **Given** a company with more than three released studies, **When** a visitor views Experience, **Then** the role shows its top three studies in rank order and a link "All N <company> case studies" with N equal to the number of released studies.
2. **Given** a company with three or fewer released studies, **When** a visitor views Experience, **Then** all its studies show, the company name links to its company page, and there is no "All N" link.
3. **Given** Jason changes a study's rank, **When** the site is rebuilt, **Then** the order on Experience, on the company page and (if featured) on Home follows the new rank.
4. **Given** a study page, **When** the visitor reaches the end, **Then** they see up to three other studies from the same company and a link to the company page.

---

### User Story 4 - Themes recorded for later browsing (Priority: P3)

Each study records the themes it is evidence for (design systems, AI people can check, teams built and run, and so on), so that browsing across companies by theme can be added later without revisiting every study. This feature records themes only; it adds no theme page or filter (decided 2026-12-16).

**Why this priority**: Browsing by theme will be useful at 30 studies, but the company structure works without it, and tagging now is cheap while tagging 30 studies later is not.

**Independent Test**: Add a study with an unknown theme in a test build and confirm the build fails; confirm every existing study carries one to three themes and no visitor-facing page shows them yet.

**Acceptance Scenarios**:

1. **Given** a study entry, **When** it is added or changed, **Then** it carries one to three themes from the fixed theme list, and the build rejects an unknown theme.
2. **Given** the released site, **When** a visitor browses it, **Then** no page, filter or address exists for a theme.

---

### Edge Cases

- **A company with no released studies** (Vertex today): its company page is not built (the address returns 404), and Experience shows the role with no study cards and no company link. Releasing its first study brings the cards and the company page in with it.
- **A company whose studies are all unlisted**: same as above. An unlisted study's own address works by direct URL, as today; nothing links to it, the company page included.
- **Draft studies**: their addresses return 404, as today.
- **Old flat addresses** (`/work/<slug>` for an employer study, in any locale): return the site's 404 page, as any unknown address does. No redirects are added for them (decided 2026-12-16: the flat addresses are recent and nobody relies on them).
- **`/work` itself**: not a page any more; it sends visitors to Experience in the same language, so an address trimmed back to `/work` still lands somewhere useful.
- **Hypoth's extra level** (`/work/hypoth/<product>/<study>`): studies of a product list on the product page; the studio page lists products, as today. On Experience, the Hypoth role shows its top three entries (products or studies) by rank. The nesting stays within the three levels the constitution allows.
- **Slug collisions**: two studies at different companies may share a slug (`/work/hi-marley/design-system` and `/work/klaviyo/design-system`). No study sits directly under `/work` any more, so a study slug can't clash with a company slug.
- **Section anchors** (`/experience#hi-marley`): keep working; the role sections keep these ids. `/work#klaviyo` lands on Experience, at the Klaviyo role where the browser keeps the anchor.
- **Featured study unreleased later**: a study featured on Home that is moved back to unlisted drops off Home, Experience and its company page at the next build; Home shows one fewer, never a broken card.

## Clarifications

### Session 2026-12-16

- Q: What should Home show for case studies? → A: The three strongest across all companies, chosen by Jason (FR-014).
- Q: How far do themes go? → A: Record one to three themes on each study only; browsing by theme is out of scope (FR-020, Story 4).
- Q: Do the old flat addresses need redirects? → A: No. They are recent and nobody relies on them; they return 404 (FR-008).

### Session 2026-12-17

- Q: Experience and Work still overlap, and Work shouldn't be in the primary navigation. How should they combine? → A: Experience is the spine. Each role shows its scope, then its top three studies and "All N case studies". The `/work` index page goes away and `/work` sends visitors to Experience; company pages and studies keep their `/work/<company>/…` addresses. This replaces the 2026-12-16 answer that kept Experience free of study lists.
- Q: The approved company intros only appear on the company pages; should Experience use them? → A: Yes. On Experience each role with a company page opens with its intro at Skim, and the existing scope text joins at Read and below. The intro moves off the company page's body to avoid a repeat. Study titles show at Skim too, with their results from Read (FR-004).

## Requirements *(mandatory)*

### Functional Requirements

**Navigation and page jobs**

- **FR-001**: The primary navigation MUST show Experience and Writing, with the site name linking Home. Work MUST NOT be a navigation item.
- **FR-002**: Each kind of information MUST have exactly one owning page. Other pages MAY point to it with a link or a short summary, never repeat it:

  | Information | Owning page | Elsewhere, at most |
  |---|---|---|
  | Positioning and the Now block | Home | Nothing |
  | Role, title, dates, team and scope at each company | Experience | Company page: company name, title and dates on one line, linking back to the role on Experience |
  | Outcomes no case study covers | Experience | Nothing |
  | A case study's result, situation and story | The study's page | Cards: title, the one-sentence result, dates |
  | A company's intro: one sentence on what the work there adds up to | Experience, where it opens the role at Skim | Company page: its search description only, not its body |
  | Writing | Writing | Home: selected titles with dates |

- **FR-003**: Home MUST show, in order: the positioning, the Now block, featured case studies (FR-014), selected writing, and a link to Experience. It MUST NOT show company scope paragraphs or per-company study lists.
- **FR-004**: Experience MUST show each role, newest first, with: company (linking to its company page when one exists), title, dates, a one-line descriptor (sector and stage), the company's intro at Skim when it has a released company page, the scope paragraph (joining at Read after an intro), outcome bullets only for results that no released case study states, the company's top studies as cards (FR-015) and the "All N" link when FR-015 applies. The resume download stays.
- **FR-005**: Where an Experience outcome bullet states a result a released study already opens with, that bullet MUST be removed; the study's card carries that result.
- **FR-006**: The Work index page MUST be removed. `/work`, in every locale, MUST send visitors permanently to Experience in the same locale.

**Addresses**

- **FR-007**: Every employer case study MUST live at `/work/<company>/<slug>`, with company slugs `hi-marley`, `klaviyo` and `vertex`. Founder work keeps its current addresses under `/work/hypoth`. The study's existing slug MUST be kept when it moves.
- **FR-008**: Old flat study addresses MUST NOT be redirected; they return the site's 404 page. The existing redirects from retired domains to `/work/hypoth/…` are unaffected, since those addresses don't change.
- **FR-009**: Every company with at least one released study MUST have a company page at `/work/<company>`. Its state follows its studies: released when any study is released, otherwise not built.
- **FR-010**: All links inside the site (pages, command palette, configuration-bar popovers, the trail, the unlisted presentation deck, Ask Jason's suggested prompts) MUST point at the new addresses. A check MUST fail the build on any internal link to an address that isn't built or that redirects.
- **FR-011**: The sitemap, canonical links and `hreflang` alternates MUST list only addresses that are built and released; `/work` is not among them.
- **FR-012**: Localized addresses MUST follow the English address with the locale prefix (`/ko/work/hi-marley/call-voicemail-cards`), as today. Company and study slugs are not translated.
- **FR-013**: The trail on company pages and studies MUST start at Experience: Experience › Hi Marley › the study.

**Top and featured studies**

- **FR-014**: Home MUST show exactly three featured studies, the strongest across all companies, chosen by Jason with a featured flag and order on each study. Home's cards are compact: title, the one-sentence result and the company. If fewer than three featured studies are released, Home shows those that are (decided 2026-12-16).
- **FR-015**: Each study MUST carry a rank within its company, set by Jason. Experience MUST show each role's top three released studies by rank; when a company has more than three released studies, the role MUST end with "All N <company> case studies", linking to the company page.
- **FR-016**: The company page MUST list every released study of the company: ranked studies first in rank order, then the rest newest first. Each card shows title, one-sentence result and dates. The page MUST read well with at least 20 studies, without pagination.
- **FR-017**: Each study page MUST end with up to three other released studies from the same company, by rank, and a link to the company page.
- **FR-018**: Changing which studies are featured or top MUST be a change to the study's own entry only, with no change to any page's layout.

**Structure for the expansion**

- **FR-019**: Releasing a new case study MUST need only its entry (company, slug, state, rank, dates and themes) and its content, written to the existing brief or full-study formats. Its card on Experience, its listing on the company page, its trail, sitemap entry, palette entry and quality-gate coverage MUST follow from the entry.
- **FR-020**: Each study MUST record one to three themes from a fixed list kept in this repository. The build MUST reject a theme not on the list. Themes are not shown to visitors in this feature.
- **FR-021**: The command palette MUST list Experience, Writing, the company pages and the studies, with studies grouped under their company. It MUST NOT list a Work index.
- **FR-022**: The Work section's existing rules MUST hold for company pages and moved studies: company pages are fully gated pages, unlisted studies are linked from nowhere (Experience and company pages included), and released status stays a per-study decision recorded in the PR that releases it.
- **FR-023**: Content for the new studies is out of scope. This feature MUST ship with only the studies that exist today, moved to their new addresses, and with the copy edits FR-003 to FR-005 require on Home and Experience, each approved by Jason before release.

### Key Entities

- **Company**: an employer or Jason's studio. Has a slug, name, one-line descriptor, role title and dates (owned by Experience), a sentence about the work (owned by the company page) and a reverse-chronological position.
- **Case study (work entry)**: belongs to one company (and, for founder work, one product). Has a slug, state (draft, unlisted, released), kind (brief or full), dates, rank within its company, featured-on-Home flag and order, and one to three themes. Its address is derived from its company and slug.
- **Company page**: `/work/<company>`. Lists all of a company's released studies. Exists only while the company has a released study.
- **Theme**: one entry in a fixed list of about eleven (for example design systems, AI people can check, teams built and run). Tags studies across companies.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: No paragraph of 20 words or more appears on more than one of Home, Experience and the company pages, in any locale (checked automatically).
- **SC-002**: The primary navigation has two items, Experience and Writing, in every locale.
- **SC-003**: Home shows at most three case-study cards and no company scope paragraph.
- **SC-004**: Every released study is reachable from Experience in at most two clicks (Experience → company page → study) and from Home in at most three.
- **SC-005**: Every released and unlisted study loads at its new address in all seven locales, and the site's internal links contain zero links to an address that isn't built or that redirects.
- **SC-006**: With 20 fictional studies for one company in a test build, that role on Experience still shows three cards, the company page lists all 20, and the company page meets the same performance and accessibility budgets as Experience.
- **SC-007**: Releasing a new study changes only that study's entry and content files, verified by the first study released after this feature.
- **SC-008**: Jason, reading Home and then Experience, confirms that neither repeats the other.

## Assumptions

- Company slugs are `hi-marley`, `klaviyo`, `vertex` and `hypoth`, matching the anchors already used on Experience.
- "Top" means three per role on Experience. Three keeps the page short with four roles, and is easy to change later.
- Existing study slugs are kept; only the company segment is added. Titles and copy of existing studies are not changed by this feature.
- The App Shell study stays unlisted at `/work/hi-marley/app-shell` until its release decision (after the January 2027 rollout). The accessibility audit stays a draft, so neither of its addresses is built.
- The page name stays "Experience" and its address stays `/experience`; studies stay under `/work/…` because that is the address Jason expects for them (decided 2026-12-17).
- The fixed theme list is the eleven themes Jason uses for his decks, reworded where needed for the public site and approved by him.
- The roughly 30 planned studies, their copy and their release decisions are handled outside this feature; their names stay out of this public repository until each is approved.
- Nobody outside the site relies on the flat study addresses: they are a few weeks old, and the resume PDF links to no study.

## Dependencies

- **Constitution amendment**: Principle V lists four pages (Home, Work, Experience, Writing) and describes `/work` as "an index, and under it case studies". This feature removes the index and leaves three listed pages, so Principle V needs an amendment, approved by Jason, before this ships. The plan drafts it; the version bump is decided there.
- Ask Jason (feature 009): its export in Cortex cites study addresses, so it is rebuilt (`npm run build:chat` in Cortex) after this ships.
- Company decks (feature 012): any deck in private storage that links to a study is republished with the new address.
- The Work registry (feature 011) is where company, rank, featured and theme values are recorded.

## Out of Scope

- Writing, approving or releasing any new case study.
- Browsing by theme: a theme page, filter or address (themes are only recorded, FR-020).
- Changes to the Writing page, the colophon, company decks or the unlisted presentation deck beyond updating their links.
- A visual redesign of study pages; cards and company pages reuse the Work section's existing styles.
