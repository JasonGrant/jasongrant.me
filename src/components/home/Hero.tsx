import { inspectable } from "@/components/config/inspectable";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { rich } from "@/i18n/rich";
import { Deepening } from "../primitives/Deepening";
import styles from "./Hero.module.css";

const HEADLINE = {
  em: (c: React.ReactNode) => <span className={styles.em}>{c}</span>,
  dot: (c: React.ReactNode) => <span className={styles.emPunct}>{c}</span>,
};

const CONTEXT = {
  marley: (c: React.ReactNode) => <a href="#hi-marley">{c}</a>,
  klaviyo: (c: React.ReactNode) => <a href="#klaviyo">{c}</a>,
  vertex: (c: React.ReactNode) => <a href="#vertex">{c}</a>,
  hypoth: (c: React.ReactNode) => (
    <a href="https://hypoth.ai" target="_blank" rel="noreferrer">
      {c}
    </a>
  ),
};

export function Hero({ m }: { m: Messages["home"]; f?: Formatter }) {
  return (
    <section
      className={styles.hero}
      id="top"
      {...inspectable("Hero", "src/components/home/Hero.tsx")}
    >
      <h1 className={styles.headline}>
        <Deepening parts={m.headline.map((t) => rich(t, HEADLINE))} />
      </h1>
      <p className={styles.context}>
        <Deepening parts={m.context.map((t) => rich(t, CONTEXT))} />
      </p>
    </section>
  );
}
