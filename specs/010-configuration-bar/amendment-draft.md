# Draft: Constitution amendment v1.5.0 to v1.6.0 (MINOR)

Applied to `.specify/memory/constitution.md` on 2026-12-11 (task T001), with a Sync Impact Report
prepended. This file is kept as the record of the draft; the constitution is the source of truth.

**Bump**: MINOR. One new named exception in Principle IV, one widening of its color-mode rule,
one addition to the Ask Jason exception, one addition to Principle V, and notes in Stack and
Gates. No existing rule is inverted, and no compliant code becomes non-compliant.

Rebased from the packet's v1.4.0 draft. Dropped: the 15px chrome type size (declined on
2026-12-11) and the gradient-mask clause for the tab feet (they are SVG now).

## Principle IV, new named exception: Configuration bar

Add after the "Ask Jason widget" exception:

> **Named exception — Configuration bar** (feature 010): On the pages that carry the site chrome
> (not the deck), a right-hand configuration bar, a bottom bar with tabs, information popovers
> and one floating Configure button MAY ship, IF AND ONLY IF all of the following hold:
>
> - (a) *Chrome, not content*: the page column keeps the ~640–720px single-column measure. When
>   the bar docks, the column moves and never narrows below that measure. The docked width is
>   reserved before first paint, so nothing shifts on load (CLS 0).
> - (b) *Flat surfaces*: one hairline border and an elevated background tone. No drop shadows,
>   gradients or backdrop blur, with two narrow allowances in the bottom bar. First, a feathered
>   blur and dimming of the page text that passes behind the tab row (stronger toward the bottom),
>   so the tabs read clear of it, as the Ask Jason entry bar's halo does. Second, the active tab's
>   two concave feet, drawn as solid-colour masks. Nothing visible is painted as a gradient fill,
>   and neither allowance applies to the right-hand bar.
> - (c) *Type sizes*: chrome uses the four-size scale, plus three chrome-only sizes that never
>   reach page content: 22px for popover headings, 16px for popover body text and links, and 15px
>   for the dial and theme labels in the right-hand bar. No other size is added.
> - (d) *Grids inside panels*: tables and grid layouts MAY be used inside bottom-bar panels on any
>   page. Homepage content keeps the no-grid rule.
> - (e) *Visitor-started motion only*: the depth dial, the sliding tab shape, panel height
>   easing, depth blocks opening and theme cross-fades each respond to the visitor's input, last
>   at most 400ms, and have no overshoot or bounce. Nothing in the chrome animates on load or on
>   scroll, and all of it is instant under `prefers-reduced-motion: reduce`.
> - (f) *Simulations are labelled and local*: accessibility simulations MAY apply color-matrix
>   filters, a zoom factor or an overlay to the page column while the visitor has one switched
>   on. Each is labelled a simulation, changes nothing outside the page column, and is fully
>   removed when switched off.
> - (g) The exception applies only to this chrome. The deck and every other rule are unchanged.

## Principle IV, color modes

Add after the dual-mode rule:

> A high-contrast mode MAY ship beside light and dark. With no saved choice it follows
> `prefers-contrast: more`, then `prefers-color-scheme`. Every shipped mode is a "shipped color
> mode" for gates 3 and 7, and every mode meets Principle I on every surface.

## Principle IV, Ask Jason widget exception

Add to (a):

> Where the configuration bar's bottom bar is present, the entry bar MAY move vertically with
> the bottom bar's height and recentre in the width the configuration bar leaves, so the two
> never cover each other. This movement follows the bottom bar's own visitor-started easing and
> is instant under reduced motion.

## Principle V, localized routes

Add after the three-pages rule:

> Localized variants of permitted routes, under `/{locale}/…` for the locales listed in
> `src/i18n/locales.ts`, are the same pages in another language and do not count toward the page
> limit. Each carries `lang`, `hreflang` alternates and, when machine translated, a visible note
> linking to the English original. A route that is unlisted in English is unlisted in every
> locale. `/deck` is not localized.

Add to the *Soft-unlisted by default* bullet of the unlisted-case-studies exception:

> Site chrome that appears on every page (for example the configuration bar's information
> popovers) counts as navigation: it MAY name an unlisted study and MUST NOT link to it.

Not in this amendment: the hypoth.ai move in the content strategy conflicts with other lines of
Principle V and needs its own amendment.

## Stack & Delivery Constraints

Add under Fonts:

> Locale-specific fonts (for example Korean) MAY be loaded only on that locale's routes, through
> `next/font`, with `display: "optional"`.

Add after the Turnstile note:

> Approved request — GitHub Actions status: the configuration bar's Gates tab MAY request the
> latest "Quality Gates" run from the public GitHub API after the visitor opens that tab. It
> loads no script and MUST NOT run on page load.

## Workflow & Quality Gates

Add after the Ask Jason gating note:

> Every localized URL of a changed page is a changed page. Gates 3, 4, 5 and 7 run across all
> shipped locales and color modes; gate 3 also runs with the configuration bar open and with each
> bottom-bar tab open. The Ask Jason bundle check also asserts that no configuration-bar row for
> the widget is present in `off` or `private` first-load HTML.

## Sync Impact Report (to prepend when committed)

```text
Version change: 1.5.0 → 1.6.0
Rationale: MINOR. Admits the configuration bar and full-site localization (feature 010).
Modified principles:
  - IV. Design-Engineer Craft — new "Configuration bar" exception; high-contrast mode
    permitted; Ask Jason exception (a) lets the entry bar move with the bottom bar.
  - V. Content Discipline — localized routes are the same pages; site chrome may name but not
    link unlisted studies.
Modified sections:
  - Stack & Delivery Constraints — locale-specific fonts; GitHub status request for Gates.
  - Workflow & Quality Gates — gates run per locale and color mode.
Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates: specs/010-configuration-bar/* cite v1.6.0; CLAUDE.md pointer.
Deferred / TODO: None.
```
