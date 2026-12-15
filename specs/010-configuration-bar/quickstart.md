# Quickstart: Configuration bar and full-site localization

## Run locally

```bash
npm ci
NEXT_PUBLIC_ASK_JASON=on NEXT_PUBLIC_ASK_JASON_API=standin npm run dev
# English: http://localhost:3000/
# Korean:  http://localhost:3000/ko
```

Run once with `NEXT_PUBLIC_ASK_JASON=off` as well: the bar must show six rows.

Do not run `next build` while `next dev --turbopack` is running; they share `.next`.

## Regenerate translations after changing English copy

```bash
node scripts/translate.mjs            # all locales
node scripts/translate.mjs --locale ko  # one locale
npx tsc --noEmit                      # fails on any missing or misspelled key
```

Commit the regenerated `src/i18n/messages/*.ts` files with the English change.

## Verification before merge

There is no feature flag (FR-032). Merging publishes the bar and every translated page.

- **Automated gates** (steps 1 to 6) run in CI on a production build served at
  `localhost:3000`, as today.
- **Manual gates** (steps 7 to 13) run on the Vercel preview of the same commit. The preview is
  built with `NEXT_PUBLIC_ASK_JASON=on` and `NEXT_PUBLIC_ASK_JASON_API=standin`, because the live
  chat API accepts only the production origin.
- Spot-check Lighthouse on the preview for the home page in English and Korean.

1. `npx tsc --noEmit` clean.
2. `npx @biomejs/biome check .` clean.
3. Build with the widget on, start, then `node scripts/axe-check.mjs`. It loops every URL in
   every locale and every theme (dark, light, high contrast), with the bar closed, the bar open
   and each bottom-bar tab open. Zero violations.
4. Lighthouse CI, mobile and desktop, for every URL in every locale. 95+ per category, studies
   per their exception, CLS 0, desktop Largest Contentful Paint under 1.0s on each locale's home
   page, core pages within one point of the run before this feature.
5. `node scripts/check-ask-jason-bundle.mjs off` and `private` on their own builds: no widget
   code, no entry point, no `data-config-ask-row` in first-load HTML.
6. Inspect data check: every `data-file` path exists and every token name shown exists in
   `src/styles/tokens.css`.
7. Manual keyboard pass: reach every row, open and close every tab with Delete, move between
   tabs with arrows, open and close every info popover, close the bar overlay with Escape.
8. VoiceOver smoke test in English and one other locale: switches announce state, tabs announce
   selection, the machine-translation note is read before the page content.
9. Visual check in all three themes, in English, German (longest strings) and Korean, at 390px,
   768px, 1100px, 1280px and 1440px.
10. Ask Jason together with the bar: open each tab and confirm the input sits above the bottom
    bar; minimize and close; open the chat and confirm it covers the bar and that the bar returns
    unchanged; on a phone, confirm the bottom bar minimizes when the sheet opens.
11. Routes: the localized 404 at `/ko/nope`, an unknown prefix at `/xx/experience` (404),
    `/deck/…` unchanged with no bar, and `/work/spike` unchanged.
12. Head tags on one page per locale: `lang`, seven `hreflang` alternates plus `x-default`, a
    self canonical, and `noindex` on the localized studies.
13. With scripting off: every depth is visible and the page is readable.

## Matrix size

6 routes x 7 locales = 42 URLs.

- Lighthouse: 42 URLs x 2 presets x 3 runs. Shard the workflow by locale (7 x 2 jobs).
- axe: 42 URLs x 3 themes x 7 states = 882 scans (the six bar states, and the page at full
  depth). Shard by locale (7 jobs of 126).
