import type { Tree } from "./orchard";

export type Detection = { tree: Tree; score: number };

// 시뮬레이션용 가짜 판별기. 실제 모델(TensorFlow 등)은 이 함수만 바꿔 끼운다.
const FAKE_SCORES: Record<string, number> = {
  "2열-4번": 0.87,
  "4열-9번": 0.72,
  "5열-2번": 0.64,
};

export async function detectSuspicious(trees: Tree[]): Promise<Detection[]> {
  return trees
    .filter((tree) => tree.id in FAKE_SCORES)
    .map((tree) => ({ tree, score: FAKE_SCORES[tree.id] }));
}
