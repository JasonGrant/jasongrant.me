import { inspectable } from "@/components/config/inspectable";
import { site } from "@/content/site";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { rich } from "@/i18n/rich";
import styles from "./NowBlock.module.css";

const external = (href: string) => (c: React.ReactNode) => (
  <a href={href} target="_blank" rel="noreferrer">
    {c}
  </a>
);

/** The depth each line of `home.now` joins at. */
const NOW_DEPTH = [1, 2, 2, 3, 3];

export function NowBlock({
  m,
  chrome,
  f,
}: { m: Messages["home"]; chrome: Messages["chrome"]; f: Formatter }) {
  const map = {
    "hi-marley": (c: React.ReactNode) => <a href="#hi-marley">{c}</a>,
    wren: external("https://wrenpod.com"),
    olllo: external("https://hypoth.ai/olllo"),
    substack: external(site.socials.substack),
  };
  return (
    <section
      className={styles.now}
      id="now"
      aria-labelledby="now-heading"
      {...inspectable("NowBlock", "src/components/home/NowBlock.tsx")}
    >
      <div className={styles.fence}>
        <div className={styles.header} data-reveal>
          <span className={styles.path} id="now-heading">
            {chrome.nowPath}
          </span>
          <span className={styles.updated}>{m.updated(f)}</span>
        </div>
        <div className={styles.body}>
          <ul className={styles.list}>
            {m.now.map((line, i) => (
              <li key={line} className={styles.row} data-depth={NOW_DEPTH[i] ?? 3}>
                <span>{rich(line, map)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
