"use client";

import { useLocale } from "@/i18n/context";
import styles from "./ask.module.css";
import { useAsk } from "./store";
import { useAskText } from "./text";

/**
 * The widget's header: the title, the API's disclosure sentence exactly as it
 * sent it, and Close. It is present in every open state, at every width and zoom
 * (spec FR-008). Until health answers, the disclosure line is reserved at its final
 * height so nothing below it moves when the words arrive.
 */
export function Header({ onClose }: { onClose: () => void }) {
  const ask = useAskText();
  const { locale } = useLocale();
  const disclosure = useAsk((s) => s.health?.disclosure ?? "");
  return (
    <header className={styles.header}>
      <div className={styles.titleRow}>
        <h2 id="ask-title" className={styles.title} tabIndex={-1}>
          {ask.name}
        </h2>
        <button
          type="button"
          className={styles.kbdBtn}
          onClick={onClose}
          aria-label={ask.closeChat}
        >
          Esc
        </button>
      </div>
      <p id="ask-disclosure" className={styles.disclosure}>
        {disclosure}
        {locale !== "en" ? ` ${ask.englishOnly}` : ""}
      </p>
    </header>
  );
}
