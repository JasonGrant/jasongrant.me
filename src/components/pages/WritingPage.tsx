import { WritingJsonLd } from "@/components/chrome/WritingJsonLd";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { ArchiveList } from "@/components/writing/ArchiveList";
import { SelectedList } from "@/components/writing/SelectedList";
import { site } from "@/content/site";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/t";
import styles from "./WritingPage.module.css";

export const RSS_URL = `${site.socials.substack}/feed`;

export function WritingPage({ locale }: { locale: LocaleCode }) {
  const m = getMessages(locale);
  const f = createFormatter(locale);
  return (
    <>
      <WritingJsonLd locale={locale} />
      <header className={styles.intro}>
        <h1 className={styles.h1}>{m.writingPage.title}</h1>
        <p className={styles.lede}>
          {rich(m.writingPage.lede, {
            substack: (c) => (
              <a href={site.socials.substack} target="_blank" rel="noreferrer">
                {c}
              </a>
            ),
          })}
        </p>
      </header>
      <section className={styles.section} id="selected" aria-labelledby="selected-heading">
        <SectionLabel>
          <span id="selected-heading">{m.writingPage.selected}</span>
        </SectionLabel>
        <SelectedList m={m} f={f} />
      </section>
      <section
        className={styles.section}
        id="all-posts"
        aria-labelledby="all-posts-heading"
        data-depth="2"
      >
        <SectionLabel>
          <span id="all-posts-heading">{m.writingPage.allPosts}</span>
        </SectionLabel>
        <ArchiveList m={m} f={f} />
      </section>
      <div className={styles.rssBlock} id="subscribe" data-depth="2">
        <span className={styles.rssLabel}>{m.writingPage.subscribeVia}</span>
        <a href={RSS_URL} target="_blank" rel="noreferrer" className={styles.rssLink}>
          {m.writingPage.rss}
        </a>
      </div>
    </>
  );
}
