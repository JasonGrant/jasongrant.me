# Contract: Configuration bar

## Layout

- Width 296px. Docked from 1100px: the page column shifts left by the bar's width, and the
  bottom bar and floating controls stop at the bar's edge.
- Below 1100px: hidden until the floating Configure button opens it as an overlay. Escape or
  Hide closes it and focus returns to Configure.
- Surface: `--bg-elev`, one hairline left border. No shadow. `z-index: 18`, below the Ask Jason
  input and panel (see `ask-jason-toggle.md`).
- The docked width is reserved in CSS before first paint through `--bar-w` (research R13).
- Header: title "Configure" in the display face, a Hide button, one line of intro copy.

## Rows (in order)

| Row | Control | Second line | Info popover evidence |
|-----|---------|-------------|-----------------------|
| Depth | Radio group as a vertical dial: Skim, Read (default), Everything, each with one line saying why to pick it | Word count and reading time | Internationalization study (unlisted: named, not linked) |
| Theme | Radio group with swatches: Dark, Light, High contrast | none | Hypoth design system study (link, moves) |
| Language | Switch | Language name, or Off | Internationalization study (unlisted: named, not linked) |
| Accessibility | Switch | Active simulation, or Off | Contrast Checker case study (link) |
| Inspect | Switch | On or Off | App Shell study (unlisted: named, not linked) |
| Gates | Switch | "6 of 6 pass", or Off | Colophon (link), Hypoth architecture study (link, moves) |
| Ask Jason | Switch | On or Off | Hypoth AI product craft study (link, moves) |

The Ask Jason row renders only when the widget is available to the visitor (FR-030,
`ask-jason-toggle.md`). Otherwise there are six rows.

Unlisted studies are named with an "unlisted" badge and no link, because Principle V does not
allow navigation to link them (research R14). "Moves" entries link to hypoth.ai while it is
live. The Contrast Checker URL must be confirmed as public before it ships. Ascent is named in the text
but not linked: its site stopped being public (December 2026).

## Semantics

- Each switch is a `button` with `role="switch"`, `aria-checked`, and `aria-labelledby` the row
  name. The second line is not part of the name.
- The dial is a native radio group. The thumb and fill are decorative.
- Theme is a native radio group labelled by the Theme heading.
- Each info button is labelled "Where I used this: {row}" and opens a popover (`popover`
  attribute) whose close button sits exactly over the info button. The card shifts only by
  what it takes to stay 8px inside the window. Opening moves focus to the
  close button; closing returns it to the info button. Escape closes.
- Status badges read public, unlisted today, or moves here with hypoth.ai. Only public and
  moving entries are links.

## Motion

- Dial: the line fills and the node grows in 200ms, the second stretch 100ms after the first.
- Depth: 400ms in all, either way (`depthMotion.ts`). The layout changes once, then what stays
  glides from its old place to its new one with transforms. Text that joins fades in over the last
  220ms; text that leaves fades in the first 120ms, then the page closes over 280ms. Nothing
  animates height. On a scrolled page, what is at the top of the window stays there. A new choice
  mid-motion carries on from where things are.
- Theme colors: 180ms.
- All of it instant under `prefers-reduced-motion: reduce`.

## Type

Existing sizes only (clarified 2026-12-11). Row names `--fs-body` (17px) in the body face;
second lines, intro copy, badges and popover text `--fs-meta` (13px), mono for values. The
296px width is checked against German and Portuguese labels at 17px; names wrap, values
truncate (spec edge case "Copy length").
