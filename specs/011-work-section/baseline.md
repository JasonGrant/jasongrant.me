# Baseline: Lighthouse scores before feature 011

Captured 2026-12-13 from a production build of the branch before any code change (commit `2c122dd`,
same site code as `main` at `698e37c`), `NEXT_PUBLIC_ASK_JASON=on` with the stand-in API, three runs
per URL, median shown. Core pages stay within one point of these after part A (spec SC-008).

## Mobile

| URL | Performance | Accessibility | Best practices | SEO | CLS | LCP (s) |
|---|---|---|---|---|---|---|
| `/` | 96 | 100 | 100 | 100 | 0.000 | 2.66 |
| `/writing` | 96 | 100 | 100 | 100 | 0.000 | 2.66 |
| `/colophon` | 96 | 100 | 100 | 100 | 0.000 | 2.66 |
| `/experience` | 96 | 100 | 100 | 100 | 0.000 | 2.74 |
| `/work/app-shell` | 92 | 100 | 96 | 69 | 0.000 | 3.40 |
| `/work/internationalization` | 92 | 99 | 100 | 69 | 0.000 | 3.33 |

## Desktop

| URL | Performance | Accessibility | Best practices | SEO | CLS | LCP (s) |
|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.000 | 0.60 |
| `/writing` | 100 | 100 | 100 | 100 | 0.000 | 0.64 |
| `/colophon` | 100 | 100 | 100 | 100 | 0.000 | 0.60 |
| `/experience` | 100 | 100 | 100 | 100 | 0.000 | 0.64 |
| `/work/app-shell` | 100 | 100 | 100 | 69 | 0.000 | 0.73 |
| `/work/internationalization` | 100 | 99 | 100 | 69 | 0.000 | 0.70 |
