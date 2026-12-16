import Link from "next/link";
import styles from "./Door.module.css";
import { DoorEvent } from "./DoorEvent";
import { PreloadMedia } from "./PreloadMedia";

// The company door (feature 012, contracts/routes.md "Door markup"). Server-rendered, and it works
// without JavaScript: the form posts to the unlock handler, which answers with a redirect. The
// field is uncontrolled on purpose (the production-only keystroke-loss bug seen in 009) and plain
// text, not a password field, because the passphrase is printed on the CV it came with.
//
// Nothing here names a role or a deck the visitor hasn't unlocked.

export type DoorError = "wrong" | "wait" | "cookies" | null;

const ERRORS: Record<Exclude<DoorError, null>, string> = {
  wrong: "That passphrase didn't match. Check the line under the link on my CV.",
  wait: "Too many tries in a short time. Please wait five minutes, then try again.",
  cookies:
    "The deck needs one cookie to remember your passphrase, and it holds nothing else. Please allow cookies for jasongrant.me and try again.",
};

export function Door({
  company,
  name,
  tagline,
  via,
  next,
  error,
  choices = [],
  preload = [],
}: {
  company: string;
  /** Films and GIFs to load while the visitor types (one live deck only). */
  preload?: string[];
  /** null for the neutral door (an unknown company) */
  name: string | null;
  tagline: string | null;
  via: string;
  next: string | null;
  error: DoorError;
  choices?: Array<{ href: string; title: string }>;
}) {
  const action = `/deck/${encodeURIComponent(company)}/unlock`;
  // Ways to the full site without a passphrase. On a company's door they are tagged like every
  // other link out of a deck (FR-019); the neutral door names no company, so they aren't.
  const home = name ? `/?utm_source=deck&utm_campaign=${encodeURIComponent(company)}` : "/";
  return (
    <div className={styles.door}>
      {name && !error ? <DoorEvent company={company} via={via} /> : null}
      {preload.length > 0 ? <PreloadMedia urls={preload} /> : null}
      <header className={styles.top}>
        <a href={home} className={styles.home} data-deck-exit="">
          Jason Grant · Home
        </a>
      </header>

      <div className={styles.body}>
        {name ? (
          <>
            <p className={styles.kicker}>Prepared for</p>
            <h1 className={styles.title}>{name}</h1>
            {tagline ? <p className={styles.tagline}>{tagline}</p> : null}
          </>
        ) : (
          <>
            <p className={styles.kicker}>A deck from Jason Grant</p>
            <h1 className={styles.title}>Enter your passphrase</h1>
          </>
        )}

        {choices.length > 0 ? (
          <nav className={styles.choices} aria-labelledby="deck-choices">
            <h2 id="deck-choices" className={styles.label}>
              Your decks
            </h2>
            <ul>
              {choices.map((c) => (
                <li key={c.href}>
                  <Link href={c.href}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <form className={styles.form} method="post" action={action}>
          <label htmlFor="deck-pass" className={styles.label}>
            {choices.length > 0 ? "Passphrase for another deck" : "Passphrase"}
          </label>
          <input
            id="deck-pass"
            name="passphrase"
            type="text"
            className={styles.input}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            maxLength={200}
            aria-describedby={error ? "deck-hint deck-error" : "deck-hint"}
            aria-invalid={error === "wrong" ? true : undefined}
          />
          <p id="deck-hint" className={styles.hint}>
            It's printed under the link on my CV.
          </p>
          {error ? (
            <p id="deck-error" className={styles.error} role="alert">
              {ERRORS[error]}
            </p>
          ) : null}
          <input type="hidden" name="via" value={via} />
          {next ? <input type="hidden" name="next" value={next} /> : null}
          <div className={styles.actions}>
            <button type="submit" className={styles.button}>
              Open the deck
            </button>
            <a href={home} className={styles.secondary} data-deck-exit="">
              Visit jasongrant.me
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
