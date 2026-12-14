"use client";

import { useId, useState } from "react";
import "../replica/replica-tokens.css";
import styles from "./FreeToPaidVariants.module.css";

// The two experiments from the free-to-paid study, side by side. Recreated for the study: an
// invented product, account and numbers, with no company mark (spec FR-036). The thresholds are
// the real ones: blue below 75%, yellow from 75%, red at 95% or more.
const LIMITS = { profiles: 250, emails: 500, sms: 150 };

function stateOf(percent: number) {
  if (percent >= 95) return { key: "full", label: "Nearly full" };
  if (percent >= 75) return { key: "close", label: "Getting close" };
  return { key: "ok", label: "Plenty left" };
}

function UsageBar({ name, used, limit }: { name: string; used: number; limit: number }) {
  const percent = Math.round((used / limit) * 100);
  const state = stateOf(percent);
  return (
    <li className={styles.usage}>
      <span className={styles.usageName}>{name}</span>
      <span className={styles.usageCount}>
        {used} of {limit}
      </span>
      <span className={styles.bar} aria-hidden="true">
        <span className={styles.fill} data-state={state.key} style={{ width: `${percent}%` }} />
      </span>
      <span className={styles.usageState}>
        {percent}% used. {state.label}.
      </span>
    </li>
  );
}

export function FreeToPaidVariants() {
  const [percent, setPercent] = useState(78);
  const id = useId();
  return (
    <div className={styles.pair}>
      <figure className={styles.variant}>
        <figcaption className={styles.caption}>
          <span className={styles.name}>The usage bars</span>
          <span className={styles.outcome}>Ended after about two weeks</span>
        </figcaption>
        <div className={`replicaFrame ${styles.card}`}>
          <p className={styles.cardTitle}>Your free plan</p>
          <ul className={styles.list}>
            <UsageBar
              name="Profiles"
              used={Math.round((LIMITS.profiles * percent) / 100)}
              limit={LIMITS.profiles}
            />
            <UsageBar name="Emails" used={260} limit={LIMITS.emails} />
            <UsageBar name="SMS" used={45} limit={LIMITS.sms} />
          </ul>
        </div>
        <label className={styles.control} htmlFor={id}>
          <span>Change how many profiles are used</span>
          <input
            id={id}
            type="range"
            min={40}
            max={98}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            aria-valuetext={`${percent}% used. ${stateOf(percent).label}.`}
          />
        </label>
      </figure>

      <figure className={styles.variant}>
        <figcaption className={styles.caption}>
          <span className={styles.name}>The value card</span>
          <span className={styles.outcome}>Released to larger free accounts</span>
        </figcaption>
        <div className={`replicaFrame ${styles.card}`}>
          <p className={styles.cardTitle}>What a paid plan adds</p>
          <ul className={styles.features}>
            <li>Higher limits for profiles, emails and SMS</li>
            <li>AI writing tools</li>
            <li>No “Sent with” line in your emails</li>
            <li>Email and chat support</li>
          </ul>
          {/* A picture of a button: there is nothing to upgrade here. */}
          <span className={styles.button}>Upgrade now</span>
        </div>
      </figure>
    </div>
  );
}
