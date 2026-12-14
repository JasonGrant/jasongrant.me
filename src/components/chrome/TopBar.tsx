import { inspectable } from "@/components/config/inspectable";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { CmdKTrigger } from "./CmdKTrigger";
import { ConfigureButton } from "./ConfigureButton";
import { NavLinks } from "./NavLinks";
import { PortraitButton } from "./PortraitButton";
import styles from "./TopBar.module.css";

// The portrait is a 48px circle on every page. A plain image through the same optimizer keeps
// next/image's script off the pages that have no other picture, and asks for the size it needs.
const portrait = (w: 64 | 128) => `/_next/image?url=%2Fjason.jpeg&w=${w}&q=75`;

export function TopBar({ locale }: { locale: LocaleCode }) {
  const c = getMessages(locale).chrome;
  return (
    <header
      className={styles.topbar}
      {...inspectable("TopBar", "src/components/chrome/TopBar.tsx")}
    >
      <SiteLink href={localizedPath(locale, "/")} className={styles.mark} aria-label={c.homeLink}>
        jasongrant.me
      </SiteLink>
      <NavLinks className={styles.nav} />
      <div className={styles.right}>
        <CmdKTrigger className={styles.cmdkTrigger} ariaLabel={c.paletteTrigger} />
        <ConfigureButton className={styles.configure} />
        <PortraitButton className={styles.portrait} ariaLabel={c.openPalette}>
          <img
            src={portrait(128)}
            srcSet={`${portrait(64)} 1x, ${portrait(128)} 2x`}
            alt={c.portraitAlt}
            width={64}
            height={64}
            decoding="async"
          />
        </PortraitButton>
      </div>
    </header>
  );
}
