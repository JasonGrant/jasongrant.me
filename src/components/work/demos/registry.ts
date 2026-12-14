import type { WorkDemoId } from "@/content/work/types";
import type { ComponentType } from "react";
import {
  FlagsRuleDemo,
  FormattingDemo,
  FreeToPaidVariants,
  LanguageBreakDemo,
  PrototypeFlag,
  TextExpansionDemo,
  VoiceCard,
  WordOrderDemo,
} from "../lazy";

/** Every demonstration a study can name, shared by full studies and briefs. */
export const DEMO_COMPONENTS: Record<
  WorkDemoId,
  ComponentType<{ annotationLinks?: Record<string, string> }>
> = {
  "language-break": LanguageBreakDemo,
  "text-expansion": TextExpansionDemo,
  "word-order": WordOrderDemo,
  formatting: FormattingDemo,
  "flags-rule": FlagsRuleDemo,
  "free-to-paid-variants": FreeToPaidVariants,
  "prototype-flag": PrototypeFlag,
  "voice-card": VoiceCard,
};
