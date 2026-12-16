import Link from "next/link";
import styles from "./Door.module.css";
import { ForgetDeck } from "./ForgetDeck";

// Shown wherever a retired deck or door is asked for (feature 012, FR-040). It names nothing of
// the deck and serves none of its content.
// `prefix` is the retired address (`/deck/<company>/`, or with the role), so the site header's
// Deck link stops pointing at it.
export function Retired({
  unavailable = false,
  prefix,
}: { unavailable?: boolean; prefix: string }) {
  return (
    <div className={styles.door}>
      <ForgetDeck prefix={prefix} />
      <header className={styles.top}>
        <Link href="/" className={styles.home}>
          Jason Grant · Home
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
