import styles from "./Switch.module.css";

// The on/off switch used by the configuration bar's rows and the Inspect panel's grid.
export function Switch({
  on,
  onToggle,
  id,
  label,
  labelledBy,
}: {
  on: boolean;
  onToggle: (on: boolean) => void;
  id?: string;
  label?: string;
  labelledBy?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={on}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={styles.switch}
      data-on={on}
      onClick={() => onToggle(!on)}
    >
      <span className={styles.knob} aria-hidden="true" />
    </button>
  );
}
