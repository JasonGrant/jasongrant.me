import { richText } from "../richText";
import styles from "./blocks.module.css";
import type { BlockCtx } from "./ctx";

export function Quote({ parts, list, ctx }: { parts: string[]; list?: boolean; ctx: BlockCtx }) {
  return (
    <blockquote className={styles.quote}>
      {list ? (
        <ul>
          {parts.map((p) => (
            <li key={p}>{richText(p, ctx)}</li>
          ))}
        </ul>
      ) : (
        parts.map((p) => <p key={p}>{richText(p, ctx)}</p>)
      )}
    </blockquote>
  );
}
