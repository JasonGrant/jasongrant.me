# Feature Specification: Configuration bar and full-site localization

**Feature Branch**: `010-configuration-bar`
**Created**: 2026-12-10
**Status**: Implemented on branch `010-configuration-bar`, awaiting preview gates and Jason's sign-off (not merged)
**Depends on**: `009` Ask Jason (owns the chat; this spec owns its on/off switch and the layout
contract that lets the two share the screen)
**Input**: User description: "A right vertical configuration bar that showcases my skills and
expertise. Each control is work I do, with an information popover naming the projects or
companies where I used that skill and linking to the case study. Depth dial for storytelling to
the audience. Language selection with full-site translation in every language, true
localization using i18n formatters for text, numbers and currency. An accessibility simulator for
someone who has no idea what that really means, not a toolbar for specialists. Inspect mode with
boxes and primary props. Theme. Gates. Ask Jason as an on/off switch. Everything in one release."

Reference prototype: the "Jason Grant Configuration Bar" artifact (version 15, 2026-12-10). Where
this spec and the prototype disagree, this spec wins. Copy in the prototype that the content
strategy tags `[not public yet]` does not ship until cleared (see Assumptions).

## Clarifications

### Session 2026-12-10

- Q: Which controls ship? A: **Seven rows.** Depth (dial), Theme (always open), Language,
  Accessibility, Inspect, Gates and Ask Jason (switches). Fidelity was cut from the bar and
  becomes a case study instead.
- Q: Where do switch details live? A: **A shared bottom bar with browser-style tabs.** One tab
  per active mode, newest in front. Each tab has a close X that turns its switch off. A floating
  Minimize/Expand control with a chevron collapses the bar to its tab row.
- Q: Which languages? A: **All seven from the Klaviyo launch, at once.** English, Français,
  Deutsch, Español, Português, Italiano, 한국어. Full site: every listed page and every
  `/work/[slug]` study. The deck stays English.
- Q: Who reviews translations? A: **Machine translation, labelled.** Every non-English page says
  it is machine translated and links to the English original. No human review step.
- Q: Language URLs? A: **Prefixed paths, English at root.** `/fr/…`, `/de/…`, `/es/…`, `/pt/…`,
  `/it/…`, `/ko/…`. English keeps today's URLs.
- Q: What does the Language switch do? A: **On opens the Language tab and leaves the page in its
  current language. Off returns to English.** English is the first option in the segmented
  control.
- Q: Accessibility default? A: **Color vision first.** Turning Accessibility on starts the color
  vision simulation, which runs alongside Inspect. Keyboard and screen reader turn Inspect off.
- Q: Gates content? A: **Live checks the visitor can run, plus release gates** that show the
  pass rule for the site's quality scores, accessibility scan and layout shift, and the status
  of the latest automated run.
- Q: Ask Jason? A: **Owned by spec 009.** This spec adds the switch, on by default, and a
  contract 009 reads. The floating input at the bottom centre and the chat panel are 009's.
- Q: Phasing? A: **One release.** Bar, all controls and all seven languages ship together.

### Session 2026-12-11 (reconciled with the repo at specify time)

Two corrections of fact from the repo, then the answers from the clarify session.

- Fact: the constitution is at **v1.5.0** (v1.4.0 and v1.5.0 were both spent on Ask Jason). The
  amendment this feature needs is therefore **v1.6.0**, not v1.4.0 as the packet's draft says.
- Fact: 009 is **built and deployed in `private` mode**, not waiting on this release. Its entry
  point is a floating input at the bottom centre, 48px tall, and its chat is a right-docked
  panel 400px wide (a modal sheet on phones). Public visitors get nothing until its flag is `on`.
- Q: When does the Ask Jason row appear? → A: **Only where the widget is available** to that
  visitor (flag `on`, or `private` in a browser holding the preview key). Otherwise the bar has
  six rows and no hint the widget exists (FR-030).
- Q: What happens to the configuration bar when the chat panel opens on tablets and desktops? →
  A: **The chat covers the bar.** Closing the chat brings the bar back as it was left. 009's
  panel does not change (FR-031).
- Q: How do the Ask Jason input and the bottom bar share the bottom edge? → A: **The input rides
  above the bar** and moves with its height as tabs open, minimize and close. On phones the
  bottom bar minimizes when the chat sheet opens (FR-031).
- Q: How does the release reach production? → A: **Straight to production, no flag.** Merging
  makes the bar and every translated URL public at once, indexed wherever the English page is.
  Automated checks run on every change and manual checks on a preview before the merge
  (FR-032).
