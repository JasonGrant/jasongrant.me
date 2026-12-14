# Feature Specification: Work section, with Hypoth and Wren moved in, public case studies and a header that navigates

**Feature Branch**: `011-work-section`
**Created**: 2026-12-13
**Status**: Planned on 2026-12-13 ([plan.md](./plan.md)). Decisions settled and approval-packet
sections A to E approved by Jason on 2026-12-13. The private record was updated to match and merged the same day. The Wren
case studies (FR-064) are drafted and wait on Jason's answers.
**Depends on**: `010` configuration bar (its information popovers point at pages this feature
creates, and its Configure button moves into the header), `009` Ask Jason (it answers from the
public part of Cortex, which the approval step here changes), `002` and `007` (the study
framework the employer studies reuse).
**Input**: User description: "Work section: bring the hypoth.ai and wrenpod.com content onto
jasongrant.me under /work (studio page, Olllo product page, the six Olllo case studies, a Wren
record page), redirect every old hypoth.ai and wrenpod.com URL to its new address, add public case
studies for the Hi Marley and Klaviyo work that backs each configuration-bar control and each
quantified outcome on the site, and revisit the top header, the Configure button and the site
navigation now that /work is a public, linked section. All new public copy is proposed for Jason's
approval before it ships, and cortex visibility flags are updated to match what he approves."

## Summary

Hypoth closes in December 2026 and Wren has closed. Their pages move to jasongrant.me so the work stays readable
after the domains stop being sites, and every old address keeps working. `/work` stops being a
hidden corner and becomes the fourth listed page: an index of case studies, the studio and its two
products. The header gains real links, because proof one click from home is the point of the move.
Employer case studies go public one at a time, each only after Jason approves its claims.

This repository is public. The proposals for what to say (draft copy, the list of claims to clear,
what stays private) are **not** in this folder. They are in the approval packet in the private
Cortex repository, `docs/site-011-approval-packet.md`, and are referenced here by item ID only.

## Departures from the content-strategy outline

The outline of 7 to 10 December 2026 is the starting point. The sources were read again on
13 December and the spec differs from the outline where they disagree with it.

| Outline | This spec | Why |
| --- | --- | --- |
| Move the 38-minute Wren sample episode first | The episode does not move | It narrates summaries of ten third-party articles, Wren's own terms promised no public redistribution of episodes, and the audio is no longer retrievable. See FR-027. |
| `/work` has no page of its own | `/work` is an index page and a header link | A public section needs a front door, and the header is where a visitor looks for it. |
| A separate rules page for the four internationalization demos | The demos stay in the study at the deepest reading depth | The depth dial (010) already separates the result from the teaching material. No new route is needed. |
| Both employer studies stay unlisted until a public-safe version exists | Each study has its own approval and its own release | Klaviyo studies rest on published numbers and can go first. Hi Marley studies follow FR-046. |
| Every case study is a full interactive study | Two formats: full and brief | Most new studies need a result, a decision and one proof, in 500 to 800 words. |
| The six Olllo studies carry a pop-up banner | They carry an author block only | The banner is not in the source or on the live pages. |
| Olllo shut down in March 2026 | Decided in March 2026, closed to users in May 2026 | Both dates are true and the pages disagree today. The copy states both. |
| The floating Configure button is unchanged | Configure becomes a control inside the header | On phones the floating button covers the portrait today. |
| Several figures quoted for employer work | Only figures in the approved record | Four figures in the outline do not match the record. The packet lists them (section F). |
| Wren becomes one short record page | Wren gets a record page and its own case studies | Jason asked on 13 December for studies like Olllo's, drawn from Wren's per-feature captures. |

## Clarifications

### Session 2026-12-13

- Q: Does the Wren sample episode move to the Wren page? → A: No. It is not published in whole
  or in part. The page shows how an episode was made instead (FR-027).
- Q: What happens to recreated product screens when a study is released? → A: The company's name
  stays in the prose. The recreation carries no logo or product mark and is labelled as a
  recreation made for the study. The fictional-brand requirement is retired (FR-036).
- Q: What clears Hi Marley material for publication? → A: Jason's approval. The
  packet's keep-private list still applies (FR-046).
- Q: Is the content approved? → A: Yes. Jason approved every item in packet sections A to E,
  with comments that the packet records in place.
- Q: When do the studio and Wren close, and why did Wren close? → A: Hypoth closes in December
  2026. All Wren data and services are deleted and closed. The reason is in the packet
  (section W), and no page states one until Jason settles its wording (FR-020).
- Q: Does Wren get case studies? → A: Yes, like Olllo's, drawn from its per-feature captures
  (FR-064).
- Q: Who is credited on the studio page? → A: Only Jason, for what he did. New copy names no
  collaborator and does not use the word "solo" (FR-007, FR-045).
