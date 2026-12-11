import { inspectable } from "@/components/config/inspectable";
import type { ReactNode } from "react";
import styles from "./SectionLabel.module.css";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      className={styles.label}
      data-reveal
      {...inspectable("SectionLabel", "src/components/primitives/SectionLabel.tsx")}
    >
      <span className={styles.text}>{children}</span>
      <span className={styles.rule} aria-hidden="true" />
    </div>
  );
}
