import type { LatLng } from "./orchard-geo";

// 이 프로젝트에서 쓰는 네이버 지도 API v3 기능만 적은 타입.
export type NaverMapInstance = { destroy: () => void };
type Overlay = { setMap: (map: NaverMapInstance | null) => void };

type NaverMaps = {
  Map: new (
    element: HTMLElement,
    options: Record<string, unknown>,
  ) => NaverMapInstance;
  Marker: new (options: {
    map: NaverMapInstance;
    position: LatLng;
    title: string;
    zIndex: number;
    icon: { content: string; anchor: { x: number; y: number } };
  }) => Overlay;
  Polygon: new (options: Record<string, unknown>) => Overlay;
  Event: {
    addListener: (target: Overlay, name: string, fn: () => void) => unknown;
  };
  MapTypeId: { HYBRID: string };
};

declare global {
  interface Window {
    naver?: { maps?: NaverMaps };
    // 키나 도메인 인증에 실패하면 네이버 스크립트가 호출한다.
    navermap_authFailure?: () => void;
  }
}
