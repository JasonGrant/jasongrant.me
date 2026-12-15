// Long-form study text, one file per study, keyed by registry id.
import type * as En from "../en/longform";
import { ascentDesignSystem } from "./work-ascent-design-system";
import { callVoicemailCards } from "./work-call-voicemail-cards";
import { designQualityAtScale } from "./work-design-quality-at-scale";
import { fidelityByIntent } from "./work-fidelity-by-intent";
import { freeToPaidExperiments } from "./work-free-to-paid-experiments";
import { aiProductCraft } from "./work-olllo-ai-product-craft";
import { architectureAndTechnology } from "./work-olllo-architecture-and-technology";
import { cultureAsCode } from "./work-olllo-culture-as-code";
import { designSystemAcrossWebAndNative } from "./work-olllo-design-system-across-web-and-native";
import { growthEngineeringExperiments } from "./work-olllo-growth-engineering-experiments";
import { theHonestPostMortem } from "./work-olllo-the-honest-post-mortem";
import { peopleSystems } from "./work-people-systems";

export const longform = {
  "olllo/the-honest-post-mortem": theHonestPostMortem,
  "olllo/culture-as-code": cultureAsCode,
  "olllo/ai-product-craft": aiProductCraft,
  "olllo/architecture-and-technology": architectureAndTechnology,
  "olllo/growth-engineering-experiments": growthEngineeringExperiments,
  "olllo/design-system-across-web-and-native": designSystemAcrossWebAndNative,
  "ascent-design-system": ascentDesignSystem,
  "design-quality-at-scale": designQualityAtScale,
  "free-to-paid-experiments": freeToPaidExperiments,
  "people-systems": peopleSystems,
  "fidelity-by-intent": fidelityByIntent,
  "call-voicemail-cards": callVoicemailCards,
} satisfies Record<keyof typeof En.longform, unknown>;
