import { inspectable } from "@/components/config/inspectable";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import Image from "next/image";
import Link from "next/link";
import { CmdKTrigger } from "./CmdKTrigger";
import { ConfigureButton } from "./ConfigureButton";
import { NavLinks } from "./NavLinks";
import { PortraitButton } from "./PortraitButton";
import styles from "./TopBar.module.css";

export function TopBar({ locale }: { locale: LocaleCode }) {
  const c = getMessages(locale).chrome;
  return (
    <header
      className={styles.topbar}
      {...inspectable("TopBar", "src/components/chrome/TopBar.tsx")}
    >
      <Link href={localizedPath(locale, "/")} className={styles.mark} aria-label={c.homeLink}>
        jasongrant.me
      </Link>
      <NavLinks className={styles.nav} />
      <div className={styles.right}>
        <CmdKTrigger className={styles.cmdkTrigger} ariaLabel={c.paletteTrigger} />
        <ConfigureButton className={styles.configure} />
        <PortraitButton className={styles.portrait} ariaLabel={c.openPalette}>
          <Image src="/jason.jpeg" alt={c.portraitAlt} width={96} height={96} priority />
        </PortraitButton>
      </div>
    </header>
  );
}