- Q: What happened to the third experiment? → A: It reached a prototype and was not released,
  because a tool from a much larger company was becoming the single surface it set out to be.
  The studio page says so (FR-006).
- Q: What happens to the old email addresses and the other domains? → A: The old addresses are
  not shown anywhere. Only web addresses redirect, and mail on both domains is untouched
  (FR-066). getolllo.com redirects to the Olllo page (FR-065). The other former domains are left
  alone.
- Q: Where does the Olllo video come from? → A: Jason has the original file. It is served from
  this site (FR-012).
- Q: May a study cite commit counts? → A: No. Counts of commits, pull requests or lines of code
  are not evidence of a result (FR-030).
- Q: May Ask Jason answer from the case studies and stories now marked public in the private
  record? → A: Yes. Its rule widens from his public writing to his public writing and the public
  part of his career record. Visitors see no change until Jason has reviewed that record and the
  chat is rebuilt.
- Q: Has the private record been updated? → A: Yes. Jason reviewed and merged the update on
  2026-12-13, and the chat now answers from the wider record. The chat is still in private mode,
  so only Jason sees it.
- Q: Where are the redirects set, and how are they confirmed? → A: At the DNS provider that
  already serves the three old domains, from a table kept in this repository. A command run by
  hand against the live addresses confirms them. They are not part of the automated checks.
- Q: Were the other planning decisions accepted? → A: Yes, all of them: typed long-form content,
  sampled gates for long-form pages outside English, the video in the repository if it is small
  enough, AVIF images, Wren's working preview later, and the chat wording as proposed.
- Q: Did checking the record change anything the site says? → A: Yes. The record's sources
  contradict some sentences on the live site. The site follows the record (FR-042).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Someone follows an old hypoth.ai link and finds the same page (Priority: P1)

A person clicks a link to hypoth.ai that they saved, were sent, or found in search: the studio
page, the Olllo page, or one of the six Olllo case studies. They arrive on jasongrant.me at the
page with the same content, under `/work/hypoth`. The text they came for is there, dated as it was,
with a line saying where it was first published. Nothing on the page says the product is live.

**Why this priority**: The six studies are public today and are the largest body of proof Jason
owns outright. Losing their addresses when the studio closes would throw that away.

**Independent Test**: With the moved pages and the redirects built, request every known hypoth.ai
address and confirm each one lands, in one step, on the mapped page with the expected title.

**Acceptance Scenarios**:

1. **Given** a link to an Olllo case study on hypoth.ai, **When** it is followed, **Then** the
   visitor lands on the same study under `/work/hypoth/olllo/` with the same slug, after exactly
   one permanent redirect.
2. **Given** the `www` form of the address, or a trailing slash, **When** it is followed, **Then**
   the result is the same single redirect, not a chain.
3. **Given** a hypoth.ai path that never existed, **When** it is followed, **Then** the visitor
   sees this site's 404 page, which names the listed pages.
4. **Given** a moved study, **When** it is read, **Then** its text matches the original except for
   the corrections Jason approved, links between studies point to the new addresses, and the
   original publication date is shown.
5. **Given** the studio, Olllo or Wren page, **When** it is read, **Then** every statement about
   the studio and its products is in the past tense with the dates each one ran.

---

### User Story 2 - A hiring executive gets from home to proof in one click (Priority: P1)

Someone deciding whether to talk to Jason opens the home page. The header shows where the site
goes: Work, Experience, Writing. One click on Work shows every case study and the studio, each
with its result in a line. One more click opens a study that starts with the result.

**Why this priority**: Today no page shows a link to any other page except through the command
palette, and the strongest numbers sit on pages nothing links to. This is the reason for the
feature.

**Independent Test**: With only the header links and the `/work` index built, a first-time visitor
can reach any released study from the home page in two clicks, by mouse, keyboard and touch.

**Acceptance Scenarios**:

1. **Given** any page with the site chrome, **When** it loads, **Then** the header shows the
   wordmark and links to Work, Experience and Writing, and marks the current section.
2. **Given** the `/work` index, **When** it is read at the shortest depth, **Then** each entry
   shows its title, the company or studio, and its result in one sentence.
3. **Given** a study that is not yet approved for release, **When** the index is read, **Then**
   that study does not appear and nothing links to it.
4. **Given** a page nested under `/work`, **When** it loads, **Then** a trail above the title
   shows where it sits (for example Work, Hypoth, Olllo) and each part is a link.
5. **Given** the home page's work entries, **When** a role has a released study, **Then** the
   entry links to it.

---

### User Story 3 - The header works at every width (Priority: P2)

On a phone, the visitor sees the wordmark, the page links, the portrait and Configure, and none of
them covers another. Opening Configure shows the configuration bar as it does today.

**Why this priority**: The overlap is a visible defect on the live site, and adding links to the
header without fixing it would make it worse.

