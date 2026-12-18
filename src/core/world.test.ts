import { describe, expect, it } from 'vitest';
import { hash3, mulberry32, seedFromString } from './rng';
import { TUNING } from './tuning';
import { OBSTACLES, chunksInRect, difficultyAt, generateChunk, type Obstacle } from './world';

describe('rng', () => {
  it('is deterministic for the same seed', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('hashes coordinates differently', () => {
    expect(hash3(1, 0, 1)).not.toBe(hash3(1, 1, 0));
  });

  it('turns strings into stable seeds', () => {
    expect(seedFromString('2026-12-18')).toBe(seedFromString('2026-12-18'));
    expect(seedFromString('a')).not.toBe(seedFromString('b'));
  });
});

describe('generateChunk', () => {
  const seed = seedFromString('test-seed');

  it('returns the same chunk for the same seed and coordinates', () => {
    expect(generateChunk(seed, 2, 5)).toEqual(generateChunk(seed, 2, 5));
  });

  it('returns different chunks for different seeds', () => {
    expect(generateChunk(seed, 2, 5)).not.toEqual(generateChunk(seed + 1, 2, 5));
  });

  it('keeps everything inside its chunk', () => {
    const size = TUNING.world.chunkSize;
    for (const o of generateChunk(seed, -3, 4)) {
      expect(o.x).toBeGreaterThanOrEqual(-3 * size);
      expect(o.x).toBeLessThan(-2 * size);
      expect(o.y).toBeGreaterThanOrEqual(4 * size);
      expect(o.y).toBeLessThan(5 * size);
    }
  });

  it('places nothing above the start line or inside the spawn clearing', () => {
    for (const [cx, cy] of chunksInRect(-1280, -1280, 1280, 1280)) {
      for (const o of generateChunk(seed, cx, cy)) {
        expect(o.y).toBeGreaterThanOrEqual(0);
        expect(Math.hypot(o.x, o.y)).toBeGreaterThanOrEqual(TUNING.world.spawnClearRadius);
      }
    }
  });

  it('always leaves a passable gap between any two obstacles (fairness rule)', () => {
    const all: Obstacle[] = [];
    // Deep in the run, where density is highest.
    for (const [cx, cy] of chunksInRect(-1280, 40000, 1280, 42000)) {
      all.push(...generateChunk(seed, cx, cy));
    }
    expect(all.length).toBeGreaterThan(20);
    const skierWidth = TUNING.skier.radius * 2;
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i]!;
        const b = all[j]!;
        const gap =
          Math.hypot(a.x - b.x, a.y - b.y) - OBSTACLES[a.kind].radius - OBSTACLES[b.kind].radius;
        expect(gap).toBeGreaterThan(skierWidth);
      }
    }
  });

  it('gets denser further down the mountain', () => {
    const count = (top: number) =>
      chunksInRect(-3200, top, 3200, top + 3200).reduce(
        (n, [cx, cy]) => n + generateChunk(seed, cx, cy).length,
        0,
      );
    expect(count(60000)).toBeGreaterThan(count(1000));
  });
});

describe('difficultyAt', () => {
  it('ramps from 0 to 1 and clamps', () => {
    expect(difficultyAt(0)).toBe(0);
    expect(difficultyAt(-500)).toBe(0);
    expect(difficultyAt(1e9)).toBe(1);
  });
});
