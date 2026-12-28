"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { NaverMapInstance } from "@/lib/naver-maps";
import { STATUS_LABEL, type Alert, type AlertStatus } from "@/lib/orchard";
import {
  ORCHARD_BOUNDARY,
  ORCHARD_CENTER,
  treePosition,
} from "@/lib/orchard-geo";
import styles from "./simulator.module.css";

const CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

const PIN: Record<AlertStatus, { color: string; mark: string }> = {
  suspected: { color: "#c62f1d", mark: "!" },
  reported: { color: "#2f5fb3", mark: "✓" },
  dismissed: { color: "#3d7a35", mark: "✓" },
};

function pinHtml(status: AlertStatus, selected: boolean) {
  const { color, mark } = PIN[status];
  const ring = selected ? "0 0 0 4px #ffd84d" : "0 1px 4px rgb(0 0 0 / 0.5)";
  return `<div style="width:30px;height:30px;border-radius:50%;border:2px solid #fff;background:${color};color:#fff;font:700 16px/26px system-ui;text-align:center;box-shadow:${ring};cursor:pointer">${mark}</div>`;
}

type Props = {
  alerts: Alert[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function SatelliteMap({ alerts, selectedId, onSelect }: Props) {
  const elementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<NaverMapInstance | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    CLIENT_ID ? "loading" : "failed",
  );

  useEffect(() => {
    window.navermap_authFailure = () => setStatus("failed");
    return () => {
      delete window.navermap_authFailure;
    };
  }, []);

  useEffect(() => {
    const maps = window.naver?.maps;
    if (status !== "ready" || !maps || !elementRef.current) return;
    const map = new maps.Map(elementRef.current, {
      center: ORCHARD_CENTER,
      zoom: 19,
      mapTypeId: maps.MapTypeId.HYBRID,
      scrollWheel: false,
      zoomControl: true,
      mapTypeControl: true,
    });
    new maps.Polygon({
      map,
      paths: [ORCHARD_BOUNDARY],
      strokeColor: "#ffd84d",
      strokeWeight: 3,
      fillColor: "#ffd84d",
      fillOpacity: 0.15,
    });
    mapRef.current = map;
    return () => {
      mapRef.current = null;
      map.destroy();
    };
  }, [status]);

  useEffect(() => {
    const maps = window.naver?.maps;
    const map = mapRef.current;
    if (status !== "ready" || !maps || !map) return;
    const markers = alerts.map((alert) => {
      const selected = alert.tree.id === selectedId;
      const marker = new maps.Marker({
        map,
        position: treePosition(alert.tree),
        title: `${alert.tree.id} · ${STATUS_LABEL[alert.status]}`,
        zIndex: selected ? 2 : 1,
        icon: {
          content: pinHtml(alert.status, selected),
          anchor: { x: 15, y: 15 },
        },
      });
      maps.Event.addListener(marker, "click", () => onSelect(alert.tree.id));
      return marker;
    });
    return () => markers.forEach((marker) => marker.setMap(null));
  }, [status, alerts, selectedId, onSelect]);

  return (
    <section className={styles.card}>
      <h2>위성 지도 (가상 위치)</h2>
      <p>
        노란 선은 가상 과수원입니다. 실제 과수원이나 발병 지역이 아닙니다.
      </p>
      {status === "failed" ? (
        <p role="alert">
          지도를 불러오지 못했습니다. 네이버 지도 키와 등록된 주소를 확인해
          주세요.
        </p>
      ) : (
        <div ref={elementRef} className={styles.satellite} />
      )}
      {CLIENT_ID && (
        <Script
          id="naver-maps"
          src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${CLIENT_ID}`}
          onReady={() => setStatus("ready")}
          onError={() => setStatus("failed")}
        />
      )}
    </section>
  );
}
