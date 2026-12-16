import Link from "next/link";
import styles from "./Door.module.css";

// Shown wherever a retired deck or door is asked for (feature 012, FR-040). It names nothing of
// the deck and serves none of its content.
export function Retired({ unavailable = false }: { unavailable?: boolean }) {
  return (
    <div className={styles.door}>
      <header className={styles.top}>
        <Link href="/" className={styles.home}>
          Jason Grant · jasongrant.me
        </Link>
      </header>
      <div className={styles.body}>
        <p className={styles.kicker}>A deck from Jason Grant</p>
        <h1 className={styles.title}>
          {unavailable ? "This deck isn't available" : "This deck has been retired"}
        </h1>
        <p className={styles.tagline}>Thank you for your interest.</p>
        <p className={styles.form}>
          <Link href="/" className={styles.choicesLink}>
            See my work on jasongrant.me
          </Link>
        </p>
      </div>
    </div>
  );
}
