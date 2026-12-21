# Feature Specification: Company decks behind a passphrase, on jasongrant.me

**Feature Branch**: `012-company-decks`
**Created**: 2026-12-15
**Status**: Planned on 2026-12-15 ([plan.md](./plan.md)). Shipped in PR #20.
**Amended**: 2026-12-16, *Sound and captions*: films play muted with captions, under one sound
setting for the whole deck (FR-014 replaced, FR-014a–FR-014l added, User Story 8). Requirements
SC1–SC8 approved by Jason in his planning doc; the choices this amendment adds beyond them are
marked *proposed* and **await Jason's approval**, as does constitution v2.4.0.
**Depends on**: `008` presentation deck (its 16:9 stage, keyboard controls and chrome-free
layout are reused, and its `/deck/<secret>` route keeps working), and the move of the site's
hosting project to a plan that records custom analytics events (see Assumptions).
**Input**: User description: "Company decks (short name: company-decks). Serve job-application
presentation decks on jasongrant.me at /deck/<company>, one per company and role, instead of
sharing claude.ai artifact links. Decks are authored as Claude slide artifacts (HTML sections at
1920x1080 with images and click-to-play films) and published into private storage; deck content,
company names and passphrases never enter this public repo, which ships only the viewer and a
fictional `example` company with two roles for CI. The company door at /deck/<company> asks for
one passphrase per deck; the passphrase is checked server-side against only that company's decks
and routes to that role's deck at /deck/<company>/<role>/<slide>, setting a 30-day cookie scoped
to that deck; slides and media are served only to holders of that cookie. Viewer: the 16:9
stage, keyboard controls and chrome-free layout of the feature 008 deck, plus a thin bottom bar
(a link back to the full site, slide count with previous/next, full screen). On phones, slides
stack full width with pinch zoom and a 'best viewed on a laptop' banner. Tracking with custom
analytics events: door view, unlock, failed unlock, first view of each slide, deck complete,
film play, visible time band on leave, exit to site; a ?via= channel tag on the door; an owner
opt-out. Decks and doors can be retired. Must coexist with feature 008's route. Needs a
constitution amendment adding a Company decks named exception."

## Summary

When Jason applies for a role, he sends a deck written for that company. Today he shares it as a
claude.ai link: a random address on someone else's site, shown inside an editor with thumbnails
and collaboration tools, with no way back to his site and no way to know whether anyone read it.

This feature gives every application deck an address on his own domain,
`jasongrant.me/deck/<company>`, printed on the CV with a passphrase. Behind the passphrase the deck
plays by itself, full window, with one quiet bar that leads back to the full site. Jason keeps
writing decks in Claude. Publishing a deck for a new company is a publishing step, not a change to
the site. Each deck reports, anonymously, how far its readers got.

The site's code is public, so the decks are not in it. The repository holds the viewer and one
fictional company used for testing. Real decks, the companies they're for and their passphrases
live in private storage.

## Clarifications

### Session 2026-12-15

Settled while the proposal was reviewed. The proposal is kept outside this public repository
because it names real companies.

- Q: Where do decks live? → A: **Outside the public repository.** Decks are published to a
  private store, with a history copy in Jason's private knowledge repository. The public
  repository ships only the viewer and a fictional company, `example`, with two roles.
- Q: One address per company or per role? → A: **One door per company.** Every CV sent to a
  company prints the same address, and the passphrase decides which role's deck opens.
- Q: How many passphrases per deck? → A: **Exactly one.** It's a short phrase, or the job number
  when that is short and the recruiter would recognise it. Two passphrases for one deck was
  rejected as odd.
- Q: Job titles ("Director", "Lead") as passphrases? → A: **No.** A title is guessable from
  the other role's CV and is among the first words anyone would try.
- Q: Should the CV link unlock the deck by itself? → A: **No.** Every visitor types the
  passphrase, so the count of unlocks stays meaningful.
- Q: Phones? → A: **Stacked slides.** Slides stack full width with pinch zoom and a "best viewed
  on a laptop" banner. There is no per-slide phone layout.
- Q: Tracking? → A: **The site's existing analytics provider.** Custom events are used, after
  the hosting project moves to a plan that records them. No new analytics provider.
- Q: After a hiring process ends? → A: **Retired by default.** The address stays and explains
  that the deck has been retired. No content is served.

### Session 2026-12-16: sound and captions

Jason is rebuilding his decks around nine reusable theme slides. Each has the posting's asks and
three outcomes on the left, and a narrated film of about 55 seconds on the right, in his voice
(recorded live or through ElevenLabs). His planning doc numbers the sound and caption
requirements SC1–SC8; they are quoted by number below and in FR-014–FR-014l.

- Q: Where are these decks viewed? → A: **On jasongrant.me (this feature), not as Claude Slides
  links**, because Claude Slides gives the viewer no mute control and no caption tracks (Jason,
  2026-12-16).
- Q: Sound or silence when a film starts? → A: **Muted, with captions, as soon as the slide
  opens** (SC2). One click turns sound on for the whole deck (SC1, SC3).
- Q: Does the sound setting outlast the visit? → A: *Proposed:* **No.** It holds from slide to
  slide for as long as the deck stays open, and a reload or a later visit starts muted. Browsers
  refuse sound on a freshly loaded page until the visitor clicks, so a remembered "on" would be
  refused anyway, and would leave the controls saying the opposite of what plays.
