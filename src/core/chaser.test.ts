import { describe, expect, it } from 'vitest';
import { chaserSpeed, createChaser, stepChaser, type ChaserTarget } from './chaser';
import { trickPoints, createScore, recordDistance, totalScore } from './scoring';
import { TUNING } from './tuning';

const DT = 1 / 60;
const k = TUNING.chaser;

function spawned(target: ChaserTarget) {
  const c = createChaser();
  stepChaser(c, target, k.warnAtMeters, [], DT);
  stepChaser(c, target, k.spawnAtMeters, [], DT);
  return c;
}

describe('chaser lifecycle', () => {
  it('warns, then spawns behind the player at the set distances', () => {
    const c = createChaser();
    const target = { x: 100, y: 8000, height: 0 };
    expect(stepChaser(c, target, k.warnAtMeters - 1, [], DT)).toEqual([]);
    expect(stepChaser(c, target, k.warnAtMeters, [], DT)).toContainEqual({ type: 'warning' });
    expect(c.phase).toBe('warning');
    expect(stepChaser(c, target, k.spawnAtMeters, [], DT)).toContainEqual({ type: 'spawn' });
    expect(c.phase).toBe('chasing');
    expect(c.y).toBeLessThan(target.y);
  });

  it('catches a player who stands still', () => {
    const target = { x: 0, y: 8000, height: 0 };
    const c = spawned(target);
    let caught = false;
    for (let i = 0; i < 600 && !caught; i++) {
      caught = stepChaser(c, target, k.spawnAtMeters, [], DT).some((e) => e.type === 'caught');
    }
    expect(caught).toBe(true);
    expect(c.phase).toBe('caught');
  });

  it('cannot catch a player who is high enough in the air', () => {
    const c = spawned({ x: 0, y: 8000, height: 0 });
    c.x = 0;
    c.y = 8000;
    const events = stepChaser(c, { x: 0, y: 8000, height: c.radius * 2 }, k.spawnAtMeters, [], DT);
    expect(events).not.toContainEqual({ type: 'caught' });
  });

  it('stays within the leash however far ahead the player gets', () => {
    const c = spawned({ x: 0, y: 8000, height: 0 });
    stepChaser(c, { x: 0, y: 50000, height: 0 }, 5000, [], DT);
    expect(Math.hypot(c.x, c.y - 50000)).toBeLessThanOrEqual(k.leash + 1e-6);
  });

  it('speeds up the longer the chase lasts', () => {
    const c = createChaser();
    const early = chaserSpeed(c);
    c.chaseTime = 60;
    expect(chaserSpeed(c)).toBeGreaterThan(early);
  });
});

describe('chaser and obstacles', () => {
  it('grows when it swallows a tree, shrinks and stalls on a rock', () => {
    const c = spawned({ x: 0, y: 8000, height: 0 });
    const ahead = { x: c.x, y: c.y + 600, height: 0 };
    const r0 = c.radius;
    const grew = stepChaser(c, ahead, 900, [{ id: 't', kind: 'tree', x: c.x, y: c.y }], DT);
    expect(grew[0]?.type).toBe('absorbed');
    expect(c.radius).toBeGreaterThan(r0);

    const r1 = c.radius;
    const chipped = stepChaser(c, ahead, 900, [{ id: 'r', kind: 'rock', x: c.x, y: c.y }], DT);
    expect(chipped[0]?.type).toBe('chipped');
    expect(c.radius).toBeLessThan(r1);
    expect(c.stun).toBeGreaterThan(0);
  });

  it('stops for tea without changing size', () => {
    const c = spawned({ x: 0, y: 8000, height: 0 });
    const r0 = c.radius;
    const events = stepChaser(
      c,
      { x: c.x, y: c.y + 600, height: 0 },
      900,
      [{ id: 'cup', kind: 'tea', x: c.x, y: c.y }],
      DT,
    );
    expect(events[0]?.type).toBe('tea');
    expect(c.stun).toBe(TUNING.chaser.teaStun);
    expect(c.radius).toBe(r0);
  });

  it('never shrinks below its minimum size', () => {
    const c = spawned({ x: 0, y: 8000, height: 0 });
    for (let i = 0; i < 20; i++) {
      c.stun = 0;
      stepChaser(
        c,
        { x: c.x, y: c.y + 600, height: 0 },
        900,
        [{ id: `r${i}`, kind: 'rock', x: c.x, y: c.y }],
        DT,
      );
    }
    expect(c.radius).toBe(k.minRadius);
  });
});

describe('scoring', () => {
  it('counts only the furthest distance reached', () => {
    const s = createScore();
    recordDistance(s, 5000);
    recordDistance(s, 2000);
    expect(s.distance).toBe(500);
  });

  it('rewards bigger spins disproportionately', () => {
    expect(trickPoints(0)).toBe(0);
    expect(trickPoints(2)).toBeGreaterThan(2 * trickPoints(1));
    const s = createScore();
    s.style = trickPoints(1);
    recordDistance(s, 1000);
    expect(totalScore(s)).toBe(100 + trickPoints(1));
  });
});