- Q: Planning defaults, confirmed the same day? → A: **All four stand.** Unlisted studies are
  named, not linked, in popovers (FR-003). The Ask Jason widget's own labels are translated and
  a line says its answers are written in English (FR-014). Social images stay in English in
  every locale. Depth 1 on the home page uses the first sentence of each role's current
  description until the content strategy's rewrites are approved.
- Q: Which type sizes does the configuration chrome use? → A: **The existing sizes only.** The
  prototype's 15px is not approved and no type exception goes into the amendment (FR-028).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A hiring executive reads the home page at the depth they have (Priority: P1)

A CEO opens jasongrant.me. The page opens at the middle stop, "Read": the headline, the hero
paragraph, roles, the Now block and the writing shelf. The configuration bar sits on the right.
With 30 seconds to spare they pick "Skim" on the Depth dial, and the page folds down to the
headline and one result line per role. "Everything" adds the detail bullets. A readout under the dial says how many words are on
screen and how long they take to read.

**Why this priority**: Depth is the signature control and the reason the bar exists. It works
with every other control off.

**Independent Test**: With only the bar and Depth built, each depth shows the right blocks, the
readout matches the visible word count, and nothing shifts on load.

**Acceptance Scenarios**:

1. **Given** a first visit, **When** the page loads, **Then** it renders at "Read" with no
   layout shift, and blocks for the deepest layer are in the HTML but hidden from view and from
   assistive tech.
2. **Given** the dial at "Skim", **When** the visitor picks "Everything", **Then** every
   hidden block opens with an eased height change and becomes reachable by keyboard and screen
   reader.
3. **Given** scripting is off, **When** the page loads, **Then** every depth is visible.

### User Story 2 - A visitor reads the whole site in their language (Priority: P1)

A design leader in Seoul turns Language on and picks 한국어. The browser moves to `/ko/` and the
whole page, the bar, the bottom bar and the popovers are in Korean, set in a Korean typeface.
Numbers, dates, ranges, lists, plurals and currency follow Korean conventions. A note at the top
says the page is machine translated, with a link to the English original. The Language tab shows
one table comparing the same values across all seven languages, with the page's language marked.

**Why this priority**: Internationalization is the strongest proof on the site. The site doing
it is the demonstration.

**Independent Test**: Every listed page and study renders in all seven locales with no
untranslated strings, correct formatting and the right language declared to browsers and
screen readers, and passes every quality gate.

**Acceptance Scenarios**:

1. **Given** English at `/experience`, **When** the visitor turns Language on, **Then** the
   Language tab opens and the page stays in English at `/experience`.
2. **Given** the Language tab, **When** the visitor picks Deutsch, **Then** the browser navigates
   to `/de/experience`, keeps the theme and the open tabs, and the depth, in place with no page load (changed 2026-12-12),
   and focus returns to the Deutsch option.
3. **Given** `/de/experience`, **When** the visitor turns Language off or follows "View the
   original", **Then** the browser navigates to `/experience`.
4. **Given** any translated page, **Then** it declares its language, points search engines to
   its equivalent in all seven languages and to English as the default, and shows the
   machine-translation note.

### User Story 3 - Someone who has never thought about accessibility sees what it means (Priority: P2)

A recruiter turns Accessibility on. The page shifts to how someone with deuteranopia sees it, and
the bottom bar explains in one sentence what they are seeing, then what Jason did about it. A
segmented control switches between color vision, 200% zoom, more contrast, keyboard only and
screen reader. Screen reader darkens the page and captions each announcement, with Next,
Previous, Next heading, Next link and an optional "Speak aloud". Every mode is labelled a
simulation. The tab's X stops it.

**Why this priority**: It turns a compliance claim into something a non-specialist can see.

**Independent Test**: Each mode starts, narrates, can be switched and stops cleanly, and leaves
the page exactly as it was.

**Acceptance Scenarios**:

1. **Given** Accessibility off, **When** it is turned on, **Then** color vision starts, Inspect
   stays as it was and the Accessibility tab comes to the front.
2. **Given** a running simulation, **When** the visitor picks keyboard or screen reader, **Then**
   Inspect turns off and its tab closes.
3. **Given** more contrast, **When** the simulation stops, **Then** the theme returns to the one
   the visitor had before.

### User Story 4 - A design-systems reviewer inspects the real components (Priority: P2)