- Q: Reduced motion? → A: *Proposed:* **Films wait for a click.** They show their still and a
  play button, and a click plays them under the deck's sound setting. The same holds for a
  visitor asking to save data or on a 2G connection, as FR-021b already does for loading ahead.
- Q: One sound control or two? Captions on the picture? → A: **One sound button per film, and
  captions in a black bar under the film, not on it** (Jason, 2026-12-16, after seeing the first
  build, which had a *Sound on* button over the deck's first film as well as a sound button in
  every film's corner, and captions drawn over the picture). This changes where SC3 and SC4's
  controls and captions sit; what they do is unchanged.
- Q: Where do caption files come from? → A: They're made with the narration, outside this
  repository, from ElevenLabs' per-character timestamps (SC7), and published beside the film
  they caption (FR-014j).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A recruiter opens the deck from the CV and reads it to the end (Priority: P1)

A recruiter reads Jason's CV, which says *Portfolio deck: jasongrant.me/deck/example ·
passphrase: …*. They click the link, or type the address.

The door shows who the deck was prepared for, one line about the role, and a single passphrase
field. They type the passphrase as printed, perhaps with different capitals, and press Enter. The
deck's first slide fills the window.

They move through it with the arrow keys or the on-screen previous and next buttons. A film starts
on its own, muted with captions, and they turn the sound on. They reach the closing slide.

There's no Claude editor, no thumbnails, no site menus, no chat and no configuration bar. There's
only the slide and a thin bar with Jason's name, the slide count and full screen.

**Why this priority**: This is the whole point. A deck that a recruiter can't open and read
easily has no value, whatever else works.

**Independent Test**: Using the fictional `example` company, open the door in a clean browser
at 1440×900, enter the `example` passphrase and visit every slide with → only. Confirm that:
- each slide has its own address;
- nothing from the site's chrome appears;
- the films start muted with captions, and play with sound after *Sound on* (User Story 8);
- the last slide is reachable.

**Acceptance Scenarios**:

1. **Given** a visitor with no cookie, **When** they open `/deck/example`, **Then** the door
   shows the company line, the tagline, one passphrase field and a hint about where the
   passphrase is printed. No slide content, slide titles, role names or slide count is present
   in the page or anything it loads.
2. **Given** the door, **When** the visitor enters a deck's passphrase in any mix of capitals,
   with extra spaces or hyphens, **Then** that deck's first slide opens within one second on a
   normal connection.
3. **Given** an open deck, **When** the visitor presses → / Space / PageDown or the next button,
   **Then** the next slide shows and the address changes to that slide. ← / PageUp and the
   previous button go back, and Home and End go to the first and last slide.
4. **Given** a slide with a film, **When** the slide opens, **Then** the film plays inside the
   slide, muted, with captions showing. Nothing makes a sound until the visitor turns sound on
   (User Story 8). *(Amended 2026-12-16; it read "Nothing plays without a click".)*
5. **Given** a visitor who unlocked a deck within the last 30 days, **When** they open the door
   again, **Then** the door lists that deck under *Your decks*, and one click opens it without
   retyping the passphrase. A link to one of that deck's slides opens the slide directly.

---

### User Story 2 - Jason publishes a deck for a new company without changing the site (Priority: P1)

Jason finishes a deck in Claude for a new company and role. In a Claude session he asks for it to
be published, giving the company's short name, the role, the passphrase and the door's tagline.

The publishing step:
1. copies the slides, images and films from the artifact into private storage;
2. removes anything that could run code;
3. points the media at the site;
4. stores only a hash of the passphrase;
5. saves a history copy in his private knowledge repository;
6. checks that every slide shows and every image and film loads.

Within minutes the door at `jasongrant.me/deck/<company>` works. No pull request, no deploy and no
file in the public repository is involved.

**Why this priority**: The feature is for every application from now on. If each new deck needs
a code change, it won't be used.

**Independent Test**: Publish a second fictional deck (a new role under `example`) to the
preview store and open it through the door. Confirm that:
- nothing in the public repository changed;
- the deck works without a redeploy;
- republishing a changed slide updates it.

**Acceptance Scenarios**:

1. **Given** a finished deck in Claude, **When** it is published, **Then** the door and every
   slide work without a site deploy, and the public repository has no new or changed file.
2. **Given** slide content that contains scripts, event-handler attributes or links that run
   code, **When** it is published, **Then** those are removed and the publish report lists what
   was removed.
3. **Given** a passphrase already used by another deck at the same company, **When** it is
   published, **Then** publishing stops and says which deck already uses it.
4. **Given** a published deck, **When** Jason publishes a new version, **Then** visitors see the
   new version on their next slide load. The deck's address, passphrase and existing visitors'
   unlocks still work.

---

### User Story 3 - One company, two roles: the passphrase picks the deck (Priority: P2)

Jason applies for two roles at the same company and sends two CVs. Both CVs print the same
address and each has its own passphrase. A recruiter who enters the first role's passphrase sees
the first role's deck. The second passphrase opens the second deck.

A passphrase from a different company's CV entered at this company's door opens nothing.

**Why this priority**: This doesn't happen often, but when it does the wrong deck in front of the
wrong reader is costly.

**Independent Test**: The fictional `example` company has two roles. Each passphrase opens its
own deck, and a passphrase from a second fictional company fails at `example`'s door.

**Acceptance Scenarios**:

1. **Given** a company with two decks, **When** a visitor enters role A's passphrase, **Then**
   role A's deck opens and the visitor holds an unlock for role A only.
2. **Given** a visitor holding role A's unlock, **When** they open role B's slide addresses
   directly, **Then** they are sent to the door, and no content of role B reaches them.
3. **Given** two companies whose decks happen to share a passphrase, **When** a visitor enters
   it at one company's door, **Then** only that company's deck opens.
4. **Given** a visitor holding role A's unlock, **When** they open the company's door, **Then**
   they see role A's deck under *Your decks* and the passphrase field, so role B's passphrase
   still opens role B's deck. (Jason, 2026-12-16: the door used to send them straight into
   role A, which left no way to type role B's passphrase for 30 days.)

---

### User Story 4 - From the deck to the full site (Priority: P2)

A hiring manager finishes the deck and wants more. The bar under every slide carries *Jason Grant
· Home*, and the closing slide lists the site, LinkedIn and the newsletter. One click
takes them to the home page. In Jason's analytics that visit shows as coming from that company's
deck.

**Why this priority**: The deck should feed the site, not sit apart from it. That was one of the
reasons for moving off claude.ai.

**Independent Test**: From any slide of the `example` deck, follow the bar's link. Confirm it
opens the home page and is tagged with the deck as its source and the company as its campaign.

**Acceptance Scenarios**:

1. **Given** any slide, **When** the visitor looks for a way back, **Then** a link to the home
   page is visible without opening a menu.
2. **Given** a link from a deck to any page of jasongrant.me, **When** it is followed, **Then**
   the visit is tagged with the deck as its source and the company as its campaign.

---

### User Story 5 - Jason sees how far readers got (Priority: P2)

A week after applying, Jason asks how the deck is doing. He sees:
- how many people opened the door, split by where the link came from (CV, email or LinkedIn);
- how many unlocked it;
- how many passphrase attempts failed;
- how far readers got, slide by slide;
- how many reached the end;
- whether the films were played, and whether readers turned the sound on;
- how long readers spent;
- how many went on to the full site.

His own visits while checking the deck aren't counted.

**Why this priority**: Knowing whether a deck was read changes what Jason does next, such as
following up or rewriting. But the deck works without it, so it's P2.

**Independent Test**: In a preview build, run a scripted visit through the `example` deck. Confirm
each expected event arrives once, carries the deck and one more value, and that a browser with
the owner flag sends none.

**Acceptance Scenarios**:

1. **Given** a door address with `?via=cv`, **When** it is opened, **Then** a door-view event is
   recorded with the company and the channel `cv`. Any other value is recorded as `other`, and a
   missing one as `direct`.
2. **Given** a visitor moving through a deck, **When** they see a slide for the first time in that
   visit, **Then** exactly one slide event is recorded for it. A slide seen again is not counted
   again.
3. **Given** a visitor reaches the last slide, **Then** one completion event is recorded for that
   visit.
4. **Given** a visitor leaves or hides the tab, **Then** one time event is recorded with the band
   the visible time falls in: under 30s, 30s–2m, 2–5m, 5–15m, or over 15m.
5. **Given** Jason's browser has the owner flag set, **When** he uses any door or deck, **Then**
   no event is recorded.

---

### User Story 6 - Someone opens a deck on their phone (Priority: P3)

A recruiter taps the CV link on a phone. The door works the same way. After the passphrase, the
slides appear one under another, each the full width of the screen, under a banner saying the
deck is best viewed on a laptop or with the phone turned sideways. They can pinch to zoom into a
slide. A film plays muted with captions while its slide is in view, and a tap on its sound
button turns sound on.

**Why this priority**: Many first opens happen on phones, but the decks are designed for a
laptop. The phone view should be readable enough to make someone come back on a laptop, not a
redesign.

**Independent Test**: Open the `example` deck at 375×812. Confirm the banner shows, the slides
stack, pinch zoom is allowed, nothing overflows sideways, and a film plays muted with captions
when scrolled into view and with sound after a tap on its sound button.

**Acceptance Scenarios**:

1. **Given** a viewport narrower than a laptop, **When** a deck opens, **Then** slides stack full
   width in order, each keeping its 16:9 shape, under the banner.
2. **Given** the stacked view, **When** the visitor pinches, **Then** the page zooms.
3. **Given** a phone turned sideways, **Then** the deck shows one slide at a time, as on a laptop.
4. **Given** the stacked view, **When** a slide with a film is at least half in view, **Then**
   its film plays muted with captions, and it stops once the slide is less than half in view.

---

### User Story 7 - Jason retires a deck when the process ends (Priority: P3)

The hiring process ends. Jason asks for the deck to be retired. Its door and slide addresses now
say the deck has been retired, with a link to jasongrant.me. The passphrase opens nothing, and
none of the deck's slides, images or films can be fetched, even by someone who unlocked it
earlier.

**Why this priority**: Decks are tailored and go out of date. Leaving them live indefinitely is a
risk with no benefit. But retiring comes after everything else works.

**Independent Test**: Retire the `example` company's second role. Confirm its slide and media
addresses show the retired notice, or fetch nothing, for a browser that had unlocked it, and that
the first role still works.

**Acceptance Scenarios**:

1. **Given** a retired deck, **When** anyone opens its door or slide addresses, with or without
   an earlier unlock, **Then** they see the retired notice with a link home, and no content of
   that deck is served.
2. **Given** a company whose every deck is retired, **When** the door is opened, **Then** the
   door shows the retired notice and no passphrase field.
3. **Given** a retired deck, **When** Jason publishes it as live again, **Then** its passphrase
   works again.

---

### User Story 8 - A reader watches the story films, with or without sound (Priority: P1)

*(Added 2026-12-16.)* A hiring manager opens a deck in an open-plan office. The first theme slide
lists what the posting asks for and three outcomes, and beside them a film starts by itself,
silently, with Jason's words written in a black bar underneath. They read along. At the bar's
end a button says *Sound on*.

At home that evening a recruiter opens the same deck, clicks *Sound on*, and hears Jason tell the
story; the captions leave the bar. On the next slide the next film starts with sound, because the
deck remembers the choice. Partway through, they want the words on screen as well and press the
captions button in the bar.

**Why this priority**: The decks are being rebuilt around nine narrated films. A film that blares
in an office, or that needs sound to make sense, loses the reader; one that needs a click on every
slide loses the story's pace.

**Independent Test**: In the fictional `example/design-lead` deck at 1440×900, open the first film
slide and confirm the film plays muted with captions. Press *Sound on*, then go to the next film
slide: confirm it plays with sound and without captions, and that the captions button brings them
back. Reload and confirm the deck is muted again.

**Acceptance Scenarios**:

1. **Given** a deck just opened, **When** a slide with a film opens, **Then** the film plays
   muted, with captions, within a second of the slide showing (SC2).
2. **Given** any film, **Then** a black bar under it holds a pause button, the captions and one
   sound button, which reads *Sound on* while the deck is muted. Nothing sits on the picture
   (SC3, Jason 2026-12-16).
3. **Given** sound is off, **When** the visitor presses *Sound on*, **Then** the playing film
   carries on with sound, its captions leave the bar, the button reads *Sound off*, and a
   captions button appears beside it (SC3, SC4).
4. **Given** sound is on, **When** the visitor moves to another slide with a film, **Then** that
   film plays with sound and without captions. Every film follows the one setting (SC1).
5. **Given** sound is on, **When** the visitor presses the captions button, **Then** captions
   show, and stay on for the deck's later films until pressed again (SC4).
6. **Given** sound is on, **When** the visitor presses *Sound off*, **Then** every film is muted
   again and captions show again (SC1, SC4).
7. **Given** a playing film, **When** the visitor leaves its slide, **Then** it stops. Coming
   back, it plays on from where it stopped, unless the visitor paused it.
8. **Given** a film's captions, **Then** they come from a separate text track, not the picture
   (SC5); they show numbers in written form where the voice says them in spoken form (SC6); each
   caption is at most two lines of about 42 characters (SC7); and otherwise they match the voice
   word for word (SC8).

---

### Edge Cases

- **Wrong passphrase.** The door says it didn't match and repeats where it is printed. After 10
  failed attempts from one browser within 10 minutes, the door asks the visitor to wait 5
  minutes. Every failed attempt is counted, but the text typed is never recorded.
- **Unknown company** (`/deck/nobody`). It shows a neutral door with no company name, and every
  passphrase fails there with the same message as a real door.
  - A real door shows the company's name, so a door's existence is not secret.
  - That's accepted: the address is printed on the CV.
- **Unknown role or slide address.** A visitor with a valid unlock for that deck gets the deck's
  not-found slide with a link to the first slide. Anyone else is sent to the door.
- **Unlock older than 30 days.** The visitor goes back to the door.
- **Cookies blocked.** The door explains that the deck needs a cookie to remember the passphrase
  and that it holds nothing else.
- **Shared slide address.** A reader who forwards a slide address sends the recipient to the
  door, not the slide. After unlocking, the recipient lands on the forwarded slide.
- **Film fails to load.** The slide's still image stays in place, with a short line saying the
  film couldn't play.
- **No caption file.** A film published without one (a film with no voice needs none) still plays
  muted on its own, with no captions button. Publishing reports it, so a narrated film without
  captions is caught before it goes out.
- **Caption file fails to load.** The film plays; the captions button doesn't show.
- **The browser won't start a film on its own** (some phones in low-power mode). The still stays,
  with its play button, and a tap plays the film under the deck's sound setting.
- **The browser won't play a later film with sound**, even after the click (some Safari versions
  ask again for every film). That film plays muted with captions, and the deck's setting goes
  back to off, so the controls say what is playing. One click turns it on again.
