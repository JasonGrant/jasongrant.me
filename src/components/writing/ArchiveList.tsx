import { inspectable } from "@/components/config/inspectable";
import { writing } from "@/content/writing";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { postMonthYear, postSlug } from "@/lib/postDate";
import styles from "./ArchiveList.module.css";

export function ArchiveList({ m, f }: { m: Messages; f: Formatter }) {
  const sorted = [...writing].sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1));
  return (
    <ol
      className={styles.list}
      {...inspectable("ArchiveList", "src/components/writing/ArchiveList.tsx")}
    >
      {sorted.map((entry) => (
        <li key={entry.href} className={styles.item}>
          <a href={entry.href} target="_blank" rel="noreferrer" className={styles.row}>
            <span className={styles.title} lang="en">
              {entry.title}
            </span>
            <span className={styles.leader} aria-hidden="true" />
            <time className={styles.date} dateTime={entry.isoDate}>
              {postMonthYear(entry.isoDate, f)}
            </time>
          </a>
          <p className={styles.blurb} data-depth="3">
            {m.writing.blurbs[postSlug(entry.href)]}
          </p>
        </li>
      ))}
    </ol>
  );
}
