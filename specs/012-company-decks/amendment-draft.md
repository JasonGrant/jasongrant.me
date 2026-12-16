# Constitution amendment draft: v2.1.0 → v2.2.0 (feature 012)

**Bump**: MINOR.
- It adds one named exception to Principle V, widens two existing exceptions (Principles II and
  IV), and adds notes to Stack & Delivery and to the gates.
- No rule is removed or inverted, and every page that complies under v2.1.0 still does.

**Status**: approved by Jason on 2026-12-15 and applied to `.specify/memory/constitution.md` (T001).

---

## Principle II: Performance Budget

Replace the heading and first sentence of *Named exception — Unlisted presentation deck* with:

> Named exception — Presentation decks (`/deck/[secret]`, and company decks under
> `/deck/<company>/<role>/…`, see the Principle V exceptions): slide pages are a desktop-first
> presentation surface …

The rest is unchanged, with this sentence added at the end:

> Company-deck slide pages are measured against the fictional `example` company, because real
> decks are not in the repository. A company door (`/deck/<company>`) is not a slide page: it
> holds the 95+ band on both profiles for Performance, Accessibility and Best Practices, with SEO
> `off`, because it is `noindex` by design.

## Principle IV: Design-Engineer Craft

In *Named exception — Presentation stage*, widen (e) to:

> (e) The exception applies only under `/deck/[secret]` and to company-deck slide pages.

Add:

> (f) Company decks may add a single thin bar under the stage, holding the link home, the slide
> count with previous and next, and full screen. On narrow portrait screens they may stack slides
> full width in place of the stage, under a one-line banner. Slides are authored outside this
> repository in the same visual system, and are rendered as authored, inside the stage. The
> sitewide bans still hold on the door and the bar.

## Principle V: Content Discipline

In the paragraph after the content structure, add after the unlisted-deck sentence:

> Company decks under `/deck/<company>` are permitted solely under their named exception.

Add a new named exception after *Unlisted presentation deck*:

> **Named exception — Company decks (`/deck/<company>`)**: Presentation decks written for a
> specific job application MAY ship, for any number of companies and roles, under
> `/deck/<company>/<role>/<slide>`, behind a door at `/deck/<company>`, IF AND ONLY IF all of
> the following hold:
>
> - *Passphrase door*: a deck's slides, titles and media are served only to a browser holding an
>   unlock for that deck, granted by its passphrase, which is checked on the server against
>   that company's decks only. The passphrase is printed on the CV it accompanies, so it is a
>   gate, not a secret, and a deck MUST contain nothing that would harm the owner if it leaked.
> - *Unlisted, and never named*: the same rules as the unlisted presentation deck. No sitemap
>   entry, `noindex, nofollow`, no social card, linked from no navigation surface, and absent
>   from `robots.txt`.
> - *Content outside this repository*: deck content, company names, roles, taglines,
>   passphrases and their hashes are kept in private storage and the owner's private records,
>   never in this repository. The repository holds the viewer and one fictional company used
>   for the gates. An automated check fails the build if publish-format content or a storage
>   credential is committed.
> - *Same content rules, by reference*: every content rule for an unlisted study applies to
>   every slide. That includes no customer or colleague identities, recreated product UI with
>   fictional data, and the owner's own cleared artifacts.
> - *Retirement*: a deck is live or retired. A retired deck's addresses explain that it has been
>   retired, link home, and serve none of its content.
> - *Fully gated*: door and slide pages are shipped pages for the Workflow & Quality Gates,
>   measured as Principle II describes, on the fictional company.
>
> Company decks are English only and are not localized.

## Stack & Delivery Constraints

Under **Content**, add:

> Company decks are the one kind of content kept outside the repository: they are published to
> a private Vercel Blob store and rendered on request.

Under **Hosting**, add:

> Vercel Analytics custom events (sent from the browser and from the server) are the approved
> way to measure company decks. The project runs on a plan that records them.

## Workflow & Quality Gates

Add after the deck paragraph:

> For company decks, gates 3 to 5 and 7 run against the fictional `example` company, unlocked
> through its door. Gate 4 runs the desktop profile for slides and both profiles for the door.
> The leak check (Principle V) runs on every build.

---

**Sync Impact Report (to prepend when applied):**
- **Version change:** 2.1.0 → 2.2.0.
- **Modified principles:** II, IV and V.
- **Modified sections:** Stack & Delivery, and Workflow & Quality Gates.
- **Templates and files to update:**
  - `quality.yml`
  - `lighthouserc` files via `gate-urls.mjs`
  - `scripts/axe-check.mjs`
  - specs/012
  - the CLAUDE.md SPECKIT block
