import { ascentDesignSystem } from "@/content/work/ascent-design-system";
import { callVoicemailCards } from "@/content/work/call-voicemail-cards";
import { designQualityAtScale } from "@/content/work/design-quality-at-scale";
import { fidelityByIntent } from "@/content/work/fidelity-by-intent";
import { freeToPaidExperiments } from "@/content/work/free-to-paid-experiments";
import { aiProductCraft } from "@/content/work/hypoth/olllo/ai-product-craft";
import { architectureAndTechnology } from "@/content/work/hypoth/olllo/architecture-and-technology";
import { cultureAsCode } from "@/content/work/hypoth/olllo/culture-as-code";
import { designSystemAcrossWebAndNative } from "@/content/work/hypoth/olllo/design-system-across-web-and-native";
import { growthEngineeringExperiments } from "@/content/work/hypoth/olllo/growth-engineering-experiments";
import { theHonestPostMortem } from "@/content/work/hypoth/olllo/the-honest-post-mortem";
import { peopleSystems } from "@/content/work/people-systems";
import type { Longform, LongformText } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { stripTags } from "@/i18n/rich";
import { getMessages } from "@/i18n/t";

const LONGFORMS: readonly Longform[] = [
  theHonestPostMortem,
  cultureAsCode,
  aiProductCraft,
  architectureAndTechnology,
  growthEngineeringExperiments,
  designSystemAcrossWebAndNative,
  ascentDesignSystem,
  designQualityAtScale,
  freeToPaidExperiments,
  peopleSystems,
  fidelityByIntent,
  callVoicemailCards,
];

export function getLongform(
  id: string,
  locale: LocaleCode,
): { study: Longform; text: LongformText } | undefined {
  const study = LONGFORMS.find((l) => l.id === id);
  const texts: Record<string, LongformText> = getMessages(locale).longform;
  const text = texts[id];
  return study && text ? { study, text } : undefined;
}

/** The section rail's entries: the shallowest heading level used more than once. */
export function longformSections(
  study: Longform,
  text: LongformText,
): { id: string; label: string }[] {
  const headings = study.blocks.filter((b) => b.kind === "heading");
  const level = [2, 3, 4].find((l) => headings.filter((h) => h.level === l).length > 1) ?? 2;
  return headings
    .filter((h) => h.level === level)
    .map((h) => ({ id: h.id, label: stripTags(String(text[h.id])) }));
}
