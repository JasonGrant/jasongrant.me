export type Theme = "dark" | "light" | "contrast";
export type Depth = 1 | 2 | 3;
export type SimulationId = "cvd" | "zoom" | "contrast" | "kbd" | "sr";
export type CvdKind = "protan" | "deutan" | "tritan" | "mono";
export type DockTabId = "lang" | "a11y" | "inspect" | "gates";

export const SIMULATIONS: readonly SimulationId[] = ["cvd", "zoom", "contrast", "kbd", "sr"];
export const CVD_KINDS: readonly CvdKind[] = ["deutan", "protan", "tritan", "mono"];
export const THEMES: readonly Theme[] = ["dark", "light", "contrast"];
