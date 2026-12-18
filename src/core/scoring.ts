import { TUNING } from './tuning';

export interface Score {
  /** Furthest distance downhill, in meters. */
  distance: number;
  /** Points from air clears and tricks. */
  style: number;
}

export function createScore(): Score {
  return { distance: 0, style: 0 };
}

export function totalScore(s: Score): number {
  return Math.floor(s.distance) + s.style;
}

/** Distance only ever counts your best point downhill, so going back uphill can't farm it. */
export function recordDistance(s: Score, y: number, t = TUNING): void {
  s.distance = Math.max(s.distance, y / t.pxPerMeter);
}

export function trickPoints(rotations: number, t = TUNING): number {
  if (rotations <= 0) return 0;
  return t.score.rotationBase * rotations + t.score.rotationSquared * rotations * rotations;
}

export function trickName(rotations: number): string {
  return `${rotations * 360}`;
}
