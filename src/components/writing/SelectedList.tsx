import { inspectable } from "@/components/config/inspectable";
import { writing } from "@/content/writing";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { postMonthYear } from "@/lib/postDate";
import styles from "./SelectedList.module.css";

export function SelectedList({ m, f }: { m: Messages; f: Formatter }) {
  const selected = writing.filter((w) => w.selected);
  return (
    <div
      className={styles.list}
      {...inspectable("SelectedList", "src/components/writing/SelectedList.tsx")}
    >
      {selected.map((entry) => {
        const slug = entry.href.split("/").pop() ?? "";
        const blurb = m.writing.blurbs[slug];
        return (
          <article key={entry.href} className={styles.item}>
            <a
              href={entry.href}
              target="_blank"
              rel="noreferrer"
              className={styles.title}
              lang="en"
            >
              {entry.title}
            </a>
            <time className={styles.date} dateTime={entry.isoDate}>
              {postMonthYear(entry.isoDate, f)}
            </time>
            {blurb && (
              <p className={styles.blurb} data-depth="2">
                {blurb}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
