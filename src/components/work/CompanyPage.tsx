import { SiteLink } from "@/components/primitives/SiteLink";
import { roleEntries } from "@/content/roles";
import type { WorkEntry } from "@/content/work/types";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import { companyStudies, entryText } from "@/lib/work";
import classNames from "classnames";
import styles from "./LongformPage.module.css";
import { StudyCard, StudyCards } from "./StudyCard";
import { Trail } from "./Trail";

/**
 * A company's page: every released study, ranked ones first (feature 013, FR-016). The role
 * itself is told on Experience, so this page names it in one line and links there
 * (contracts/page-content.md).
 */
export function CompanyPage({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const m = getMessages(locale);
  const f = createFormatter(locale);
  const text = entryText(entry.id, locale);
  const role = roleEntries.find((r) => r.id === entry.id);
  const roleText = m.work.entries[entry.id as keyof typeof m.work.entries];
  const studies = companyStudies(entry.id);
  return (
    <article className={classNames(styles.page, petronaUpright.variable)}>
      <Trail entry={entry} locale={locale} />
      <h1 className={styles.title}>{text?.title}</h1>
      {role && roleText ? (
        <p className={styles.meta}>
          <SiteLink href={localizedPath(locale, `/experience#${entry.id}`)}>
            {roleText.role} · {f.yearRange(role.dates.from, role.dates.to, m.work.present)}
          </SiteLink>
        </p>
      ) : null}
      {text ? <p className={styles.lede}>{text.result}</p> : null}
      <StudyCards>
        {studies.map((s) => (
          <StudyCard key={s.id} entry={s} locale={locale} level="h2" />
        ))}
      </StudyCards>
    </article>
  );
}