**Independent Test**: At widths from 320px to 2560px, in all seven languages and three themes, no
header control overlaps another and every control can be reached and operated by touch and
keyboard.

**Acceptance Scenarios**:

1. **Given** a 375px-wide screen, **When** the page loads, **Then** Configure sits in the header's
   own layout and covers nothing.
2. **Given** a width where the configuration bar is docked, **When** the page loads, **Then** no
   Configure control shows, as today, and it appears in the header when the visitor hides the bar.
3. **Given** the German or Korean page, **When** the header renders, **Then** the translated
   labels fit without clipping or overlap.
4. **Given** a device without a hardware keyboard, **When** the header renders, **Then** the
   keyboard-shortcut hint is not shown and the command palette is still reachable.

---

### User Story 4 - Someone looking for Wren finds an honest record (Priority: P2)

A person who used Wren, joined its waitlist, or follows a link to wrenpod.com lands on one page
that says what Wren was, what it did, when it ran and that it has closed. There is no form, no
"private beta" label and no button that suggests signing up. The page says plainly that the
service is off and what happened to people's data.

**Why this priority**: wrenpod.com still shows waitlist forms that save nothing. A visitor who
fills one in believes they signed up. Replacing that page is the most urgent redirect.

**Independent Test**: With the Wren page and the wrenpod.com redirects built, every wrenpod.com
address lands on the Wren page, and the page contains no form and no present-tense claim.

**Acceptance Scenarios**:

1. **Given** any wrenpod.com address, including privacy, terms, docs, support, account deletion
   and unsubscribe, **When** it is followed, **Then** the visitor lands on the Wren page.
2. **Given** the Wren page, **When** it is read, **Then** it gives the question Wren tested, how
   it worked, the dates it ran, how it ended, and a statement about data.
3. **Given** the Wren page, **When** it is inspected, **Then** it holds no form, collects nothing
   and loads nothing from Wren's former services.
4. **Given** a visitor who came to delete an account or unsubscribe, **When** they read the page,
   **Then** the data statement answers their question without another step.

---

### User Story 5 - A reviewer checks a claim and finds the study behind it (Priority: P2)

A reader sees a result on the home page, or presses the information button on a configuration-bar
control, and follows it to a case study from Klaviyo or Hi Marley. The study opens with the
result, says why it mattered and what Jason's part was, shows one piece of proof, and ends with
one next step.

**Why this priority**: The employer studies are the only proof of leading a company initiative.
The Olllo studies show a builder working alone and cannot carry that.

**Independent Test**: Each released study can be read on its own: its first screen states a
result with a date, and every figure in it traces to an approved item in the packet.

**Acceptance Scenarios**:

1. **Given** a released study, **When** its first screen is read at the shortest depth, **Then**
   the reader can say what changed, when, and what Jason did.
2. **Given** a configuration-bar control, **When** its information popover opens, **Then** the
   evidence it names is a link if that evidence is released and plain text if it is not.
3. **Given** a study from a current or past employer, **When** it is read, **Then** it shows no
   proprietary screenshot, no customer data and no colleague's name, and any product screen is a
   labelled recreation.
4. **Given** a study that has no measured outcome yet, **When** it is read, **Then** it says so
   instead of implying one.

---

### User Story 6 - Jason approves every public claim, and Cortex matches what shipped (Priority: P2)

Before anything new is published, Jason sees each proposed claim with its source and says yes,
no, or reword. After a release, the private record marks the same claims as public, so Ask Jason
can say them and nothing else.

**Why this priority**: Most of the private record is marked private by default, not by decision.
Some of it is rightly private. The difference has to be decided once, by Jason, and recorded.

**Independent Test**: For any sentence on a new page, the approved packet item behind it can be
named, and the public export of the record contains that fact and no fact that was not approved.

**Acceptance Scenarios**:

1. **Given** a draft page, **When** it contains a claim with no approved packet item, **Then** it
   does not ship.
2. **Given** an approved claim, **When** the release is done, **Then** the private record holds
   public wording for it and passes its own validation.
3. **Given** a claim Jason declined, **When** the site and the public export are searched,
   **Then** it appears in neither.
4. **Given** a fact that is already on the live site, **When** the record is checked, **Then** it
   is marked public there too, or the packet says why the site should change instead.

---

### User Story 7 - A visitor reads the new pages in their language (Priority: P3)

A French, German, Spanish, Portuguese, Italian or Korean reader switches language and the new
pages follow, labelled as machine translated, as the rest of the site is.

**Why this priority**: The site's promise since 010 is that every page exists in seven languages.
New pages that break it would undercut the strongest proof on the site.

**Independent Test**: Every new page that is built renders in all seven languages with no missing
string, and the language control keeps the visitor on the same page.

