"use client";

import { useId, useState } from "react";
import "../replica/replica-tokens.css";
import styles from "./PrototypeFlag.module.css";

// One screen of a coded prototype, with the flag that switches a new design on and off. Recreated
// for the study: an invented company and claim, with no company mark (spec FR-036).
const FACTS = [
  { name: "Claim", value: "MX-20418" },
  { name: "Type", value: "Water damage, kitchen" },
  { name: "Reported", value: "March 3" },
  { name: "Policyholder", value: "Rosa Lindqvist" },
  { name: "Adjuster", value: "Sam Okafor" },
  { name: "Estimate", value: "Waiting for photos" },
  { name: "Inspection", value: "March 9, 10:00" },
  { name: "Last message", value: "March 4, from Rosa" },
] as const;

const DETAILS = FACTS.filter((f) => ["Claim", "Type", "Reported", "Adjuster"].includes(f.name));

export function PrototypeFlag() {
  const [on, setOn] = useState(false);
  const id = useId();
  return (
    <div className={`replicaFrame ${styles.frame}`}>
      <div className={styles.toolbar}>
        <span className={styles.badge}>Prototype, invented data</span>
        <span className={styles.flag}>
          <span id={id}>Flag: new claim summary</span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby={id}
            className={styles.switch}
            onClick={() => setOn((v) => !v)}
          >
            <span className={styles.knob} />
          </button>
        </span>
      </div>
      <div className={styles.screen}>
        <p className={styles.title}>Rosa Lindqvist</p>
        {on ? (
          <>
            <div className={styles.next}>
              <p className={styles.nextLabel}>Next step</p>
              <p className={styles.nextText}>Ask Rosa for photos of the kitchen floor</p>
              <p className={styles.nextWhy}>
                The estimate is waiting for them, and the inspection is on March 9.
              </p>
            </div>
            <dl className={styles.compact}>
              {DETAILS.map((f) => (
                <div key={f.name}>
                  <dt>{f.name}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <dl className={styles.rows}>
            {FACTS.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
