import { inspectable } from "@/components/config/inspectable";
import { OrgName } from "@/components/home/OrgName";
import { MarkTile } from "@/components/primitives/MarkTile";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { type Msg, msg } from "@/i18n/t";
import { entryById, entryText, isReleased } from "@/lib/work";
import type { RoleEntry } from "@/types/content";
import classNames from "classnames";
import { Deepening } from "../primitives/Deepening";
import styles from "./ExperienceEntry.module.css";
import { RoleTopStudies } from "./RoleTopStudies";

/** Results shown at Read; the rest join at Everything. */
const READ_RESULTS = 2;

export function ExperienceEntry({
  entry,
  m,
  f,
  first = false,
}: { entry: RoleEntry; m: Messages; f: Formatter; first?: boolean }) {
  const text = m.work.entries[entry.id as keyof Messages["work"]["entries"]];
  const results = text.results as Msg[];
  // A company with a released page leads with its intro at Skim; the role's own summary joins at
  // Read (Jason, 2026-12-17). The intro is the company entry's one-sentence result, so it lives
  // once in the catalog and the company page uses it only for its search description.
  const page = entryById(entry.id);
  const intro =
    page?.kind === "company" && isReleased(page) ? entryText(page.id, f.code)?.result : undefined;
  const summary = intro
    ? [intro, `${msg(text.skim, f)} ${msg(text.read, f)}`]
    : [msg(text.skim, f), msg(text.read, f)];
  return (
    <article
      className={classNames(styles.entry, { [styles.first]: first })}
      id={entry.id}
      {...inspectable("ExperienceEntry", "src/components/experience/ExperienceEntry.tsx", {
        id: entry.id,
        org: entry.org,
      })}
    >
      <div className={styles.meta}>
        <span className={styles.org}>
          {entry.mark && <MarkTile mark={entry.mark} title={entry.org} />}
          <OrgName entry={entry} locale={f.code} />
        </span>
        <span className={styles.role}>{text.role}</span>
        <span className={styles.dates}>
          {f.yearRange(entry.dates.from, entry.dates.to, m.work.present)}
        </span>
        {text.stage && <span className={styles.stage}>{text.stage}</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.summary}>
          <Deepening parts={summary} />
        </p>
        <ul className={styles.bullets} data-depth="2">
          {results.map((bullet, i) => {
            const t = msg(bullet, f);
            return (
              <li
                key={t.slice(0, 40)}
                className={styles.bullet}
                data-depth={i < READ_RESULTS ? 2 : 3}
              >
                <span>{t}</span>
              </li>
            );
          })}
        </ul>
        <RoleTopStudies company={entry.id} locale={f.code} />
      </div>
    </article>
  );
}
