import { appShellStudy } from "@/content/studies/app-shell";
import { internationalizationStudy } from "@/content/studies/internationalization";
import { extractGlossaryText, extractStudyText } from "@/content/studies/localize";
import type { StudyText } from "@/content/studies/localize";

// The English study prose is the source in src/content/studies; this catalog section is its
// extraction, so the prose lives in one place. Each other language writes the same shape.
// Walkthrough captions and narration are prose and are translated. The recreated product
// screens, concept demos and figures inside the studies are not (spec Non-Goals) and render
// with lang="en".
export const studies: Record<"internationalization" | "app-shell", StudyText> = {
  internationalization: extractStudyText(internationalizationStudy),
  "app-shell": extractStudyText(appShellStudy),
};

export const glossary = extractGlossaryText();

export const study = {
  caseStudy: "Case study",
  company: "Company",
  role: "Role",
  timeline: "Timeline",
  timelineLabel: "Project timeline",
  timelineRange: "{from} to {to}",
  seeItBreak: "See it break",
  textExpansion: "Text expansion",
  wordOrder: "Word order",
  formatting: "Formatting",
  culturalElements: "Cultural elements",
  needsScripting: "(interactive version requires JavaScript.)",
  // The recreated product screens stay in English in every language.
  screensNote: "The product screens in this study are shown in English.",
  player: {
    prev: "◁ Prev",
    next: "Next ▷",
    pause: "❚❚ Pause",
    play: "▷ Play walkthrough",
    restart: "↻ Restart",
    stop: "◻ Stop",
    transcript: "Transcript",
    stepThrough: "Step through",
    playing: "Playing",
    paused: "Paused",
    complete: "Complete",
    interactive: "Interactive",
    live: "{status} (step {n} of {total}): {caption}",
  },
};
