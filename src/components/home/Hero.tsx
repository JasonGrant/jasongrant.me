import { inspectable } from "@/components/config/inspectable";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { Formatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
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

const context = (locale: LocaleCode) => ({
  marley: (c: React.ReactNode) => <a href="#hi-marley">{c}</a>,
  klaviyo: (c: React.ReactNode) => <a href="#klaviyo">{c}</a>,
  vertex: (c: React.ReactNode) => <a href="#vertex">{c}</a>,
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
