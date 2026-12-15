# Contract: redirects

Set at Cloudflare, which holds DNS for the three old domains. Every rule is permanent (308). The
table below is the source of truth, kept in `redirects/map.mjs`. The rules at Cloudflare are
entered from files generated from it.

## The table

Hosts: `hypoth.ai`, `www.hypoth.ai`. Known addresses:

| From | To |
|------|----|
| `/` | `https://jasongrant.me/work/hypoth` |
| `/about` | `https://jasongrant.me/work/hypoth` |
| `/contact` | `https://jasongrant.me/` |
| `/olllo` | `https://jasongrant.me/work/hypoth/olllo` |
| `/olllo/<one of the six slugs>` | `https://jasongrant.me/work/hypoth/olllo/<slug>` |
| `/olllo/rss.xml` | `https://jasongrant.me/work/hypoth/olllo` |
| `/wren` | `https://jasongrant.me/work/hypoth/wren` |
| `/llms.txt`, `/llms-full.txt` | `https://jasongrant.me/work/hypoth` |
| `/sitemap-index.xml`, `/sitemap-0.xml` | `https://jasongrant.me/sitemap.xml` |
| `/robots.txt` | `https://jasongrant.me/robots.txt` |

Any other path on hypoth.ai never existed. It goes to `https://jasongrant.me/work/hypoth/<path>`,
where the site answers 404.

Hosts: `wrenpod.com`, `www.wrenpod.com`. Every path goes to
`https://jasongrant.me/work/hypoth/wren`. Known addresses, for the check: `/`, `/privacy`,
`/terms`, `/support`, `/delete-account`, `/unsubscribe`, `/pricing`, `/docs` and one page under
`/docs/`.

Hosts: `getolllo.com`, `www.getolllo.com`. Every path goes to
`https://jasongrant.me/work/hypoth/olllo`. Known address, for the check: `/`.

## Rules

- **One step for known addresses.** Each answers with a single 308 to its target, on both host
  forms, over `http` and `https`, and with or without a trailing slash.
- **Unknown paths** on hypoth.ai are redirected to the same path under `/work/hypoth`. The
  number of steps is not promised for them.
- **Targets.** English addresses on the canonical host, with no trailing slash, so the site does
  not add a hop of its own.
- **Query strings** pass through unchanged.
- **Web only.** Redirect rules act on the proxied web records for the apex and `www`. Mail
  records for hypoth.ai and wrenpod.com are DNS-only and are not touched.
- **Lifetime.** At least twelve months. All three domains stay registered, and stay on
  Cloudflare, for as long as the redirects are wanted.

## How it is set at Cloudflare

Within the Free plan's limits (10 single redirect rules per zone; 5 bulk lists and 10,000 URL
redirects per account).

| Zone | Mechanism | What |
|------|-----------|------|
| wrenpod.com | One single redirect rule, wildcard | Any address on the apex or `www` to the Wren page |
| getolllo.com | One single redirect rule, wildcard | Any address on the apex or `www` to the Olllo page |
| hypoth.ai | One single redirect rule for the root | `/` to the studio page |
| hypoth.ai | One bulk redirect list, enabled by one bulk rule | Every other known address, each listed with and without a trailing slash, with subdomains included. One last entry sends unknown paths to the same path under `/work/hypoth` |

That is three single redirect rules and one bulk rule. Single redirect rules run before bulk
redirects, which is why the root has its own rule and the unknown-path entry sits in the list.

The web records for each apex and `www` must be proxied for a rule to apply.

Entering rules at Cloudflare is Jason's action.

## The fallback

Cloudflare's documentation does not say whether a listed address also matches its
trailing-slash form, or which wins when an exact entry and a subpath entry both match. The live
check decides. If any known hypoth.ai address fails it, in either slash form, the bulk list is
dropped for that zone and replaced by these ten single redirect rules, in this order:

1. `/` to the studio page.
2. `/olllo/rss.xml` to the Olllo page.
3. `/olllo` to the Olllo page.
4. `/olllo/` to the Olllo page.
5. `/olllo/<anything>/` to that study, without the trailing slash.
6. `/olllo/<anything>` to that study.
7. `/about`, with anything after it, to the studio page.
8. `/contact`, with anything after it, to the home page.
9. `/wren`, with anything after it, to the Wren page.
10. Anything else to the same path under `/work/hypoth`.

Under the fallback the machine-readable files (`/llms.txt`, the sitemaps, `/robots.txt`) are
caught by rule 10 and end at the site's 404. That is accepted. The check's expectations for
those five addresses are relaxed when the fallback is in use, and `redirects/build.mjs` can
generate either form.

## Generated files

`node redirects/build.mjs` writes, from `redirects/map.mjs`:

- `redirects/cloudflare-bulk.csv`: the bulk list, ready to import.
- `redirects/cloudflare-rules.md`: the single redirect rules to enter by hand, with their
  patterns and targets, in both the normal and the fallback form.

Both are committed, so a change to the table shows as a diff.

## The check

`scripts/check-redirects.mjs` is run by hand. It is not part of CI.

It requests every known address on both host forms, over `https` and once over `http`, with and
without a trailing slash, and once with a query string, without following redirects. It fails on
anything other than one 308 whose `Location` is the expected target with the query string kept,
and it confirms the target answers 200. It also requests one path that never existed and reports
where it ends. It takes a `--domain` argument, so one domain can be checked alone.

Run it before a switch (it is expected to fail for that domain, because its old site is still
up), after the switch, and again after any change to the rules.

## Order of switching

1. wrenpod.com and getolllo.com, as soon as the Wren and Olllo pages are released. wrenpod.com's
   forms mislead visitors today, and getolllo.com answers 404, so neither has anything to lose
   (Jason's decision, 2026-12-13).
2. hypoth.ai, only after step 1, and only once the moved pages are found in
   search: a search limited to this site's `/work/hypoth` section returns the studio page, the
   Olllo page and at least four of the six studies. If that has not happened thirty days after
   part A is released, they switch anyway.

hypoth.ai stays up until step 2. Step 2 needs step 1 because `hypoth.ai/wren` redirects to the
Wren page, which has to exist.

Thirty days after hypoth.ai switches, the moved studies are checked in search again and the old
addresses confirmed gone (spec SC-010).
