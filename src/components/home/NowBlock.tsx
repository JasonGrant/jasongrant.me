import { inspectable } from "@/components/config/inspectable";
import { SiteLink } from "@/components/primitives/SiteLink";
import { site } from "@/content/site";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { localizedPath } from "@/i18n/paths";
import { rich } from "@/i18n/rich";
import { releasedHref } from "@/lib/work";
import styles from "./NowBlock.module.css";

const external = (href: string) => (c: React.ReactNode) => (
  <a href={href} target="_blank" rel="noreferrer">
    {c}
  </a>
);

/** The depth each line of `home.now` joins at. */
const NOW_DEPTH = [1, 2, 2, 3];

export function NowBlock({
  m,
  chrome,
  f,
}: { m: Messages["home"]; chrome: Messages["chrome"]; f: Formatter }) {
  const page = (id: "hypoth" | "olllo" | "wren") => (c: React.ReactNode) => {
    const href = releasedHref(id, f.code);
    return href ? <SiteLink href={href}>{c}</SiteLink> : c;
  };
  const map = {
    // Home has no company sections any more: the role lives on Experience (feature 013).
    "hi-marley": (c: React.ReactNode) => (
      <SiteLink href={localizedPath(f.code, "/experience#hi-marley")}>{c}</SiteLink>
    ),
    wren: page("wren"),
    olllo: page("olllo"),
    hypoth: page("hypoth"),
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
