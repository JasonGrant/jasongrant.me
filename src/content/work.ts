import { site } from "@/content/site";
import type { WorkEntry } from "@/types/content";

// Structure and links only. The role, stage and prose for each entry are in the message
// catalog under work.entries[id]; years are formatted per language.
export const workEntries: WorkEntry[] = [
  {
    id: "hi-marley",
    org: "Hi Marley",
    orgHref: site.org.himarley.url,
    external: true,
    mark: { kind: "logo", key: "marley" },
    dates: { from: 2025, to: "present" },
  },
  {
    id: "hypoth",
    org: "Hypoth",
    orgHref: "https://hypoth.ai/",
    external: true,
    mark: { kind: "logo", key: "hypoth" },
    dates: { from: 2025, to: "present" },
    experiments: [
      {
        id: "wren",
        index: "H-02",
        name: "Wren",
        href: "https://wrenpod.com",
        mark: { kind: "logo", key: "wren" },
      },
      {
        id: "olllo",
        index: "H-01",
        name: "Olllo",
        href: "https://www.hypoth.ai/olllo",
        mark: { kind: "logo", key: "olllo" },
        closed: true,
      },
    ],
  },
  {
    id: "klaviyo",
    org: "Klaviyo",
    orgHref: site.org.klaviyo.url,
    external: true,
    mark: { kind: "logo", key: "klaviyo" },
    dates: { from: 2021, to: 2025 },
    links: [{ id: "ascent", href: "https://www.ascentdesignsystem.com/", external: true }],
  },
  {
    id: "vertex",
    org: "Vertex",
    orgHref: site.org.vertex.url,
    external: true,
    mark: { kind: "logo", key: "vertex" },
    dates: { from: 2017, to: 2021 },
  },
];
