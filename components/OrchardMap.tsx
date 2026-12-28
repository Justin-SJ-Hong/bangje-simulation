import { ROWS, treesInRow, STATUS_LABEL, type Alert } from "@/lib/orchard";
import AppleTree from "./AppleTree";
import styles from "./simulator.module.css";

type Props = {
  scannedRows: number;
  activeRow: number | null;
  alerts: Alert[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function OrchardMap(props: Props) {
  const { scannedRows, activeRow, alerts, selectedId, onSelect } = props;

  return (
    <section className={styles.card}>
      <h2>과수원 지도 (축소 모형)</h2>
      {Array.from({ length: ROWS }, (_, row) => (
        <div
          key={row}
          className={`${styles.row} ${row === activeRow ? styles.active : ""}`}
        >
          <span>{row + 1}열</span>
          {treesInRow(row).map((tree) => {
            const alert = alerts.find((a) => a.tree.id === tree.id);
            const state = alert
              ? alert.status
              : row < scannedRows
                ? "scanned"
                : "idle";
            return (
              <button
                key={tree.id}
                className={`${styles.tree} ${styles[state]} ${tree.id === selectedId ? styles.selected : ""}`}
                disabled={!alert}
                onClick={() => onSelect(tree.id)}
                aria-label={`${tree.id} ${alert ? STATUS_LABEL[alert.status] : ""}`}
              >
                <AppleTree state={state} flipped={(row + tree.col) % 2 === 1} />
                {tree.col + 1}
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}
