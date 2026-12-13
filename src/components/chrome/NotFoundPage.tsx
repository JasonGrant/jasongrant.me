import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import Link from "next/link";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage({ locale }: { locale: LocaleCode }) {
  const n = getMessages(locale).chrome.notFound;
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>{n.code}</p>
      <h1 className={styles.headline}>{n.headline}</h1>
      <p className={styles.intro}>{n.intro}</p>
      <Link href={localizedPath(locale, "/")} className={styles.back}>
        {n.back}
      </Link>
    </main>
  );
}
