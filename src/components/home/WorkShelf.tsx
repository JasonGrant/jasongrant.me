import { inspectable } from "@/components/config/inspectable";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { workEntries } from "@/content/work";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { WorkEntry } from "./WorkEntry";
import styles from "./WorkShelf.module.css";

export function WorkShelf({ m, f }: { m: Messages; f: Formatter }) {
  return (
    <section
      className={styles.work}
      id="work"
      aria-labelledby="work-heading"
      {...inspectable("WorkShelf", "src/components/home/WorkShelf.tsx")}
    >
      <SectionLabel>
        <span id="work-heading">{m.home.workHeading}</span>
      </SectionLabel>
      <div className={styles.entries}>
        {workEntries.map((entry, i) => (
          <WorkEntry key={entry.id} entry={entry} m={m} f={f} first={i === 0} />
        ))}
      </div>
    </section>
  );
}
