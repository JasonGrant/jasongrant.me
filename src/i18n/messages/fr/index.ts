import type { Messages } from "../en";
import { ask } from "./ask";
import { chrome } from "./chrome";
import { config } from "./config";
import { longform } from "./longform";
import { colophon, experience, home, meta, site, work, writing, writingPage } from "./pages";
import { glossary, studies, study } from "./studies";
import { workSection } from "./work";

export const messages = {
  chrome,
  config,
  // The English ask type is made of literals (as const); this keeps the shape check.
  ask: ask as Messages["ask"],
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
} satisfies Messages;
