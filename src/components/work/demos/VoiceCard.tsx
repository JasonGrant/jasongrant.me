"use client";

import { useEffect, useId, useState } from "react";
import "../replica/replica-tokens.css";
import styles from "./VoiceCard.module.css";

// One call card, with its longer transcription and its three incomplete states. Recreated for the
// study: an invented company, people and call, with no company mark (spec FR-036). There is no
// recording behind it, so Play only moves the position, and the card says so.
const LINES = [
  { at: 0, who: "Representative", text: "Thanks for calling. How can I help with your claim?" },
  { at: 5, who: "Caller", text: "I have the photos of the kitchen floor you asked for." },
  { at: 11, who: "Representative", text: "Great. You can send them in the same conversation." },
  { at: 17, who: "Caller", text: "Is the inspection still on for Monday?" },
  { at: 22, who: "Representative", text: "Yes, Monday at ten. Will you be at home?" },
  { at: 27, who: "Caller", text: "I will. Should I move the cabinets first?" },
  {
    at: 33,
    who: "Representative",
    text: "Leave everything where it is, so the inspector can see it.",
  },
] as const;
const LENGTH = 40;
const PREVIEW = 3;

const STATES = [
  { id: "ready", label: "Complete" },
  { id: "processing", label: "Still processing" },
  { id: "no-transcription", label: "No transcription" },
  { id: "no-recording", label: "No recording" },
] as const;
type StateId = (typeof STATES)[number]["id"];

const clock = (s: number) => `0:${String(s).padStart(2, "0")}`;

export function VoiceCard() {
  const [state, setState] = useState<StateId>("ready");
  const [second, setSecond] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const id = useId();

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setSecond((s) => Math.min(s + 1, LENGTH)), 1000);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (second >= LENGTH) setPlaying(false);
  }, [second]);

  const choose = (next: StateId) => {
    setState(next);
    setSecond(0);
    setPlaying(false);
    setOpen(false);
  };
  const toggle = () => {
    if (second >= LENGTH) setSecond(0);
    setPlaying((p) => !p);
  };

  const hasAudio = state === "ready" || state === "no-transcription";
  const hasText = state === "ready" || state === "no-recording";
  const current = LINES.reduce((found, l, i) => (second >= l.at ? i : found), 0);
  // The card shows the lines around the one being spoken. The drawer shows them all.
  const from = Math.min(Math.max(current - 1, 0), LINES.length - PREVIEW);

  const line = (i: number) => {
    const l = LINES[i];
    const body = (
      <>
        <span className={styles.when}>{clock(l.at)}</span>
        <span>
          <span className={styles.who}>{l.who}</span> {l.text}
        </span>
      </>
    );
    return (
      <li key={l.at}>
        {hasAudio ? (
          <button
            type="button"
            className={styles.line}
            aria-current={i === current ? "true" : undefined}
            onClick={() => setSecond(l.at)}
          >
            {body}
          </button>
        ) : (
          <span className={styles.line}>{body}</span>
        )}
      </li>
    );
  };

  return (
    <div className={styles.demo}>
      <fieldset className={styles.states}>
        <legend>Show the card when the call is</legend>
        {STATES.map((s) => (
          <label key={s.id}>
            <input
              type="radio"
              name={`${id}-state`}
              value={s.id}
              checked={state === s.id}
              onChange={() => choose(s.id)}
            />
            {s.label}
          </label>
        ))}
      </fieldset>

      <div className={`replicaFrame ${styles.card}`}>
        <div className={styles.header}>
          <span className={styles.title}>Call with Rosa Lindqvist</span>
          <span className={styles.meta}>March 5, {clock(LENGTH)}</span>
        </div>

        {state === "processing" ? (
          <p className={styles.notice}>
            This call is still being processed. The summary, recording and transcription will appear
            here.
          </p>
        ) : (
          <>
            {hasText ? (
              <div className={styles.summary}>
                <svg viewBox="0 0 16 16" width="16" height="16" role="img" aria-label="Made by AI">
                  <path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z" />
                </svg>
                <p>
                  Rosa has the photos of the kitchen floor and will send them. The inspection is
                  still on for Monday at ten.
                </p>
              </div>
            ) : (
              <p className={styles.notice}>There is no transcription, so there is no summary.</p>
            )}

            {hasAudio ? (
              <div className={styles.player}>
                <button type="button" className={styles.play} onClick={toggle}>
                  {playing ? "Pause" : "Play"}
                </button>
                <input
                  type="range"
                  min={0}
                  max={LENGTH}
                  value={second}
                  onChange={(e) => setSecond(Number(e.target.value))}
                  aria-label="Position in the call"
                  aria-valuetext={`${second} of ${LENGTH} seconds`}
                />
                <span className={styles.meta}>{clock(second)}</span>
              </div>
            ) : (
              <p className={styles.notice}>
                This call wasn’t recorded. The transcription was kept.
              </p>
            )}

            {hasText ? (
              <div className={styles.transcription}>
                <div className={styles.bar}>
                  <span className={styles.label}>Transcription</span>
                  <button
                    type="button"
                    className={styles.more}
                    aria-expanded={open}
                    aria-controls={`${id}-lines`}
                    onClick={() => setOpen((o) => !o)}
                  >
                    {open ? "Close full transcription" : "Open full transcription"}
                  </button>
                </div>
                <ol id={`${id}-lines`} className={styles.lines} data-open={open || undefined}>
                  {open
                    ? LINES.map((_, i) => line(i))
                    : LINES.slice(from, from + PREVIEW).map((_, i) => line(from + i))}
                </ol>
              </div>
            ) : null}
          </>
        )}
      </div>
      <p className={styles.note}>This recreation has no sound. Play moves through the lines.</p>
    </div>
  );
}
