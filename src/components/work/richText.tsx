import { SiteLink } from "@/components/primitives/SiteLink";
import { localizedPath } from "@/i18n/paths";
import { type RichMap, rich } from "@/i18n/rich";
import { builtEntryByPath } from "@/lib/work";
import type { ReactNode } from "react";
import type { BlockCtx } from "./blocks/ctx";

/** A link from a page's text. An address on this site keeps the visitor's language, and one
 *  whose page is not built yet stays plain text. */
export function workLink(href: string, ctx: Pick<BlockCtx, "locale">, children: ReactNode) {
  if (href.startsWith("/")) {
    if (href.startsWith("/work") && !builtEntryByPath(href)) return <>{children}</>;
    return <SiteLink href={localizedPath(ctx.locale, href)}>{children}</SiteLink>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Renders <em>, <strong>, <code> and the numbered link markers of a long-form string. */
export function richText(text: string, ctx: BlockCtx): ReactNode {
  const map: RichMap = {
    em: (c) => <em>{c}</em>,
    strong: (c) => <strong>{c}</strong>,
    code: (c) => <code>{c}</code>,
  };
  for (const [tag, href] of Object.entries(ctx.links)) map[tag] = (c) => workLink(href, ctx, c);
  return rich(text, map);
}
