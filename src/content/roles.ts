import { site } from "@/content/site";
import type { RoleEntry } from "@/types/content";

// Structure and links only. The role, stage and prose for each entry are in the message
// catalog under work.entries[id]; years are formatted per language.
export const roleEntries: RoleEntry[] = [
  {
    id: "hi-marley",
    org: "Hi Marley",
    orgHref: site.org.himarley.url,
    mark: { kind: "logo", key: "marley" },
    dates: { from: 2025, to: "present" },
  },
  {
    id: "hypoth",
    org: "Hypoth",
    orgWork: "hypoth",
    mark: { kind: "logo", key: "hypoth" },
    dates: { from: 2025, to: 2026 },
    experiments: [
      {
        id: "wren",
        index: "H-02",
        name: "Wren",
        mark: { kind: "logo", key: "wren" },
        closed: true,
      },
      {
        id: "olllo",
        index: "H-01",
        name: "Olllo",
        mark: { kind: "logo", key: "olllo" },
        closed: true,
      },
    ],
  },
  {
    id: "klaviyo",
    org: "Klaviyo",
    orgHref: site.org.klaviyo.url,
    mark: { kind: "logo", key: "klaviyo" },
    dates: { from: 2021, to: 2025 },
  },
  {
    id: "vertex",
    org: "Vertex",
    orgHref: site.org.vertex.url,
    mark: { kind: "logo", key: "vertex" },
    dates: { from: 2017, to: 2021 },
  },
];
