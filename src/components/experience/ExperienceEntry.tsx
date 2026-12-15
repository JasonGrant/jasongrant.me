import { inspectable } from "@/components/config/inspectable";
import { OrgName } from "@/components/home/OrgName";
import { RoleStudies } from "@/components/home/RoleStudies";
import { MarkTile } from "@/components/primitives/MarkTile";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { type Msg, msg } from "@/i18n/t";
import { releasedHref } from "@/lib/work";
import type { RoleEntry } from "@/types/content";
import classNames from "classnames";
import { Fragment } from "react";
import { Deepening } from "../primitives/Deepening";
import styles from "./ExperienceEntry.module.css";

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
          <Deepening parts={[msg(text.skim, f), msg(text.read, f)]} />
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
        <RoleStudies group={entry.id} locale={f.code} />
        {entry.experiments && entry.experiments.length > 0 && (
          <div className={styles.experimentsLine} data-depth="2">
            {m.experience.currentExperiments}{" "}
            {entry.experiments.map((exp, i) => {
              const stage = m.work.experiments[exp.id].stage;
              const href = releasedHref(exp.id, f.code);
              return (
                <Fragment key={exp.name}>
                  {i > 0 && ", "}
                  {href ? <SiteLink href={href}>{exp.name}</SiteLink> : exp.name}{" "}
                  <span className={styles.experimentTag}>
                    {exp.index}
                    {stage && ` · ${stage}`}
                  </span>
                </Fragment>
              );
            })}
            .
          </div>
        )}
      </div>
    </article>
  );
}
