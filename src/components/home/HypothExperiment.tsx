import { inspectable } from "@/components/config/inspectable";
import { ArrowOut } from "@/components/primitives/ArrowOut";
import { MarkTile } from "@/components/primitives/MarkTile";
import type { Messages } from "@/i18n/messages/en";
import type { HypothExperiment as TExperiment } from "@/types/content";
import styles from "./HypothExperiment.module.css";

export function HypothExperiment({ experiment, m }: { experiment: TExperiment; m: Messages }) {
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
            <a href={experiment.href} target="_blank" rel="noreferrer">
              {experiment.name}
              <ArrowOut />
            </a>
          </span>
          <span className={styles.tag}>{tag}</span>
        </div>
        <p className={styles.desc}>{text.description}</p>
      </div>
    </div>
  );
}
