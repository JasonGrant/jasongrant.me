import type { Block, BlockText, FigureText, TableText, WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { getLongform } from "@/lib/longform";
import { entryText } from "@/lib/work";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import styles from "./LongformPage.module.css";
import { MoreFrom } from "./MoreFrom";
import { RecreationLabel } from "./RecreationLabel";
import { ScreensNote } from "./ScreensNote";
import { StudyTop } from "./StudyTop";
import { Trail } from "./Trail";
import { Code } from "./blocks/Code";
import { Figure } from "./blocks/Figure";
import { Quote } from "./blocks/Quote";
import { Table } from "./blocks/Table";
import type { BlockCtx } from "./blocks/ctx";
import { richText, workLink } from "./richText";

function renderBlock(block: Block, text: BlockText | undefined, ctx: BlockCtx) {
  switch (block.kind) {
    case "heading": {
      const Tag = `h${block.level}` as "h2" | "h3" | "h4";
      return (
        <Tag key={block.id} id={block.id}>
          {richText(text as string, ctx)}
        </Tag>
      );
    }
    case "paragraph":
      return <p key={block.id}>{richText(text as string, ctx)}</p>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag key={block.id}>
          {(text as string[]).map((item) => (
            <li key={item}>{richText(item, ctx)}</li>
          ))}
        </Tag>
      );
    }
    case "table":
      return <Table key={block.id} text={text as TableText} ctx={ctx} />;
    case "code":
      return <Code key={block.id} text={block.text} ctx={ctx} />;
    case "quote":
      return <Quote key={block.id} parts={text as string[]} list={block.list} ctx={ctx} />;
    case "figure":
      return (
        <Fragment key={block.id}>
          <Figure image={block} text={text as FigureText} ctx={ctx} />
          {block.recreated ? <RecreationLabel locale={ctx.locale} /> : null}
        </Fragment>
      );
    case "demo": {
      const Demo = ctx.demos?.[block.demo];
      if (!Demo) throw new Error(`No demonstration "${block.demo}" was passed to LongformPage.`);
      return (
        <div key={block.id} id={block.id}>
          {/* Demonstrations are in English on every page, like the recreated screens. */}
          <div lang="en">
            <Demo />
          </div>
          {block.recreated ? <RecreationLabel locale={ctx.locale} /> : null}
        </div>
      );
    }
    case "next":
      return (
        <p key={block.id} className={styles.next}>
          {workLink(block.href, ctx, text as string)}
        </p>
      );
    case "rule":
      return <hr key={block.id} />;
    default:
      // Galleries and videos belong to product pages, which render them directly.
      throw new Error(`Block "${block.kind}" is not rendered by LongformPage.`);
  }
}

/** A long-form study or a brief: every word in the page at every depth (research R10). */
export function LongformPage({
  entry,
  locale,
  demos,
}: { entry: WorkEntry; locale: LocaleCode; demos?: BlockCtx["demos"] }) {
  const found = getLongform(entry.id, locale);
  const head = entryText(entry.id, locale);
  if (!found || !head) notFound();
  const { study, text } = found;
  const { labels } = getMessages(locale).workSection;
  const f = createFormatter(locale);
  const ctx: BlockCtx = { locale, labels, links: study.links, demos };
  const [y, m, d] = (entry.published ?? "").split("-").map(Number);
  return (
    <article className={styles.page}>
      <Trail entry={entry} locale={locale} />
      {entry.kind === "brief" ? (
        <StudyTop entry={entry} locale={locale} />
      ) : (
        <>
          <h1 className={styles.title}>{head.title}</h1>
          <p className={styles.lede}>{head.result}</p>
        </>
      )}
      {entry.firstPublishedOn && y ? (
        <p className={styles.meta}>
          {fill(labels.firstPublished, { place: entry.firstPublishedOn, date: f.date(y, m, d) })}
        </p>
      ) : null}
      <ScreensNote entry={entry} locale={locale} />
      <div className={styles.body}>{study.blocks.map((b) => renderBlock(b, text[b.id], ctx))}</div>
      <MoreFrom entry={entry} locale={locale} />
    </article>
  );
}
