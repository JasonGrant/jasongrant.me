import { ExperienceEntry } from "@/components/experience/ExperienceEntry";
import { roleEntries } from "@/content/roles";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import styles from "./ExperiencePage.module.css";

export function ExperiencePage({ locale }: { locale: LocaleCode }) {
  const m = getMessages(locale);
  const f = createFormatter(locale);
  return (
    <>
      <header className={styles.intro}>
        <h1 className={styles.h1}>{m.experience.title}</h1>
        <p className={styles.lede} data-depth="2">
          {m.experience.lede}
        </p>
      </header>
      <div className={styles.entries}>
        {roleEntries.map((entry, i) => (
          <ExperienceEntry key={entry.id} entry={entry} m={m} f={f} first={i === 0} />
        ))}
      </div>
      <div className={styles.resumeBlock} id="resume">
        <span className={styles.resumeLabel}>{m.experience.forRecruiters}</span>
        <a href="/resume.pdf" className={styles.resumeLink}>
          {m.experience.resume}
        </a>
      </div>
    </>
  );
}
