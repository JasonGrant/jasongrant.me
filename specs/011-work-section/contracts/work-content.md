# Contract: work content

> **Superseded in part by feature 013 (2026-12-17).** The `/work` index is gone: `/work` redirects to
> Experience, employer studies live at `/work/<company>/<slug>` under company pages, and Experience
> carries each role's top studies. For anything about `/work` itself, company pages or study
> addresses, see [013's contracts](../../013-information-architecture/contracts/).

## The index (`/work`)

- Groups in this order: Hi Marley, Klaviyo, Hypoth, then any other. Newest first within a group.
- Depth 1: title, company or studio, period, one-sentence result.
- Depth 2 adds why it mattered. Depth 3 adds Jason's part.
- Only `released` entries appear. A group with none is not shown.
- Hypoth's group shows the studio, then Olllo and Wren indented under it, and under each
  product every released study, by title, with its result at depth 2. Every released entry is
  one click from the index.

## Study top (briefs, Wren studies, and full studies)

In this order, before any other content:

1. Title.
2. Result: what changed, with a number and a date. If nothing was measured, it says so.
3. Why it mattered: one sentence.
4. My part: one or two sentences. "One of three" or similar where true.
5. Company and period.

No count of commits, pull requests or lines of code appears anywhere.

## Brief

500 to 800 words after the top. Sections: the problem, what was decided (with the options
turned down), the proof (one figure or one demonstration), the result with its source, one next
step.

## Moved study

- The title and thesis from the original head the page. The body follows as published.
- A line under the title: "First published on hypoth.ai," followed by the entry's original
  date (15 April 2026 for all six).
- No author block. Links between studies and to the Olllo page use the new addresses.
- Only corrections listed in the packet (section F) and approved by Jason change the text.
- Takes no part in the depth dial.

## Figure

- A single-hairline plate with a fixed light ground, in all three themes.
- Explicit width and height. Lazy below the first screen.
- `alt`: one sentence. Under the figure, a "Figure description" disclosure with the full text.
  Both are translated. The image is not.
- The figure links to its full-size file.
- Where an image contains English text and the page is in another language, the screens note
  shows once near the top of the page.

## Table and code

- A table is a `table` with header cells and a caption. On a narrow screen it scrolls inside
  its own wrapper, which is focusable and labelled. The page never scrolls sideways.
- Code is a `pre` with no syntax coloring. It scrolls inside its own labelled, focusable
  wrapper.

## Video

- A native player with controls. Nothing loads until the visitor presses play.
- A poster image with explicit size. A captions track. A transcript in a disclosure.
- No autoplay, no third-party host.

## Gallery (campaign slides, screenshots)

- A grid of still images inside one figure, each with `alt`. Shown at depth 3 on product pages.
- Each image links to its full-size file. No carousel, no motion.

## Recreated screens in a released employer study

- No logo and no product mark of the company. The company's name may appear in the prose.
- A visible label where the recreation appears: "Recreated for this study."
- Every value is invented.

## What the build may not contain

`check-longform.mjs` enforces these on the built HTML. The body of a moved study is exempt from
the phrase rules: its text is governed by spec FR-010 instead.

**Phrases**, matched without regard to case, on the studio and product pages and in the home and
Experience entries for Hypoth, Olllo and Wren:

- "join the waitlist", "get early access", "sign up", "coming soon"
- "is in beta", "now in beta", "in private beta", "is live"
- a currency amount (a currency sign followed by a digit)

**Structure**, on every page under `/work/hypoth`, inside `main`:

- no `form` element and no input that submits
- no request to, and no link to, hypoth.ai, wrenpod.com, getolllo.com or olllo.ai. The words
  "First published on hypoth.ai" are text, not a link

**Everywhere on the site**:

- no address on hypoth.ai or wrenpod.com
- outside moved studies: no count of commits, pull requests or lines of code, and no
  accessibility conformance claim about an employer's product, in either direction
- no `[JASON:`, `[FIGURE:` or `[you]` placeholder
