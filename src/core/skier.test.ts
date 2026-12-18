import { describe, expect, it } from 'vitest';
import {
  NO_INPUT,
  airHeight,
  createSkier,
  resolveContacts,
  stepSkier,
  type SkierInput,
} from './skier';
import { TUNING } from './tuning';
import type { Obstacle } from './world';

const DT = 1 / 60;

function run(input: Partial<SkierInput>, seconds: number, skier = createSkier()) {
  for (let i = 0; i < seconds / DT; i++) stepSkier(skier, { ...NO_INPUT, ...input }, DT);
  return skier;
}

describe('ground movement', () => {
  it('accelerates when pointed downhill, up to the cap', () => {
    const s = run({}, 5);
    expect(s.speed).toBeCloseTo(TUNING.skier.maxSpeed, 0);
    expect(s.y).toBeGreaterThan(0);
  });

  it('goes faster while tucking', () => {
    expect(run({ tuck: true }, 6).speed).toBeGreaterThan(run({}, 6).speed);
  });

  it('comes to a stop when turned fully sideways', () => {
    const s = run({}, 2);
    run({ steer: 1 }, 3, s);
    expect(s.heading).toBeCloseTo(Math.PI / 2);
    expect(s.speed).toBe(0);
  });

  it('turns toward an aim heading', () => {
    const s = run({ aimHeading: -0.5 }, 1);
    expect(s.heading).toBeCloseTo(-0.5);
  });

  it('only boosts while tailwind remains', () => {
    const s = run({ tuck: true }, 6);
    s.tailwind = 30;
    run({ boost: true }, 0.3, s);
    expect(s.speed).toBeGreaterThan(TUNING.skier.tuckMaxSpeed);
    run({ boost: true }, 2, s);
    expect(s.tailwind).toBe(0);
    expect(s.boosting).toBe(false);
  });
});

describe('jumping and tricks', () => {
  it('hops on jump press and lands cleanly', () => {
    const s = createSkier();
    const events = stepSkier(s, { ...NO_INPUT, jumpPressed: true, jumpHeld: true }, DT);
    expect(events).toContainEqual({ type: 'jump', source: 'hop' });
    expect(s.mode).toBe('air');
    stepSkier(s, NO_INPUT, DT);
    expect(airHeight(s)).toBeGreaterThan(0);
    const landing = run({}, 1, s);
    expect(landing.mode).toBe('ground');
  });

  it('awards a rotation and tailwind for a clean full spin', () => {
    const s = createSkier();
    s.mode = 'air';
    s.airDuration = 1;
    // Spin exactly one full turn, then let go.
    s.airTime = TUNING.air.spinDelay;
    s.spin = Math.PI * 2;
    const events = [];
    for (let i = 0; i < 120 && s.mode === 'air'; i++) events.push(...stepSkier(s, NO_INPUT, DT));
    expect(events).toContainEqual({ type: 'land', rotations: 1 });
    expect(s.tailwind).toBe(TUNING.tailwind.perRotation);
  });

  it('crashes when landing mid-spin', () => {
    const s = createSkier();
    s.mode = 'air';
    s.airDuration = 0.5;
    s.spin = Math.PI; // half a turn: landing backwards
    const events = [];
    for (let i = 0; i < 60 && s.mode === 'air'; i++) events.push(...stepSkier(s, NO_INPUT, DT));
    expect(events).toContainEqual({ type: 'bad-landing' });
    expect(s.mode).toBe('crashed');
  });
});

describe('contacts', () => {
  const tree: Obstacle = { id: 't', kind: 'tree', x: 0, y: 0 };

  it('crashes into a tree on the ground, once per contact', () => {
    const s = createSkier();
    s.speed = 200;
    expect(resolveContacts(s, [tree])).toContainEqual({ type: 'crash', obstacle: tree });
    expect(s.mode).toBe('crashed');
    expect(resolveContacts(s, [tree])).toEqual([]);
  });

  it('scores the same tree as an air clear when airborne', () => {
    const s = createSkier();
    s.mode = 'air';
    expect(resolveContacts(s, [tree])).toContainEqual({ type: 'air-clear', obstacle: tree });
    expect(s.mode).toBe('air');
  });

  it('skis straight past a cup of tea', () => {
    const s = createSkier();
    s.speed = 300;
    expect(resolveContacts(s, [{ id: 'cup', kind: 'tea', x: 0, y: 0 }])).toEqual([]);
    expect(s.mode).toBe('ground');
    expect(s.speed).toBe(300);
  });

  it('halves speed through a drift', () => {
    const s = createSkier();
    s.speed = 300;
    resolveContacts(s, [{ id: 'd', kind: 'drift', x: 0, y: 0 }]);
    expect(s.speed).toBe(150);
  });

  it('launches higher off a ramp at speed', () => {
    const slow = createSkier();
    slow.speed = 50;
    resolveContacts(slow, [{ id: 'r', kind: 'ramp', x: 0, y: 0 }]);
    const fast = createSkier();
    fast.speed = TUNING.skier.maxSpeed;
    resolveContacts(fast, [{ id: 'r', kind: 'ramp', x: 0, y: 0 }]);
    expect(fast.airPeak).toBeGreaterThan(slow.airPeak);
    expect(fast.airDuration).toBeGreaterThan(slow.airDuration);
  });

  it('recovers from a crash after the crash duration', () => {
    const s = createSkier();
    s.speed = 200;
    resolveContacts(s, [tree]);
    run({}, TUNING.crash.duration + 0.1, s);
    expect(s.mode).toBe('ground');
  });
});
