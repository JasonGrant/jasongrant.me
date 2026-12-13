import type { Messages } from "../en";
import { ask } from "./ask";
import { chrome } from "./chrome";
import { config } from "./config";
import { colophon, experience, home, meta, site, work, writing, writingPage } from "./pages";
import { glossary, studies, study } from "./studies";

export const messages = {
  chrome,
  config,
  // The English ask type is made of literals (as const); this keeps the shape check.
  ask: ask as Messages["ask"],
  site,
  meta,
  home,
  work,
  writing,
  experience,
  writingPage,
  colophon,
  studies,
  glossary,
  study,
} satisfies Messages;
