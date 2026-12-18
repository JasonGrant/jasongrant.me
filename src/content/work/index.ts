import type { WorkEntry, WorkKind } from "./types";

// The registry: one row for everything that can appear under /work. Experience, the company
// pages, the sitemap, the palette, the popovers, the trail, the metadata and the gate lists all read it, so a
// study is released by changing one word here (constitution v2.0.0, Work section).
//
// Server-only by convention: client components receive what they need from ChromeShell, so a
// draft's name never reaches a visitor's browser. Wren's own studies are added when their
// drafts are approved.

// The fixed list of themes a study can be evidence for (feature 013, data-model.md): the eleven
// themes Jason's decks are built from. The labels are for authors only: no page renders a theme
// yet, so they are not in the message catalog. Kept in this file because the checks load the
// registry without runtime imports (scripts/lib/load-ts.mjs).
export const THEMES = [
  { id: "complex-products", label: "Complex products made clear" },
  { id: "design-in-code", label: "Design made in code, with AI" },
  { id: "ai-people-can-check", label: "AI people can check" },
  { id: "design-systems", label: "Design systems for people and agents" },
  { id: "quality-bar", label: "One quality bar" },
  { id: "teams", label: "Teams built, grown and run" },
  { id: "direction", label: "Direction people follow" },
  { id: "measured-results", label: "Design that moved the numbers" },
  { id: "from-zero", label: "Products from zero" },
  { id: "product-and-engineering", label: "Working with product and engineering" },
  { id: "research", label: "Research and discovery" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

const THEME_IDS: ReadonlySet<string> = new Set(THEMES.map((t) => t.id));

const OLLLO_STUDY = {
  kind: "longform",
  state: "released",
  group: "hypoth",
  parent: "olllo",
  period: { from: { year: 2025, month: 12 }, to: { year: 2026, month: 5 } },
  published: "2026-04-15",
  firstPublishedOn: "hypoth.ai",
  imagesInEnglish: true,
} as const;

export const work = [
  // The studio and its products
  {
    id: "hypoth",
    path: "/work/hypoth",
    kind: "studio",
    state: "released",
    group: "hypoth",
    period: { from: { year: 2025, month: 6 }, to: { year: 2026, month: 12 } },
  },
  {
    id: "olllo",
    path: "/work/hypoth/olllo",
    kind: "product",
    state: "released",
    group: "hypoth",
    parent: "hypoth",
    rank: 1,
    period: { from: { year: 2025, month: 12 }, to: { year: 2026, month: 5 } },
    imagesInEnglish: true,
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/the-honest-post-mortem",
    path: "/work/hypoth/olllo/the-honest-post-mortem",
    themes: ["from-zero", "research"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/culture-as-code",
    path: "/work/hypoth/olllo/culture-as-code",
    themes: ["ai-people-can-check", "from-zero"],
    backs: ["gates"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/ai-product-craft",
    path: "/work/hypoth/olllo/ai-product-craft",
    themes: ["ai-people-can-check", "from-zero"],
    backs: ["ask"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/architecture-and-technology",
    path: "/work/hypoth/olllo/architecture-and-technology",
    themes: ["from-zero", "design-in-code"],
    backs: ["gates"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/growth-engineering-experiments",
    path: "/work/hypoth/olllo/growth-engineering-experiments",
    themes: ["measured-results", "from-zero"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/design-system-across-web-and-native",
    path: "/work/hypoth/olllo/design-system-across-web-and-native",
    themes: ["design-systems", "from-zero"],
    backs: ["theme"],
  },
  // A draft until Jason approves its copy (constitution, Work section), then released.
  {
    id: "wayshell",
    path: "/work/hypoth/wayshell",
    kind: "product",
    state: "draft",
    group: "hypoth",
    parent: "hypoth",
    period: { from: { year: 2026, month: 6 }, to: { year: 2026, month: 7 } },
    imagesInEnglish: true,
    rank: 3,
  },
  // Wren's testers know it closed (FR-020).
  {
    id: "wren",
    path: "/work/hypoth/wren",
    kind: "product",
    state: "released",
    group: "hypoth",
    parent: "hypoth",
    rank: 2,
    period: { from: { year: 2026, month: 4 }, to: { year: 2026, month: 12 } },
    imagesInEnglish: true,
  },

  // Employers: one page per company, its studies beneath it (feature 013). A company page is
  // released while any of its studies is, and not built otherwise (assertion 2 below). Ranks,
  // featured places and themes were approved by Jason on 2026-12-17.
  {
    id: "hi-marley",
    path: "/work/hi-marley",
    kind: "company",
    state: "released",
    group: "hi-marley",
  },
  { id: "klaviyo", path: "/work/klaviyo", kind: "company", state: "released", group: "klaviyo" },
  { id: "vertex", path: "/work/vertex", kind: "company", state: "draft", group: "vertex" },

  // Hi Marley
  {
    id: "fidelity-by-intent",
    path: "/work/hi-marley/fidelity-by-intent",
    kind: "brief",
    state: "released",
    group: "hi-marley",
    parent: "hi-marley",
    rank: 1,
    featured: 3,
    themes: ["design-in-code"],
  },
  {
    id: "call-voicemail-cards",
    path: "/work/hi-marley/call-voicemail-cards",
    kind: "brief",
    state: "released",
    group: "hi-marley",
    parent: "hi-marley",
    period: { from: { year: 2026, month: 10 }, to: { year: 2026, month: 12 } },
    rank: 2,
    themes: ["design-systems", "design-in-code"],
  },
  // Stays unlisted until the shell has reached customers and a result exists (FR-032).
  {
    id: "app-shell",
    path: "/work/hi-marley/app-shell",
    kind: "full",
    state: "unlisted",
    group: "hi-marley",
    parent: "hi-marley",
    backs: ["inspect"],
    imagesInEnglish: true,
    themes: ["complex-products"],
  },
  // Waits for the report and its supporting evidence (T076).
  {
    id: "accessibility-audit",
    path: "/work/hi-marley/accessibility-audit",
    kind: "brief",
    state: "draft",
    group: "hi-marley",
    parent: "hi-marley",
    backs: ["accessibility"],
    themes: ["quality-bar"],
  },

  // Klaviyo
  {
    id: "internationalization",
    path: "/work/klaviyo/internationalization",
    kind: "full",
    state: "released",
    group: "klaviyo",
    parent: "klaviyo",
    period: { from: { year: 2022, month: 12 }, to: { year: 2024, month: 10 } },
    backs: ["language", "depth"],
    imagesInEnglish: true,
    rank: 1,
    featured: 1,
    themes: ["measured-results", "teams"],
  },
  {
    id: "free-to-paid-experiments",
    path: "/work/klaviyo/free-to-paid-experiments",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    parent: "klaviyo",
    period: { from: { year: 2024, month: 5 }, to: { year: 2024, month: 9 } },
    rank: 2,
    featured: 2,
    themes: ["measured-results"],
  },
  {
    id: "ascent-design-system",
    path: "/work/klaviyo/ascent-design-system",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    parent: "klaviyo",
    period: { from: { year: 2021, month: 7 }, to: { year: 2025, month: 1 } },
    backs: ["theme", "inspect"],
    rank: 3,
    themes: ["design-systems", "product-and-engineering"],
  },
  {
    id: "design-quality-at-scale",
    path: "/work/klaviyo/design-quality-at-scale",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    parent: "klaviyo",
    period: { from: { year: 2023, month: 1 }, to: { year: 2024, month: 12 } },
    themes: ["quality-bar"],
  },
  {
    id: "people-systems",
    path: "/work/klaviyo/people-systems",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    parent: "klaviyo",
    period: { from: { year: 2022, month: 6 }, to: { year: 2024, month: 12 } },
    themes: ["teams"],
  },

  // Noindex reference for the replica kit, kept in the registry so it stays gated.
  { id: "spike", path: "/work/spike", kind: "reference", state: "unlisted" },
] as const satisfies readonly WorkEntry[];

export type WorkEntryId = (typeof work)[number]["id"];

export const workEntries: readonly (WorkEntry & { id: WorkEntryId })[] = work;

const STUDY_KINDS: ReadonlySet<WorkKind> = new Set(["brief", "full", "longform"]);

function assertRegistry(entries: readonly WorkEntry[]): void {
  function fail(id: string, why: string): never {
    throw new Error(`Work registry: "${id}" ${why}.`);
  }
  const ids = new Set<string>();
  const paths = new Set<string>();
  const featured = new Set<number>();
  const byId = new Map(entries.map((e) => [e.id, e]));
  for (const e of entries) {
    if (ids.has(e.id)) fail(e.id, "is a duplicate id");
    if (paths.has(e.path)) fail(e.id, `has a duplicate path ${e.path}`);
    ids.add(e.id);
    paths.add(e.path);
    if (e.firstPublishedOn && !e.published) fail(e.id, "names where it was published but not when");

    // 5. Only company pages, the studio and the replica-kit reference sit directly under /work.
    const depth = e.path.split("/").length - 2;
    if (depth === 1 && !["company", "studio", "reference"].includes(e.kind)) {
      fail(e.id, "sits directly under /work, where only company pages belong");
    }

    // 1. An employer study belongs to a company page.
    if ((e.kind === "brief" || e.kind === "full") && byId.get(e.parent ?? "")?.kind !== "company") {
      fail(e.id, "has no company as its parent");
    }

    if (e.parent) {
      const parent = byId.get(e.parent);
      if (!parent) fail(e.id, "has an unknown parent");
      if (!e.path.startsWith(`${parent.path}/`)) fail(e.id, "is not under its parent's path");
      // A company page that is not built may still hold unlisted studies (research R3).
      if (parent.kind !== "company" && parent.state === "draft" && e.state !== "draft") {
        fail(e.id, "is built but its parent is a draft");
      }
      if (e.state === "released" && parent.state !== "released") {
        fail(e.id, "is released but its parent is not");
      }
    }

    // 2. A company page is released exactly when one of its studies is.
    if (e.kind === "company") {
      const anyReleased = entries.some((c) => c.parent === e.id && c.state === "released");
      if (anyReleased !== (e.state === "released")) {
        fail(
          e.id,
          anyReleased
            ? "has a released study but is not released"
            : "is released with no released study",
        );
      }
      if (e.state === "unlisted")
        fail(e.id, "is unlisted; a company page is released or not built");
    }

    // 3. Ranks are unique among siblings; Home's places are used once each.
    if (e.rank !== undefined) {
      if (!Number.isInteger(e.rank) || e.rank < 1) fail(e.id, "has a rank that is not 1 or more");
      if (entries.some((o) => o !== e && o.parent === e.parent && o.rank === e.rank)) {
        fail(e.id, `shares rank ${e.rank} with a sibling`);
      }
    }
    if (e.featured !== undefined) {
      if (featured.has(e.featured)) fail(e.id, `shares featured place ${e.featured}`);
      featured.add(e.featured);
    }

    // 4. Every study carries one to three known themes.
    if (STUDY_KINDS.has(e.kind)) {
      const themes = e.themes ?? [];
      if (themes.length < 1 || themes.length > 3) fail(e.id, "needs one to three themes");
      for (const t of themes) if (!THEME_IDS.has(t)) fail(e.id, `has an unknown theme "${t}"`);
    }
  }
}

assertRegistry(work);