- **The 008 deck.** Its secret address and every slide under it keep working exactly as before.
  A company can never take the 008 deck's secret as its short name.
- **Reduced motion.** Slide changes happen without animation. *Proposed:* films don't start on
  their own; each shows its still and a play button, and a click plays it under the deck's sound
  setting. The same for a visitor asking to save data or on a 2G connection.
- **A phone.** In the stacked view a film plays, muted with captions, while its slide is at least
  half in view, and only the topmost such film plays. The buttons in its bar keep a size a finger
  can hit, however small the slide is drawn, and show their icons only. Captions are drawn at the
  slide's scale, so like the rest of the slide they're read by pinching in or turning the phone.
- **A film with no room under it** (a full-slide film, or one near the slide's bottom edge). Its
  bar covers the film's bottom edge instead, and publishing reports it, so the artifact can leave
  room.
- **Screen reader.** Each slide is announced with its number and title. Images carry the
  alternative text written in the artifact. Each film is named by its description. Its sound and
  pause buttons are named for what they do next (*Sound on*, *Sound off*; *Pause film*, *Play
  film*), and its captions button carries a pressed state. Pressing one leaves focus on it.
- **Search engines and link previews.** Doors and slides carry no preview card and ask not to be
  indexed or followed. They are not listed in the sitemap, and not named in `robots.txt`.

## Requirements *(mandatory)*

### Functional Requirements

**Doors and passphrases**

- **FR-001**: Each company MUST have one door at `/deck/<company>`, where `<company>` is a short
  lowercase name chosen at publishing.
- **FR-002**: The door MUST show:
  - the company line ("Prepared for <Company>");
  - the company's tagline;
  - one passphrase field with a visible label and a submit button;
  - a hint about where the passphrase is printed;
  - a link to the home page.

  It MUST NOT include any slide content, role name, deck title or slide count.
- **FR-003**: Each deck MUST have exactly one passphrase. No two live or retired decks of the
  same company may share one.
- **FR-004**: The passphrase check MUST ignore letter case, spaces, hyphens, underscores and `#`.
  For a job-number passphrase, it MUST also ignore the requisition prefixes `R`, `JR` and `REQ`
  and leading zeros.
- **FR-005**: The passphrase MUST be checked on the server, against only the decks of the company
  whose door was used. The passphrase, and anything from which it could be read back, MUST NOT
  be sent to the visitor's browser.
- **FR-006**: A correct passphrase MUST:
  - give the visitor an unlock for that one deck, lasting 30 days;
  - take them to its first slide, or to the slide address they first asked for.
- **FR-007**: After 10 failed attempts from one browser within 10 minutes, the door MUST refuse
  further attempts for 5 minutes and say so.
- **FR-008**: A visitor with live unlocks for a company's decks who opens the door MUST be offered
  those decks only, under *Your decks*, beside the passphrase field for another deck. A link to a
  slide of a deck they hold MUST open that slide directly.
- **FR-009**: The door MUST work without client-side scripting: typing the passphrase and
  submitting it opens the deck.

**Viewing a deck**

- **FR-010**: Each slide MUST have its own address, `/deck/<company>/<role>/<slide>`, using the
  slide names from the artifact.
- **FR-011**: Slides MUST show on the 16:9 stage of the 008 deck, at the largest size that fits
  the window, letterboxed, with no layout shift as the deck loads.
- **FR-012**: A bar under the stage MUST carry:
  - *Jason Grant · Home*, linking to the home page;
  - the current slide number and total;
  - previous and next buttons;
  - a full-screen toggle.

  The bar MUST be operable by keyboard and named for screen readers. A bar control clicked with a
  mouse MUST NOT keep focus, so the arrow keys that follow don't draw a focus ring on it; one
  pressed from the keyboard keeps focus. The bar and the door follow the site's rule of no all
  caps (sentence case, normal tracking), and so do the slides (FR-027a).
- **FR-013**: The keyboard controls MUST match the 008 deck: → / ↓ / Space / PageDown next,
  ← / ↑ / Shift+Space / PageUp previous, Home and End first and last.
- **FR-014** *(amended 2026-12-16; it read: a film plays, with sound, only after a click, and
  stops when the visitor leaves its slide)*: A slide's film MUST start playing by itself, muted,
  inside the slide, as soon as the slide opens, and MUST stop when the visitor leaves that slide.
  Coming back, it plays on from where it stopped, or from the start if it had finished, unless
  the visitor paused it (SC2). FR-014h covers when films wait for a click instead.

**Films: sound and captions** (added 2026-12-16; SC1–SC8 in Jason's planning doc)

- **FR-014a**: A deck MUST have one sound setting, off when the deck opens. Every film MUST follow
  it, and it MUST hold from slide to slide for as long as the deck stays open (SC1). *Proposed:*
  it is not kept across a reload or a later visit; the deck always opens muted.
- **FR-014b** *(changed by Jason, 2026-12-16: one sound control, not a* Sound on *button over
  the first film plus a corner button on each)*: Every film MUST have a black bar under it, the
  film's own width, holding a pause button, the captions and one sound button. The sound button
  is the only control of the deck-wide setting (SC3). It reads *Sound on* while the deck is muted
  and *Sound off* while it isn't, with a speaker icon. Its click is the user gesture browsers
  require for sound: it MUST unmute the film already playing at once, without restarting it.
  Where the slide has no room under a film for the bar, the bar MUST cover the film's bottom
  edge instead, and publishing reports it.
- **FR-014c**: While sound is off, a film's captions MUST show, in its bar and never over the
  picture (Jason, 2026-12-16). While sound is on, they MUST hide, and a *Captions* button beside
  the sound button MUST bring them back (SC4). The captions choice
  is also deck-wide: once brought back, captions stay on for later films until the button is
  pressed again or sound is turned off.
- **FR-014d**: Every playing film MUST offer a pause button at the start of its bar, and a click
  on the picture MUST pause or play it. A paused film stays paused when its slide is shown again.
- **FR-014e**: The film's buttons MUST be operable by keyboard, with visible focus and names,
  and a pressed state for captions. Space on one of them MUST press it, not move the slide.
  As in the bar (FR-012), a button clicked with a mouse MUST NOT keep focus. Labels MUST follow
  the site's sentence case, never all caps.
- **FR-014f**: Captions MUST come from a separate WebVTT text track on the film
  (`kind="captions"`, English), never burned into the picture (SC5). The site shows the track's
  current cue in the film's bar; the browser doesn't draw it over the picture.
- **FR-014g**: A caption file MUST:
  - show numbers, dates and amounts in written form where the voice says them in spoken form
    ("In February 2025" on screen for "In February twenty twenty-five") (SC6);
  - hold cues of at most two lines of about 42 characters each, timed from ElevenLabs'
    per-character timestamps for the voice (SC7);
  - otherwise match the voice word for word (SC8).
- **FR-014h**: *Proposed:* under reduced motion, or for a visitor asking to save data or on a 2G
  connection, films MUST NOT start by themselves. Each shows its still and a play button, and a
  click plays it under the deck's sound setting.
- **FR-014i**: When a browser refuses to start a film by itself, the still and its play button
  MUST stay. When it refuses sound for a film after the visitor turned sound on, the film MUST
  play muted with captions, and the deck's setting MUST go back to off.
- **FR-014j**: Publishing MUST carry each film's caption file with it:
  - copy it from the deck's source beside the film, and point the film at it;
  - stop the publish if it isn't WebVTT;
  - remove comment (`NOTE`) and `STYLE` blocks, and report that it did;
  - report, under "To fix", cues over two lines or over 42 characters a line, numbers spelled
    out in words, text typed in capitals, a film without a caption file, and a film with too
    little room under it for its bar (FR-014b).
- **FR-014k**: In the stacked phone view, a film MUST play muted while its slide is at least half
  in view, only the topmost such film MUST play, and it MUST stop when its slide leaves the view.
  Its buttons MUST stay at least 24 CSS pixels on screen.
- **FR-014l**: A film's caption file MUST be served only to a visitor holding a live unlock for
  that deck, like its pictures (FR-021).
- **FR-015**: Deck pages MUST NOT include:
  - the site's header, footer or menus;
  - the configuration bar;
  - Ask Jason;
  - the command palette;
  - the site-wide click tracker;
  - the background effects;
  - the language switcher.
- **FR-016**: Deck pages MUST be in English only and MUST NOT offer translated versions.
- **FR-017**: Slides MUST look the same on the site as they do in the artifact they were published
  from, using the site's own copies of the deck's typefaces. No typeface may be fetched from a
  third party.
- **FR-018**: At widths narrower than a laptop in portrait orientation:
  - slides MUST stack full width in order, each keeping 16:9;
  - a banner saying the deck is best viewed on a laptop or with the phone turned sideways MUST
    sit above them;
  - pinch zoom MUST be allowed.

**Getting back to the site**

- **FR-019**: Every link from a deck to a jasongrant.me page MUST be tagged with the deck as its
  source and the company as its campaign. Links to other sites MUST NOT be tagged.
- **FR-020** (changed by Jason, 2026-12-21): Links inside slides, the closing slide's
  included, MUST open in a new tab, so the reader keeps their place in the deck. The bar's link
  MUST open in the same tab.

**Keeping decks private**

- **FR-021**: Slides, deck titles, role names, pictures and caption files MUST be served only to
  a visitor holding a live unlock for that deck. Every other request MUST get the door, or no content.
  - **FR-021a** (Jason, 2026-12-16; constitution v2.3.0): a live deck's films and GIFs MAY be
    served without an unlock, from content-hashed addresses that only the deck and its door
    name, so they can load ahead. They MAY be kept at Vercel's edge (up to about 10 MB each) and
    in the browser. Retiring a deck MUST clear them from the edge (SC-008).
  - **FR-021b**: When a company has exactly one live deck, its door MUST load that deck's films
    and GIFs in the background while the visitor types. Once unlocked, the deck MUST load every
    picture and film in slide order in the background. Neither loads anything for a visitor
    asking to save data or on a 2G connection.
- **FR-022**: The public repository MUST NOT contain:
  - any real deck's content;
  - any real company's short name, name or tagline;
  - any real role;
  - any passphrase or passphrase hash.

  It MUST contain one fictional company, `example`, with two roles, used for testing.
- **FR-023**: An automated check in the repository's quality gates MUST fail the build if a
  file in the publish format, or the private store's access credentials, are committed.
- **FR-024**: Doors and slides MUST:
  - ask not to be indexed, followed, archived or snippeted;
  - carry no social preview card;
  - be absent from the sitemap and every navigation surface of the site;
  - be absent from `robots.txt`.
- **FR-025**: Unlock records MUST hold only which deck was unlocked and until when. They MUST NOT
  identify the visitor.

**Publishing**

- **FR-026**: Publishing a deck MUST take a company short name, company name, role short name,
  the door's tagline, a passphrase and a Claude slide artifact, and produce a working deck
  without a deploy of the site.
- **FR-027**: Publishing MUST remove scripts, event-handler attributes and links that run code
  from slide content, and report what it removed.
- **FR-027a**: Publishing MUST take all caps out of slides, as the rest of the site has none:
  uppercase and small-caps styles go, with any widened letter spacing set alongside them, so the
  text shows as typed. Text typed in capitals is left alone and reported, to fix in the artifact:
  any run of two or more capitalised words with one of four letters or more ("JASON GRANT"), so
  acronyms ("AI UX") pass.
- **FR-028**: Publishing MUST copy every image and film the slides reference, and every film's
  caption file (FR-014j), and point the slides at the copies served under FR-021. A slide referencing a file that can't be copied MUST
  stop the publish.
- **FR-029**: Publishing MUST store only a one-way hash of the passphrase, and MUST refuse a
  passphrase already used at that company (FR-003).
- **FR-030**: Publishing MUST save a copy of what was published (slides, media list, settings,
  never the passphrase) in Jason's private knowledge repository, so earlier versions can be
  restored.
- **FR-031**: Publishing MUST end with a check that the door opens with the passphrase, every
  slide shows and every media file loads, and MUST report the result.
- **FR-032**: Republishing a deck MUST keep its address and passphrase, unless they are changed
  on purpose, and MUST keep existing unlocks valid.

**Measuring**

- **FR-033**: The following events MUST be recorded with the site's existing analytics provider.
  Each carries at most two values, which is the provider's limit on the chosen plan.

  | Event | When | Values |
  |---|---|---|
  | door view | the door is shown | company, channel |
  | unlock | a passphrase opens a deck | deck (company/role), channel |
  | failed unlock | a passphrase doesn't match | company, channel |
  | slide | a slide is seen for the first time in a visit | deck, slide number |
  | complete | the last slide is seen for the first time in a visit | deck, channel |
  | film | a film starts playing for the first time in a visit, by itself or after a click | deck, film name |
  | sound | the visitor turns the deck's sound on for the first time in a visit | deck, film name |
  | time | the visitor leaves or hides the tab | deck, visible-time band |
  | exit | a link to jasongrant.me is followed | deck, slide number |

- **FR-034**: The channel MUST come from `?via=` on the door address.
  - Allowed values are `cv`, `email` and `linkedin`.
  - Any other value is recorded as `other`, and a missing one as `direct`.
  - The channel MUST stay with the visit through the deck.
- **FR-035**: Visible time MUST count only while the deck's tab is visible. It MUST be sent once
  per visit, in one of five bands: under 30s, 30s–2m, 2–5m, 5–15m, over 15m.
- **FR-036**: No event may include the typed passphrase, a person's name, an email address or
  any text the visitor typed.
- **FR-037**: Opening a secret owner address MUST set a flag in that browser that stops every
  deck event from being recorded, until it is cleared at a second owner address. The secret
  MUST NOT be in the public repository.
- **FR-038**: Analytics MUST NOT add a cookie, a consent banner or a third-party script.

**Retiring**

- **FR-039**: A deck MUST be either live or retired, and a company's door is retired when every
  deck it has is retired.
- **FR-040**: A retired deck's door and slide addresses MUST show a retired notice with a link to
  the home page, and MUST serve none of the deck's content or media, whatever unlock the visitor
  holds.
- **FR-041**: Retiring and restoring a deck MUST NOT need a deploy of the site.

**Living with the 008 deck**

- **FR-042**: The 008 deck's secret address and every slide under it MUST keep working,
  unchanged.
- **FR-043**: Publishing MUST refuse a company short name equal to the 008 deck's secret, or to
  any reserved name the site uses under `/deck`.

**Getting back to the deck**

- **FR-044**: After a visitor has seen a slide of a company deck, the site header MUST offer a
  *Deck* link (translated in every language) back to the last slide they saw, for 30 days. The
  link MUST be added in the browser, so the site's pages stay static, and MUST NOT grant access:
  once the unlock has expired it leads to the door. A retired notice MUST remove the link when it
  points at what was retired.

### Key Entities

- **Company**: someone Jason is applying to.
  - Holds a short name (the door's address), a display name and the door's tagline.
  - Has one or more decks.
  - Its state is derived from its decks: live if any deck is live.
- **Deck**: one role's presentation for one company.
  - Holds a role short name, title, ordered slides, media and the passphrase's hash.
  - Is either live or retired.
  - Records which artifact and version it was published from, and when.
- **Slide**: one 1920×1080 page of a deck, with a short name used in its address, a title for
  screen readers, and its content.
- **Media file**: an image, film or caption file a slide uses. Images and caption files are
  served only with the deck's unlock; films and GIFs as FR-021a allows.
- **Caption file**: a WebVTT file for one film, in written form, published beside the film it
  captions (FR-014f, FR-014j).
- **Sound setting**: the deck-wide choice of sound on or off, with the captions choice that goes
  with it. It lives in the open deck only, never in a cookie or on the server (FR-014a).
- **Unlock**: a visitor's proof of having entered a deck's passphrase. It holds only the deck and
  the expiry, set 30 days from unlocking.
- **Deck event**: one anonymous measurement from FR-033, with an event name and at most two
  values.
- **Publish record**: the private copy of what was published (FR-030), used to restore or compare
  versions.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor gets from clicking the CV link to the first slide in under 15
  seconds, including typing the passphrase. The deck shows within 1 second of submitting it on a
  normal connection.
- **SC-002**: A new company's deck goes from "finished in Claude" to "door works on
  jasongrant.me" in under 15 minutes. That takes no deploy and no change to the public
  repository.
- **SC-003**: Slides on the site match their artifact: a side-by-side comparison of every slide
  of the published `example` deck at 1920×1080 shows no visible difference in layout, type or
  images.
- **SC-004**: A search of the public repository and of everything a visitor without an unlock
  can load finds no content, role, tagline, passphrase or hash of any real deck.
- **SC-005**: For every published deck, Jason can see the funnel from FR-033 within one day of
  a visit:
  - door views, by channel;
  - unlocks, and failed unlocks;
  - the furthest slide reached;
  - completions;
  - film plays, and how many readers turned sound on, from which film;
  - time bands;
  - exits to the site.
- **SC-006**: His own visits with the owner flag set add nothing to those numbers.
- **SC-007**: Doors and decks meet the site's quality gates. The door scores 95+ on Performance,
  Accessibility and Best Practices on both profiles, with SEO not scored, because the door is
  `noindex`. The `example` deck meets the 008 deck's desktop band (Performance 90+,
  Accessibility and Best Practices 95+, layout shift 0). Both have no accessibility violations.
- **SC-008**: Retiring a deck stops its content from being served to anyone within 5 minutes,
  with no deploy.
- **SC-009**: The 008 deck's pages show no change: same addresses, same behaviour, same scores.

## Assumptions

- The site's hosting project moves to a plan that records custom analytics events before the
  measuring requirements (FR-033 to FR-038) can be verified. Jason chose this on 2026-12-15. On
  the current plan, page views are recorded and custom events are not. That plan allows two
  values per event, which shaped FR-033.
- Private storage is a store on the same hosting provider, reachable only from the site's
  server. The history copy lives in Jason's private knowledge repository. Both are decided; the
  plan settles the details.
- Decks are made with Claude's slide artifact type. That means HTML sections on a 1920×1080
  canvas, with images and films stored in the artifact and the typefaces the site already hosts.
  A deck made another way, or with other typefaces, needs those typefaces added to the site first.
- Publishing is done by Claude in a session, because artifacts are read through Claude's tools.
  It is a documented procedure with a script for the steps that don't need Claude, not a page on
  the site.
- Readers are few: tens a month, not thousands. Anonymous, approximate counts are enough, and a
  per-person funnel is out of scope.
- Passphrases are printed on CVs and forwarded with them, so they are a gate against search
  engines and casual visitors, and a signal that someone read the deck, not a secret. Decks
  contain nothing that would harm Jason if a passphrase leaked, under the same content rules as
  unlisted case studies.
- The unlock cookie is strictly necessary for a service the visitor asked for, and the analytics
  are cookieless, so no consent banner is needed in the UK or the EU.

## Constitution impact

This needs an amendment, expected as **v2.2.0 (MINOR)**. It adds permissions and removes no
rule. The amendment is drafted with the plan and applied before implementation.

- **Principle V (Content)**: a new named exception, *Company decks* (`/deck/<company>`), for any
  number of companies and roles. It covers:
  - a passphrase door;
  - unlisted and never named, with the same robots, sitemap and navigation rules as the 008
    deck;
  - content kept outside the public repository, with only a fictional company inside it;
  - the content rules for unlisted studies, by reference;
  - retiring decks.
- **Principle IV (Craft)**: the 008 *Presentation stage* exception extends to company decks, and
  adds the bottom bar and the phone stack.
- **Principle II (Performance)**: the 008 deck's desktop Lighthouse band applies to company
  decks, measured on the `example` deck. The door, a page without the stage, holds the full bar.
- **Stack & Delivery**: deck content is the one kind of content kept outside the repository.
  Company decks add one private store and pages rendered when requested. No new analytics
  provider and no new third-party script.

### Amendment v2.4.0 (2026-12-16, sound and captions)

Expected as **v2.4.0 (MINOR)**, awaiting Jason's approval: films starting by themselves conflict
with *Presentation stage* (c), "Nothing animates on load or on scroll". It adds (g) to that
exception: company-deck films MAY start by themselves, muted, when their slide opens or, stacked,
comes into view, IF they play muted with captions until the visitor turns sound on, carry visible
pause, sound and captions controls, stop when their slide is left, and wait for a click under
reduced motion. Nothing else changes, and every page that complies under v2.3.0 still does.

## Non-Goals

- A download of the deck as a PDF.
- A presenter view, speaker notes or timer. The 008 deck covers live presenting.
- Passphrases per person, accounts or sign-in.
- An admin page for the numbers. The analytics dashboard, or asking Claude, covers this.
- Moving the 008 deck behind a passphrase.
- Editing decks on the site. Decks are edited in Claude and republished.
- Translations of decks.
- Making caption files on the site. They're made with the narration, outside this repository.
- Seeking within a film, or a volume control. The films are about a minute long.
