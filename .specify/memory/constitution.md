<!--
SYNC IMPACT REPORT
==================
Version change: 2.4.0 → 3.0.0
Rationale: MAJOR. Removes a listed page: the Work index (feature 013, information architecture).
  Experience becomes the one page for each role and its top case studies; /work sends visitors
  to Experience and holds company pages (/work/<company>), their case studies
  (/work/<company>/<slug>) and founder work (/work/hypoth/…). 2.0.0 was MAJOR for admitting the
  index, so removing it is the same size of change. Approved by Jason, 2026-12-17.

Modified principles:
  - V. Content Discipline: three listed pages; /work is not a page; the Experience bullet gains
    top studies and the one-owning-page rule; the Work section rules gain company pages; the
    rationale names Home's three featured studies and one story told once.
Modified sections:
  - Workflow & Quality Gates: the unlisted-route example is /work/<company>/<slug>.
Added sections: None. Removed sections: None.
Templates requiring updates:
  - ✅ .specify/templates/plan-template.md, spec-template.md, tasks-template.md: no principle-
    specific content; no change.
  - ✅ CLAUDE.md cites the constitution version.
  - ⚠ scripts/check-work-registry.mjs and gate-urls.mjs follow in feature 013's tasks (no /work
    index; company pages).

Deferred / TODO: None for 3.0.0. The 2.4.0 report below still reads pending approval; it is
  Jason's to confirm (spec 012 task T081).
==================
PRIOR REPORT (v2.4.0)
==================
Version change: 2.3.0 → 2.4.0
Status: PENDING JASON'S APPROVAL (drafted 2026-12-16 with spec 012's sound-and-captions
  amendment). Not to be merged before he approves it.
Rationale: MINOR. Company-deck films may start by themselves, muted with captions, when their
  slide opens (or, stacked on a phone, comes into view). Jason approved muted-by-default films
  with one deck-wide sound setting (SC1–SC8 in his theme-slide planning doc, 2026-12-16), which
  the presentation stage's (c), "Nothing animates on load or on scroll", would otherwise forbid.
  Adds (g) to that exception, bounded: muted until the visitor turns sound on, captions while
  muted, visible pause, sound and captions controls, stopped when the slide is left, and a click
  to start under reduced motion. Widens a permission; everything that complied under 2.3.0
  still does.

Modified principles:
  - IV. Design-Engineer Craft: Named exception, Presentation stage, gains (g).
Modified sections: None. Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates:
  - specs/012-company-decks/spec.md (FR-014–FR-014l), research.md (R10, R15), tasks.md (T073+).
  - CLAUDE.md cites the constitution version.

Deferred / TODO: Jason's approval (spec 012 task T080).
==================
PRIOR REPORT (v2.3.0)
==================
Version change: 2.2.0 → 2.3.0
Rationale: MINOR. Company decks may load their films and GIFs ahead of the passphrase (Jason's
  choice, 2026-12-16): most readers are in the UK and the deck is served from Washington DC, and
  films are the heavy part. A live deck's films and GIFs may be served without an unlock and
  cached at Vercel's edge and in the browser; retiring a deck must clear them from the edge.
  Slides, titles and pictures stay behind the unlock. This widens a permission: everything that
  complied under 2.2.0 still does, so MINOR rather than MAJOR, although it loosens a gate, which
  is why it is called out here. Approved by Jason, 2026-12-16.

Modified principles:
  - V. Content Discipline: the Company decks exception's passphrase door gains "Films ahead of
    the door".
Modified sections: None. Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates:
  - specs/012-company-decks/spec.md (FR-021), contracts/routes.md and contracts/publish.md.
  - CLAUDE.md cites the constitution version.

Deferred / TODO: None.
==================
PRIOR REPORT (v2.2.0)
==================
Version change: 2.1.0 → 2.2.0
Rationale: MINOR. Admits company decks (feature 012): any number of job-application decks
  under /deck/<company>, behind a passphrase door, with their content kept outside this public
  repository. Adds one named exception to Principle V, widens the deck exceptions in Principles
  II and IV, and adds notes to Stack & Delivery and the gates. No rule is removed or inverted;
  every page that complied under 2.1.0 still does. Approved by Jason, 2026-12-15.

Modified principles:
  - II. Performance Budget: the deck exception covers company-deck slide pages, measured on the
    fictional company; the door holds 95+ on both profiles with SEO off.
  - IV. Design-Engineer Craft: the presentation-stage exception extends to company decks, with
    the bottom bar and the phone stack.
  - V. Content Discipline: new named exception, Company decks.
Modified sections:
  - Stack & Delivery Constraints: deck content outside the repository; Vercel Analytics custom
    events approved for company decks.
  - Workflow & Quality Gates: company decks gated on the fictional company; leak check.

Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates:
  - .github/workflows/quality.yml, scripts/gate-urls.mjs, scripts/axe-check.mjs (feature 012).
  - specs/012-company-decks/plan.md and CLAUDE.md cite v2.2.0.

Deferred / TODO: None.
==================
PRIOR REPORT (v2.1.0)
==================
Version change: 2.0.0 → 2.1.0
Rationale: MINOR. Lighthouse is measured in English only (Jason, 2026-12-14). The score each
  page must reach does not change, no principle is removed, and code that complied still does.
  Localized pages share their English page's template, code and images; what differs is prose.

Modified principles:
  - II. Performance Budget: new named exception for localized URLs.
Modified sections:
  - Workflow & Quality Gates: gates 4 and 5 run in English; gates 3 and 7 still run in every
    shipped locale.

Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates:
  - .github/workflows/quality.yml, specs/011-work-section/contracts/gates.md and plan.md.

Deferred / TODO: None.
==================
PRIOR REPORT (v2.0.0)
==================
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
==================
PRIOR REPORT (v1.6.0)
==================
Version change: 1.5.0 → 1.6.0
Rationale: MINOR. Admits the configuration bar and full-site localization
  (feature 010). Adds one named exception to Principle IV, widens its
  color-mode rule and the Ask Jason exception by one clause each, adds a
  localized-routes rule and a chrome-links note to Principle V, and adds a
  font note, an approved request and a gate note. No principle is removed and
  no previously compliant code becomes non-compliant; every new allowance is
  conditional and scoped to chrome pages, as the Ask Jason exceptions were in
  v1.4.0 and v1.5.0. Bump ambiguity: "No sidebars on content pages" could be
  read as inverted by a sidebar, which would make this MAJOR. It is treated as
  MINOR because the named exception carves out chrome (not content), keeps the
  content measure and the deck is excluded.

Modified principles:
  - IV. Design-Engineer Craft — new "Configuration bar" exception (including a
    feathered blur behind the bottom bar's tab row, solid-colour tab feet and three
    chrome-only type sizes); a
    high-contrast color mode MAY ship; the Ask Jason exception (a) lets the
    entry bar move with the bottom bar.
  - V. Content Discipline — localized variants of permitted routes are the
    same pages; site chrome may name but never link an unlisted study.
