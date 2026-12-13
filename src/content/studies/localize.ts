import { glossary } from "./glossary";
import type { CaseStudy, ContentBlock, GlossaryTermId, RichText } from "./types";

// The translatable text of a study, pulled out of the English source in src/content/studies
// so the English prose lives in one place. The message catalog's `studies` section is this
// extraction for English; each other language writes the same shape (FR-014). Structure
// (block order and kinds, ids, figures, anchors, durations, hrefs) stays in the source.

export interface BlockText {
  heading?: string;
  navLabel?: string;
  body?: RichText;
  intro?: RichText;
  list?: string[];
  subheading?: string;
  calloutFigure?: string;
  calloutText?: string;
  calloutSource?: string;
  imageAlt?: string;
  imageCaption?: string;
  midFigure?: string;
  sideFigure?: string;
  caption?: string;
  staticDescription?: string;
  staticCaption?: string;
  title?: string;
  steps?: { caption: string; narrationText: string }[];
}

export interface StudyText {
  title: string;
  description: string;
  role: string;
  timelineLabel?: string;
  milestones: string[];
  blocks: Record<string, BlockText>;
}

function drop<T extends object>(o: T): T {
  for (const k of Object.keys(o) as (keyof T)[]) if (o[k] === undefined) delete o[k];
  return o;
}

function blockText(b: ContentBlock): BlockText {
  switch (b.kind) {
    case "prose":
      return drop({
        heading: b.heading,
        navLabel: b.navLabel,
        body: b.body,
        list: b.list,
        subheading: b.subheading?.text,
        calloutFigure: b.callout?.figure,
        calloutText: b.callout?.text,
        calloutSource: b.callout?.source?.label,
        imageAlt: b.image?.alt,
        imageCaption: b.image?.caption,
        midFigure: b.midFigure?.staticDescription,
        sideFigure: b.sideFigure?.staticDescription,
      });
    case "demo":
      return drop({
        intro: b.intro,
        calloutFigure: b.callout?.figure,
        calloutText: b.callout?.text,
        calloutSource: b.callout?.source?.label,
        staticCaption: b.staticCaption,
      });
    case "walkthrough":
      return {
        title: b.title,
        steps: b.steps.map((s) => ({ caption: s.caption, narrationText: s.narrationText })),
      };
    case "email-flow":
      return { heading: b.heading };
    case "figure":
      return drop({
        heading: b.heading,
        navLabel: b.navLabel,
        intro: b.intro,
        calloutFigure: b.callout?.figure,
        calloutText: b.callout?.text,
        calloutSource: b.callout?.source?.label,
        caption: b.caption,
        staticDescription: b.staticDescription,
      });
  }
}

export function extractStudyText(study: CaseStudy): StudyText {
  const blocks: Record<string, BlockText> = {};
  for (const b of study.blocks) blocks[b.id] = blockText(b);
  return drop({
    title: study.title,
    description: study.description,
    role: study.role,
    timelineLabel: study.timelineLabel,
    milestones: study.milestones.map((m) => m.label),
    blocks,
  });
}

function localizeBlock(b: ContentBlock, t: BlockText | undefined): ContentBlock {
  if (!t) return b;
  const callout = <
    C extends { figure: string; text: string; source?: { label: string; href: string } },
  >(
    c: C | undefined,
  ): C | undefined =>
    c
      ? {
          ...c,
          figure: t.calloutFigure ?? c.figure,
          text: t.calloutText ?? c.text,
          ...(c.source
            ? { source: { ...c.source, label: t.calloutSource ?? c.source.label } }
            : {}),
        }
      : c;
  switch (b.kind) {
    case "prose":
      return {
        ...b,
        heading: t.heading ?? b.heading,
        navLabel: t.navLabel ?? b.navLabel,
        body: t.body ?? b.body,
        list: t.list ?? b.list,
        subheading: b.subheading
          ? { ...b.subheading, text: t.subheading ?? b.subheading.text }
          : undefined,
        callout: callout(b.callout),
        image: b.image
          ? {
              ...b.image,
              alt: t.imageAlt ?? b.image.alt,
              caption: t.imageCaption ?? b.image.caption,
            }
          : undefined,
        midFigure: b.midFigure
          ? { ...b.midFigure, staticDescription: t.midFigure ?? b.midFigure.staticDescription }
          : undefined,
        sideFigure: b.sideFigure
          ? { ...b.sideFigure, staticDescription: t.sideFigure ?? b.sideFigure.staticDescription }
          : undefined,
      };
    case "demo":
      return {
        ...b,
        intro: t.intro ?? b.intro,
        callout: callout(b.callout),
        staticCaption: t.staticCaption ?? b.staticCaption,
      };
    case "walkthrough":
      return {
        ...b,
        title: t.title ?? b.title,
        steps: b.steps.map((s, i) => ({
          ...s,
          caption: t.steps?.[i]?.caption ?? s.caption,
          narrationText: t.steps?.[i]?.narrationText ?? s.narrationText,
        })),
      } as ContentBlock;
    case "email-flow":
      return { ...b, heading: t.heading ?? b.heading };
    case "figure":
      return {
        ...b,
        heading: t.heading ?? b.heading,
        navLabel: t.navLabel ?? b.navLabel,
        intro: t.intro ?? b.intro,
        callout: callout(b.callout),
        caption: t.caption ?? b.caption,
        staticDescription: t.staticDescription ?? b.staticDescription,
      };
  }
}

/** The study with its translatable text replaced by `text`. English passes its own extraction. */
export function localizeStudy(study: CaseStudy, text: StudyText): CaseStudy {
  return {
    ...study,
    title: text.title,
    description: text.description,
    role: text.role,
    timelineLabel: text.timelineLabel ?? study.timelineLabel,
    milestones: study.milestones.map((m, i) => ({ ...m, label: text.milestones[i] ?? m.label })),
    blocks: study.blocks.map((b) => localizeBlock(b, text.blocks[b.id])),
  };
}

export type GlossaryText = Record<GlossaryTermId, { label: string; definition: string }>;

export function extractGlossaryText(): GlossaryText {
  const out = {} as GlossaryText;
  for (const [id, e] of Object.entries(glossary)) {
    out[id as GlossaryTermId] = { label: e.label, definition: e.definition };
  }
  return out;
}