A head of design turns Inspect on. Dashed boxes outline each component with its real name. An
empty state in the bottom bar explains how to select one. Selecting a name tag shows its source
file path, props, rendered size, type token, color token and spacing. Switching theme updates the
values. "Show the grid" draws the work-entry columns with their measurements.

**Why this priority**: It shows the design system is code, with the evidence on screen.

**Independent Test**: Every inspectable component shows a file path that exists in the repo and
color, type and spacing names that exist in the site's design tokens.

**Acceptance Scenarios**:

1. **Given** Inspect on, **When** nothing is selected, **Then** the tab shows the empty state.
2. **Given** a selected component, **When** the theme changes, **Then** the color values update
   and the token names stay the same.

### User Story 5 - An engineering leader checks the quality claims (Priority: P2)

A VP of Engineering turns Gates on and presses "Run the gates". Six checks run one at a time with
a progress bar: layout shift, lowest text contrast, smallest text, heading order, link names and
declared language. Each shows its pass rule and the measured value. The release gates list the
quality score, accessibility scan and layout shift with their thresholds and the result of the
latest automated run on the main branch, linked to the run.

**Why this priority**: It backs the constitution's gates with evidence a visitor can trigger.

**Independent Test**: The live checks agree with the automated accessibility scan on the same
page, and the release section shows the real latest run.

**Acceptance Scenarios**:

1. **Given** Gates on, **When** the visitor presses Run, **Then** the checks step through with a
   counter and end with a total and the elapsed time.
2. **Given** the latest run's status cannot be fetched, **Then** the release gates show their thresholds and
   say the status is unavailable, with no error state.

### User Story 6 - Ask Jason can be turned off (Priority: P3)

Where the Ask Jason widget is available, its switch is on when the page loads. A visitor who
turns it off hides spec 009's floating input and closes its chat panel. The choice is
remembered. Where the widget is not available, the row is absent.

**Independent Test**: Toggling the switch shows and hides 009's entry point through the contract
in the feature's contracts folder.

**Acceptance Scenarios**:

1. **Given** the widget is available and the switch is on, **When** the visitor turns it off,
   **Then** the floating input disappears, any open chat closes, nothing on the page shifts, and
   the next visit starts with it off.
2. **Given** a build or browser where the widget is not available, **When** any page loads,
   **Then** the bar shows six rows and no trace of the Ask Jason row.

### Edge Cases

- **Ask Jason and the bottom bar**: the floating input always sits clear of the bottom bar,
  above it, and follows its height as tabs open, minimize and close. Neither ever covers the
  other's controls.
- **Ask Jason and the docked bar**: on tablets and desktops the open chat panel covers the
  configuration bar; closing the chat brings the bar back in the state it was left in.

- **Narrow screens**: below 1100px the bar opens as an overlay from a floating Configure button,
  closes with Escape and returns focus to the button. The bottom bar minimizes when 009's chat
  opens on screens under 768px, the width at which 009's chat becomes a sheet.
- **Bar docked with the left rail**: from 1100px the bar docks and the column shifts left. The
  left rail and the bar never overlap; between 1100px and 1279px the rail hides while the bar is
  docked.
- **Several tabs**: tabs scroll sideways on a narrow bar, and the active tab scrolls into view.
- **Locale with no deep link**: a localized URL for a route that does not exist returns the
  localized 404.
- **Redirects**: hypoth.ai redirects keep pointing at English paths. Localized `/work/hypoth`
  pages exist once the migration ships.
- **Interrupted motion**: clicking a tab mid-animation continues from the current height.
- **Reduced motion**: dial, tab indicator, height easing and reveals switch to instant changes.
- **Speech**: "Speak aloud" appears only where the browser supports speech synthesis.
- **Copy length**: German and Portuguese labels wrap without clipping; values under switch names
  truncate with an ellipsis.

## Requirements *(mandatory)*

### Functional Requirements

**Bar**

- **FR-001**: The site MUST show a right-hand configuration bar on every listed page and every
  `/work/[slug]` study, docked from 1100px and as an overlay below. It MUST NOT appear on `/deck`.
- **FR-002**: The bar MUST hold seven rows in this order: Depth, Theme, Language, Accessibility,
  Inspect, Gates, Ask Jason. Depth is a three-stop dial, Theme is an always-open radio group, and
  the other five are switches with their state on a second line under the name.