**Acceptance Scenarios**:

1. **Given** any new page, **When** the language is switched, **Then** the same page shows in
   that language with the machine-translation note and a link to the English original.
2. **Given** a moved study with charts that are images, **When** it is read in another language,
   **Then** the prose is translated, the images stay in English, and a note says so.
3. **Given** an old hypoth.ai or wrenpod.com address, **When** it is followed, **Then** it lands
   on the English page whatever the visitor's language.

### Edge Cases

- An old address with a query string or tracking parameters redirects to the mapped page and
  drops nothing that would break it.
- hypoth.ai's feed, sitemap and machine-readable files (`/olllo/rss.xml`, `/llms.txt`,
  `/llms-full.txt`, sitemaps) each redirect to the nearest equivalent on this site, or to the page
  they described.
- `hypoth.ai/about` and `hypoth.ai/contact` have no page of their own here. About goes to the
  studio page. Contact goes to the home page, whose footer carries the ask.
- A reader arrives on a study by redirect in the dark theme. The moved charts were drawn for a
  light page: each one sits on its own plate so it reads correctly in all three themes.
- A chart's text alternative is long (100 to 250 words in the source). The image keeps a short
  alternative, and the full text is offered as a description the reader can open, in their own
  language. It does not show as a caption.
- A study is approved, released, then a claim in it is withdrawn. The study can be unlisted again
  without breaking the index, the home entry or a popover.
- The Olllo video's original host is closed. The page does not depend on it.
- A visitor with scripting off sees the header links, the index and every moved page in full.
- A page three levels deep has a long translated title. The trail wraps and never forces
  horizontal scrolling.
- The domains lapse. Redirects only work while hypoth.ai and wrenpod.com stay registered.
- A localized address for an entry in the draft state returns the 404 page in that language.

## Requirements *(mandatory)*

### Functional Requirements

**The Work section**

- **FR-001**: The site MUST have a listed page at `/work` that indexes every released case study,
  the studio and its two products, grouped by company or studio, newest first within a group.
- **FR-002**: Each index entry MUST show a title, the company or studio, the period, and the
  result in one sentence. At deeper reading depths it MAY add why it mattered and Jason's part.
- **FR-003**: `/work` MUST be in the sitemap and indexable in every language whose pages are
  indexable. A study or page that is not released MUST be absent from the index, the sitemap, the
  header, the palette, the home page and every popover link.
- **FR-004**: Pages under `/work` MAY be nested up to three levels (`/work/hypoth/olllo/<study>`).
  Existing study addresses (`/work/internationalization`, `/work/app-shell`) MUST NOT change.
- **FR-005**: Every page under `/work` below the index MUST show a trail of links to its parents.

**The moved pages**

- **FR-006**: The studio page at `/work/hypoth` MUST hold, in the past tense and with the dates
  the studio ran: the thesis, the three principles, the operating model from the former About
  page, and the list of experiments with each one's question, period and final status. The
  third experiment is listed as a prototype that was not released, with the reason in one line.
- **FR-007**: The studio page MUST NOT carry team biographies, portraits, personal email
  addresses, a credit to anyone other than Jason, the call for builders, or any statement about
  roles Jason is open to.
- **FR-008**: The Olllo page at `/work/hypoth/olllo` MUST open with the result (what the beta
  showed, when Jason decided to stop, when it closed to users), then what the product did, the
  video, the index of the six studies with a recommended first read, the campaign slides and the
  screenshots.
- **FR-009**: The six Olllo studies MUST be served at `/work/hypoth/olllo/<slug>` with their
  existing slugs, their full text, tables, code samples and figures, and their original
  publication date. Each MUST state that it was first published on hypoth.ai.
- **FR-010**: Text in the six studies MUST be unchanged except for these, and nothing else:
  links between studies and to the product page, which point to the new addresses; the removed
  author block; corrections Jason approves for the inconsistencies listed in the packet
  (section F); a link to a domain that no longer serves a site, which keeps its words and loses
  its link; each figure's text alternative, which moves into the figure's description with a
  short alternative written in its place; and inline formatting that nested, which is
  flattened. Rules about new copy (banned phrases, "solo", activity counts, prices) do not
  apply to the body of a moved study: this requirement wins there. Result-first openings are a
  later pass and are out of scope.
- **FR-011**: Every figure in a moved study MUST keep its text alternative, MUST have explicit
  dimensions, MUST be served in a modern format, and MUST be legible in all three themes.
- **FR-012**: The Olllo video MUST play from a file this site serves, start only when the visitor
  asks, and have captions and a transcript. The page MUST NOT depend on the video's former host.
- **FR-013**: The campaign slides and screenshots MUST be shown as still images with text
  alternatives. They MAY be held back to the deepest reading depth.
