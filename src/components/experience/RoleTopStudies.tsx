import { SiteLink } from "@/components/primitives/SiteLink";
import { StudyCard, StudyCards } from "@/components/work/StudyCard";
import { fill } from "@/i18n/fill";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryById, entryTitle, isReleased, topStudies } from "@/lib/work";
import styles from "./RoleTopStudies.module.css";

/** How many studies a role shows before "All N" (feature 013, FR-015). */
const TOP = 3;

/**
 * A role's top studies on Experience, by rank, then "All N <company> case studies" when there are
 * more. For the studio, the cards are its products and N counts their long-form studies. Nothing
 * shows until the company has a released study (spec, edge cases).
 */
export function RoleTopStudies({ company, locale }: { company: string; locale: LocaleCode }) {
  const page = entryById(company);
  if (!page || !isReleased(page)) return null;
  const { studies, total } = topStudies(company, TOP);
  if (studies.length === 0) return null;
  const { labels } = getMessages(locale).workSection;
  const name = entryTitle(company, locale);
  const showAll = page.kind === "studio" || total > TOP;
  return (
    // Titles show at Skim, so a skimmed role still names its proof; results join at Read.
    <div className={styles.top}>
      <StudyCards>
        {studies.map((s) => (
          <StudyCard key={s.id} entry={s} locale={locale} level="h2" detailDepth={2} />
        ))}
      </StudyCards>
      {showAll ? (
        <SiteLink href={localizedPath(locale, page.path)} className={styles.all}>
          {fill(labels.allStudies, { count: String(total), company: name })}
        </SiteLink>
      ) : null}
    </div>
  );
}
