import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { entryText } from "@/lib/work";
import styles from "./LongformPage.module.css";

/** The result-first opening of a brief: title, result, why it mattered, my part, then company
 *  and period (contracts/work-content.md, "Study top"). */
export function StudyTop({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const text = entryText(entry.id, locale);
  if (!text) return null;
  const { groups, labels } = getMessages(locale).workSection;
  const f = createFormatter(locale);
  const meta = [
    entry.group ? groups[entry.group] : null,
    entry.period
      ? fill(labels.period, {
          from: f.monthYear(entry.period.from.year, entry.period.from.month, "long"),
          to: f.monthYear(entry.period.to.year, entry.period.to.month, "long"),
        })
      : null,
  ].filter(Boolean);
  return (
    <>
      <h1 className={styles.title}>{text.title}</h1>
      {[text.result, text.why, text.part].map((line) =>
        line ? (
          <p key={line} className={styles.lede}>
            {line}
          </p>
        ) : null,
      )}
      {meta.length > 0 ? <p className={styles.meta}>{meta.join(" · ")}</p> : null}
    </>
  );
}
