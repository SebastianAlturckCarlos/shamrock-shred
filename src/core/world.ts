import { hash3, mulberry32, weightedPick } from './rng';
import { TUNING } from './tuning';

export type ObstacleKind = 'tree' | 'rock' | 'stump' | 'drift' | 'flag' | 'ramp' | 'bump' | 'tea';

/**
 * crash: stops you on the ground. slow: halves speed. launch: sends you airborne.
 * none: the skier passes straight over it.
 */
export type ObstacleEffect = 'crash' | 'slow' | 'launch' | 'none';

export interface ObstacleInfo {
  effect: ObstacleEffect;
  radius: number;
  /** What the chaser does when it rolls over this: grow, chip and stall, or stop for a sip. */
  chaser: 'absorb' | 'shrink' | 'sip' | 'ignore';
}

export const OBSTACLES: Record<ObstacleKind, ObstacleInfo> = {
  tree: { effect: 'crash', radius: 14, chaser: 'absorb' },
  rock: { effect: 'crash', radius: 14, chaser: 'shrink' },
  stump: { effect: 'crash', radius: 10, chaser: 'absorb' },
  drift: { effect: 'slow', radius: 16, chaser: 'absorb' },
  flag: { effect: 'slow', radius: 8, chaser: 'absorb' },
  ramp: { effect: 'launch', radius: 16, chaser: 'ignore' },
  bump: { effect: 'launch', radius: 12, chaser: 'ignore' },
  tea: { effect: 'none', radius: 10, chaser: 'sip' },
};

export interface Obstacle {
  id: string;
  kind: ObstacleKind;
  x: number;
  y: number;
}

/** 0 at the summit, 1 once the run reaches maxDifficultyMeters. */
export function difficultyAt(y: number, t = TUNING): number {
  const meters = Math.max(0, y) / t.pxPerMeter;
  return Math.min(1, meters / t.world.maxDifficultyMeters);
}

function kindWeights(difficulty: number): Record<ObstacleKind, number> {
  return {
    tree: 40 + 10 * difficulty,
    rock: 10 + 8 * difficulty,
    stump: 8,
    drift: 10,
    flag: 6,
    ramp: 9,
    bump: 16 - 6 * difficulty,
    tea: 4,
  };
}

export function chunkKey(cx: number, cy: number): string {
  return `${cx},${cy}`;
}

/**
 * Generates the obstacles in one square chunk. Same seed + coordinates = same chunk, always.
 *
 * Fairness rule: each chunk is a grid of cells and each cell holds at most one obstacle,
 * kept `cellMargin` away from the cell edges. So any two obstacles are at least
 * 2 * cellMargin apart, which always leaves a gap wider than the skier.
 */
export function generateChunk(seed: number, cx: number, cy: number, t = TUNING): Obstacle[] {
  const { chunkSize, cellSize, cellMargin, spawnClearRadius } = t.world;
  const rng = mulberry32(hash3(seed, cx, cy));
  const cells = Math.floor(chunkSize / cellSize);
  const obstacles: Obstacle[] = [];

  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const x = cx * chunkSize + col * cellSize + cellMargin + rng() * (cellSize - 2 * cellMargin);
      const y = cy * chunkSize + row * cellSize + cellMargin + rng() * (cellSize - 2 * cellMargin);
      const occupancyRoll = rng();
      const kindRng = rng();

      // Nothing above the start line, and a clear patch to get going.
      if (y < 0 || Math.hypot(x, y) < spawnClearRadius) continue;

      const difficulty = difficultyAt(y, t);
      const density = t.world.baseDensity + t.world.extraDensityAtMax * difficulty;
      if (occupancyRoll >= density) continue;

      const kind = weightedPick(() => kindRng, kindWeights(difficulty));
      obstacles.push({ id: `${cx}:${cy}:${row}:${col}`, kind, x, y });
    }
  }
  return obstacles;
}

/** Chunk coordinates covering a rectangle (inclusive), e.g. the camera view plus a margin. */
export function chunksInRect(
  left: number,
  top: number,
  right: number,
  bottom: number,
  t = TUNING,
): [number, number][] {
  const size = t.world.chunkSize;
  const out: [number, number][] = [];
  for (let cy = Math.floor(top / size); cy <= Math.floor(bottom / size); cy++) {
    for (let cx = Math.floor(left / size); cx <= Math.floor(right / size); cx++) {
      out.push([cx, cy]);
    }
  }
  return out;
}
