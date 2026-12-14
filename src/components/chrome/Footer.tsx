import { inspectable } from "@/components/config/inspectable";
import { ArrowOut } from "@/components/primitives/ArrowOut";
import { site } from "@/content/site";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { CmdKTrigger } from "./CmdKTrigger";
import styles from "./Footer.module.css";

export function Footer({ locale }: { locale: LocaleCode }) {
  const c = getMessages(locale).chrome;
  return (
    <footer
      className={styles.footer}
      {...inspectable("Footer", "src/components/chrome/Footer.tsx")}
    >
      <p className={styles.ask}>
        {c.writeToMe} <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <nav className={styles.links} aria-label={c.elsewhere}>
        <a href={site.socials.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={site.socials.substack} target="_blank" rel="noreferrer">
          Substack
        </a>
      </nav>
      <div className={styles.buildCredit}>
        <span>{c.builtBy}</span>
        <a href={site.github} target="_blank" rel="noreferrer">
          {c.sourceOnGithub}
          <ArrowOut />
        </a>
        <span className={styles.sep}> · </span>
        <CmdKTrigger className={styles.cmdkTrigger} ariaLabel={c.paletteTrigger} />
      </div>
      <div className={styles.right}>
        <div className={styles.sig}>{c.copyright}</div>
      </div>
    </footer>
  );
}
