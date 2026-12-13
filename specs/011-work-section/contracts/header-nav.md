# Contract: header and navigation

## Header

Left to right at desktop widths:

```text
jasongrant.me    Work  Experience  Writing                    ⌘K  [Configure]  (portrait)
```

- The wordmark links home and keeps its accessible name.
- The three links sit in a `nav` labelled "Primary". The link for the current section carries
  `aria-current="page"` and a visible mark that does not rely on color alone. `/work` and
  everything under it mark Work.
- Links use the site's 13px metadata size. Each has a hit area of at least 24 by 24 CSS pixels,
  and 44 on touch screens.
- Below 720px the links wrap to a second row under the wordmark. Nothing is hidden behind a
  menu.
- The shortcut hint shows only where a hardware keyboard is likely. The portrait still opens
  the command palette everywhere.
- Nothing in the header animates on load or scroll.

## Configure

- It is a button in the header's row. It is never positioned over the page.
- Shown: below 1100px always, and from 1100px when the visitor has hidden the bar.
- Hidden: from 1100px while the bar is docked.
- Its presence is decided by the same pre-paint attribute as today, so the header does not
  shift when the page loads.
- Opening and closing the bar returns focus to the button, as today.
- `aria-expanded` and `aria-controls` are unchanged.

## No overlap

At widths of 320, 375, 414, 768, 1024, 1099, 1100, 1440 and 2560 CSS pixels, in all seven
languages and all three themes, with the bar shown and hidden: no two header controls' boxes intersect, and no
control is clipped. `scripts/check-header.mjs` asserts this.

## Section rail

Every new page passes its sections to the rail: level 2 headings for long-form pages, named
sections for the index, studio and product pages. The rail's existing width rules apply.

## Command palette

- Navigate: Home, Work, Experience, Writing, Colophon, then Hypoth, Olllo and Wren as pages on
  this site (each only when released). Studies are not in the palette. They are reached through
  the index.
- The external entries for hypoth.ai, wrenpod.com and the Olllo page on hypoth.ai are removed.

## Footer

One line before the links: who should write and why, followed by the address on jasongrant.me.
No other address appears anywhere on the site.

## Home and Experience

- A role's entry links to its released studies.
- The Hypoth entry links to `/work/hypoth`, `/work/hypoth/olllo` and `/work/hypoth/wren`.
