import type { WorkDemoId } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
import type { ComponentType } from "react";

/** What every block needs from the page: its language, its labels and its link targets. */
export interface BlockCtx {
  locale: LocaleCode;
  labels: Messages["workSection"]["labels"];
  links: Readonly<Record<string, string>>;
  /** Passed in by the route that has demonstrations, so no other page loads their scripts. */
  demos?: Readonly<Record<WorkDemoId, ComponentType>>;
}
