import type { WorkEntry } from "./types";

// The registry: one row for everything that can appear under /work. The index, the sitemap,
// the palette, the popovers, the trail, the metadata and the gate lists all read it, so a
// study is released by changing one word here (constitution v2.0.0, Work section).
//
// Server-only by convention: client components receive what they need from ChromeShell, so a
// draft's name never reaches a visitor's browser. Wren's own studies are added when their
// drafts are approved.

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
  { id: "work", path: "/work", kind: "index", state: "released" },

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
    period: { from: { year: 2025, month: 12 }, to: { year: 2026, month: 5 } },
    imagesInEnglish: true,
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/the-honest-post-mortem",
    path: "/work/hypoth/olllo/the-honest-post-mortem",
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/culture-as-code",
    path: "/work/hypoth/olllo/culture-as-code",
    backs: ["gates"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/ai-product-craft",
    path: "/work/hypoth/olllo/ai-product-craft",
    backs: ["ask"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/architecture-and-technology",
    path: "/work/hypoth/olllo/architecture-and-technology",
    backs: ["gates"],
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/growth-engineering-experiments",
    path: "/work/hypoth/olllo/growth-engineering-experiments",
  },
  {
    ...OLLLO_STUDY,
    id: "olllo/design-system-across-web-and-native",
    path: "/work/hypoth/olllo/design-system-across-web-and-native",
    backs: ["theme"],
  },
  // Wren's testers know it closed (FR-020).
  {
    id: "wren",
    path: "/work/hypoth/wren",
    kind: "product",
    state: "released",
    group: "hypoth",
    parent: "hypoth",
    period: { from: { year: 2026, month: 4 }, to: { year: 2026, month: 12 } },
    imagesInEnglish: true,
  },

  // Employer studies
  {
    id: "internationalization",
    path: "/work/internationalization",
    kind: "full",
    state: "released",
    group: "klaviyo",
    period: { from: { year: 2022, month: 12 }, to: { year: 2024, month: 10 } },
    backs: ["language", "depth"],
    imagesInEnglish: true,
  },
  // Stays unlisted until the shell has reached customers and a result exists (FR-032).
  {
    id: "app-shell",
    path: "/work/app-shell",
    kind: "full",
    state: "unlisted",
    group: "hi-marley",
    backs: ["inspect"],
    imagesInEnglish: true,
  },
  {
    id: "ascent-design-system",
    path: "/work/ascent-design-system",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    period: { from: { year: 2021, month: 7 }, to: { year: 2025, month: 1 } },
    backs: ["theme", "inspect"],
  },
  {
    id: "design-quality-at-scale",
    path: "/work/design-quality-at-scale",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    period: { from: { year: 2023, month: 1 }, to: { year: 2024, month: 12 } },
  },
  {
    id: "free-to-paid-experiments",
    path: "/work/free-to-paid-experiments",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    period: { from: { year: 2024, month: 5 }, to: { year: 2024, month: 9 } },
  },
  {
    id: "people-systems",
    path: "/work/people-systems",
    kind: "brief",
    state: "released",
    group: "klaviyo",
    period: { from: { year: 2022, month: 6 }, to: { year: 2024, month: 12 } },
  },
  {
    id: "fidelity-by-intent",
    path: "/work/fidelity-by-intent",
    kind: "brief",
    state: "released",
    group: "hi-marley",
  },
  // Waits for the report and its supporting evidence (T076).
  {
    id: "accessibility-audit",
    path: "/work/accessibility-audit",
    kind: "brief",
    state: "draft",
    group: "hi-marley",
    backs: ["accessibility"],
  },
  {
    id: "call-voicemail-cards",
    path: "/work/call-voicemail-cards",
    kind: "brief",
    state: "released",
    group: "hi-marley",
    period: { from: { year: 2026, month: 10 }, to: { year: 2026, month: 12 } },
  },

  // Noindex reference for the replica kit, kept in the registry so it stays gated.
  { id: "spike", path: "/work/spike", kind: "reference", state: "unlisted" },
] as const satisfies readonly WorkEntry[];

export type WorkEntryId = (typeof work)[number]["id"];

export const workEntries: readonly (WorkEntry & { id: WorkEntryId })[] = work;

function assertRegistry(entries: readonly WorkEntry[]): void {
  const ids = new Set<string>();
  const paths = new Set<string>();
  const byId = new Map(entries.map((e) => [e.id, e]));
  for (const e of entries) {
    if (ids.has(e.id)) throw new Error(`Work registry: duplicate id "${e.id}".`);
    if (paths.has(e.path)) throw new Error(`Work registry: duplicate path "${e.path}".`);
    ids.add(e.id);
    paths.add(e.path);
    if ((e.kind === "brief" || e.kind === "full") && e.path === "/work/hypoth") {
      throw new Error('Work registry: the slug "hypoth" is reserved for the studio.');
    }
    if (e.firstPublishedOn && !e.published) {
      throw new Error(`Work registry: "${e.id}" names where it was published but not when.`);
    }
    if (e.parent) {
      const parent = byId.get(e.parent);
      if (!parent) throw new Error(`Work registry: "${e.id}" has an unknown parent.`);
      if (!e.path.startsWith(`${parent.path}/`)) {
        throw new Error(`Work registry: "${e.id}" is not under its parent's path.`);
      }
      if (parent.state === "draft" && e.state !== "draft") {
        throw new Error(`Work registry: "${e.id}" is built but its parent is a draft.`);
      }
      if (e.state === "released" && parent.state !== "released") {
        throw new Error(`Work registry: "${e.id}" is released but its parent is not.`);
      }
    }
  }
}

assertRegistry(work);
