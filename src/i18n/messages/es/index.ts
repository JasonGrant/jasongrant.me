import type { Messages } from "../en";
import { type Wide, ask } from "./ask";
import { chrome } from "./chrome";
import { config } from "./config";
import { longform } from "./longform";
import { colophon, experience, home, meta, site, work, writing, writingPage } from "./pages";
import { glossary, studies, study } from "./studies";
import { workSection } from "./work";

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
} satisfies Omit<Messages, "ask"> & { ask: Wide<Messages["ask"]> };
