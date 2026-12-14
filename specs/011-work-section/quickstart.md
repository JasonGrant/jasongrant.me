# Quickstart: Work section (011)

Base commands (dev server, build, type check, Biome, axe, Lighthouse) are as in
`specs/010-configuration-bar/quickstart.md`. One correction to that file: the translate script's
flag is `--locale`, not `--only`.

Two rules from earlier features still apply: never run `next build` while `next dev --turbopack`
is running, and verify against a production build, in the light theme as well as dark.

## Run locally

```bash
npm run dev
```

Pages to open: `/work`, `/work/hypoth`, `/work/hypoth/olllo`, one study, and the same in `/de`
and `/ko`. A `draft` entry returns 404 by design. To see one while building it, set its state to
`unlisted` locally and do not commit that change.

## Import a long-form study

```bash
node scripts/import-longform.mjs content-source/olllo/the-honest-post-mortem.md \
  --id olllo/the-honest-post-mortem
```

An employer brief has its slug alone as its id. Copy only the approved text into
`content-source/<company>/`, with `result`, `why` and `part` in its front matter:

```bash
node scripts/import-longform.mjs content-source/klaviyo/people-systems.md --id people-systems
```

`[DEMO: name]` on its own line places a demonstration from
`src/components/work/demos/registry.ts`. `--all` imports every study and brief again.

It writes the structure module under `src/content/work/hypoth/olllo/`, the English text module
`src/i18n/messages/en/work-olllo-<slug>.ts`, and converted images under `public/work/hypoth/olllo/<slug>/`. It
prints every place it flattened nested inline formatting and every image it could not size.
Review the short `alt` it proposes for each figure: the first sentence of the original is a
starting point, not the answer.

Then check it:

```bash
node scripts/check-longform.mjs
```

A Wren study is imported the same way from its approved draft, once Jason has filled its
placeholders. A draft with a placeholder left in it fails the import.

## Regenerate translations after changing English copy

```bash
node scripts/translate.mjs --locale fr     # then de, es, pt, it, ko
node scripts/translate.mjs --audit         # lists strings still identical to English
node scripts/build-ko-fonts.mjs            # after any change to Korean text
```

The script needs `ANTHROPIC_API_KEY` and `TRANSLATE_MODEL`, and it is metered: the six studies
are about 17,500 words in each of six languages. Ask before running it. Each new file in `en/`
has to be added to every locale's `index.ts` by hand.

## Redirects

```bash
node redirects/build.mjs                              # table to the Cloudflare list and rules
node scripts/check-redirects.mjs --domain wrenpod.com # live hosts, one domain
node scripts/check-redirects.mjs                      # live hosts, all three
```

The rules are set at Cloudflare from the two generated files. Entering them is Jason's action.
The check is run by hand and is not part of CI. It makes real requests and follows no redirect.

## Verification before merge (part A)

1. `npx tsc --noEmit` is clean and Biome reports no errors.
2. `node scripts/check-work-registry.mjs` passes: every released entry is in the index and the
   sitemap, the index, studio and product pages are in the palette, and nothing links to a
   `draft` or `unlisted` entry.
3. `node scripts/check-longform.mjs` passes: the six studies match their sources except the
   differences spec FR-010 allows, and the build contains nothing that
   contracts/work-content.md bars.
4. `node redirects/build.mjs` leaves no diff: the generated Cloudflare files match the table.
5. `node scripts/check-header.mjs` passes at all nine widths, in all seven languages and three
   themes.
6. axe reports zero violations on every page in the gate list, in three themes, with the bar
   open and with each bottom-bar tab open.
7. Lighthouse meets the bands in contracts/gates.md on mobile and desktop, in English, and CLS is 0.
8. The six existing pages score within one point of `baseline.md`.
9. The bundle check still passes for the `off` and `private` builds.
10. Keyboard: header links, Configure, the trail, a table's scroll wrapper, a figure
    description, the video's controls. Focus returns to Configure when the bar closes.
11. VoiceOver: the header's two navigation landmarks are named, the current section is
    announced, a table reads with its headers, a figure reads its short alternative and offers
    the description.
12. Visual check in dark, light and high contrast: figures on their plates, the header at 375px
    and 1440px, the index at each depth.
13. One page read in German and one in Korean: the translation note, the screens note, no
    clipped header label.
14. No page says a product is live, in beta or open to sign-ups. No page shows an address other
    than the one on jasongrant.me.
15. The constitution is at v2.1.0.

## Releasing a study (parts B, C, D)

One pull request per study.

1. Name the packet items the study relies on in the PR description. Each is approved.
2. Every figure in the study traces to the record's public wording. In the record, the entry's
   text is free of names, customer identities and internal counts before it is marked public,
   and any newly approved fact has public wording.
3. For an employer study: no logo or product mark in a recreation, the recreation label is
   shown, and any real artifact has been looked at again.
4. Search the site and the record's public export for any packet item Jason declined. None may
   appear.
5. Set the entry's state to `released`. Add its result sentence in all seven languages and
   translate the study.
6. Run the checks above for that page.
7. Give the first screen to five people outside design for thirty seconds. At least four can
   say what changed, why it mattered and what Jason did (SC-003). If fewer than five people are
   available, note how many read it.
8. In the chat service: give the study's page as the source URL for its record entry, and
   rebuild the chat.

## Switching a domain

Order: wrenpod.com and getolllo.com at launch, then hypoth.ai. The second step waits for
the first, and for the moved pages to be found in search (contracts/redirects.md), or for thirty
days after part A is released, whichever comes first.

1. The target pages are released and return 200.
2. `check-redirects.mjs --domain <domain>` fails, as expected, because the old site is still up.
3. Jason confirms the apex and `www` records are proxied, then enters the rules from
   `redirects/cloudflare-rules.md` and, for hypoth.ai, imports `redirects/cloudflare-bulk.csv`
   and enables the bulk rule.
4. `check-redirects.mjs --domain <domain>` passes: one 308 to the right page for every known
   address, on both host forms, with and without a trailing slash, with the query string kept.
5. If any known hypoth.ai address fails, switch that zone to the ten fallback rules in
   contracts/redirects.md and run the check again.
6. Send a test message to an address on the domain to confirm mail still arrives.
7. Thirty days after hypoth.ai switches, check that the moved studies appear in search under
   their new addresses and the old ones are gone (SC-010).

## Matrix size

Built pages exist in all seven languages. The gates sample long-form studies outside English
(contracts/gates.md).

| | Today | After part A | After parts B to D |
|---|---|---|---|
| Pages per language | 6 | 15, or 16 with Wren's page | up to 27 |
| URLs across seven languages | 42 | 105, or 112 | up to 189 |
| Gated URLs per job, English | 6 | 15, or 16 | up to 27 |
| Gated URLs per job, each other language | 6 | 10, or 11 | up to 18 |
