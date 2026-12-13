import { inspectable } from "@/components/config/inspectable";
import { ArrowOut } from "@/components/primitives/ArrowOut";
import { MarkTile } from "@/components/primitives/MarkTile";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { type Msg, msg } from "@/i18n/t";
import type { WorkEntry as TWorkEntry } from "@/types/content";
import classNames from "classnames";
import { Deepening } from "../primitives/Deepening";
import { HypothExperiment } from "./HypothExperiment";
import styles from "./WorkEntry.module.css";

/** How many results the home page adds at Everything; the Experience page has them all. */
const HOME_RESULTS = 3;

type Props = {
  entry: TWorkEntry;
  m: Messages;
  f: Formatter;
  first?: boolean;
};

export function WorkEntry({ entry, m, f, first = false }: Props) {
  const text = m.work.entries[entry.id as keyof Messages["work"]["entries"]];
  const results = text.results as Msg[];
  return (
    <article
      className={classNames(styles.entry, { [styles.first]: first })}
      id={entry.id}
      {...inspectable("WorkEntry", "src/components/home/WorkEntry.tsx", {
        id: entry.id,
        org: entry.org,
        mark: entry.mark?.kind === "logo" ? entry.mark.key : undefined,
      })}
    >
      <div className={styles.meta}>
        <span className={styles.org}>
          {entry.mark && <MarkTile mark={entry.mark} title={entry.org} />}
          {entry.orgHref ? (
            <a
              href={entry.orgHref}
              {...(entry.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {entry.org}
              {entry.external && <ArrowOut />}
            </a>
          ) : (
            entry.org
          )}
        </span>
        <span className={styles.role}>{text.role}</span>
        <span className={styles.dates}>
          {f.yearRange(entry.dates.from, entry.dates.to, m.work.present)}
        </span>
        {text.stage && <span className={styles.stage}>{text.stage}</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.desc}>
          <Deepening parts={[msg(text.skim, f), msg(text.read, f)]} />
        </p>
        <ul className={styles.detail} data-depth="3">
          {results.slice(0, HOME_RESULTS).map((b) => {
            const t = msg(b, f);
            return <li key={t.slice(0, 40)}>{t}</li>;
          })}
        </ul>
        {entry.links && entry.links.length > 0 && (
          <div className={styles.links} data-depth="2">
            {entry.links.map((l) =>
              l.pending ? (
                <span key={l.id} className={classNames(styles.pending)} aria-disabled="true">
                  {m.work.links[l.id as keyof Messages["work"]["links"]]} {m.chrome.soon}
                </span>
              ) : (
                <a
                  key={l.id}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {m.work.links[l.id as keyof Messages["work"]["links"]]}
                  {l.external && <ArrowOut />}
                </a>
              ),
            )}
          </div>
        )}
        {entry.experiments && entry.experiments.length > 0 && (
          <div className={styles.sublist} data-depth="2">
            <div className={styles.sublistLabel}>{m.home.currentExperiments}</div>
            {entry.experiments.map((exp) => (
              <div key={exp.name} data-depth={exp.closed ? 3 : 2}>
                <HypothExperiment experiment={exp} m={m} />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