- **FR-014**: Moved pages MUST NOT link to a domain that no longer serves a site (for example the
  former Olllo product domains) and MUST NOT describe a closed product as available.
- **FR-015**: Real screens, video and marketing images of Jason's own products MAY be shown. They
  MUST NOT show any other person's name, email, saved content or other personal data.

**Wren**

- **FR-016**: The Wren page at `/work/hypoth/wren` MUST state: the question Wren tested, what it
  did (save, wait, listen), the choices a listener had (four tones, nine voices), how an episode
  was produced, the period it ran, and why it closed.
- **FR-017**: The Wren page MUST state that the service is shut down and that accounts, saved
  articles and episodes have been deleted.
- **FR-018**: The Wren page MUST NOT contain a form, a waitlist, the words "private beta" as a
  current state, pricing, user documentation, or the former privacy policy and terms.
- **FR-019**: The Wren page MAY show the app through still screens and through a working preview
  of the app's queue, player and settings. Any article titles in the preview MUST be Jason's own
  writing or invented.
- **FR-020**: No page may say that Wren has closed until the people who tested Wren have been
  told. That covers the Wren page, the studio page's list of experiments, the home and
  Experience entries, and the wrenpod.com redirect. Telling them is Jason's action, not the
  site's. Until Jason settles the wording of the reason (packet section W), pages give the
  dates and say that Wren closed, and state no reason.

**Redirects**

- **FR-021**: Every known address on `hypoth.ai` and `www.hypoth.ai` MUST answer with one
  permanent redirect to its mapped address on jasongrant.me. The last row covers addresses that
  never existed, on the terms in FR-023:

  | Old address | New address |
  | --- | --- |
  | `/` | `/work/hypoth` |
  | `/about` | `/work/hypoth` |
  | `/contact` | `/` |
  | `/olllo` | `/work/hypoth/olllo` |
  | `/olllo/<study>` | `/work/hypoth/olllo/<study>` |
  | `/olllo/rss.xml` | `/work/hypoth/olllo` |
  | `/wren` | `/work/hypoth/wren` |
  | feeds, sitemaps and machine-readable files | the nearest equivalent on jasongrant.me |
  | anything else (an address that never existed) | the same path under `/work/hypoth`, which answers 404 |

- **FR-022**: Every address on `wrenpod.com` and `www.wrenpod.com` MUST answer with one permanent
  redirect to `/work/hypoth/wren`.
- **FR-023**: A redirect for a known address MUST be a single step, for every host form and with
  or without a trailing slash. An address that never existed is redirected too, with no promise
  on the number of steps. Redirects MUST point at English addresses and keep the query string.
- **FR-024**: The full list of old addresses and their targets MUST be checkable by one command
  that requests each and reports any that is not a single permanent redirect to its target. It
  MUST be run before and after the switch.
- **FR-025**: The redirects MUST stay in place for at least twelve months, and the three domains
  MUST stay registered for as long as the redirects are wanted.
- **FR-026**: The wrenpod.com redirect MUST switch first, once FR-020 is met, because its forms
  mislead visitors today. getolllo.com switches with it, because it answers 404 today and its
  page is released. hypoth.ai switches only after wrenpod.com has, and only once the moved pages are found in search: a search limited to this site's `/work/hypoth`
  section returns the studio page, the Olllo page and at least four of the six studies. If that
  has not happened thirty days after part A is released, they switch anyway.
- **FR-027**: The Wren sample episode MUST NOT be published, in whole or in part, as audio or as
  script. It narrates summaries of ten third-party articles, and Wren's terms said episodes would
  not be redistributed publicly. The Wren page shows how an episode was produced instead
  (FR-016).

**Employer case studies**

- **FR-028**: A case study MUST use one of two formats. A *full* study is interactive, as the two
  existing studies are. A *brief* is 500 to 800 words with one figure or demonstration.
- **FR-029**: Every study, full or brief, MUST open with: the result with a date; why it mattered
  in one sentence; Jason's part, saying "one of three" or similar where it is true; the company
  and period. It MUST then give the problem, the decision with the options turned down, the
  proof, the result with its source, and one next step.
- **FR-030**: A study with no measured outcome MUST say that the outcome is not measured yet and
  MUST NOT substitute an activity count for a result. In new copy, counts of commits, pull
  requests or lines of code MUST NOT appear as evidence.
