import { inspectable } from "@/components/config/inspectable";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { rich } from "@/i18n/rich";
import styles from "./Hero.module.css";

export function Hero({ m }: { m: Messages["home"]; f?: Formatter }) {
  return (
    <section
      className={styles.hero}
      id="top"
      {...inspectable("Hero", "src/components/home/Hero.tsx")}
    >
      <h1 className={styles.headline} data-depth="1">
        {rich(m.headline, {
          em: (c) => <span className={styles.em}>{c}</span>,
          dot: (c) => <span className={styles.emPunct}>{c}</span>,
        })}
      </h1>
      <p className={styles.context} data-depth="2">
        {rich(m.context, {
          marley: (c) => <a href="#hi-marley">{c}</a>,
          klaviyo: (c) => <a href="#klaviyo">{c}</a>,
          vertex: (c) => <a href="#vertex">{c}</a>,
          hypoth: (c) => (
            <a href="https://hypoth.ai" target="_blank" rel="noreferrer">
              {c}
            </a>
          ),
        })}
      </p>
    </section>
  );
}
