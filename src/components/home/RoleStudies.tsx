import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryTitle, releasedStudies } from "@/lib/work";
import Link from "next/link";
import styles from "./RoleEntry.module.css";

/** Links to a role's released case studies. Nothing until one is released (FR-056). */
export function RoleStudies({ group, locale }: { group: string; locale: LocaleCode }) {
  const studies = releasedStudies(group);
  if (studies.length === 0) return null;
  return (
    <p className={styles.studies}>
      <span>{getMessages(locale).workSection.index.studies}</span>
      {studies.map((s) => (
        <Link key={s.id} href={localizedPath(locale, s.path)}>
          {entryTitle(s.id, locale)}
        </Link>
      ))}
    </p>
  );
}
