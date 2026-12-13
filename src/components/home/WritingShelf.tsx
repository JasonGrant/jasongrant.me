import { ArrowOut } from "@/components/primitives/ArrowOut";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { site } from "@/content/site";
import { writing } from "@/content/writing";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { postMonthYear, postSlug } from "@/lib/postDate";
import styles from "./WritingShelf.module.css";

/** The newest posts, shown even at Skim. */
const SKIM_POSTS = 2;

export function WritingShelf({ m, f }: { m: Messages; f: Formatter }) {
  const selected = writing.filter((w) => w.selected);
  return (
    <section className={styles.writing} id="writing" aria-labelledby="writing-heading">
      <SectionLabel>
        <span id="writing-heading">{m.home.writingHeading}</span>
      </SectionLabel>
      <ol className={styles.list}>
        {selected.map((entry, i) => (
          <li key={entry.href} className={styles.item} data-depth={i < SKIM_POSTS ? 1 : 2}>
            <a href={entry.href} target="_blank" rel="noreferrer">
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
      <a
        href={site.socials.substack}
        target="_blank"
        rel="noreferrer"
        className={styles.archive}
        data-depth="2"
      >
        {m.home.allWriting} <ArrowOut />
      </a>
    </section>
  );
}