- **FR-031**: The planned studies, each released separately on approval, are:

  | Study | Company | Format | Backs |
  | --- | --- | --- | --- |
  | Internationalization (exists, unlisted) | Klaviyo | Full | Language control. The seven-languages result |
  | The Ascent design system | Klaviyo | Brief | Theme and Inspect controls. The tokens and components result |
  | Design quality at scale | Klaviyo | Brief | The design-review result |
  | Free-to-paid experiments | Klaviyo | Brief, one demonstration | The conversion result, including the variant that was pulled |
  | Fidelity by intent | Hi Marley | Brief, one demonstration | The headline claim of shipping production code. The prototype and settings results |
  | App Shell Evolution (exists, unlisted) | Hi Marley | Full | The application-shell result |
  | An accessibility audit | Hi Marley | Brief | Accessibility control. Waits on results Jason will supply |
  | People systems | Klaviyo | Brief | The engagement and career-ladder results. Operations work |
  | Call and voicemail cards (candidate) | Hi Marley | Brief | A shipped feature now used beyond the team that asked for it |

- **FR-032**: App Shell Evolution MUST stay unlisted until the shell has reached customers and a
  first measured result exists. No page may say it shipped before then.
- **FR-033**: The Accessibility control has no employer study until the accessibility audit
  study is released, and until then its popover MUST keep saying where the work was done
  without implying a study. The Depth control has no study of its own: its popover MAY point at
  the internationalization study as an example of a page written at three depths, as a link
  once that study is released. No page makes an accessibility conformance claim about an
  employer's product, in either direction.
- **FR-034**: Each configuration-bar popover MUST link to released evidence on this site in place
  of the hypoth.ai links and the "unlisted today" labels, and MUST name unreleased evidence
  without linking to it.
- **FR-035**: No study may contain a proprietary screenshot, real customer data, a colleague's
  name, a customer's name unless that customer is publicly named by the employer, or anything on
  the packet's keep-private list (section H).
- **FR-036**: In a released study, a recreated product screen MUST carry no logo or product mark of
  the company and MUST be labelled, where it appears, as a recreation made for the study. The
  company's name MAY be used in the prose. Every value in the recreation stays fictional. A study
  that is still unlisted MAY keep real branding, as today.
- **FR-037**: A real artifact already cleared for an unlisted study (for example the audit
  spreadsheet image) MUST be reviewed again before that study is released.

**Approval and the private record**

- **FR-038**: Every new or changed public statement of fact MUST correspond to an item in the
  approval packet that Jason has approved. Draft copy MAY exist only in the packet until then.
- **FR-039**: The approval packet and any unapproved fact MUST NOT be committed to this
  repository, and unapproved copy MUST NOT appear in any language.
- **FR-040**: After each release, the private record MUST be updated so that every approved fact
  has public wording, entries Jason approved for release are marked public, and the record passes
  its own validation. Jason approves that change to the record. The first such update was merged
  on 2026-12-13, ahead of the site release.
- **FR-041**: An entry in the private record MUST NOT be marked public as a whole until its text
  is free of colleagues' names, customer identities, internal counts and anything on the packet's
  keep-private list (section H), because marking it public exposes all of it to Ask Jason.
- **FR-042**: Facts that are on the live site today and are not marked public in the record MUST
  be reconciled: the record is updated, or the site copy changes. The packet lists them
  (section A). Where the record, checked against its sources, contradicts a sentence on the live
  site, the site copy MUST change to the record's wording in part A of the release, unless Jason
  corrects the record. The packet lists these too (section X). One is settled by sources: the
  five later Klaviyo languages launched in October 2024, not by the third quarter, and every
  page, study and deck slide that gives the earlier date is corrected.
- **FR-043**: Where the site and the record disagree on a fact, the page MUST NOT ship until one
  is corrected.
- **FR-044**: Copy on existing pages that the move makes untrue MUST change in the same release
  as the move: the home headline and context, the Now block, the Hypoth entry and its experiment
  statuses, the Experience page's Hypoth role, the site description, the social card text, the
  structured data, the colophon and the unlisted deck's Olllo status.
- **FR-045**: New copy about the studio and its products MUST say what Jason did (designed and
  engineered) and MUST NOT use the word "solo", name a collaborator, or credit anyone else. The
  moved studies keep their own wording.
- **FR-046**: Hi Marley material is published on Jason's approval. The keep-private list (packet
  section H) and FR-035 apply to it.

**Header and navigation**

- **FR-047**: The header MUST show the wordmark, linking home, and links to Work, Experience and
  Writing on every page with the site chrome, in the server-rendered page, with the current
  section marked for sighted and assistive-technology users.
- **FR-048**: Configure MUST be a control in the header's layout wherever the configuration bar
  is not docked. It MUST NOT be positioned over the page. Where the bar is docked it is absent,
  and it returns to the header when the visitor hides the bar.
- **FR-049**: No two header controls may overlap at any width from 320px up, in any language or
  theme. On narrow screens the page links MAY wrap to a second row.
- **FR-050**: The keyboard-shortcut hint MUST show only where a hardware keyboard is likely. The
  command palette MUST stay reachable on every device.
- **FR-051**: The header MUST use the site's existing type sizes and flat surfaces, add no new
  type size, and animate nothing on load or scroll.
