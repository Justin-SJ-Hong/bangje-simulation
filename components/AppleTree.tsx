import type { AlertStatus } from "@/lib/orchard";
import styles from "./simulator.module.css";

export type TreeState = "idle" | "scanned" | AlertStatus;

const APPLES = [
  [20, 17],
  [39, 12],
  [50, 26],
  [13, 31],
  [31, 28],
  [43, 38],
];

// 색은 simulator.module.css의 상태별 변수(--leaf, --apple 등)로 바꾼다.
export default function AppleTree({
  state,
  flipped,
}: {
  state: TreeState;
  flipped: boolean;
}) {
  return (
    <svg viewBox="0 0 64 70" className={styles.treeArt} aria-hidden="true">
      <g transform={flipped ? "translate(64 0) scale(-1 1)" : undefined}>
        <ellipse cx="32" cy="64" rx="19" ry="4.5" className={styles.grass} />
        <path
          className={styles.trunk}
          d="M27 65c2-5 2-10 1-14L17 37l3-2 10 9 1-14h3l1 13 10-9 3 2-12 14c-1 5 0 10 2 15-3 1.5-8 1.5-11 0Z"
        />
        <path
          className={styles.leafDark}
          d="M10 40C3 38 2 29 7 25 4 17 11 10 18 11 22 3 35 1 41 6c8-2 15 5 14 12 7 4 7 15 0 19-2 7-11 9-16 5-5 4-12 3-15-1-5 3-11 3-14-1Z"
        />
        <path
          className={styles.leaf}
          d="M12 33c-5-3-4-9 0-11-1-6 5-10 10-8 4-7 13-8 18-4 7-1 11 4 10 9 5 3 4 10-1 12-3 4-9 4-12 1-4 3-9 3-12 0-4 3-10 4-13 1Z"
        />
        {state === "suspected" && (
          <path
            className={styles.blight}
            d="M34 9c8-5 20 1 20 10 7 4 6 15 0 18-4 6-12 6-15 2-5-3-3-9 0-11-5-4-8-13-5-19Z"
          />
        )}
        {APPLES.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="4.2" className={styles.apple} />
            <circle cx={cx - 1.3} cy={cy - 1.4} r="1.1" fill="#fff" opacity="0.55" />
          </g>
        ))}
      </g>
      {state === "suspected" && (
        <g>
          <circle cx="52" cy="12" r="11" fill="#c62f1d" stroke="#fff" strokeWidth="2" />
          <path d="M52 5.5v8" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="52" cy="18" r="2" fill="#fff" />
        </g>
      )}
      {(state === "reported" || state === "dismissed") && (
        <g>
          <circle
            cx="52"
            cy="12"
            r="11"
            fill={state === "reported" ? "#2f5fb3" : "#3d7a35"}
            stroke="#fff"
            strokeWidth="2"
          />
          <path
            d="M46.5 12.5l4 4 7-8"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}
