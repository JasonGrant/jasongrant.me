"use client";

import { inspectable } from "@/components/config/inspectable";
import { useLocale } from "@/i18n/context";
import { localizedPath, splitLocalePath } from "@/i18n/paths";
import { usePathname } from "next/navigation";
import styles from "./TranslationNote.module.css";

// Shown first in the page column on every non-English page (FR-018): the page is a machine
// translation, with a link to the same page in English.
export function TranslationNote() {
  const { locale, chrome } = useLocale();
  const pathname = usePathname();
  if (locale === "en") return null;
  const n = chrome.translationNote;
  return (
    <p
      className={styles.note}
      data-translation-note
      {...inspectable("TranslationNote", "src/components/chrome/TranslationNote.tsx", { locale })}
    >
      <span>{n.text}</span>{" "}
      <a href={localizedPath("en", splitLocalePath(pathname).path)} hrefLang="en" lang="en">
        {n.viewOriginal}
      </a>
    </p>
  );
}
