import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
import { localizedPath } from "@/i18n/paths";
import type { ClientWorkEntry } from "@/lib/work";
import type { CommandPaletteItem } from "@/types/content";
import { roleEntries } from "./roles";
import { site } from "./site";

// "Ask Jason" opens the chat widget. The literal comparison lets a production build
// drop the item with the rest of the widget when the flag is "off"; in "private"
// mode CommandPalette hides it until the browser holds Jason's preview key.
const ASK_BUILT =
  process.env.NEXT_PUBLIC_ASK_JASON === "on" || process.env.NEXT_PUBLIC_ASK_JASON === "private";

// The palette's items, labelled from the catalog. Page links keep the visitor's language;
// external links and product names do not change.
export function buildPaletteItems(
  chrome: Messages["chrome"],
  locale: LocaleCode,
  work: readonly ClientWorkEntry[],
): CommandPaletteItem[] {
  const p = chrome.palette;
  const nav = (label: string, path: string): CommandPaletteItem => ({
    group: "Navigate",
    label,
    hint: p.hints.page,
    action: { kind: "navigate", href: localizedPath(locale, path) },
  });
  // Pages under /work, when released (feature 013, FR-021): each company page in Experience's
  // order, followed by its products and studies, which name their company as their hint.
  const workPages = roleEntries.flatMap((role): CommandPaletteItem[] => {
    const company = work.find((e) => e.id === role.id && e.inPalette);
    if (!company) return [];
    const members = work.filter((e) => e.inPalette && e.companyId === role.id && e.id !== role.id);
    return [company, ...members].map((e) => ({
      group: "Work",
      label: e.title,
      hint: e === company ? p.hints.page : company.title,
      action: { kind: "navigate", href: e.href },
    }));
  });
  const ext = (label: string, href: string): CommandPaletteItem => ({
    group: "External",
    label,
    hint: p.hints.external,
    action: { kind: "open-external", href },
  });
  const cfg = (
    group: "Theme" | "Bar",
    label: string,
    hint: string,
    op: Extract<CommandPaletteItem["action"], { kind: "config" }>["op"],
  ): CommandPaletteItem => ({ group, label, hint, action: { kind: "config", op } });
  const askItem: CommandPaletteItem[] = ASK_BUILT
    ? [
        {
          group: "Meta",
          label: p.items.ask,
          hint: p.hints.chat,
          action: { kind: "open-ask-jason" },
        },
      ]
    : [];
  return [
    // Navigate: page-level only. In-page anchor jumps were removed because labels like
    // "Selected work" and "Experience" are too easy to confuse and miss-click.
    nav(p.items.home, "/"),
    nav(p.items.experience, "/experience"),
    nav(p.items.writing, "/writing"),
    nav(p.items.colophon, "/colophon"),
    ...workPages,
    ext(p.items.github, site.socials.github),
    ext(p.items.linkedin, site.socials.linkedin),
    ext(p.items.substack, site.socials.substack),
    {
      group: "Meta",
      label: p.items.email,
      hint: p.hints.copy,
      action: { kind: "copy", value: site.email },
    },
    {
      group: "Meta",
      label: p.items.resume,
      hint: p.hints.pdf,
      action: { kind: "navigate", href: "/resume.pdf" },
    },
    ...askItem,
    {
      group: "Meta",
      label: p.items.source,
      hint: p.hints.thisPage,
      action: { kind: "view-source" },
    },
    ext(p.items.repo, site.github),
    // The configuration bar, from the keyboard (FR-029).
    cfg("Theme", p.items.themeDark, p.hints.theme, "theme:dark"),
    cfg("Theme", p.items.themeLight, p.hints.theme, "theme:light"),
    cfg("Theme", p.items.themeContrast, p.hints.theme, "theme:contrast"),
    cfg("Bar", p.items.toggleLanguage, p.hints.switch, "toggle:lang"),
    cfg("Bar", p.items.toggleAccessibility, p.hints.switch, "toggle:a11y"),
    cfg("Bar", p.items.toggleInspect, p.hints.switch, "toggle:inspect"),
    cfg("Bar", p.items.toggleGates, p.hints.switch, "toggle:gates"),
    ...(ASK_BUILT ? [cfg("Bar", p.items.toggleAsk, p.hints.switch, "toggle:ask")] : []),
  ];
}
