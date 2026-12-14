import { type WorkEntryId, workEntries } from "@/content/work";
import type { EntryText, WorkEntry, WorkGroup } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";

// Lookups over the work registry. Server-side only, like the registry itself.

export type RegisteredEntry = WorkEntry & { id: WorkEntryId };

export const isBuilt = (e: WorkEntry): boolean => e.state !== "draft";
export const isReleased = (e: WorkEntry): boolean => e.state === "released";

export function entryById(id: string): RegisteredEntry | undefined {
  return workEntries.find((e) => e.id === id);
}

/** A built entry by its English path. Drafts are not found: their address is a 404. */
export function builtEntryByPath(path: string): RegisteredEntry | undefined {
  return workEntries.find((e) => e.path === path && isBuilt(e));
}

export function releasedEntries(): RegisteredEntry[] {
  return workEntries.filter(isReleased);
}

export function childrenOf(id: string): RegisteredEntry[] {
  return workEntries.filter((e) => e.parent === id);
}

/** The order groups take on the index (contracts/work-content.md). */
const GROUP_ORDER: readonly WorkGroup[] = ["hi-marley", "klaviyo", "vertex", "hypoth"];

const monthsOf = (e: WorkEntry) => (e.period ? e.period.to.year * 12 + e.period.to.month : 0);

/** Released entries with no parent, by group, newest first. Groups with none are left out. */
export function releasedByGroup(): { group: WorkGroup; entries: RegisteredEntry[] }[] {
  return GROUP_ORDER.map((group) => ({
    group,
    entries: releasedEntries()
      .filter((e) => e.group === group && !e.parent)
      .sort((a, b) => monthsOf(b) - monthsOf(a)),
  })).filter((g) => g.entries.length > 0);
}

/** The entry's parents, outermost first, starting at /work. */
export function parentsOf(entry: WorkEntry): RegisteredEntry[] {
  const out: RegisteredEntry[] = [];
  let at = entry.parent ? entryById(entry.parent) : undefined;
  while (at) {
    out.unshift(at);
    at = at.parent ? entryById(at.parent) : undefined;
  }
  const index = entryById("work");
  if (index && entry.id !== "work") out.unshift(index);
  return out;
}

/** An entry's title and one-sentence result in a language. Drafts may have none. */
export function entryText(id: string, locale: LocaleCode): EntryText | undefined {
  const entries: Record<string, EntryText> = getMessages(locale).workSection.entries;
  return entries[id];
}

export function entryTitle(id: string, locale: LocaleCode): string {
  return entryText(id, locale)?.title ?? id;
}

/** The address of a released entry in a language, or undefined. Pages link through this, so
 *  nothing points at a page that is not released. */
export function releasedHref(id: WorkEntryId, locale: LocaleCode): string | undefined {
  const e = entryById(id);
  return e && isReleased(e) ? localizedPath(locale, e.path) : undefined;
}

/** A company's released studies, newest first. The studio's are inside its products, so they come
 *  one list per product, with the product they belong to. */
export function releasedStudies(
  group: string,
): { product?: RegisteredEntry; studies: RegisteredEntry[] }[] {
  if (group !== "hypoth") {
    const studies = releasedByGroup().find((g) => g.group === group)?.entries ?? [];
    return studies.length > 0 ? [{ studies }] : [];
  }
  return releasedEntries()
    .filter((e) => e.kind === "product")
    .map((product) => ({
      product,
      studies: childrenOf(product.id).filter((e) => isReleased(e) && e.kind === "longform"),
    }))
    .filter((g) => g.studies.length > 0);
}

/** What client components may know about an entry: never anything about a draft. */
export interface ClientWorkEntry {
  id: WorkEntryId;
  title: string;
  href: string;
  released: boolean;
  /** Shown in the command palette: the index, the studio and the products. */
  inPalette: boolean;
}

export function clientWork(locale: LocaleCode): ClientWorkEntry[] {
  return workEntries.filter(isBuilt).flatMap((e) => {
    const t = entryText(e.id, locale);
    if (!t) return [];
    return [
      {
        id: e.id,
        title: t.title,
        href: localizedPath(locale, e.path),
        released: isReleased(e),
        inPalette:
          isReleased(e) && (e.kind === "index" || e.kind === "studio" || e.kind === "product"),
      },
    ];
  });
}
