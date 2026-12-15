import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import styles from "./LongformPage.module.css";

/** Says that a product screen on a released study was recreated (spec FR-036). */
export function RecreationLabel({ locale }: { locale: LocaleCode }) {
  return (
    <p className={`${styles.meta} ${styles.recreated}`}>
      {getMessages(locale).workSection.labels.recreated}
    </p>
  );
}
