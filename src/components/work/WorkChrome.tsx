import { ChromeShell } from "@/components/shell/ChromeShell";
import type { WorkEntry } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { getLongform, longformSections } from "@/lib/longform";

function sectionsOf(entry: WorkEntry, locale: LocaleCode): { id: string; label: string }[] {
  const t = getMessages(locale).workSection;
  switch (entry.kind) {
    case "company":
      return [];
    case "studio":
      return [
        { id: "experiments", label: t.studio.experimentsHeading },
        { id: "principles", label: t.studio.principlesHeading },
        { id: "how-it-worked", label: t.studio.modelHeading },
      ];
    case "product":
      if (entry.id === "wayshell") {
        return [
          { id: "what-it-did", label: t.wayshell.didHeading },
          { id: "the-app", label: t.wayshell.screensHeading },
        ];
      }
      if (entry.id === "wren") {
        return [
          { id: "how-it-worked", label: t.wren.didHeading },
          { id: "how-an-episode-was-made", label: t.wren.pipelineHeading },
          { id: "tones-and-voices", label: t.wren.tonesHeading },
          { id: "the-app", label: t.wren.screensHeading },
          { id: "data", label: t.wren.dataHeading },
        ];
      }
      return [
        { id: "what-it-did", label: t.olllo.didHeading },
        { id: "studies", label: t.olllo.studiesHeading },
        { id: "inside-the-app", label: t.olllo.screensHeading },
        { id: "campaign", label: t.olllo.slidesHeading },
      ];
    default: {
      const found = getLongform(entry.id, locale);
      return found ? longformSections(found.study, found.text) : [];
    }
  }
}

/** The site chrome around a page under /work, with the section rail built from its content. */
export function WorkChrome({
  entry,
  locale,
  children,
}: { entry: WorkEntry | undefined; locale: LocaleCode; children: React.ReactNode }) {
  return (
    <ChromeShell locale={locale} sections={entry ? sectionsOf(entry, locale) : []}>
      {children}
    </ChromeShell>
  );
}
