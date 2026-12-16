import styles from "./Door.module.css";
import { ForgetDeck } from "./ForgetDeck";

// Shown wherever a retired deck or door is asked for (feature 012, FR-040). It names nothing of
// the deck and serves none of its content.
// `company` tags its links home; `prefix` is the retired address (`/deck/<company>/`, or with the role), so the site header's
// Deck link stops pointing at it.
export function Retired({
  unavailable = false,
  company,
  prefix,
}: { unavailable?: boolean; company: string; prefix: string }) {
  // Tagged like every other link out of a deck (FR-019), so a visit from a retired address still
  // shows which company's deck it came from.
  const home = `/?utm_source=deck&utm_campaign=${encodeURIComponent(company)}`;
  return (
    <div className={styles.door}>
      <ForgetDeck prefix={prefix} />
      <header className={styles.top}>
        <a href={home} className={styles.home} data-deck-exit="">
          Jason Grant · Home
        </a>
      </header>
      <div className={styles.body}>
        <p className={styles.kicker}>A deck from Jason Grant</p>
        <h1 className={styles.title}>
          {unavailable ? "This deck isn't available" : "This deck has been retired"}
        </h1>
        <p className={styles.tagline}>Thank you for your interest.</p>
        <p className={styles.form}>
          <a href={home} className={styles.choicesLink} data-deck-exit="">
            See my work on jasongrant.me
          </a>
        </p>
      </div>
    </div>
  );
}
