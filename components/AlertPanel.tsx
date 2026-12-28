import { Fragment } from "react";
import {
  CHECKED_AT,
  FRUIT_CONTACT,
  HOTLINE,
  REPORT_GUIDE,
  SOURCES,
} from "@/lib/report-guide";
import { STATUS_LABEL, type Alert, type AlertStatus } from "@/lib/orchard";
import styles from "./simulator.module.css";

type Props = {
  alerts: Alert[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onStatus: (id: string, status: AlertStatus) => void;
};

export default function AlertPanel(props: Props) {
  const { alerts, selectedId, onSelect, onStatus } = props;
  const selected = alerts.find((a) => a.tree.id === selectedId);

  return (
    <section className={styles.card}>
      <h2>알림 ({alerts.length})</h2>
      {alerts.length === 0 && (
        <p>
          아직 알림이 없습니다. 알림이 없어도 정기 예찰은 계속해 주세요.
        </p>
      )}
      <ul className={styles.list}>
        {alerts.map((a) => (
          <li key={a.tree.id}>
            <button onClick={() => onSelect(a.tree.id)}>
              {a.tree.id} · {STATUS_LABEL[a.status]}
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className={styles.detail}>
          <h3>{selected.tree.id}</h3>
          <p>모의 의심 점수 {Math.round(selected.score * 100)}%</p>

          <h4>확인 수칙</h4>
          <ul>
            <li>의심 나무는 만지거나 자르지 않고 위치를 표시합니다.</li>
            <li>확인에 사용한 장갑, 신발, 작업복, 도구는 소독합니다.</li>
          </ul>

          {REPORT_GUIDE.map((section) => (
            <Fragment key={section.title}>
              <h4>{section.title}</h4>
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Fragment>
          ))}
          <p>
            <a href={`tel:${HOTLINE}`}>{HOTLINE} 전화하기</a>
          </p>
          <p>
            과수 문의(신고 번호 아님): {FRUIT_CONTACT.name}{" "}
            <a href={`tel:${FRUIT_CONTACT.phone}`}>{FRUIT_CONTACT.phone}</a>
          </p>

          <details>
            <summary>출처 ({CHECKED_AT} 확인)</summary>
            <ul>
              {SOURCES.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <p>신고는 자동으로 되지 않습니다. 직접 신고한 뒤 표시해 주세요.</p>
          <button onClick={() => onStatus(selected.tree.id, "reported")}>
            직접 신고했어요
          </button>{" "}
          <button onClick={() => onStatus(selected.tree.id, "dismissed")}>
            확인해 보니 증상이 아니에요
          </button>
        </div>
      )}
    </section>
  );
}
