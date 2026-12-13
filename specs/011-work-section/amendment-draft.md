# Draft: Constitution amendment v1.6.0 to v2.0.0 (MAJOR)

Not yet applied. Task T001 applies it to `.specify/memory/constitution.md` with a Sync Impact
Report prepended, before anything in part A merges. Once applied, the constitution is the source
of truth and this file is the record of the draft.

**Bump**: MAJOR. Principle V's "three pages only" and "No portfolio pages" are inverted: `/work`
becomes a public, linked section. "Founder work is linked directly" becomes "hosted here". The
sibling-coherence rule is removed. The rule that a study be re-made under a fictional brand
before listing is replaced. By the constitution's own policy, removing or inverting a rule is
MAJOR. Pages that complied under 1.6.0 still comply. One new obligation is added: addresses on
the retired domains must redirect.

The gate-sampling clause for long-form studies was confirmed by Jason on 2026-12-13 (plan
decision D3).

## Principle V, title

Replace "### V. Content Discipline & Network Coherence" with:

> ### V. Content Discipline

## Principle V, opening paragraph

Replace the first three sentences (from "Content structure MUST follow the rebuild plan" to
"are permitted solely under the named exceptions below.") with:

> Content structure: four listed pages, Home (`/`), Work (`/work`), Experience (`/experience`)
> and Writing (`/writing`), plus an optional `/colophon`. No `/about`, no `/contact`. `/work` is
> a public section: an index, and under it case studies and the record of founder work, all
> governed by the Work section rules below. The unlisted presentation deck under
> `/deck/[secret]` is permitted solely under its named exception.

In the same paragraph, replace "Each carries `lang`, `hreflang` alternates and, when machine
translated, a visible note linking to the English original." with:

> Each carries `lang` and, when machine translated, a visible note linking to the English
> original. Each indexable page also carries `hreflang` alternates.

The other sentences on localized variants are unchanged.

## Principle V, required rules

Replace the first bullet with:

> - Operator work (Hi Marley, Klaviyo, Vertex) is described with quantified outcomes;
>   proprietary screens MUST NOT be published. Founder work (Hypoth, Olllo, Wren) is hosted
>   under `/work/hypoth`, in the past tense, with the dates each product ran. Real screens,
>   video and marketing images of Jason's own products MAY be shown, and MUST NOT show another
>   person's name, address, saved content or other personal data.

Remove the bullet that begins "Visual language MUST stay coherent with sibling properties". The
sibling properties closed in December 2026 and their addresses redirect here.

Add:

> - In new copy, counts of commits, pull requests or lines of code MUST NOT be presented as
>   evidence of a result. A study with no measured outcome says so.

## Principle V, the Work section (replaces "Unlisted interactive case studies")

Replace the whole named exception "Unlisted interactive case studies (`/work/[slug]`)" with:

> **Work section (`/work`)**: pages under `/work` MAY nest up to three levels. Each entry is in
> one of three states:
>
> - *Draft*: not built. Its address returns 404. Anything whose copy the content owner has not
>   approved stays here.
> - *Unlisted*: built, excluded from the sitemap, `noindex`, and linked from no navigation
>   surface. Reach is by direct URL. Site chrome that appears on every page counts as
>   navigation: it MAY name an unlisted study and MUST NOT link to it.
> - *Released*: built, indexable, in the sitemap and linked. Releasing an entry is a per-entry
>   content decision recorded in the PR that makes the change, and rests on claims the content
>   owner has approved. The approval record is kept outside this public repository.
>
> All of the following hold in every state that is built:
>
> - *Fully gated*: every page is a shipped page for the Workflow & Quality Gates.
> - *Recreated content for operator work*: product UI is a purpose-built recreation, never a
>   proprietary screenshot, and every value in it is fictional. An unlisted study MAY carry the
>   operator's real branding. A released study's recreations carry no logo or product mark of
>   the operator and are labelled as recreations where they appear; the operator MAY be named in
>   the prose.
> - *Real artifacts*: the content owner MAY include a real artifact of their own work when they
>   have cleared it for release and it carries no third-party personal data or customer PII. It
>   is reviewed again before the study is released.
> - *No customer or colleague identities*: no customer data, no colleague's name, and no
>   customer's name unless the operator names that customer publicly.

## Principle V, references to the replaced exception

The exception above is cited by name in four places. Replace each:

- In "Scripted demonstrations": "(see the Principle V exception)" becomes "(see the Principle V
  Work section rules)".
- In "Replica craft": "(see the Principle V unlisted-case-studies exception)" becomes "(see the
  Principle V Work section rules)".
- In the deck exception, "Same content rules, by reference": "every content rule of the
  unlisted-case-studies exception above applies to the deck unchanged" becomes "every content
  rule the Work section sets for an unlisted study applies to the deck unchanged".
- In the deck exception, "Fully gated": "The *Deliberate publicizing* step does not apply"
  becomes "The Work section's release step does not apply".

## Principle V, note on Ask Jason

Replace "does not change the three-page IA" with "does not change the listed pages".

Replace "It speaks as Jason only from his public writing" with:

> It speaks as Jason only from his public writing and the public record of his work

## Principle V, rationale

Replace the Rationale paragraph with:

> Rationale: The information architecture and content rules are load-bearing for the
> positioning. An `/about` or a `/contact` dilutes the spike and signals a generic personal
> site. The Work section is admitted because proof one click from home is the positioning:
> every entry opens with its result, and nothing unapproved is reachable.

## Principle II, the `/work/[slug]` exception

