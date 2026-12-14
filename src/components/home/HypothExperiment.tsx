import { inspectable } from "@/components/config/inspectable";
import { MarkTile } from "@/components/primitives/MarkTile";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
import { releasedHref } from "@/lib/work";
import type { HypothExperiment as TExperiment } from "@/types/content";
import styles from "./HypothExperiment.module.css";

export function HypothExperiment({
  experiment,
  m,
  locale,
}: { experiment: TExperiment; m: Messages; locale: LocaleCode }) {
  const href = releasedHref(experiment.id, locale);
  const text = m.work.experiments[experiment.id];
  const tag = text.stage ? `${experiment.index} · ${text.stage}` : experiment.index;
  return (
    <div
      className={styles.sub}
      {...inspectable("HypothExperiment", "src/components/home/HypothExperiment.tsx", {
        id: experiment.id,
        index: experiment.index,
      })}
    >
      <span className={styles.mark}>
        <MarkTile mark={experiment.mark} title={experiment.name} />
      </span>
      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.name}>
            {href ? <SiteLink href={href}>{experiment.name}</SiteLink> : experiment.name}
          </span>
          <span className={styles.tag}>{tag}</span>
        </div>
        <p className={styles.desc}>{text.description}</p>
      </div>
    </div>
  );
}