- **FR-052**: The command palette MUST list Work, the studio, Olllo and Wren as pages on this
  site, and MUST drop the entries that open hypoth.ai and wrenpod.com.
- **FR-053**: The section rail MUST list the sections of each new page, as it does for studies.
- **FR-054**: The footer MUST carry one line that says who should write and why, beside the
  address. The site still has no contact page.
- **FR-055**: The 404 page MUST name the listed pages as they now are.
- **FR-056**: The home page's work entries MUST link to released studies, and the Hypoth entry
  MUST link to the studio, Olllo and Wren pages on this site.

**Languages**

- **FR-057**: Every new page that is built MUST exist in all seven languages, with the machine-translation
  note, the language attribute and alternates, as other pages do.
- **FR-058**: Images that contain text (study charts, campaign slides, app screens) stay in
  English in every language, with a note, as recreated product screens do today.

**Search and metadata**

- **FR-059**: Moved pages MUST be indexable and in the sitemap from the day they are published,
  with this site as the canonical address. Each moved study MUST keep its original publication
  date in its metadata and name Jason as author.
- **FR-060**: Site-wide structured data and descriptions MUST describe Hypoth as a studio Jason
  founded and closed, and MUST point at the studio page here.

**Release**

- **FR-061**: The work MUST be releasable in four parts, each useful alone: (A) the moved pages,
  the `/work` index, the header and the redirects; (B) the Klaviyo studies, one at a time;
  (C) the Hi Marley studies, one at a time; (D) the Wren case studies, one at a time.
- **FR-062**: The constitution amendment in "Constitution impact" MUST be ratified before part A
  merges.
- **FR-063**: Every new page is a shipped page for every quality gate, in every theme. Gates run
  in every language, except that long-form studies under `/work/hypoth` are gated in full in
  English and by one sampled study in each other language (plan decision D3). No band is
  relaxed for the moved pages.

**Added on 2026-12-13 from Jason's comments**

- **FR-064**: Wren MUST have its own case studies at `/work/hypoth/wren/<slug>`, in the form of
  the Olllo studies: each takes one view of the same build, stands alone, and is indexed on the
  Wren page with a recommended first read. They are new writing drawn from Wren's per-feature
  captures, not moved text, so each one is approved by Jason before it is released (FR-038) and
  none may name or quote a tester in a way that identifies them. The lineup is in the packet
  (section W).
- **FR-065**: Every address on `getolllo.com` and `www.getolllo.com` MUST answer with one
  permanent redirect to `/work/hypoth/olllo`.
- **FR-066**: Redirects apply to web addresses only. Mail for hypoth.ai and wrenpod.com MUST keep
  being delivered as it is today, and no change in this feature may alter how either domain
  receives mail. The former addresses on those domains MUST NOT appear anywhere on this site.
  The only address the site shows is the one on jasongrant.me.
- **FR-067**: When Ask Jason cites a case study that is released on this site, the citation MUST
  link to that study's page. A cited source that has no public page MUST be shown as plain text,
  never as an empty or broken link, and MUST NOT show an internal name.
- **FR-068**: The chat's disclosure, and its reply when it has no answer, MUST say accurately
  what it answers from: Jason's writing and the public record of his work. They MUST NOT say
  that every source is his writing. This wording is changed before Ask Jason is switched on for
  all visitors. The text comes from the chat service, so the change is made there and shown
  here unchanged.

### Key Entities

- **Work index entry**: something listed on `/work`. Has a title, a group (a company or the
  studio), a period, a one-sentence result, a format, and a state: draft (not built), unlisted
  (built, not linked, not indexed) or released.
- **Studio**: Hypoth. Has the dates it ran, a thesis, principles, an operating model and
  experiments.
- **Experiment**: a product the studio built. Has a code (H-01 to H-03), a question, a period, a
  final status and, for the two that reached beta, a page and case studies.
- **Moved study**: one of the six Olllo studies. Has a slug, title, original publication date,
  body, figures with text alternatives, and a list of approved corrections.
- **Case study**: an employer study. Has a format (full or brief), a result, a source for each
  figure, a release state, and the configuration-bar controls and home results it backs.
- **Redirect rule**: an old host and path, a target, and the expectation that it is one permanent
  step.
- **Approval item**: one proposed statement or decision in the packet. Has an ID, a source, a
  state (proposed, approved, declined, reworded) and the pages that depend on it.
- **Record entry**: an entry in the private record. Has a visibility (public or private) and,
  for each fact, optional public wording.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every known hypoth.ai, wrenpod.com and getolllo.com address (all published pages, both host
  forms, with and without a trailing slash) reaches its mapped page in exactly one redirect.
  Zero chains, zero old pages still served.
- **SC-002**: From the home page, a first-time visitor reaches a case study in at most two
  clicks, without the command palette, on a phone and on a desktop.
