import type { TableText } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { stripTags } from "@/i18n/rich";
import { richText } from "../richText";
import styles from "./blocks.module.css";
import type { BlockCtx } from "./ctx";

/** A real table. Wider than the page, it scrolls inside its own labelled, focusable wrapper. */
export function Table({ text, ctx }: { text: TableText; ctx: BlockCtx }) {
  const label = fill(ctx.labels.table, { caption: stripTags(text.caption) });
  return (
    <section
      className={styles.scroller}
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard (axe scrollable-region-focusable)
      tabIndex={0}
    >
      <table className={styles.table}>
        <caption className={styles.srOnly}>{stripTags(text.caption)}</caption>
        <thead>
          <tr>
            {text.header.map((cell) => (
              <th key={cell} scope="col">
                {richText(cell, ctx)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {text.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={text.header[0]} scope="row">
                    {richText(cell, ctx)}
                  </th>
                ) : (
                  <td
                    key={text.header[i]}
                    data-phrase={stripTags(cell).length > 18 ? "" : undefined}
                  >
                    {richText(cell, ctx)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