- **FR-003**: Every row MUST have an information button. It opens a popover positioned so its
  close button sits exactly over the information button. The popover names the skill, where
  Jason used it, and lists the evidence, each entry marked public, unlisted or moving with
  hypoth.ai. Public and moving entries are links. An unlisted study is named and badged with no
  link, because the constitution does not let navigation link to unlisted routes. The entry
  becomes a link in the same change that publicizes the study.
- **FR-004**: Only rows backed by a case study or a published link ship. (Until
  2026-12-12 a row also showed where evidence was missing. Jason had those notes removed.)

**Bottom bar**

- **FR-005**: Turning on Language, Accessibility, Inspect or Gates MUST open its tab in a shared
  bottom bar and bring it to the front. Turning the switch off, or the tab's X, closes the tab.
- **FR-006**: Tabs MUST follow the standard accessible tabs pattern: arrow keys move between
  tabs and select them, Delete closes the focused tab, and each tab and its panel are announced
  as such.
  The active tab is a filled shape with curved feet that slides between tabs. Inactive tabs have
  no fill.
- **FR-007**: A floating Minimize/Expand control MUST collapse the bar to its tab row, with a
  chevron that points down when open and up when minimized. Selecting a tab expands it.
- **FR-008**: The panel height MUST ease between tabs and on minimize and expand, and continue
  from the current height if interrupted.

**Depth**

- **FR-009**: Every page MUST tag its content blocks with a depth (1, 2 or 3). All depths render
  in the HTML. Depth 2 shows by default (changed from 1 on 2026-12-12: the first layer hid
  94% of a study) and the setting is not persisted, so pages stay static and load with no layout
  shift. Each stop is named for why a visitor would pick it, with one line of reason; only the
  readout gives a time, because it differs by page. Every item MUST say more at each stop, by
  adding text to the stop before and never replacing it.
- **FR-010**: Closed blocks MUST be hidden from assistive tech and the tab order. Without
  scripting, all blocks show.
- **FR-011**: A readout MUST give the visible word count and reading time, counted by the
  rules of the page's language.

**Theme**

- **FR-012**: Dark, Light and High contrast MUST come from one token set. With no saved choice
  the theme follows the visitor's system preferences for color scheme and more contrast; a
  choice is saved and applied before the page first paints.
- **FR-013**: Light MUST be near white and neutral. Every theme MUST meet the WCAG 2.1 AA
  contrast ratios on every surface.

**Language**

- **FR-014**: Every user-facing string on in-scope routes MUST come from a typed message catalog
  per locale. A string missing from any language MUST fail the build, so no page ships with an
  untranslated string.
- **FR-015**: Every number, percentage, date, date range, list, plural, unit, compact number and
  currency MUST be formatted by one shared formatter following the page language's
  conventions. No hand-formatted values.
- **FR-016**: The Language tab MUST show a segmented control (English first) and one table, with
  locales as rows and formats as columns, marking the page's locale. (Sample labels on compact
  numbers and currency were dropped at Jason's request, 2026-12-12.)
- **FR-017**: Korean pages MUST use a Korean serif and a Korean sans typeface, self-hosted and
  loaded only on Korean pages, with Korean line breaking that keeps words whole and no faked
  italic. A late-loading font MUST NOT move the page.
- **FR-018**: Every translated page MUST carry the machine-translation note, declare its
  language, and point search engines to its equivalent in all seven languages and to English as
  the default. Translations of listed pages MUST be listed for search engines and indexable.
  Translations of unlisted studies MUST stay unlisted and hidden from search, as their English
  originals are. Essay titles and product names stay in English and are marked as English for
  screen readers.

**Accessibility simulator**

- **FR-019**: Five simulations MUST ship: color vision (protanopia, deuteranopia, tritanopia,
  achromatopsia), 200% zoom, more contrast, keyboard only and screen reader. Each shows a
  "Simulation" label, one sentence of narration and one "What I did" line.
- **FR-020**: Turning Accessibility on MUST start color vision, or the last mode used in the
  session. Keyboard and screen reader MUST turn Inspect off. More contrast MUST restore the prior
  theme when it ends.
- **FR-021**: Screen reader mode MUST build its stops from the page's real landmarks, headings,
  lists, links and text, caption each one and support Next, Previous, Next heading and Next link.

**Inspect**

- **FR-022**: Inspectable components MUST carry their component name, source path and public
  public props in the page itself. The overlay MUST read type, color and spacing from what is
  actually rendered and map colors back to the design token names.
- **FR-023**: Inspect MUST show an empty state until a component is selected, and an optional
  grid of the work-entry columns with their widths.

