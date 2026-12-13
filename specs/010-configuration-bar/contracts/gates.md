# Contract: Gates

## Live checks (in the browser)

Run on demand from "Run the gates". Each check shows a pending ring, then a spinner, then a pass
or fail mark with its value. Steps are paced 380 to 640ms so a person can follow; the measures
themselves are instant.

| Check | Pass rule | Value shown |
|-------|-----------|-------------|
| Layout shift since load | 0.000, page content only | e.g. `0.000` |
| Lowest text contrast | 4.5:1 or more | e.g. `5.0:1` |
| Smallest text | 13px or more | e.g. `13 px` |
| Headings in order | One `h1`, no skipped levels | Yes or No |
| Links with names | Every link | `9 of 9` |
| Language declared | Matches the page | `ko` |

Status line: "Live results. Run them to watch each check." before a run; "Checking 3 of 6"
during; "6 of 6 passed in 2.8 s" after, formatted in the page's locale.

## Release gates

A footer under the six checks (two columns of three, one column on a phone; the run button is at
the top right). It says what CI enforces: Lighthouse 95 or higher, 90 for performance on case
studies, and no axe violations. Layout shift is not a CI gate, so it is not claimed. Beside it: how
the latest run on `main` went, its date and a link. No run, no second sentence.

The checks leave out the bar, the bottom bar, recreated product screens (`.replicaFrame`) and, for
layout shift, the chat input (`[data-chat]`).
