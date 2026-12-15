import type { ImageRef } from "@/content/work/types";
import Image from "next/image";
import styles from "./blocks.module.css";

/** A set of still images in a grid. Each links to its full-size file. Nothing moves. */
export function Gallery({
  items,
  alts,
  wide = false,
}: {
  items: readonly ImageRef[];
  alts: Readonly<Record<string, string>>;
  /** One image per row: screens need the width, square slides do not. */
  wide?: boolean;
}) {
  return (
    <ul className={wide ? styles.galleryWide : styles.gallery}>
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.src}>
            <Image
              src={item.src}
              alt={alts[item.id] ?? ""}
              width={item.width}
              height={item.height}
              sizes={
                wide
                  ? "(min-width: 720px) 608px, calc(100vw - 48px)"
                  : "(min-width: 720px) 192px, 30vw"
              }
              className={styles.image}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
