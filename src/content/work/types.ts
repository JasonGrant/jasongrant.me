// The Work section's content model (specs/011-work-section/data-model.md). Structure lives
// here and in the modules beside it; every sentence a visitor reads lives in the message
// catalog, keyed by entry id and block id.

import type { DemoId } from "@/content/studies/types";
import type { ThemeId } from "./index";

/** A demonstration a study can place: those of the full studies, and those built for briefs. */
export type WorkDemoId = DemoId | "free-to-paid-variants" | "prototype-flag" | "voice-card";

export type WorkKind =
  /** An employer's page at /work/<company>, listing its released studies (feature 013). */
  | "company"
  | "studio"
  | "product"
  | "longform"
  | "brief"
  | "full"
  /** The existing replica-kit reference page at /work/spike. English only. */
  | "reference";

export type WorkGroup = "hi-marley" | "klaviyo" | "vertex" | "hypoth";

/**
 * draft: not built, its address is a 404. unlisted: built, noindex, linked from nowhere.
 * released: built, indexable, in the sitemap and linked.
 */
export type WorkState = "draft" | "unlisted" | "released";

export interface YearMonth {
  year: number;
  month: number;
}

export interface WorkEntry {
  id: string;
  /** English path. Localized addresses are derived from it. */
  path: string;
  kind: WorkKind;
  state: WorkState;
  /** Groups the index. Absent for the index itself and for reference pages. */
  group?: WorkGroup;
  /** Drives the trail. Every employer study's parent is its company (feature 013). */
  parent?: string;
  period?: { from: YearMonth; to: YearMonth };
  /** Original publication date, YYYY-MM-DD (moved studies). */
  published?: string;
  firstPublishedOn?: string;
  /** Configuration-bar controls whose popovers point here. */
  backs?: readonly string[];
  /** The page shows images with English text in them, so other languages carry a note. */
  imagesInEnglish?: boolean;
  /** Order within its company: 1 comes first. Unranked entries follow, newest first. */
  rank?: number;
  /** Order on Home. At most three entries carry one. */
  featured?: 1 | 2 | 3;
  /** What the study is evidence for. One to three; never rendered (feature 013, FR-020). */
  themes?: readonly ThemeId[];
}

export type Block =
  | { kind: "heading"; id: string; level: 2 | 3 | 4 }
  | { kind: "paragraph"; id: string }
  | { kind: "list"; id: string; ordered: boolean }
  | { kind: "table"; id: string }
  | { kind: "code"; id: string; lang: string; text: string }
  /** `list`: the quoted passage is a bulleted list rather than paragraphs. */
  | { kind: "quote"; id: string; list?: boolean }
  | {
      kind: "figure";
      id: string;
      src: string;
      width: number;
      height: number;
      recreated?: boolean;
    }
  | { kind: "gallery"; id: string; items: readonly ImageRef[] }
  | ({ kind: "video"; id: string } & VideoRef)
  /** `recreated`: it shows a product screen rebuilt for the study, so it carries the label. */
  | { kind: "demo"; id: string; demo: WorkDemoId; recreated?: boolean }
  | { kind: "next"; id: string; href: string }
  | { kind: "rule"; id: string };

export interface ImageRef {
  id: string;
  src: string;
  width: number;
  height: number;
}

export interface VideoRef {
  src: string;
  poster: string;
  captions: string;
  width: number;
  height: number;
  /** The spoken words, in English. */
  transcript: string;
}

export interface Longform {
  id: string;
  blocks: readonly Block[];
  /** Targets for the <a1>…</a1> markers in the text, so a translation cannot change them. */
  links: Readonly<Record<string, string>>;
}

export interface FigureText {
  /** One sentence, for the image itself. */
  alt: string;
  /** The full text equivalent, shown on request under the figure. */
  description: string;
  caption?: string;
}

export interface TableText {
  caption: string;
  header: string[];
  rows: string[][];
}

/** Text for one block: a rich string, a string per item or paragraph, a figure or a table. */
export type BlockText = string | string[] | FigureText | TableText;

export type LongformText = Record<string, BlockText>;

/** An entry's words in the catalog. `why` and `part` complete the result-first opening of a
 *  brief (contracts/work-content.md). */
export interface EntryText {
  title: string;
  result: string;
  why?: string;
  part?: string;
}
