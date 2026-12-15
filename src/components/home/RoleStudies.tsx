import { SiteLink } from "@/components/primitives/SiteLink";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryTitle, releasedStudies } from "@/lib/work";
import styles from "./RoleStudies.module.css";

/** A role's released case studies, one to a line. Nothing until one is released (FR-056). */
export function RoleStudies({ group, locale }: { group: string; locale: LocaleCode }) {
  const label = getMessages(locale).workSection.index.studies;
  return releasedStudies(group).map(({ product, studies }) => {
    const id = `${product?.id ?? group}-studies`;
    return (
      <div key={id} className={styles.studies}>
        <p id={id} className={styles.label}>
          {product ? `${label} · ${entryTitle(product.id, locale)}` : label}
        </p>
        <ul aria-labelledby={id} className={styles.list}>
          {studies.map((s) => (
            <li key={s.id}>
              <SiteLink href={localizedPath(locale, s.path)}>{entryTitle(s.id, locale)}</SiteLink>
            </li>
          ))}
        </ul>
      </div>
    );
  });
}
