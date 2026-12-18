import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { companyStudies, entryById, entryTitle, isReleased, moreFrom } from "@/lib/work";
import styles from "./MoreFrom.module.css";
import { StudyCard, StudyCards } from "./StudyCard";

/**
 * The end of every study: up to three others from the same company (or product), by rank, and
 * the way to all of them (feature 013, FR-017). Nothing for an unlisted study, which links to
 * nothing (constitution, Work section), or when there is no other study to show.
 */
export function MoreFrom({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const parent = entry.parent ? entryById(entry.parent) : undefined;
  if (!parent || !isReleased(entry) || !isReleased(parent)) return null;
  const others = moreFrom(entry);
  if (others.length === 0) return null;
  const { labels } = getMessages(locale).workSection;
  const name = entryTitle(parent.id, locale);
  return (
    <section className={styles.more} aria-labelledby="more-from-heading">
      <h2 id="more-from-heading" className={styles.heading}>
        {fill(labels.moreFrom, { company: name })}
      </h2>
      <StudyCards>
        {others.map((s) => (
          <StudyCard key={s.id} entry={s} locale={locale} />
        ))}
      </StudyCards>
      <SiteLink href={localizedPath(locale, parent.path)} className={styles.all}>
        {fill(labels.allStudies, {
          count: String(companyStudies(parent.id).length),
          company: name,
        })}
      </SiteLink>
    </section>
  );
}
