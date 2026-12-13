import { Fragment, type ReactNode } from "react";

// Renders a catalog string that carries <tag>…</tag> markers (no nesting). Each tag maps to
// a function that wraps its text, so word order and punctuation stay translatable while the
// links and emphasis stay in code. Unknown tags render their text unwrapped.
export type RichMap = Record<string, (children: ReactNode) => ReactNode>;

const TAG = /<([\w-]+)>([\s\S]*?)<\/\1>/g;

export function rich(text: string, map: RichMap): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TAG)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const wrap = map[m[1]];
    out.push(<Fragment key={i++}>{wrap ? wrap(m[2]) : m[2]}</Fragment>);
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : <>{out}</>;
}

/** The text of a marked-up string with the tags removed (for titles, counts, labels). */
export function stripTags(text: string): string {
  return text.replace(TAG, "$2");
}
