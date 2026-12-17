import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { companyOf, entryText, entryTitle } from "@/lib/work";
import classNames from "classnames";
import styles from "./StudyCard.module.css";

/**
 * One study as a card: its title (the only link), its one-sentence result and its dates. The
 * same card on Experience, a company page and the end of a study (feature 013,
 * contracts/page-content.md). `compact`, on Home, drops the dates and names the company.
 * `data-card` keeps a card's result out of the duplication check: it points at the study, it
 * doesn't own the words. `level` keeps the heading order: h2 where nothing above is a heading
 * (Home, Experience, a company page), h3 under a section heading (More from).
 */
export function StudyCard({
  entry,
  locale,
  compact = false,
  level = "h3",
  detailDepth,
}: {
  entry: WorkEntry;
  locale: LocaleCode;
  compact?: boolean;
  level?: "h2" | "h3" | "h4";
  /** The depth at which the result and dates join; the title always shows. */
  detailDepth?: 2 | 3;
}) {
  const text = entryText(entry.id, locale);
  if (!text) return null;
  const Tag = level;
  const f = createFormatter(locale);
  const { labels } = getMessages(locale).workSection;
  const company = compact ? companyOf(entry) : undefined;
  return (
    <li className={classNames(styles.card, { [styles.compact]: compact })} data-card="">
      <Tag className={styles.name}>
        <SiteLink href={localizedPath(locale, entry.path)}>{text.title}</SiteLink>
      </Tag>
      <p className={styles.result} data-depth={detailDepth}>
        {text.result}
      </p>
      {company ? <p className={styles.meta}>{entryTitle(company.id, locale)}</p> : null}
      {!compact && entry.period ? (
        <p className={styles.meta} data-depth={detailDepth}>
          {fill(labels.period, {
            from: f.monthYear(entry.period.from.year, entry.period.from.month, "long"),
            to: f.monthYear(entry.period.to.year, entry.period.to.month, "long"),
          })}
        </p>
      ) : null}
    </li>
  );
}

/** A list of cards. The list carries the spacing and the rules between cards. */
export function StudyCards({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <ul className={styles.cards} aria-label={label}>
      {children}
    </ul>
  );
}
