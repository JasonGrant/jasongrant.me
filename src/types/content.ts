export type MarkRef =
  | { kind: "logo"; key: "marley" | "klaviyo" | "vertex" | "hypoth" | "olllo" | "wren" }
  | { kind: "monogram"; letter: string; style: "solid" | "outline" | "accent" };

export interface WorkLink {
  /** Key into the catalog's work.links; the visible label is translated. */
  id: string;
  href: string;
  external?: boolean;
  pending?: boolean;
}

export interface HypothExperiment {
  /** Key into the catalog's work.experiments. */
  id: "wren" | "olllo";
  index: string;
  name: string;
  href: string;
  mark: MarkRef;
  links?: WorkLink[];
  /** No longer running: shown only at the deepest level. */
  closed?: boolean;
}

export interface WorkEntry {
  id: string;
  org: string;
  orgHref?: string;
  external?: boolean;
  mark?: MarkRef;
  /** Years only; the visible range is formatted per language. Role, stage and prose live
   *  in the message catalog under work.entries[id]. */
  dates: { from: number; to: number | "present" };
  links?: WorkLink[];
  experiments?: HypothExperiment[];
}

export interface WritingEntry {
  title: string;
  isoDate: string;
  href: string;
  selected?: boolean;
}

export type NowFragment =
  | string
  | { kind: "link"; label: string; href: string; external?: boolean };

export type NowLine = NowFragment[];

export type PaletteAction =
  | { kind: "scroll-to"; targetId: string }
  | { kind: "navigate"; href: string }
  | { kind: "open-external"; href: string }
  | { kind: "copy"; value: string }
  | { kind: "view-source" }
  | { kind: "open-ask-jason" }
  | {
      kind: "config";
      op:
        | "theme:dark"
        | "theme:light"
        | "theme:contrast"
        | "toggle:lang"
        | "toggle:a11y"
        | "toggle:inspect"
        | "toggle:gates"
        | "toggle:ask";
    };

export interface CommandPaletteItem {
  group: "Navigate" | "Work" | "External" | "Meta" | "Theme" | "Bar";
  label: string;
  hint: string;
  action: PaletteAction;
}
