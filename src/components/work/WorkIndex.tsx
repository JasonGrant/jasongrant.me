import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import { childrenOf, entryText, isReleased, releasedByGroup } from "@/lib/work";
import styles from "./WorkIndex.module.css";

function Entry({
  entry,
  locale,
  level,
}: { entry: WorkEntry; locale: LocaleCode; level: "h3" | "h4" | "h5" }) {
  const text = entryText(entry.id, locale);
  if (!text) return null;
  const Tag = level;
  const f = createFormatter(locale);
  const { labels } = getMessages(locale).workSection;
  const nested = level === "h5";
  const children = childrenOf(entry.id).filter(isReleased);
  return (
    <li className={nested ? styles.study : styles.entry}>
      <Tag className={styles.name}>
        <SiteLink href={localizedPath(locale, entry.path)}>{text.title}</SiteLink>
      </Tag>
      {/* A study inside a product adds its line at Read; everything else shows its result at Skim. */}
      <p className={styles.result} data-depth={nested ? 2 : undefined}>
        {text.result}
      </p>
      {text.why ? (
        <p className={styles.result} data-depth="2">
          {text.why}
        </p>
      ) : null}
      {text.part ? (
        <p className={styles.result} data-depth="3">
          {text.part}
        </p>
      ) : null}
      {entry.period && !nested ? (
        <p className={styles.meta}>
          {fill(labels.period, {
            from: f.monthYear(entry.period.from.year, entry.period.from.month, "long"),
            to: f.monthYear(entry.period.to.year, entry.period.to.month, "long"),
          })}
        </p>
      ) : null}
      {children.length > 0 ? (
        <ul className={styles.children}>
          {children.map((c) => (
            <Entry key={c.id} entry={c} locale={locale} level={level === "h3" ? "h4" : "h5"} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** The /work page: every released entry, by company or studio, one click away (FR-001). */
export function WorkIndex({ locale }: { locale: LocaleCode }) {
  const { index: t, groups } = getMessages(locale).workSection;
  return (
    <>
      <header className={petronaUpright.variable}>
        <h1 className={styles.h1}>{t.title}</h1>
        <p className={styles.lede}>
          {t.lede} <span data-depth="3">{t.more}</span>
        </p>
      </header>
      {releasedByGroup().map(({ group, entries }) => (
        <section key={group} className={styles.group} id={group} aria-labelledby={`${group}-h`}>
          <h2 id={`${group}-h`} className={styles.groupName}>
            {groups[group]}
          </h2>
          <ul className={styles.entries}>
            {entries.map((e) => (
              <Entry key={e.id} entry={e} locale={locale} level="h3" />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
