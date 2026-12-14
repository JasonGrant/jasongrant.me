import styles from "./blocks.module.css";
import type { BlockCtx } from "./ctx";

/** A code sample: no syntax colouring, scrolling inside its own labelled wrapper. */
export function Code({ text, ctx }: { text: string; ctx: BlockCtx }) {
  return (
    <section
      className={styles.scroller}
      aria-label={ctx.labels.code}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard (axe scrollable-region-focusable)
      tabIndex={0}
    >
      <pre className={styles.code} lang="en">
        <code>{text}</code>
      </pre>
    </section>
  );
}
