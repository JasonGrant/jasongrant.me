# Contract: Bottom bar

## Structure

- Fixed to the bottom of the viewport, from the left edge to the bar's edge when docked.
  `z-index: 18`.
- Its rendered height is published as `--dock-h` on `<html>`, so the Ask Jason input rides
  above it (`ask-jason-toggle.md`). The final height is published once, when a
  change starts; the input's own transition has the same duration and curve.
- Tab row with no background of its own. Only the tab strip gets a solid elevated tone, as wide
  as the tabs, so labels stay readable over the page.
- A 2px accent line runs the full width under the tabs.
- Panel below the line on `--bg-elev`.
- Minimize/Expand floats at the right of the tab row: label plus chevron, chevron only under
  640px.
- Under 768px the bar minimizes when the Ask Jason sheet opens.
- Type: `--fs-meta` (13px) for tab labels, table cells and status lines; `--fs-body` (17px) for
  narration sentences.
- Page content gets bottom padding equal to the bar's height, so nothing is covered at rest.

## Tabs

- Order: activation order. New tabs go to the end and come to the front.
- Label: the row name in the current locale (Language, Accessibility, Inspect, Gates).
- Active tab: accent fill, background-colored text and X, rounded top corners and concave feet
  that meet the accent line. The feet are inline SVG filled with the accent token, not
  gradients. Inactive: no fill, hairline dividers between neighbors, soft tint
  on hover.
- The active shape slides between positions (transform and width, 220ms).
- X hover: a soft ink tint behind the X.

## Keyboard and semantics

- `role="tablist"` on the strip; each tab a `role="tab"` button with `aria-selected` and
  `aria-controls`; panels `role="tabpanel"`.
- Left and Right move between tabs and select them. Delete closes the focused tab.
- Each X is its own button labelled "Close {name}".
- After a close, focus moves to the new front tab, or to the row's switch if no tabs remain, or
  to Configure if the bar is hidden.

## Panels

| Tab | Content |
|-----|---------|
| Language | Segmented control (English first, then the six others), then one table: locales as rows, formats as columns (number, percent, plural, date, range, list, compact number, currency). The page's locale row is in the accent colour and `aria-current`. Column widths are fixed, so only the words change between languages. |
| Accessibility | Segmented control (color vision, 200% zoom, more contrast, keyboard, screen reader), "Simulation" label and mode name, one narration sentence, one "What I did" line, mode tools (color-vision subtype; Previous and Next; screen-reader caption, Next heading, Next link, Speak aloud). No Stop button. |
| Inspect | Empty state until a component is selected, then file, props, size, type, color and spacing. The grid is a switch at the top right whose text says "Grid shown" or "Grid hidden". The label column keeps its width whatever is selected. |
| Gates | Left: "Checks on this page", Run the gates, progress bar and status, six checks with threshold and value. Right: release gates with thresholds and the latest CI run. |

## Height

The panel eases between heights (320ms) on tab change, minimize and expand, and continues from
its current height if interrupted. The whole bar slides up when the first tab opens and down
when the last one closes (320ms). All use `cubic-bezier(.32, .72, 0, 1)`. Instant under reduced
motion. Nothing plays after a language change.