Replace the whole paragraph that begins "Named exception — Interactive case-study routes" with:

> Named exception — Full interactive studies: study pages that recreate full third-party
> product UIs carry far more markup and CSS than the listed pages. On these pages the
> **Performance** target is **90 or higher**; Accessibility and Best Practices stay 95+, and
> CLS MUST remain 0. On any page under `/work`, of any kind, SEO is asserted at 95+ while the
> page is released and is `off` while it is unlisted, because an unlisted page is `noindex` by
> design. Every other route holds the full 95+ bar on all four categories.

## Principle IV, scopes of the study exceptions

In the headings and text of "Scripted demonstrations", "Replica craft" and "Breakout
demonstrations", every scope that names `/work/[slug]` becomes "study and product pages under
`/work`". Reworded where they occur:

- "on `/work/[slug]` routes" becomes "on study and product pages under `/work`".
- "on a `/work/[slug]` route ONLY" becomes "on a study or product page under `/work` ONLY".
- "(`.replicaFrame` on `/work/[slug]`)" becomes "(`.replicaFrame` on study and product pages
  under `/work`)".
- "(`/work/[slug]`)" in the Breakout heading becomes "(study and product pages under `/work`)".

No condition changes. Product pages are included so the Wren page can carry a working preview
of the app inside a replica frame.

## Principle IV, new named exception: figures, tables and galleries on `/work`

Add after "Breakout demonstrations":

> **Named exception — Figures, tables and galleries (`/work`)**: on pages under `/work`,
>
> - (a) a figure MAY sit on a plate with a fixed light ground and a single hairline border, in
>   every color mode, so a chart drawn for a light page stays legible. No shadow.
> - (b) a set of still images MAY be laid out as a grid inside one figure. Nothing in it moves.
> - (c) a table or a code sample wider than the measure scrolls inside its own labelled,
>   focusable wrapper. The page never scrolls sideways, and prose keeps the measure.
> - (d) a self-hosted video MAY ship with visible controls, a poster, captions and a
>   transcript. It loads nothing until the visitor asks and never plays on its own.

## Principle IV, Configuration bar

In the exception's first sentence, replace "one floating Configure button" with "one Configure
button in the header row". Clause (a) is unchanged: the docked width is still reserved before
first paint.

## Stack & Delivery Constraints

Replace the Content bullet with:

> - **Content**: MDX or typed content modules for on-site authored content. Substack RSS or a
>   manually curated list is acceptable for the Writing page.

Add to the Hosting bullet:

> Permanent redirects from retired domains MAY be served by rules at the DNS provider. The table
> they are built from is kept in this repository.

## Workflow & Quality Gates

Replace the paragraph that begins "External cleanup items listed in Section 7" with:

> Known addresses on retired domains (hypoth.ai, wrenpod.com, getolllo.com) MUST answer with a
> single permanent redirect to their page on this site, confirmed by
> `scripts/check-redirects.mjs` before and after each domain is switched.

The four items that paragraph listed stop being release conditions: the hypoth.ai address and
the founder framing are settled by this feature, and outbound links and the newsletter tagline
are ordinary content checks.

Add directly after the paragraph that begins "Every localized URL of a changed page is a changed
page":

> The URL lists and bands for the gates are generated from the work registry. An entry in the
> draft state is in no list. As an exception to the paragraph above, long-form studies under
> `/work/hypoth`, which share one template and differ only in prose, are gated in full in
> English; in each other locale, gates 3, 4, 5 and 7 run on one such study, named in the gate
> configuration. Every other page is gated in every locale.

## Version line

Replace the last line with:

> **Version**: 2.0.0 | **Ratified**: 2026-05-11 | **Last Amended**: [the date T001 is applied]

## Sync Impact Report (to prepend when committed)

```text
Version change: 1.6.0 → 2.0.0
Rationale: MAJOR. Admits the Work section (feature 011). Principle V's page limit and its ban
  on portfolio pages are inverted: /work is a listed page and a public section. Founder work is
  hosted, not linked. The sibling-coherence rule is removed with the sibling sites. The
  fictional-brand requirement for a listed study is replaced by "no logo or product mark,
  labelled as a recreation". Pages that complied under 1.6.0 still comply; one obligation is
  new (redirects from the retired domains).

Modified principles:
  - II. Performance Budget: the /work/[slug] exception becomes "full interactive studies";
    SEO is asserted on any released /work page and off on any unlisted one.
  - IV. Design-Engineer Craft: study exceptions rescoped to study and product pages under
    /work; new exception for figures, tables, galleries and self-hosted video; Configure is a
    header control.
  - V. Content Discipline (retitled): four listed pages; the Work section and its three
    states; founder work hosted; own-product screens allowed; code-activity counts barred as
    evidence in new copy; hreflang on indexable pages; Ask Jason answers from public writing
    and the public work record; rationale rewritten.
Modified sections:
  - Stack & Delivery Constraints: typed content modules beside MDX; redirects from retired
    domains at the DNS provider.
  - Workflow & Quality Gates: redirect check replaces the external-cleanup paragraph; gate
    lists come from the registry; sampling for long-form studies outside English.

Added sections: None. Removed rules: sibling-property coherence; the external-cleanup release
  conditions.
Templates requiring updates:
  - specs/011-work-section/spec.md and plan.md cite v2.0.0 once applied.
  - CLAUDE.md SPECKIT block points at feature 011 and v2.0.0.
  - lighthouserc.*.json, quality.yml, scripts/axe-check.mjs read the generated lists.

Deferred / TODO: None.
```
