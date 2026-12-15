import type { WorkEntry } from "@/content/work/types";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import styles from "./LongformPage.module.css";

/** In languages other than English: the images on this page are in English (FR-058). */
export function ScreensNote({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  if (locale === "en" || !entry.imagesInEnglish) return null;
  const m = getMessages(locale);
  return (
    <p className={styles.meta}>
      {entry.kind === "full" ? m.study.screensNote : m.workSection.labels.screensNote}
    </p>
  );
}
