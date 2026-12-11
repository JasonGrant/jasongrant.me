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

| Gate | Pass rule |
|------|-----------|
| Lighthouse | 95 or higher in every category (studies per their exception) |
| axe | Zero violations |
| Layout shift | Zero, on every page |

Status comes from `GET https://api.github.com/repos/jasongrant/jasongrant.me/actions/workflows/quality.yml/runs?branch=main&status=completed&per_page=1`
and that run's jobs endpoint. Shown: overall conclusion, date in the page's locale, a link to the
run. Cached per session. On any error the thresholds show with "Latest run unavailable".

Note under the list: these run on every pull request and block the merge if one misses.

The request is made only after the visitor opens the Gates tab, never on page load. One line
in the panel says the status is read from GitHub (research R9).
