"use client";

import dynamic from "next/dynamic";

// The interactive parts of the studies, loaded only by the study that shows them. They share one
// route, /work/[slug], and without this every study there would download all of them: a text-only
// brief fell below the speed gate (feature 011). Each still renders on the server, so its first
// state is in the HTML. Only a client module splits its dynamic imports, which is why this is not
// in StudyPage. The internationalization study uses seven of them, so those share one file: seven
// small files cost it more than one.
export const LanguageBreakDemo = dynamic(() =>
  import("./i18nStudyParts").then((m) => m.LanguageBreakDemo),
);
export const TextExpansionDemo = dynamic(() =>
  import("./i18nStudyParts").then((m) => m.TextExpansionDemo),
);
export const WordOrderDemo = dynamic(() => import("./i18nStudyParts").then((m) => m.WordOrderDemo));
export const FormattingDemo = dynamic(() =>
  import("./i18nStudyParts").then((m) => m.FormattingDemo),
);
export const FlagsRuleDemo = dynamic(() => import("./i18nStudyParts").then((m) => m.FlagsRuleDemo));
export const FreeToPaidVariants = dynamic(() =>
  import("./demos/FreeToPaidVariants").then((m) => m.FreeToPaidVariants),
);
export const PrototypeFlag = dynamic(() =>
  import("./demos/PrototypeFlag").then((m) => m.PrototypeFlag),
);
export const VoiceCard = dynamic(() => import("./demos/VoiceCard").then((m) => m.VoiceCard));
export const Player = dynamic(() => import("./i18nStudyParts").then((m) => m.Player));
export const EmailTranslationFlow = dynamic(() =>
  import("./i18nStudyParts").then((m) => m.EmailTranslationFlow),
);
export const AccordionExample = dynamic(() =>
  import("./app-shell/AccordionExample").then((m) => m.AccordionExample),
);
