"use client";

import { useEffect, useState } from "react";
import { detectSuspicious } from "@/lib/detector";
import { ROWS, treesInRow, type Alert, type AlertStatus } from "@/lib/orchard";
import AlertPanel from "./AlertPanel";
import OrchardMap from "./OrchardMap";
import SatelliteMap from "./SatelliteMap";
import styles from "./simulator.module.css";

export default function Simulator() {
  const [consented, setConsented] = useState(false);
  const [started, setStarted] = useState(false);
  const [row, setRow] = useState(0);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const running = started && row < ROWS;
  const done = row >= ROWS;

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const found = await detectSuspicious(treesInRow(row));
      if (cancelled) return;
      setAlerts((prev) => [
        ...prev,
        ...found.map((d) => ({ ...d, status: "suspected" as const })),
      ]);
      setRow(row + 1);
    }, 900);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [running, row]);

  function reset() {
    setStarted(false);
    setRow(0);
    setAlerts([]);
    setSelectedId(null);
  }

  function setStatus(id: string, status: AlertStatus) {
    setAlerts((prev) =>
      prev.map((a) => (a.tree.id === id ? { ...a, status } : a)),
    );
  }

  return (
    <main className={styles.main}>
      <header>
        <h1>과수화상병 의심 나무 알림 시뮬레이션</h1>
        <p>
          방제 작업 중에 나무를 촬영한다고 가정한 모의 화면입니다. 판별 결과는
          실제가 아닙니다.
        </p>
      </header>

      <section className={styles.controls}>
        <label>
          <input
            type="checkbox"
            checked={consented}
            disabled={started}
            onChange={(e) => setConsented(e.target.checked)}
          />{" "}
          사진·위치·알림 기록 수집에 동의합니다
        </label>
        <button onClick={() => setStarted(true)} disabled={!consented || started}>
          방제 작업 시작
        </button>
        <button onClick={reset} disabled={!started}>
          처음으로
        </button>
        <span role="status">
          {!started
            ? "대기 중"
            : done
              ? "작업 완료"
              : `${row + 1}열 작업 중`}
        </span>
      </section>

      <div className={styles.layout}>
        <OrchardMap
          scannedRows={row}
          activeRow={running ? row : null}
          alerts={alerts}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <AlertPanel
          alerts={alerts}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onStatus={setStatus}
        />
      </div>

      <SatelliteMap
        alerts={alerts}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </main>
  );
}
