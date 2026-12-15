import { AuditSheet } from "@/components/work/figures/AuditSheet";
import styles from "./AuditSheetDeck.module.css";

/** The study's redrawn audit table, sized for the stage. */
export function AuditSheetDeck() {
  return (
    <div className={styles.sheet}>
      <AuditSheet />
    </div>
  );
}
