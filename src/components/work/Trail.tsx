import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntry } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryTitle, isBuilt, parentsOf } from "@/lib/work";
import styles from "./Trail.module.css";

/** Links to a page's parents, above its title. It starts at Experience, the page /work leads to
 *  (feature 013, FR-013), then the built parents: Experience › Hi Marley › the study. */
export function Trail({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const m = getMessages(locale);
  const parents = parentsOf(entry).filter(isBuilt);
  return (
    <nav className={styles.trail} aria-label={m.workSection.labels.breadcrumb}>
      <ol>
        <li>
          <SiteLink href={localizedPath(locale, "/experience")}>
            {m.chrome.palette.items.experience}
          </SiteLink>
        </li>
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
