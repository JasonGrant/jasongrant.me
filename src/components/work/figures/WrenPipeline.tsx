import styles from "./WrenPipeline.module.css";

/** How an episode was made, as a numbered track. It is a real list, so it is its own text
 *  equivalent. */
export function WrenPipeline({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className={styles.track}>
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className={styles.number} aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <h3 className={styles.name}>{s.title}</h3>
            <p className={styles.body}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
