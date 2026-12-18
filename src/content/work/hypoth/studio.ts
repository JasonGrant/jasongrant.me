import type { YearMonth } from "@/content/work/types";

// The studio's structure. Its words are in the catalog under workSection.studio.

type Period = { from: YearMonth; to: YearMonth };

export const STUDIO_PERIOD: Period = {
  from: { year: 2025, month: 6 },
  to: { year: 2026, month: 12 },
};

export const STUDIO_EXPERIMENTS: readonly {
  id: "olllo" | "wren" | "wayshell";
  period: Period;
  /** The product's page. A page that is not released yet shows as plain text. */
  path?: string;
}[] = [
  {
    id: "olllo",
    period: { from: { year: 2025, month: 12 }, to: { year: 2026, month: 5 } },
    path: "/work/hypoth/olllo",
  },
  {
    id: "wren",
    period: { from: { year: 2026, month: 4 }, to: { year: 2026, month: 12 } },
    path: "/work/hypoth/wren",
  },
  {
    id: "wayshell",
    period: { from: { year: 2026, month: 6 }, to: { year: 2026, month: 7 } },
    path: "/work/hypoth/wayshell",
  },
];
