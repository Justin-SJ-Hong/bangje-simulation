export const ROWS = 6;
export const TREES_PER_ROW = 10;

export type Tree = { id: string; row: number; col: number };

export type AlertStatus = "suspected" | "reported" | "dismissed";

export type Alert = { tree: Tree; score: number; status: AlertStatus };

export const STATUS_LABEL: Record<AlertStatus, string> = {
  suspected: "의심, 확인 필요",
  reported: "신고함",
  dismissed: "확인 결과 증상 아님",
};

export function treesInRow(row: number): Tree[] {
  return Array.from({ length: TREES_PER_ROW }, (_, col) => ({
    id: `${row + 1}열-${col + 1}번`,
    row,
    col,
  }));
}
