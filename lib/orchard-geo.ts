import { ROWS, TREES_PER_ROW, type Tree } from "./orchard";

export type LatLng = { lat: number; lng: number };

// 가상 과수원의 북서쪽 첫 나무 위치. 실제 농가가 발병지로 오해받지 않도록
// 충주탄금공원 잔디밭을 쓴다. 옮길 때도 실제 과수원은 피한다.
const ORIGIN: LatLng = { lat: 36.991535, lng: 127.906193 };

const ROW_GAP_M = 5;
const TREE_GAP_M = 4;
const MARGIN_M = 4;

const M_PER_LAT = 111_320;
const M_PER_LNG = M_PER_LAT * Math.cos((ORIGIN.lat * Math.PI) / 180);

function offset(eastM: number, southM: number): LatLng {
  return {
    lat: ORIGIN.lat - southM / M_PER_LAT,
    lng: ORIGIN.lng + eastM / M_PER_LNG,
  };
}

export function treePosition(tree: Tree): LatLng {
  return offset(tree.col * TREE_GAP_M, tree.row * ROW_GAP_M);
}

const EAST = (TREES_PER_ROW - 1) * TREE_GAP_M;
const SOUTH = (ROWS - 1) * ROW_GAP_M;

export const ORCHARD_CENTER = offset(EAST / 2, SOUTH / 2);

export const ORCHARD_BOUNDARY: LatLng[] = [
  offset(-MARGIN_M, -MARGIN_M),
  offset(EAST + MARGIN_M, -MARGIN_M),
  offset(EAST + MARGIN_M, SOUTH + MARGIN_M),
  offset(-MARGIN_M, SOUTH + MARGIN_M),
];