Modified sections:
  - Stack & Delivery Constraints — locale-specific fonts on their own routes;
    approved GitHub Actions status request from the Gates tab.
  - Workflow & Quality Gates — gates run per locale and color mode; the
    widget bundle check covers the configuration bar's Ask Jason row.

Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates:
  - ✅ specs/010-configuration-bar/* — cite v1.6.0.
  - ✅ CLAUDE.md — SPECKIT block points at feature 010 and v1.6.0.
  - ✅ Other templates: generic; no edits required.

Deferred / TODO: The hypoth.ai move in the content strategy conflicts with other
  lines of Principle V and needs its own amendment before it ships.
==================
PRIOR REPORT (v1.5.0)
==================
Version change: 1.4.0 → 1.5.0
Rationale: MINOR. Widens the "Ask Jason widget" exception in Principle IV by one
  surface treatment: a blurred halo around the entry bar that fades with
  distance, so page text passing behind the bar reads as separate from it. The
  fade needs gradient masks, which the exception's "no gradients" wording did not
  allow. Nothing visible is painted as a gradient, and no rule changes outside
  the widget.

Modified principles:
  - IV. Design-Engineer Craft — "Ask Jason widget" (a) now permits the feathered
    blur around the bar.

Added sections: None. Removed sections: None. Removed rules: None.
Templates requiring updates: none.
Deferred / TODO: None.
==================
PRIOR REPORT (v1.4.0)
==================
Version change: 1.3.0 → 1.4.0
Rationale: MINOR. Adds one named exception to Principle IV, a note to Principle
  V, and an approved-script note to Stack & Delivery, to admit the "Ask Jason"
  chat widget (feature 009). The widget is a fixed bottom-centre input that
  morphs into a docked panel (a modal sheet on phones) and talks to a separate
  chat API. It needs three things the enumerated exceptions do not cover: fixed
  overlay surfaces beside the single-column layout, a small amount of motion that
  runs without a visitor's action (a retyping placeholder and an occasional
  colour nudge, both bounded and gone under reduced motion), and one third-party
  script (Cloudflare Turnstile), which the chat API requires for every session.
  No rule is removed or inverted; every non-widget surface is unchanged, the
  widget is absent from the deck, and when its build-time flag is off nothing of
  it ships.

Modified principles:
  - IV. Design-Engineer Craft — new "Ask Jason widget" exception: flat overlay
    surfaces; bounded placeholder rotation and nudge (WCAG 2.2.2); a
    user-initiated bar-to-panel morph of frame geometry only (≤320ms open,
    ≤240ms close, no overshoot); reduced motion collapses all of it to ≤100ms
    crossfades; every sitewide ban still holds.
  - V. Content Discipline — the widget is not a page and changes no IA; its header
    carries the AI disclosure at all times; it ships behind a build-time flag
    whose off state ships no widget code.
Modified sections:
  - Stack & Delivery Constraints — Cloudflare Turnstile approved for the widget
    only, loaded after the visitor's first intent, never on first load.
  - Workflow & Quality Gates — widget gating note: the gate builds run with the
    flag on, and the off and private builds are checked for leaked widget code.

Added sections: None. Removed sections: None. Removed rules: None.

Templates requiring updates:
  - ✅ specs/009-ask-jason-chat/* — cite v1.4.0.
  - ✅ CLAUDE.md — SPECKIT block already points at feature 009.
  - ✅ Other templates: generic; no edits required.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.3.0)
==================
Version change: 1.2.6 → 1.3.0
Rationale: MINOR. Adds one named exception each to Principles II, IV, and V,
  plus a gate note, to admit a single unlisted presentation deck at
  `/deck/[secret]` (feature 008). The deck is a leadership-cut slideshow of
  the two existing unlisted case studies, reusing their recreated figures and
  demos with deck-authored copy. Its URL carries a secret segment supplied at
  build time from an environment variable, so the repository stays public
  while the route stays unguessable. No rule is removed or inverted; every
  non-`/deck` route is unchanged.

Modified principles:
  - II. Performance Budget — `/deck/[secret]` is measured on the desktop
    Lighthouse profile only, against a CI placeholder slug: Performance 90+,
    Accessibility 95+, Best Practices 95+, SEO off, CLS 0. The mobile profile
    is exempt for the deck (a desktop-first presentation surface that only
    scales on phones). Every other route keeps its existing band.
  - IV. Design-Engineer Craft — new "Presentation stage" exception: inside
    the deck route the slide stage is a fixed 16:9 frame scaled to the
    viewport; grid/multi-column layouts are permitted inside the stage and the
    single-column measure does not apply there. Flat bans hold on the stage
    chrome; replica depth stays confined to `.replicaFrame`; an opacity-only
    slide cross-fade (≤200ms, suppressed under reduced motion) is the only
    permitted transition; nothing animates on load or scroll.
  - V. Content Discipline — new "Unlisted presentation deck" exception:
    noindex/nofollow, absent from the sitemap and every navigation surface,
    and — unlike `/work` — MUST NOT be named in `robots.txt` (a Disallow would
    publish the path). Secret from build-time env, never committed; CI builds
    with a placeholder. Content rules of the unlisted-case-studies exception
    apply by reference. Revocation is by rotating the secret.

Added sections: None. Removed sections: None. Removed rules: None.

Templates requiring updates:
  - ✅ lighthouserc.desktop.json — `/deck/` assertion band + CI-slug URLs.
  - ✅ lighthouserc.mobile.json — explicitly gains no deck URLs (mobile exempt).
  - ✅ scripts/axe-check.mjs — CI-slug deck URLs added.
  - ✅ .github/workflows/quality.yml — `DECK_SLUG: ci` on build steps.
  - ✅ specs/008-presentation-deck/* — cite v1.3.0.
  - ✅ CLAUDE.md — SPECKIT block points at feature 008 and v1.3.0.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.6)
==================
Version change: 1.2.5 → 1.2.6
Rationale: MINOR. Relaxes the Performance category of the Lighthouse gate
  (Principle II) for the interactive case-study routes (`/work/[slug]`) from
  95+ to 90+. These unlisted, noindexed routes recreate full third-party
  product UIs (a campaign builder, an email editor, a translation flow) and
  carry far more markup and CSS than the three core pages, which makes a 95
  mobile Performance score impractical without dropping the recreations.
  Accessibility and Best Practices stay 95+, CLS MUST remain 0, SEO stays off
  (noindex), and every non-`/work` route holds the full 95+ bar on all four
  categories.

Modified principles:
  - II. Performance Budget (Lighthouse 95+) — the 95+ requirement gains a named
    exception: `/work/[slug]` routes target Performance 90+ only; all other
    categories, CLS 0, and all non-`/work` routes are unchanged.

Added sections: None. Removed sections: None. Removed rules: None.

Templates requiring updates:
  - ✅ lighthouserc.desktop.json, lighthouserc.mobile.json — the `/work`
    Performance assertion lowered to 0.90; core-page assertions and every other
    category assertion unchanged.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.5)
==================
Version change: 1.2.4 → 1.2.5
Rationale: MINOR. Adds a narrow, owner-cleared exception to the "Recreated
  content, sanitized data" clause of the Unlisted case-studies exception
  (Principle V): the content owner MAY include a real artifact of their own
  work (for example, an internal audit spreadsheet) on an unlisted, noindexed
  `/work/[slug]` route when they have explicitly cleared it for public release
  AND it carries no third-party personal data or customer PII. The default
  (purpose-built recreations, no proprietary screenshots, fictional data) is
  unchanged. Public, listed routes are unaffected — the carve-out lives
  entirely inside the Unlisted `/work` exception and never relaxes the rules
  for crawlable, indexed pages.

Modified principles:
  - V. Site Structure & Content Integrity — the Unlisted case-studies named
    exception: the no-real-screenshots rule now carries a narrow owner-cleared
    carve-out (a real artifact of the owner's own work, cleared for release,
    no customer PII).

Added sections: None. Removed sections: None. Removed rules: None — the
  default no-proprietary-screenshots and fictional-data rules are preserved.

Templates requiring updates:
  - ✅ specs/002-interactive-case-studies/* — recreation notes unaffected;
    the Pre-IPO audit figure is the first use of this carve-out.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.4)
==================
Version change: 1.2.3 → 1.2.4
Rationale: MINOR. Scopes the "Recreated content only" clause of the Unlisted
  interactive case-studies exception (Principle V) so a recreation on an
  unlisted, noindexed `/work/[slug]` route MAY carry the real operator's
  branding (logo, product chrome). Data stays fictional and actual proprietary
  screenshots/pixels remain prohibited; a study MUST be re-sanitized to a
  fictional brand before any Deliberate publicizing. These routes are not part
  of the public, crawlable IA, so the proprietary-screens concern (public
  exposure) does not apply the same way.

Modified principles:
  - V. Site Structure & Content Integrity — the Unlisted case-studies named
    exception: "Recreated content only" broadened to "Recreated content,
    sanitized data" (real branding permitted on unlisted routes; fictional
    data and the no-real-screenshots rule unchanged).

Added sections: None. Removed sections: None. Removed rules: None — the
  no-proprietary-screenshots and fictional-data rules are preserved.

Templates requiring updates:
  - ✅ specs/002-interactive-case-studies/spec.md — recreation notes; the
    exception is enumerated here, no spec rewrite required.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.3)
==================
Version change: 1.2.2 → 1.2.3
Rationale: MINOR. Adds a fourth named exception to Principle IV — "Breakout
  demonstrations" — permitting interactive demo/player blocks on `/work/[slug]`
  to exceed the ~640–720px content measure (breaking out wider, left-aligned
  with the prose) so recreated product UI has room to read like a real app.
  Prose sections still hold the measure; the single-column, left-aligned page
  is preserved. Scoped to case-study routes only.

Modified principles:
  - IV. Design-Engineer Craft — added named exception "Breakout demonstrations
    (`/work/[slug]`)": demo/player blocks may exceed the content measure up to
    a bounded page width; prose keeps the ~640–720px measure.

Added sections: None. Removed sections: None. Removed rules: None — the measure
  rule is unchanged for prose and for the rest of the site.

Templates requiring updates:
  - ✅ specs/002-interactive-case-studies/spec.md — FR-012a / layout notes; the
    exception is enumerated in the constitution, no spec rewrite required.
  - ✅ Other templates: generic; no edits required.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.2)
==================
Version change: 1.2.1 → 1.2.2
Rationale: MINOR. Adds a third named exception to Principle IV — "Replica
  craft" — permitting product-authentic depth styling (drop shadows,
  gradients, layered elevation, richer borders) INSIDE `.replicaFrame` on
  `/work/[slug]` routes only. The replicas recreate real SaaS products whose
  craft depends on depth cues; the sitewide flat-styling bans exist for the
  editorial site surface, not for a depicted product. No sitewide ban is
  relaxed — the bans stay fully in force everywhere outside the replica frame,
  including the case-study page chrome. Supersedes spec 002's FR-013a
  (previously "flat only" for replicas).

Modified principles:
  - IV. Design-Engineer Craft — added named exception "Replica craft
    (`.replicaFrame` on /work)": drop shadows, gradients, and layered
    elevation permitted strictly inside the replica frame, bounded by WCAG AA
    contrast, preserved focus visibility, and the standing motion rules (depth
    is static; no depth-driven animation outside the scripted-demonstration
    exception).

Added sections: None (the exception lives inside Principle IV).
Removed sections: None.
Removed rules: None — the sitewide gradient/shadow/pattern bans are unchanged
  outside `.replicaFrame`.

Templates requiring updates:
  - ✅ specs/002-interactive-case-studies/spec.md — FR-013a updated to cite
    this exception instead of mandating flat replicas.
  - ✅ specs/002-interactive-case-studies/contracts/accessibility.md — the
    "Visual (inside the frame)" note updated to match.
  - ✅ Other templates: generic; no edits required.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.1)
==================
Version change: 1.2.0 → 1.2.1
Rationale: PATCH. Resolves an internal contradiction v1.2.0 introduced: the
  unlisted-case-studies exception REQUIRES noindex on /work routes while the
  Workflow gates require Lighthouse SEO 95+ on every shipped page — impossible
  together, because Lighthouse's SEO category contains a crawlability audit
  that fails by design on a deliberately noindexed page. The gates note now
  names the single permitted deduction. No rule inverted; every other gate
  applies to unlisted routes unchanged.

Modified principles: None (Workflow & Quality Gates note clarified).

Templates requiring updates:
  - ✅ specs/002-interactive-case-studies/* — plan artifacts cite the v1.2.1
    gates note; updated in the same change set.
  - ✅ Other templates: generic; no edits required.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.2.0)
==================
Version change: 1.1.1 → 1.2.0
Rationale: MINOR. Two named, bounded exceptions added to enable feature
  002-interactive-case-studies: (1) Principle V gains an "Unlisted interactive
  case studies" exception permitting soft-unlisted, noindexed routes under
  `/work/[slug]`; (2) Principle IV gains a "Scripted demonstrations" exception
  permitting user-initiated walkthrough motion inside the case-study player.
  No rule is removed or inverted; the three-page IA, the proprietary-screens
  ban, and every motion ban remain the sitewide default. Previously compliant
  code remains compliant.

Modified principles:
  - IV. Design-Engineer Craft — added named exception "Scripted demonstrations
    (case-study player)": motion only after explicit user initiation, visible
    pause/stop controls, first-class reduced-motion variant (discrete state
    steps, no transitional motion), gesture-gated narration with in-place
    transcript, demonstration-serving motion only, scoped to the player
    component on `/work/[slug]` routes.
  - V. Content Discipline & Network Coherence — added named exception
    "Unlisted interactive case studies (`/work/[slug]`)": excluded from
    sitemap, robots noindex, not linked from primary navigation; every route
    is a shipped page for all Workflow & Quality Gates; recreated/sanitized
    UI with fictional data only (proprietary-screens rule reaffirmed);
    per-study publicizing is a deliberate decision recorded in the PR.
    Page-count clause updated to reference the exception.

Added sections: None (both exceptions live inside existing principles).
Removed sections: None.
Removed rules: None.

Other changes:
  - Workflow & Quality Gates — clarifying note: unlisted routes are shipped
    pages for the purposes of every gate; soft-unlisting reduces
    discoverability, never the quality bar.

Templates requiring updates:
  - ✅ .specify/templates/plan-template.md — Constitution Check is generic;
    no edits required.
  - ✅ .specify/templates/spec-template.md — generic; no edits required.
  - ✅ .specify/templates/tasks-template.md — generic; no edits required.
  - ✅ .specify/templates/checklist-template.md — generic; no edits required.
  - ✅ CLAUDE.md — points to the active plan; no constitution-specific
    references to reconcile.
  - ✅ specs/001-personal-site-rebuild/spec.md — cites the constitution for
    banned patterns; the new exceptions are enumerated in the constitution
    itself, so no rewrite is needed and 001 scope is untouched.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.1.1)
==================
Version change: 1.1.0 → 1.1.1
Rationale: PATCH. Adds a narrow fourth exception under Principle IV's
  "Subtle-craft exceptions" — a single playful avatar/portrait may scale on
  hover under bounded amplitude and the existing reduced-motion guard. No rule
  removed or inverted; the general ban on scale-on-hover still applies to
  every other interactive element.

Modified principles:
  - IV. Design-Engineer Craft — added "Avatar hover" exception with explicit
    bounds (≤1.15× scale, ≤5° rotation, ≤600ms transition, single element only).

Templates requiring updates:
  - ✅ specs/001-personal-site-rebuild/spec.md — FR-045 banned-pattern list
    cites the constitution; no rewrite needed since the new exception is
    enumerated in the constitution itself.
  - ✅ Other templates: no edits required.
==================
PRIOR REPORT (v1.1.0)
==================
Version change: 1.0.0 → 1.1.0
Rationale: MINOR. Three reconciliations to Principle IV (and one knock-on edit
  to Principle I and the Workflow gates) driven by the supplied design assets
  for feature 001-personal-site-rebuild. None remove or invert prior rules; all
  are additive carve-outs that make the constitution honest about what shipping
  craft texture actually looks like.

  (1) Color modes: dual light+dark is no longer mandatory. A single deliberate
      theme is acceptable when AA contrast holds in that theme.
  (2) Ambient texture exception: low-opacity halos and grain overlays MAY ship
      under a strict opacity ceiling AND `prefers-reduced-motion` guard.
  (3) Reveal-on-enter exception: a single subtle scroll-triggered fade-in MAY
      ship for section labels under the same reduced-motion guard.

Modified principles:
  - I. Accessibility (WCAG 2.1 AA) — narrowed contrast clause from "in both
    color modes" to "in every shipped color mode" to match (1) above.
  - IV. Design-Engineer Craft — color-mode requirement softened (1); banned
    list footnoted with two narrow carve-outs (2) and (3); rationale extended.

Added sections: None.
Removed sections: None.
Removed rules: None — both bans (gradients/patterns, scroll-triggered anims)
  remain the default; the exceptions are explicit and bounded.

Templates requiring updates:
  - ✅ .specify/templates/plan-template.md — generic; no edits required.
  - ✅ .specify/templates/spec-template.md — generic; no edits required.
  - ✅ .specify/templates/tasks-template.md — generic; no edits required.
  - ✅ .specify/templates/checklist-template.md — generic; no edits required.
  - ✅ CLAUDE.md — generic; no edits required.
  - ✅ specs/001-personal-site-rebuild/spec.md — FR-047 and FR-050 updated to
    cite the amended principle and remove [NEEDS CLARIFICATION] markers.

Deferred / TODO: None.
==================
PRIOR REPORT (v1.0.0)
==================
Version change: (uninitialized template) → 1.0.0
Rationale: Initial ratification. First concrete fill of the project constitution
  template — no prior versioned principles existed, so this is a MAJOR baseline.

Modified principles: N/A (initial ratification)
Added principles:
  - I. Accessibility (WCAG 2.1 AA) — NON-NEGOTIABLE
  - II. Performance Budget (Lighthouse 95+) — NON-NEGOTIABLE
  - III. Verification Without Functional Tests
  - IV. Design-Engineer Craft
  - V. Content Discipline & Network Coherence

Added sections:
  - Stack & Delivery Constraints
  - Workflow & Quality Gates

Removed sections: None.

Templates requiring updates:
  - ✅ .specify/templates/plan-template.md — Constitution Check section
    references this file generically; gates here apply (a11y, Lighthouse,
    no functional test requirement). No edits required.
  - ✅ .specify/templates/spec-template.md — generic; no constitution-specific
    references to reconcile.
  - ✅ .specify/templates/tasks-template.md — sample tasks include OPTIONAL
    test phases; this constitution explicitly waives functional tests, which
    the template already accommodates ("Tests are OPTIONAL"). No edits required.
  - ✅ .specify/templates/checklist-template.md — generic; no edits required.
  - ✅ CLAUDE.md — points readers to the current plan; no constitution-specific
    references to reconcile at this time.

Deferred / TODO: None.
-->

# jasongrant.me Constitution

## Core Principles

### I. Accessibility (WCAG 2.1 AA) — NON-NEGOTIABLE

The site MUST meet WCAG 2.1 Level AA in both light and dark modes on every
shipped page. This is a pass/fail gate, not an aspiration.

Concrete requirements:

- Color contrast MUST satisfy WCAG AA (4.5:1 body text, 3:1 large text and
  non-text UI) in every shipped color mode. Verify with axe DevTools or
  equivalent before any merge that ships visible changes.
- Semantic HTML is required: real `<nav>`, `<main>`, `<article>`, `<header>`,
  `<footer>`, and a single, logical heading hierarchy per page.
- Full keyboard navigation MUST be possible. Visible focus rings are required;
  custom focus styles MUST NOT remove focus visibility.
- Interactive controls MUST have accessible names, correct roles, and
  appropriate ARIA only where native semantics are insufficient.
- Reduced-motion preferences MUST be honored (`prefers-reduced-motion`).

Rationale: The site's positioning is "design leader who ships production code."
Failing AA undermines that claim publicly. Internal-jargon target users
(recruiters, hiring execs, peer leaders) include people who use assistive tech.

### II. Performance Budget (Lighthouse 95+) — NON-NEGOTIABLE

Every shipped page MUST score 95 or higher on all four Lighthouse categories
(Performance, Accessibility, Best Practices, SEO) in a production build,
verified before any release that changes user-visible code.

Named exception — Full interactive studies: study pages that recreate full third-party
product UIs carry far more markup and CSS than the listed pages. On these pages the
**Performance** target is **90 or higher**; Accessibility and Best Practices stay 95+, and
CLS MUST remain 0. On any page under `/work`, of any kind, SEO is asserted at 95+ while the
page is released and is `off` while it is unlisted, because an unlisted page is `noindex` by
design. Every other route holds the full 95+ bar on all four categories.

Named exception — Presentation decks (`/deck/[secret]`, and company decks under
`/deck/<company>/<role>/…`, see the Principle V exceptions): slide pages are a
desktop-first presentation surface whose
fixed 16:9 stage only scales down on phones, so it is measured on the
**desktop** Lighthouse profile only, against the CI placeholder slug:
Performance **90 or higher**, Accessibility and Best Practices 95+, SEO `off`
(noindex), and CLS MUST remain 0. The mobile Lighthouse profile is exempt for
`/deck` routes and for no other route. Every other gate (axe, keyboard,
screen reader, reduced motion, visual, TypeScript, Biome) applies in full.
Company-deck slide pages are measured against the fictional `example` company,
because real decks are not in the repository. A company door (`/deck/<company>`)
is not a slide page: it holds the 95+ band on both profiles for Performance,
Accessibility and Best Practices, with SEO `off`, because it is `noindex` by
design.

Named exception — Localized URLs: Lighthouse is measured on the English URL of each page. A
localized page shares its template, code and images, so it is built to the same budget, and its
own score is not a gate. Accessibility is different: the axe scan runs in every shipped locale
(Principle I).

Concrete requirements:

- Cumulative Layout Shift (CLS) MUST be 0 on all pages. Fonts MUST be
  self-hosted via `next/font` (or equivalent) with proper preload, or loaded
  with `font-display: optional`.
- Cold-cache load MUST complete in under 1 second on a mid-tier connection
  for the homepage; other pages MUST stay within the same Lighthouse band.
- No render-blocking third-party scripts on first load. Analytics
  (Vercel Analytics, Speed Insights) MUST be loaded non-blocking.
- Images MUST be served in modern formats (AVIF/WebP) with explicit width and
  height to prevent layout shift.

Verification: a Lighthouse run (CLI or Chrome DevTools, mobile + desktop)
against the Vercel preview or production build is REQUIRED before merging
changes that touch shipped pages, layout, fonts, or images. Record the score
in the PR description or commit message when scores change materially.

Rationale: A design-engineering leader's site that scores 80 in Lighthouse
contradicts its own positioning. The 95+ bar is the published Section 6.5
standard from the rebuild plan and is non-negotiable.

### III. Verification Without Functional Tests

This project does NOT require automated functional tests (no unit, integration,
contract, or end-to-end test suites). Adding such suites is OUT OF SCOPE.

In their place, the following verifications ARE required for any change that
ships user-visible behavior:

- Lighthouse 95+ pass per Principle II.
- axe DevTools (or equivalent) accessibility scan with zero violations per
  Principle I.
- Manual keyboard pass: every interactive element reachable and operable.
- Manual screen-reader smoke test (VoiceOver on macOS/Safari is acceptable)
  for the changed surface.
- Visual check in both light and dark modes.
- TypeScript MUST type-check cleanly (`tsc --noEmit` or equivalent build step).
- Biome (the configured linter/formatter) MUST report no errors.

Rationale: The site is a static personal portfolio with low behavioral
complexity. Functional test infrastructure would be a maintenance tax that
displaces the time the rebuild plan budgets for craft and content. The above
gates catch what actually fails on a portfolio site: a11y regressions,
performance regressions, and visual regressions.

### IV. Design-Engineer Craft

The visual and interaction system MUST follow the rebuild plan's Section 6
constraints. These are project-level invariants, not per-feature suggestions.

Required:

- Three-voice type system: a display serif used italic for hero and major
  emphasis, a body sans for paragraphs and UI, and a mono for metadata,
  dates, and small-caps section labels. The specific families are a
  per-feature design decision (recorded in the feature spec and the
  colophon); maximum four type sizes in active use.
- Single-column layout, left-aligned, ~640–720px maximum content measure.
  No sidebars on content pages. No grid layouts on the homepage.
- Color modes MAY be EITHER dual (light AND dark, both first-class with
  system preference respected via `prefers-color-scheme`) OR a single
  deliberate theme. A single-theme site is acceptable when (a) the chosen
  theme meets WCAG AA contrast on every text and UI surface (Principle I),
  and (b) the choice is the deliberate design direction, not an unfinished
  second mode. If both modes ship, the theme toggle MUST transition smoothly
  (~150–200ms ease). A high-contrast mode MAY ship beside light and dark.
  With no saved choice it follows `prefers-contrast: more`, then
  `prefers-color-scheme`. Every shipped mode is a "shipped color mode" for
  gates 3 and 7, and every mode meets Principle I on every surface.
- Hairline (1px, low-contrast) dividers only. No cards or bordered boxes
  around content blocks, except for deliberate framed devices used sparingly
  (e.g., a "now" terminal fence or an inline newsletter card). Such devices
  MUST use a single hairline border and an elevated background tone — never
  shadows.

Banned (MUST NOT ship):

- Gradients, drop shadows, hero background images, decorative illustration,
  patterned backgrounds.
- Scale transforms or bounce animations on hover.
- Custom cursors. Parallax. Scroll-triggered animations beyond the subtle
  reveal exception below.

**Subtle-craft exceptions** (narrow carve-outs, not loopholes):

- *Ambient background texture*: Low-opacity radial-gradient halos and
  noise/grain overlays MAY ship IF AND ONLY IF every layer is at or below
  ~6% opacity AND every layer disables under `prefers-reduced-motion: reduce`
  (`display: none` or equivalent, AND any pointer/scroll listeners
  detached). This is texture, not effect — it MUST NOT call attention to
  itself or compete with content.
- *Reveal-on-enter*: A single subtle reveal-on-enter animation (≤900ms ease,
  ≤12px translate, fade-in only) MAY be applied to section labels and
  content blocks on first intersection with the viewport, IF AND ONLY IF it
  is suppressed under `prefers-reduced-motion: reduce`. No parallax. No
  staggered cinematic sequences. No scroll-driven typography.
- *Avatar hover*: A single avatar/portrait element MAY scale and slightly
  rotate on hover IF AND ONLY IF (a) scale is ≤1.15×, (b) rotation is ≤5°
  in either direction, (c) transition is ≤600ms ease, (d) the element is
  not part of a list (i.e., not applied to multiple repeated images), and
  (e) it is suppressed under `prefers-reduced-motion: reduce`. This is a
  single deliberate playful moment — the general ban on scale/bounce
  hovers still applies to every other interactive element.

**Named exception — Scripted demonstrations (case-study player)**: Within
the interactive case-study player on study and product pages under `/work` (see the
Principle V Work section rules), scripted demonstration sequences MAY animate
UI-state transitions IF AND ONLY IF all of the following hold:

- (a) Motion begins only after explicit user initiation via a clearly
  labeled control (e.g., "Play walkthrough"). Nothing animates on page
  load and nothing animates on scroll.
- (b) Visible pause and stop controls are present the entire time a
  sequence is running.
- (c) A first-class reduced-motion variant ships with the player: under
  `prefers-reduced-motion: reduce`, sequences advance as discrete state
  changes with no transitional motion, at a user-controlled pace. This
  variant is a peer experience, not a degraded one.
- (d) Narration audio, where present, is gesture-gated per interaction —
  it never autoplays — and a text transcript is available in place.
- (e) The motion demonstrates the product behavior being explained (state
  changes, highlights, focus movement, screen transitions). Decorative
  motion, parallax, and scroll-driven effects remain banned inside the
  player.
- (f) The exception applies only within the player component on
  case-study routes. Every sitewide ban above stays in force everywhere
  else, including the rest of the case-study page surrounding the player.

**Named exception — Replica craft (`.replicaFrame` on study and product pages
under `/work`)**:
Interactive case studies recreate real SaaS products (see the Principle V
Work section rules). Inside a `.replicaFrame` on a
study or product page under `/work` ONLY, the sitewide flat-styling bans are lifted so the recreation can
carry the depth real product UI depends on: drop shadows, gradients, layered
elevation, and richer borders MAY ship — IF AND ONLY IF all of the following
hold:

- (a) The styling is scoped to elements inside `.replicaFrame`. Everywhere
  else on the page — the study prose, the section chrome, the site frame — the
  sitewide bans (no gradients, drop shadows, patterned backgrounds) remain in
  full force.
- (b) WCAG AA contrast holds inside the frame (the replica is shipped UI, not
  an image), and focus indicators stay visible on every control.
- (c) Depth is static. It introduces no motion of its own; any motion inside
  the frame is still governed by the scripted-demonstrations exception.
- (d) The intent is fidelity to a real product's craft, not decoration for its
  own sake — the frame should read as an authentic recreation, not a showcase
  of effects.

This is the one place on jasongrant.me where the editorial-restraint bans
yield, precisely because the content is a depicted product rather than the
site's own surface. It supersedes spec 002's FR-013a.

**Named exception — Breakout demonstrations (study and product pages under
`/work`)**: On interactive
case-study routes, the interactive demonstration blocks (concept demos and the
walkthrough player) MAY exceed the ~640–720px content measure and break out to
a wider bounded width — IF AND ONLY IF:

- (a) Prose sections still hold the ~640–720px reading measure; only the
  interactive figures break out.
- (b) The breakout stays left-aligned with the prose column (same left edge)
  and within a bounded page width — it is a wider figure, not a full-bleed
  band, and never forces horizontal page scroll (the mobile no-scroll rule
  still holds).
- (c) It applies only on study and product pages under `/work`. Everywhere else — and for all prose —
  the single-column ~640–720px measure stays in force.

Recreated product UI (a settings app, an email editor) needs room to read like
the real thing; a demonstration crushed into the reading measure reads as a
screenshot, not a working interface. This is the layout counterpart to the
motion and replica-craft exceptions.

**Named exception — Figures, tables and galleries (`/work`)**: on pages under `/work`,

- (a) a figure MAY sit on a plate with a fixed light ground and a single hairline border, in
  every color mode, so a chart drawn for a light page stays legible. No shadow.
- (b) a set of still images MAY be laid out as a grid inside one figure. Nothing in it moves.
- (c) a table or a code sample wider than the measure scrolls inside its own labelled,
  focusable wrapper. The page never scrolls sideways, and prose keeps the measure.
- (d) a self-hosted video MAY ship with visible controls, a poster, captions and a
  transcript. It loads nothing until the visitor asks and never plays on its own.

**Named exception — Presentation stage (`/deck/[secret]`)**: On the unlisted
presentation-deck route (see the Principle V exception), slides render inside
a fixed 16:9 stage that is scaled to fit the viewport and letterboxed. Inside
that stage — and only there — the following hold:

- (a) Multi-column and grid layouts MAY be used on a slide. The single-column
  ~640–720px measure does not apply inside the stage; slide body copy still
  holds a readable line length (≤ ~70 characters).
- (b) The flat-styling bans remain in force on the stage chrome (navigator,
  reset control, letterbox, slide backgrounds). Depth remains confined to
  `.replicaFrame` under the replica-craft exception; embedded demonstrations
  remain governed by the scripted-demonstrations exception.
- (c) A slide change MAY cross-fade using opacity only, ≤200ms, suppressed
  under `prefers-reduced-motion: reduce`. No slide/zoom/parallax transitions.
  Nothing animates on load or on scroll.
- (d) Reduced motion, keyboard operability, visible focus, and WCAG AA
  contrast apply in full at every stage scale. Without scripting the stage
  MUST degrade to an unscaled, flowing, readable document.
- (e) The exception applies only under `/deck/[secret]` and to company-deck
  slide pages. Everywhere else the single-column measure and the "no grid
  layouts" rule stay in force.
- (f) Company decks MAY add a single thin bar under the stage holding the link
  home, the slide count with previous and next, and full screen. On narrow
  portrait screens they MAY stack slides full width in place of the stage,
  under a one-line banner. Slides are authored outside this repository in the
  same visual system and are rendered as authored, inside the stage. The
  sitewide bans still hold on the door and the bar.
- (g) Company-deck films MAY start by themselves when their slide opens, or,
  stacked on a phone, when their slide comes into view, notwithstanding (c),
  IF AND ONLY IF: they play muted, with captions from a separate text track,
  until the visitor turns sound on with a click; every playing film shows
  visible pause, sound and captions controls; a film stops when its slide is
  left; and under `prefers-reduced-motion: reduce`, or when the visitor asks
  to save data, a film waits for a click. Sound never starts without a click.

**Named exception — Ask Jason widget** (feature 009): On the pages that carry the
site chrome (not the deck), the Ask Jason chat widget MAY add a fixed input bar at
the bottom centre of the viewport and a docked panel (a modal sheet below 768px),
IF AND ONLY IF all of the following hold:

- (a) *Overlays, not layout*: the bar, panel and sheet are fixed and out of the
  page flow, shift nothing (CLS 0), and use the flat vocabulary of the rest of the
  site: elevated tone and 1px hairline borders, no shadows, no gradients. The
  panel's header shows the AI disclosure at all times. One addition: the bar MAY
  sit in a soft blur that fades out with distance, using gradient masks only to
  feather it, never to paint a visible gradient. The blur takes no pointer input
  and is hidden while the panel is open. Where the configuration bar's bottom
  bar is present, the entry bar MAY move vertically with the bottom bar's
  height and recentre in the width the configuration bar leaves, so the two
  never cover each other. That movement follows the bottom bar's own
  visitor-started easing and is instant under reduced motion.
- (b) *Bounded unprompted motion*: the bar's placeholder MAY retype a short set of
  questions and the bar MAY change its border and label colour for a moment, with
  no movement, scale or shimmer, IF AND ONLY IF: the rotation starts no sooner than
  2s after load, runs at most three cycles per page view and then stays static; the
  colour nudge starts no sooner than 20s after load, runs no more than once per 45s
  and no more than three times per page view, lasts under 600ms, and never runs
  while the panel is open; both stop for the rest of the page view on the visitor's
  first focus, hover, press or keystroke, pause while the tab is hidden, never
  reach assistive technology, and never run under `prefers-reduced-motion: reduce`.
  Each run lasts under five seconds, which keeps them inside WCAG 2.2.2.
- (c) *User-initiated morph*: when the visitor sends or opens, the bar's frame MAY
  travel and grow into the panel (≤320ms) and shrink back on close (≤240ms), with
  no overshoot or bounce, animating the frame's position and size only while
  contents crossfade and are never stretched. Under reduced motion the morph is a
  crossfade of at most 100ms.
- (d) *Everything else holds*: no scale or bounce on hover, no parallax, nothing
  animates on scroll, the single-column measure governs every page, and all
  banned patterns above stay banned outside the widget's own surfaces.
- (e) The exception applies only to the widget. The deck and every other route are
  unchanged.

**Named exception — Configuration bar** (feature 010): On the pages that carry
the site chrome (not the deck), a right-hand configuration bar, a bottom bar
with tabs, information popovers and one Configure button in the header row MAY ship, IF
AND ONLY IF all of the following hold:

- (a) *Chrome, not content*: the page column keeps the ~640–720px
  single-column measure. When the bar docks, the column moves and never narrows
  below that measure. The docked width is reserved before first paint, so
  nothing shifts on load (CLS 0).
- (b) *Flat surfaces*: one hairline border and an elevated background tone. No
  drop shadows, gradients or backdrop blur, with two narrow allowances in the
  bottom bar. First, a feathered blur and dimming of the page text that passes
  behind the tab row (stronger toward the bottom), so the tabs read clear of
  it, as the Ask Jason entry bar's halo does. Second, the active tab's two
  concave feet, drawn as solid-colour masks. Nothing visible is painted as a
  gradient fill, and neither allowance applies to the right-hand bar.
- (c) *Type sizes*: chrome uses the four-size scale, plus three chrome-only
  sizes that never reach page content: 22px for popover headings, 16px for
  popover body text and links, and 15px for the dial and theme labels in the
  right-hand bar. No other size is added.
- (d) *Grids inside panels*: tables and grid layouts MAY be used inside
  bottom-bar panels on any page. Homepage content keeps the no-grid rule.
- (e) *Visitor-started motion only*: the depth dial, the sliding tab shape,
  panel height easing, depth blocks opening and theme cross-fades each respond
  to the visitor's input, last at most 400ms, and have no overshoot or bounce.
  Nothing in the chrome animates on load or on scroll, and all of it is instant
  under `prefers-reduced-motion: reduce`.
- (f) *Simulations are labelled and local*: accessibility simulations MAY apply
  color-matrix filters, a zoom factor or an overlay to the page column while
  the visitor has one switched on. Each is labelled a simulation, changes
  nothing outside the page column, and is fully removed when switched off.
- (g) The exception applies only to this chrome. The deck and every other rule
  are unchanged.

Rationale: The page is judged on the same craft signals that judge a
portfolio piece. Restraint is the proof. Every banned pattern listed above
reads as "designed by a designer who needs to prove they can design" and
actively undermines the spike. The exceptions above exist for low-amplitude,
motion-prefs-safe craft texture that warms the surface without performing.
The opacity ceiling and reduced-motion guard are the bright lines — anything
louder is a violation, not an interpretation.

### V. Content Discipline

Content structure: three listed pages, Home (`/`), Experience (`/experience`) and Writing
(`/writing`), plus an optional `/colophon`. No `/about`, no `/contact`. Experience is the one
page that walks through each role and its proof. `/work` is not a page: it sends visitors to
Experience, and under it live one page per company (`/work/<company>`), that company's case
studies (`/work/<company>/<slug>`) and the record of founder work (`/work/hypoth/…`), all
governed by the Work section rules below. The unlisted presentation deck under `/deck/[secret]` is
permitted solely under its named exception. Company decks under
`/deck/<company>` are permitted solely under their named exception. Localized variants of permitted
routes, under `/{locale}/…` for the locales listed in `src/i18n/locales.ts`,
are the same pages in another language and do not count toward the page limit.
Each carries `lang` and, when machine translated, a visible note linking to
the English original. Each indexable page also carries `hreflang` alternates.
A route that is unlisted in English is unlisted in every locale. `/deck` is
not localized.

Required:

- Operator work (Hi Marley, Klaviyo, Vertex) is described with quantified outcomes;
  proprietary screens MUST NOT be published. Founder work (Hypoth, Olllo, Wren) is hosted
  under `/work/hypoth`, in the past tense, with the dates each product ran. Real screens,
  video and marketing images of Jason's own products MAY be shown, and MUST NOT show another
  person's name, address, saved content or other personal data.
- The Home `Now` block MUST carry an "Updated [Month Year]" line and SHOULD
  be refreshed monthly. Stale dates are a content bug.
- Writing entries link out to Substack. Mirroring posts into MDX requires
  an explicit reason (SEO, offline reading, reader experience).
- A downloadable resume PDF remains the long-form artifact for recruiters; the Experience page
  is the public-facing chronological proof, and shows each role's top case studies with a link
  to all of them. Each kind of information has one owning page; others link to it rather than
  repeat it.
- In new copy, counts of commits, pull requests or lines of code MUST NOT be presented as
  evidence of a result. A study with no measured outcome says so.

**Work section (`/work`)**: pages under `/work` MAY nest up to three levels. A company page is
released while its company has at least one released study, and is not built otherwise. An
unlisted study MAY sit under a company page that is not built. Each entry is in one of three
states:

- *Draft*: not built. Its address returns 404. Anything whose copy the content owner has not
  approved stays here.
- *Unlisted*: built, excluded from the sitemap, `noindex`, and linked from no navigation
  surface. Reach is by direct URL. Site chrome that appears on every page counts as
  navigation: it MAY name an unlisted study and MUST NOT link to it.
- *Released*: built, indexable, in the sitemap and linked. Releasing an entry is a per-entry
  content decision recorded in the PR that makes the change, and rests on claims the content
  owner has approved. The approval record is kept outside this public repository.

All of the following hold in every state that is built:

- *Fully gated*: every page is a shipped page for the Workflow & Quality Gates.
- *Recreated content for operator work*: product UI is a purpose-built recreation, never a
  proprietary screenshot, and every value in it is fictional. An unlisted study MAY carry the
  operator's real branding. A released study's recreations carry no logo or product mark of
  the operator and are labelled as recreations where they appear; the operator MAY be named in
  the prose.
- *Real artifacts*: the content owner MAY include a real artifact of their own work when they
  have cleared it for release and it carries no third-party personal data or customer PII. It
  is reviewed again before the study is released.
- *No customer or colleague identities*: no customer data, no colleague's name, and no
  customer's name unless the operator names that customer publicly.

**Named exception — Unlisted presentation deck (`/deck/[secret]`)**: One
slideshow presenting the intro and the unlisted case studies in a leadership
cut MAY ship under `/deck/<secret>/<section>/<slide>` without violating the
page-count rule, IF AND ONLY IF all of the following hold:

- *Unlisted, and never named*: the route is excluded from the sitemap,
  carries `noindex, nofollow` robots metadata, ships no Open Graph / Twitter
  card, and is linked from no navigation surface (primary navigation, command
  palette, section rails, home shelves, or the `/work` studies). Unlike
  `/work`, it MUST NOT appear in `robots.txt` in any form — a Disallow rule
  would publish the path it is meant to hide.
- *Secret at build time*: the `<secret>` segment is supplied by an
  environment variable at build time and is never committed to the
  repository. Continuous integration builds with a placeholder value so the
  real segment appears in no committed file and no CI log. Rotating the
  variable and redeploying revokes every previously shared link.
- *Same content rules, by reference*: every slide reuses material already
  permitted on `/work/[slug]` — recreated product UI with fictional data,
  owner-cleared real artifacts, real operator branding on unlisted routes —
  and every content rule the Work section sets for an unlisted study applies
  to the deck unchanged. The deck introduces no new proprietary material.
- *Fully gated*: the deck is a shipped page for the Workflow & Quality Gates,
  measured as the Principle II deck exception describes (desktop profile
  only). The Work section's release step does not apply — the deck is never
  listed or indexed.

**Named exception — Company decks (`/deck/<company>`)**: Presentation decks
written for a specific job application MAY ship, for any number of companies and
roles, under `/deck/<company>/<role>/<slide>`, behind a door at `/deck/<company>`,
IF AND ONLY IF all of the following hold:

- *Passphrase door*: a deck's slides, titles and media are served only to a
  browser holding an unlock for that deck, granted by its passphrase, which is
  checked on the server against that company's decks only. The passphrase is
  printed on the CV it accompanies, so it is a gate, not a secret, and a deck
  MUST contain nothing that would harm the owner if it leaked.
  - *Films ahead of the door* (v2.3.0): a live deck's films and GIFs MAY be
    served without an unlock, so the door can load them while the visitor
    types, and MAY be kept in Vercel's edge cache and the browser's. Their
    addresses MUST be named only by that deck and its door, and MUST be
    unguessable (content hashes). Retiring the deck MUST remove them from the
    edge cache, so they stop being served within the same five minutes as
    the rest of the deck. Slides, titles and pictures stay behind the
    unlock.
- *Unlisted, and never named*: the same rules as the unlisted presentation deck:
  no sitemap entry, `noindex, nofollow`, no social card, linked from no
  navigation surface, and absent from `robots.txt`.
- *Content outside this repository*: deck content, company names, roles,
  taglines, passphrases and their hashes are kept in private storage and the
  owner's private records, never in this repository. The repository holds the
  viewer and one fictional company used for the gates. An automated check fails
  the build if publish-format content or a storage credential is committed.
- *Same content rules, by reference*: every content rule for an unlisted study
  applies to every slide: no customer or colleague identities, recreated product
  UI with fictional data, and the owner's own cleared artifacts.
- *Retirement*: a deck is live or retired. A retired deck's addresses explain
  that it has been retired, link home, and serve none of its content.
- *Fully gated*: door and slide pages are shipped pages for the Workflow &
  Quality Gates, measured as Principle II describes, on the fictional company.

Company decks are English only and are not localized.

**Note — Ask Jason widget** (feature 009): the chat widget is not a page. It adds
no route, appears in no navigation or sitemap, and does not change the
listed pages. It speaks as Jason only from his public writing and the public record of his work through the chat
API, discloses that it is an AI in its header at all times, and ships behind a
build-time flag (`NEXT_PUBLIC_ASK_JASON`: `off`, `private`, `on`) whose `off`
state ships no widget code, no entry point and no third-party script.

Rationale: The information architecture and content rules are load-bearing for the
positioning. An `/about` or a `/contact` dilutes the spike and signals a generic personal
site. The Work section is admitted because proof one click from home is the positioning: Home
features three studies directly, every entry opens with its result, and nothing unapproved is
reachable. Experience and the Work section are one story told once, role by role, so no page
repeats another.

## Stack & Delivery Constraints

The shipped stack is constrained to support Principles I, II, and IV:

- **Framework**: Next.js 15 (App Router) + React 19. Already in `package.json`;
  changing the framework requires a constitution amendment.
- **Hosting**: Vercel. Vercel Analytics and Speed Insights are the only
  approved analytics/RUM tools (they are non-blocking and already installed).
  Permanent redirects from retired domains MAY be served by rules at the DNS provider. The table
  they are built from is kept in this repository. Vercel Analytics custom events, sent from the
  browser and from the server, are the approved way to measure company decks; the project runs
  on a plan that records them.
- **Styling**: Sass and/or vanilla CSS with custom properties for design
  tokens is acceptable. Tailwind v4 is also acceptable. Either choice MUST
  preserve a single source of truth for color, spacing, and type tokens.
- **Fonts**: Self-hosted via `next/font` with subsetting where possible. No
  third-party font CDNs on the critical path. Locale-specific fonts (for
  example Korean) MAY be loaded only on that locale's routes, through
  `next/font`, with `display: "optional"`.
- **Content**: MDX or typed content modules for on-site authored content. Substack RSS or a
  manually curated list is acceptable for the Writing page. Company decks are the one kind of
  content kept outside the repository: they are published to a private Vercel Blob store and
  rendered on request.
- **Repository**: Public on GitHub. The repo itself is part of the
  credibility surface; dependencies, configuration, and code SHOULD reward
  the curious "view source" reader.

Adding runtime dependencies, new third-party scripts, or new analytics
providers requires explicit justification against Principles I and II.

Approved exception — Cloudflare Turnstile: the Ask Jason widget's chat API issues a
session only against a Turnstile token. The script MAY be loaded by the widget
after the visitor's first intent (focusing the entry bar, tapping it on a phone, or
choosing the command-palette action), asynchronously, and MUST NOT appear in any
page's first-load HTML or scripts. It is approved for the widget only.

Approved request — GitHub Actions status: the configuration bar's Gates tab MAY
request the latest "Quality Gates" run from the public GitHub API after the
visitor opens that tab. It loads no script and MUST NOT run on page load.

## Workflow & Quality Gates

Every PR or direct push that changes shipped code MUST pass the following
gates before merge to `main`:

1. TypeScript build is clean.
2. Biome reports no errors.
3. axe DevTools (or equivalent) accessibility scan passes with zero
   violations on every changed page in every shipped color mode
   (Principle I).
4. Lighthouse Performance, Accessibility, Best Practices, and SEO each score
   95 or higher on the Vercel preview build for every changed page,
   measured on both mobile and desktop profiles (Principle II).
5. CLS is verified at 0 on every changed page.
6. Manual keyboard and screen-reader smoke pass on changed surfaces
   (Principle III).
7. Visual check on every changed surface in every shipped color mode.
8. The change does not introduce any banned visual pattern (Principle IV)
   or violate content rules (Principle V).

Unlisted routes (e.g., `/work/<company>/<slug>` case studies) are shipped pages for
the purposes of every gate above — soft-unlisting reduces discoverability,
never the quality bar. One measured consequence is acknowledged: the
deliberate noindex directive fails Lighthouse's crawlability audit inside
the SEO category by design. On unlisted routes, gate 4 therefore asserts
Performance, Accessibility, and Best Practices at 95+ unchanged, and asserts
SEO at the maximum score achievable with that noindex deduction — no other
SEO deduction is permitted.

For the unlisted presentation deck (`/deck/[secret]`), gate 4 runs the
desktop profile only, against the CI placeholder slug, at the Principle II
deck band (Performance 90+, Accessibility 95+, Best Practices 95+, SEO off,
CLS 0). Gates 1–3 and 5–8 apply to the deck unchanged.

For company decks, gates 3 to 5 and 7 run against the fictional `example`
company, unlocked through its door. Gate 4 runs the desktop profile for slides
and both profiles for the door. The leak check (Principle V) runs on every build.

For the Ask Jason widget, the Lighthouse and axe gate builds run with the widget
on, so the entry bar is part of every measured page, and a bundle check on the
`off` and `private` builds MUST find no widget code, entry point or Turnstile
reference in any page's HTML or first-load scripts (`off`: anywhere in the build
output). Scores on the core pages MUST stay within one point of the pre-widget
run.

Every localized URL of a changed page is a changed page. Gates 3 and 7
run across all shipped locales and color modes; gate 3 also runs with the
configuration bar open and with each bottom-bar tab open. Gates 4 and 5 run on
the English URL only (Principle II). The Ask Jason bundle
check also asserts that no configuration-bar row for the widget is present in
`off` or `private` first-load HTML.

The URL lists and bands for the gates are generated from the work registry. An entry in the
draft state is in no list. As an exception to the paragraph above, long-form studies under
`/work/hypoth`, which share one template and differ only in prose, are gated in full in
English; in each other locale, gates 3 and 7 run on one such study, named in the gate
configuration. For every other page, gates 3 and 7 run in every locale.

If a Lighthouse score drops below 95 on any category, the change MUST NOT
ship. Either fix the regression or revert. Negotiating the gate downward
is not permitted; amending the gate requires a constitution amendment.

Known addresses on retired domains (hypoth.ai, wrenpod.com, getolllo.com) MUST answer with a
single permanent redirect to their page on this site, confirmed by
`scripts/check-redirects.mjs` before and after each domain is switched.

## Governance

This constitution governs all work in this repository. Where it conflicts
with personal preference, convenience, or speed, the constitution wins.
Where it conflicts with another document in this repo, the constitution wins
and the other document MUST be reconciled.

**Amendment procedure**: Amendments are made by editing this file in a
commit whose message references the affected principle(s). Each amendment
MUST update the version line, the Last Amended date, and prepend a new
Sync Impact Report comment at the top of the file. Templates referenced
in the report MUST be reviewed and updated in the same change set if their
content depends on the amended principle.

**Versioning policy** (semantic):

- **MAJOR**: Removal of a principle, redefinition that inverts an existing
  rule, or any change that would cause previously compliant code to be
  non-compliant without remediation.
- **MINOR**: Addition of a new principle or section, or material expansion
  of an existing one.
- **PATCH**: Wording clarifications, typo fixes, examples, non-semantic
  refinements.

If the bump type is ambiguous, default to the higher level and explain the
reasoning in the Sync Impact Report.

**Compliance review**: Compliance is verified per-PR via the Workflow &
Quality Gates above. There is no separate periodic audit; the gates ARE
the audit.

**Runtime guidance**: For day-to-day technology, structure, and command
context, refer to `CLAUDE.md` and the active rebuild plan referenced from
it. Those documents MUST defer to this constitution where they overlap.

**Version**: 3.0.0 | **Ratified**: 2026-05-11 | **Last Amended**: 2026-12-17