- **SC-003**: Five people outside design read the first screen of any released study for
  30 seconds. At least four can say what changed, why it mattered and what Jason did.
- **SC-004**: No header control overlaps another at any tested width from 320px to 2560px, in
  seven languages and three themes.
- **SC-005**: No page on the site describes Olllo, Wren or Hypoth as live, in beta, or open to
  sign-ups, and no moved page contains a form.
- **SC-006**: The text of each moved study differs from its hypoth.ai original only by the
  differences FR-010 allows: approved corrections, rewritten internal links, the removed author
  block, unlinked dead domains, shortened figure alternatives and flattened inline formatting.
- **SC-007**: Every new statement of fact on the site maps to an approved packet item, and the
  record's public export contains each approved fact and no declined one.
- **SC-008**: Every new page passes every quality gate that applies to it (FR-063), in every theme,
  and scores on the existing pages stay within one point of their scores before the header
  changed.
- **SC-009**: Every configuration-bar popover that names evidence on this site links to a
  released page. None links to hypoth.ai.
- **SC-010**: Thirty days after the switch, the moved studies appear in search under their new
  addresses and the old addresses no longer return a page of their own.

## Assumptions

- Hypoth closes in December 2026 and Wren has closed. Both are Jason's decisions, made after the
  private record was last updated, and the record is updated to say so.
- Wren's services are off and its data is deleted (confirmed by Jason on 2026-12-13).
- Jason has the original Olllo video file.
- The three old domains stay at the DNS provider that serves them today, which can set the
  redirects (plan decision D1). All stay registered.
- The moved studies do not take part in the depth dial in this feature: they show in full at
  every depth. The studio, Olllo, Wren and index pages, and every employer study, do.
- The six studies are translated by the same pipeline as the rest of the site. Their figures are
  not redrawn.
- The existing unlisted deck stays unlisted and is out of scope except for the one status line
  in FR-044.
- The header keeps the portrait and the command palette. Only the links and Configure's position
  change.
- Ask Jason stays in private mode through this feature unless Jason switches it on. Nothing here
  changes its mode.
- A study's approval can be withdrawn, and unlisting it again is a content change, not a build
  change.

## Constitution impact

This feature could not ship under constitution v1.6.0. Jason approved the amendment and it was
applied on 2026-12-13. It is a MAJOR change (v2.0.0), because it inverts "three pages only" and "no portfolio
pages". The full text is in [amendment-draft.md](./amendment-draft.md), which is the complete
list. The points below are the ones the spec itself depends on. The draft also covers the
performance exception, tables and video, typed content, redirects at the DNS provider, gate
sampling and the rule on activity counts.

- **Principle V, pages**: the listed pages become Home, Work, Experience and Writing, plus the
  colophon. `/work` is a public, linked section. There is still no `/about` and no `/contact`.
- **Principle V, founder work**: "linked directly" becomes "hosted here, in the past tense, with
  the dates each product ran".
- **Principle V, sibling properties**: the rule that the site stay visually coherent with
  hypoth.ai and wrenpod.com is retired when those sites close.
- **Principle V, own products**: a new clause allows real screens, video and marketing images of
  Jason's own products, with no other person's data. The proprietary-screens rule for employers
  is unchanged.
- **Principle V, publicizing a study**: the requirement to re-make a recreation under a fictional
  brand is retired. A released study's recreations carry no logo or product mark and are labelled
  as recreations, and the company may be named in the prose (FR-036).
- **Principle V, routes**: study routes may nest under `/work`. Unreleased studies keep every
  rule the Work section sets for draft and unlisted entries.
- **Principle V, Ask Jason note**: the chat "speaks as Jason only from his public writing". Jason
  decided on 2026-12-13 that it may also answer from the case studies and stories marked public
  in the private record, so that line is reworded to cover both.
- **Principle IV, configuration bar**: "one floating Configure button" becomes a header control.
- **Principle IV, figures**: moved charts sit on a single-hairline plate with a fixed light
  ground, as a framed device. Image galleries on `/work` pages may use a grid. The home page
  keeps the no-grid rule.
- **Workflow**: the external-cleanup note about hypoth.ai DNS is replaced by the redirect check.

## Non-Goals

- Rewriting the six Olllo studies to open with their result. That is a second pass.
- Moving Wren's user documentation, privacy policy, terms, pricing or waitlist.
- Publishing any Wren episode audio or script.
- Team biographies, an About page or a Contact page.
- New studies for Vertex. Its entries in the private record are reviewed in the packet for Ask
  Jason, not for pages.
- Closing accounts, moving mailboxes, or doing anything with the former domains other than the
  redirects in FR-021, FR-022 and FR-065.
- Changing the configuration bar's controls. Only its links and the position of Configure change.
- Translating or redrawing images that contain text.
