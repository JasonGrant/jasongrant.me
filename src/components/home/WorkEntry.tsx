import { inspectable } from "@/components/config/inspectable";
import { ArrowOut } from "@/components/primitives/ArrowOut";
import { MarkTile } from "@/components/primitives/MarkTile";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { type Msg, msg } from "@/i18n/t";
import type { WorkEntry as TWorkEntry } from "@/types/content";
import classNames from "classnames";
import { HypothExperiment } from "./HypothExperiment";
import styles from "./WorkEntry.module.css";

type Props = {
  entry: TWorkEntry;
  m: Messages;
  f: Formatter;
  first?: boolean;
};

export function WorkEntry({ entry, m, f, first = false }: Props) {
  const text = m.work.entries[entry.id as keyof Messages["work"]["entries"]];
  const sentences = text.sentences as Msg[];
  const bullets = text.bullets as Msg[];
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
          <span data-depth="1">{msg(sentences[0], f)}</span>
          {sentences.length > 1 && (
            <span data-depth="2" data-inline>
              {" "}
              {sentences
                .slice(1)
                .map((s) => msg(s, f))
                .join(" ")}
            </span>
          )}
        </p>
        <ul className={styles.detail} data-depth="3">
          {bullets.map((b) => {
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
              <HypothExperiment key={exp.name} experiment={exp} m={m} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
