import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntry } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryTitle, isBuilt, parentsOf } from "@/lib/work";
import styles from "./Trail.module.css";

/** Links to a page's parents, above its title (FR-005). */
export function Trail({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const parents = parentsOf(entry).filter(isBuilt);
  if (parents.length === 0) return null;
  return (
    <nav className={styles.trail} aria-label={getMessages(locale).workSection.labels.breadcrumb}>
      <ol>
        {parents.map((p) => (
          <li key={p.id}>
            <SiteLink href={localizedPath(locale, p.path)}>{entryTitle(p.id, locale)}</SiteLink>
          </li>
        ))}
        <li aria-current="page">{entryTitle(entry.id, locale)}</li>
      </ol>
    </nav>
  );
}
