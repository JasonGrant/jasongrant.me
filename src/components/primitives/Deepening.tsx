import { Fragment, type ReactNode } from "react";

// Sentences that join a paragraph or heading as the depth dial goes up: the first shows at
// Skim, the second joins at Read, the third at Everything. Each is added after the last and
// nothing is swapped, so the text exists once in the page (research R6).
export function Deepening({ parts }: { parts: readonly ReactNode[] }) {
  return parts.map((part, i) =>
    i === 0 ? (
      <Fragment key="skim">{part}</Fragment>
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: the position is the depth
      <span key={i} data-depth={i + 1} data-inline>
        {" "}
        {part}
      </span>
    ),
  );
}