**Gates**

- **FR-024**: Six live checks MUST run in the browser on demand, stepping through with a
  progress bar, and report pass or fail against stated thresholds.
- **FR-025**: The layout-shift check MUST count page content only and ignore the bar, bottom bar,
  popovers and 009's chat.
- **FR-026**: A footer MUST state what every release has to pass, as CI enforces it, with the
  conclusion and date of the latest Quality Gates run on `main`, linked to the run. GitHub reports
  one result for the whole run, so nothing is shown per gate. If the run is unavailable, the rule
  still shows. (Changed 2026-12-12; it was a list of three gates, two of them misstated.)

**Ask Jason**

- **FR-027**: The Ask Jason switch MUST default to on and persist only an off choice. It drives
  009 through the contract in the feature's contracts folder.
- **FR-030**: The Ask Jason row MUST render only where 009's widget is available to the visitor.
  A build with 009's flag `off`, and a `private` build in a browser without the preview key,
  MUST carry no Ask Jason row and no text that reveals the widget exists.
- **FR-031**: The floating input MUST stay clear of the bottom bar at every bar height, and the
  open chat panel MUST cover the configuration bar on tablets and desktops and restore it, in
  the state it was left in, when the chat closes.

**Release**

- **FR-032**: The feature MUST ship without a feature flag or private mode of its own. The bar,
  every control and every translated route go public in the same deploy, indexed wherever the
  English page is indexed. Before the merge, in all seven languages: the automated gates (build,
  code style, accessibility scan, quality scores, layout shift, widget-leak check) MUST pass on
  a production build of the change, and the manual gates (keyboard, screen reader, visual,
  routes and page metadata) MUST pass on a hosted preview of the same change, with the Ask
  Jason widget on against its stand-in service.

**Chrome rules**

- **FR-028**: Bar, bottom bar, popovers and floating controls MUST use a hairline border and an
  elevated tone, with no drop shadows, gradients or backdrop blur. They MUST use only the type
  sizes the site already has; the prototype's 15px size does not ship.
- **FR-029**: The command palette SHOULD offer each switch and theme as a command.

### Key Entities

- **Configuration state**: depth, theme, locale, the five switch states, active simulation, the
  selected component and the bottom bar's tab order, front tab and minimized flag.
- **Locale**: code, native name, text direction, font set and route prefix.
- **Message catalog**: one per locale, typed against English.
- **Inspectable component**: name, source path, public props.
- **Simulation**: id, narration key, "What I did" key, effect.
- **Gate check**: id, threshold, measure function, result.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every listed page and study in all seven locales scores 95 or higher in every
  quality category on mobile and desktop (studies per their existing exception), with zero
  layout shift.
- **SC-002**: The accessibility scan reports zero violations on every page in every language and
  every theme, with the bar closed, the bar open and each bottom-bar tab open.
- **SC-003**: Zero untranslated strings on in-scope routes, enforced by the build.
- **SC-004**: The homepage's main content is visible in under one second on a desktop cold load
  with the bar present, in every language.
- **SC-005**: A visitor reaches any control, changes it and closes its tab using only the
  keyboard.

## Assumptions

- Copy comes from the content strategy's approved drafts. Items tagged `[not public yet]` ship
  only after clearance. Until then the shipped copy uses today's public wording.
- Google judges translated pages by the value they provide. Translations of listed pages are
  indexed and labelled; translations of unlisted studies are not indexed. If quality is a concern, a language can be hidden from search without other changes.
- Spec 009 is already in production in `private` mode. This feature does not change its flag.
  The Ask Jason row follows the widget's availability (FR-030).
- The constitution needs a MINOR amendment, v1.5.0 to v1.6.0, before this merges: the bar as
  site chrome, localized routes counting as the same pages, a high-contrast color mode, and gates
  that run in every locale and theme. No type-size exception is needed. The rebased draft is
  `amendment-draft.md`.
- The planning packet from 10 December (plan, research, data model, contracts, tasks,
  quickstart) is input to `/speckit-plan`, not part of this spec. It predates the two facts in
  the 2026-12-11 session above.
- Translations are generated, committed as catalog files and regenerated when English changes.

## Non-Goals

- Translating `/deck` or the recreated product screens shown inside case studies.
- Persisting depth or simulations across visits.
- Right-to-left locales.
- A human translation review step.
- Translated social images. Titles and descriptions are translated; the images stay English.
- Changing the language the Ask Jason chat answers in. That belongs to 009 and its API.
