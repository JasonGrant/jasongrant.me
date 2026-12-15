import type { VideoRef } from "@/content/work/types";
import styles from "./blocks.module.css";
import type { BlockCtx } from "./ctx";

/** A self-hosted video: native controls, nothing loaded until the visitor presses play. */
export function Video({ video, title, ctx }: { video: VideoRef; title: string; ctx: BlockCtx }) {
  return (
    <figure className={styles.figure}>
      <video
        className={styles.video}
        controls
        preload="none"
        playsInline
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={title}
      >
        <source src={video.src} type="video/mp4" />
        <track kind="captions" src={video.captions} srcLang="en" label="English" default />
      </video>
      <figcaption className={styles.figcaption}>
        <details className={styles.details}>
          <summary>{ctx.labels.transcript}</summary>
          <p lang="en">{video.transcript}</p>
        </details>
      </figcaption>
    </figure>
  );
}
