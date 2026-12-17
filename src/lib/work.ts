import { type WorkEntryId, workEntries } from "@/content/work";
import type { EntryText, WorkEntry } from "@/content/work/types";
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

const monthsOf = (e: WorkEntry) => (e.period ? e.period.to.year * 12 + e.period.to.month : 0);

/** Ranked entries first, by rank; the rest newest first (data-model.md). */
function byRank(a: WorkEntry, b: WorkEntry): number {
  if (a.rank !== undefined && b.rank !== undefined) return a.rank - b.rank;
  if (a.rank !== undefined) return -1;
  if (b.rank !== undefined) return 1;
  return monthsOf(b) - monthsOf(a);
}

/** A company's or the studio's released children, in order: studies for a company, products
 *  for the studio. */
export function companyStudies(companyId: string): RegisteredEntry[] {
  return childrenOf(companyId).filter(isReleased).sort(byRank);
}

/** How many released studies a company has. For the studio, its products' long-form studies. */
export function studyCount(companyId: string): number {
  const company = entryById(companyId);
  if (company?.kind === "studio") {
    return childrenOf(companyId).reduce(
      (n, product) =>
        n + childrenOf(product.id).filter((e) => isReleased(e) && e.kind === "longform").length,
      0,
    );
  }
  return companyStudies(companyId).length;
}

/** The top `n` of a company's released studies, and how many there are in all. */
export function topStudies(
  companyId: string,
  n = 3,
): { studies: RegisteredEntry[]; total: number } {
  return { studies: companyStudies(companyId).slice(0, n), total: studyCount(companyId) };
}

/** Home's featured studies, in their places. Only released ones show. */
export function featuredStudies(): RegisteredEntry[] {
  return workEntries
    .filter((e) => e.featured !== undefined && isReleased(e))
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
    .slice(0, 3);
}

/** Up to `n` other released studies from the entry's own company or product, for its end. */
export function moreFrom(entry: WorkEntry, n = 3): RegisteredEntry[] {
  if (!entry.parent) return [];
  return companyStudies(entry.parent)
    .filter((e) => e.id !== entry.id)
    .slice(0, n);
}

/** The company (or studio) an entry belongs to, walking up from a product's study. */
export function companyOf(entry: WorkEntry): RegisteredEntry | undefined {
  let at: RegisteredEntry | undefined = entryById(entry.id);
  while (at && at.kind !== "company" && at.kind !== "studio") {
    at = at.parent ? entryById(at.parent) : undefined;
  }
  return at;
}

/** The entry's parents in the registry, outermost first. The trail adds Experience in front. */
export function parentsOf(entry: WorkEntry): RegisteredEntry[] {
  const out: RegisteredEntry[] = [];
  let at = entry.parent ? entryById(entry.parent) : undefined;
  while (at) {
    out.unshift(at);
    at = at.parent ? entryById(at.parent) : undefined;
  }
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

/** What client components may know about an entry: never anything about a draft. */
export interface ClientWorkEntry {
  id: WorkEntryId;
  title: string;
  href: string;
  released: boolean;
  /** Shown in the command palette: released company pages, the studio, products and studies. */
  inPalette: boolean;
  /** The company or studio it belongs to, by id; its own id for a company or the studio. */
  companyId?: string;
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
        inPalette: isReleased(e) && e.kind !== "reference",
        companyId: companyOf(e)?.id,
      },
    ];
  });
}
