import type { Messages } from "../en";
import { ask } from "./ask";
import { chrome } from "./chrome";
import { config } from "./config";
import { longform } from "./longform";
import { colophon, experience, home, meta, site, work, writing, writingPage } from "./pages";
import { glossary, studies, study } from "./studies";
import { workSection } from "./work";

// `ask` in the English catalog has literal types (see ./ask.ts), so widen before checking.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export const messages = {
  chrome,
  config,
  ask,
  site,
  meta,
  home,
  work,
  workSection,
  longform,
  writing,
  experience,
  writingPage,
  colophon,
  studies,
  glossary,
  study,
} satisfies Widen<Messages>;
