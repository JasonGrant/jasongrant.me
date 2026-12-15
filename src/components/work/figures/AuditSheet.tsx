import styles from "./AuditSheet.module.css";

// A stand-in for a real audit spreadsheet, which named internal pages and counted one employer's
// accessibility problems. The shape is real; every page and value here is invented (spec FR-033,
// FR-036, FR-037).
const ROWS = [
  { page: "/home", system: 62, rtl: 1, cut: false, a11y: 4, perf: 71 },
  { page: "/contacts", system: 38, rtl: 3, cut: true, a11y: 9, perf: 54 },
  { page: "/contacts/new", system: 81, rtl: 0, cut: false, a11y: 2, perf: 83 },
  { page: "/orders", system: 24, rtl: 4, cut: true, a11y: 12, perf: 47 },
  { page: "/orders/detail", system: 45, rtl: 2, cut: true, a11y: 6, perf: 58 },
  { page: "/reports", system: 17, rtl: 5, cut: true, a11y: 11, perf: 39 },
  { page: "/templates", system: 53, rtl: 2, cut: false, a11y: 5, perf: 62 },
  { page: "/settings/team", system: 90, rtl: 0, cut: false, a11y: 1, perf: 88 },
  { page: "/settings/plan", system: 12, rtl: 3, cut: true, a11y: 8, perf: 51 },
  { page: "/help", system: 70, rtl: 1, cut: false, a11y: 3, perf: 79 },
] as const;

/** One row per page, with the cells that need work filled in. */
export function AuditSheet() {
  const flag = (bad: boolean) => (bad ? styles.flag : undefined);
  return (
    <section
      className={styles.scroller}
      aria-label="Recreated audit table"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard (axe scrollable-region-focusable)
      tabIndex={0}
    >
      <table className={styles.sheet}>
        <thead>
          <tr>
            <th scope="col">Page</th>
            <th scope="col">Design system</th>
            <th scope="col">Right-to-left spacing</th>
            <th scope="col">Cut off in German</th>
            <th scope="col">Accessibility</th>
            <th scope="col">Performance</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.page}>
              <th scope="row">{r.page}</th>
              <td className={flag(r.system < 50)}>{r.system}%</td>
              <td className={flag(r.rtl > 1)}>{r.rtl}</td>
              <td className={flag(r.cut)}>{r.cut ? "Yes" : "No"}</td>
              <td className={flag(r.a11y > 5)}>{r.a11y}</td>
              <td className={flag(r.perf < 60)}>{r.perf}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
