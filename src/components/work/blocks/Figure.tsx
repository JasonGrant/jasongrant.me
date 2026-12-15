import type { FigureText, ImageRef } from "@/content/work/types";
import Image from "next/image";
import { richText } from "../richText";
import styles from "./blocks.module.css";
import type { BlockCtx } from "./ctx";

/** A still image on a plate with a fixed light ground, its text equivalent on request, and a
 *  link to the full-size file (constitution v2.0.0, "Figures, tables and galleries"). */
export function Figure({ image, text, ctx }: { image: ImageRef; text: FigureText; ctx: BlockCtx }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.plate}>
        <Image
          src={image.src}
          alt={text.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 720px) 608px, calc(100vw - 48px)"
          className={styles.image}
        />
      </div>
      <figcaption className={styles.figcaption}>
        {text.caption ? <p className={styles.caption}>{richText(text.caption, ctx)}</p> : null}
        <div className={styles.figureTools}>
          <details className={styles.details}>
            <summary>{ctx.labels.figureDescription}</summary>
            <p>{text.description}</p>
          </details>
          <a href={image.src} aria-label={`${ctx.labels.viewFullSize}: ${text.alt}`}>
            {ctx.labels.viewFullSize}
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
