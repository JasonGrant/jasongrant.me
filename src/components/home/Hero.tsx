import { inspectable } from "@/components/config/inspectable";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { Formatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
import { localizedPath } from "@/i18n/paths";
import { rich } from "@/i18n/rich";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import { releasedHref } from "@/lib/work";
import classNames from "classnames";
import { Deepening } from "../primitives/Deepening";
import styles from "./Hero.module.css";

const HEADLINE = {
  em: (c: React.ReactNode) => <span className={styles.em}>{c}</span>,
  dot: (c: React.ReactNode) => <span className={styles.emPunct}>{c}</span>,
};

// The companies link to their roles on Experience: Home no longer has a section per company
// (feature 013).
const role = (locale: LocaleCode, id: string) => (c: React.ReactNode) => (
  <SiteLink href={localizedPath(locale, `/experience#${id}`)}>{c}</SiteLink>
);

const context = (locale: LocaleCode) => ({
  marley: role(locale, "hi-marley"),
  klaviyo: role(locale, "klaviyo"),
  vertex: role(locale, "vertex"),
  hypoth: (c: React.ReactNode) => {
    const href = releasedHref("hypoth", locale);
    return href ? <SiteLink href={href}>{c}</SiteLink> : c;
  },
});

export function Hero({ m, f }: { m: Messages["home"]; f: Formatter }) {
  const map = context(f.code);
  return (
    <section
      className={classNames(styles.hero, petronaUpright.variable)}
      id="top"
      {...inspectable("Hero", "src/components/home/Hero.tsx")}
    >
      <h1 className={styles.headline}>
        <Deepening parts={m.headline.map((t) => rich(t, HEADLINE))} />
      </h1>
      <p className={styles.context}>
        <Deepening parts={m.context.map((t) => rich(t, map))} />
      </p>
    </section>
  );
}
