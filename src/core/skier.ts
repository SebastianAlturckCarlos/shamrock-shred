import { TUNING } from './tuning';
import { OBSTACLES, type Obstacle } from './world';

export interface SkierInput {
  /** -1..1 from keys. Ignored when aimHeading is set. */
  steer: number;
  /** Absolute heading to turn toward (mouse/touch aim), or null. */
  aimHeading: number | null;
  tuck: boolean;
  brake: boolean;
  /** True only on the frame jump was pressed. */
  jumpPressed: boolean;
  /** True while jump is held: holding in the air spins. */
  jumpHeld: boolean;
  boost: boolean;
}

export const NO_INPUT: SkierInput = {
  steer: 0,
  aimHeading: null,
  tuck: false,
  brake: false,
  jumpPressed: false,
  jumpHeld: false,
  boost: false,
};

export type SkierMode = 'ground' | 'air' | 'crashed';

export interface Skier {
  x: number;
  y: number;
  /** 0 = straight downhill, +PI/2 = sideways to the right (+x), -PI/2 = to the left. */
  heading: number;
  speed: number;
  mode: SkierMode;
  airTime: number;
  airDuration: number;
  airPeak: number;
  /** Accumulated spin in radians during the current jump. */
  spin: number;
  crashTimer: number;
  tailwind: number;
  boosting: boolean;
  /** Obstacles currently overlapping, so each contact fires once. */
  touching: Set<string>;
}

export type SkierEvent =
  | { type: 'jump'; source: 'hop' | 'ramp' | 'bump' }
  | { type: 'land'; rotations: number }
  | { type: 'bad-landing' }
  | { type: 'crash'; obstacle: Obstacle }
  | { type: 'slowed'; obstacle: Obstacle }
  | { type: 'air-clear'; obstacle: Obstacle };

export function createSkier(): Skier {
  return {
    x: 0,
    y: 0,
    heading: 0,
    speed: 0,
    mode: 'ground',
    airTime: 0,
    airDuration: 0,
    airPeak: 0,
    spin: 0,
    crashTimer: 0,
    tailwind: 0,
    boosting: false,
    touching: new Set(),
  };
}

/** Current height above the snow, a simple parabola over the jump. */
export function airHeight(s: Skier): number {
  if (s.mode !== 'air' || s.airDuration <= 0) return 0;
  const p = s.airTime / s.airDuration;
  return 4 * s.airPeak * p * (1 - p);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function launch(s: Skier, duration: number, peak: number): void {
  s.mode = 'air';
  s.airTime = 0;
  s.airDuration = duration;
  s.airPeak = peak;
  s.spin = 0;
  s.boosting = false;
}

function crash(s: Skier): void {
  s.mode = 'crashed';
  s.crashTimer = TUNING.crash.duration;
  s.spin = 0;
  s.boosting = false;
}

/** Advances the skier by dt seconds. Mutates `s` and returns what happened. */
export function stepSkier(s: Skier, input: SkierInput, dt: number, t = TUNING): SkierEvent[] {
  const events: SkierEvent[] = [];

  if (s.mode === 'crashed') {
    s.speed *= Math.exp(-t.crash.slideDamping * dt);
    s.crashTimer -= dt;
    if (s.crashTimer <= 0) {
      s.mode = 'ground';
      s.speed = 0;
    }
  } else if (s.mode === 'ground') {
    stepGround(s, input, dt, t);
    if (input.jumpPressed) {
      launch(s, t.air.hopDuration, t.air.hopHeight);
      events.push({ type: 'jump', source: 'hop' });
    }
  } else {
    s.airTime += dt;
    if (input.jumpHeld && s.airTime > t.air.spinDelay) s.spin += t.air.spinRate * dt;
    if (s.airTime >= s.airDuration) events.push(...land(s, t));
  }

  s.x += Math.sin(s.heading) * s.speed * dt;
  s.y += Math.cos(s.heading) * s.speed * dt;
  return events;
}

function stepGround(s: Skier, input: SkierInput, dt: number, t: typeof TUNING): void {
  const k = t.skier;
  if (input.aimHeading !== null) {
    const target = clamp(input.aimHeading, -k.maxHeading, k.maxHeading);
    const delta = clamp(target - s.heading, -k.aimRate * dt, k.aimRate * dt);
    s.heading += delta;
  } else {
    s.heading += clamp(input.steer, -1, 1) * k.steerRate * dt;
  }
  s.heading = clamp(s.heading, -k.maxHeading, k.maxHeading);

  s.boosting = input.boost && s.tailwind > 0;
  if (s.boosting) s.tailwind = Math.max(0, s.tailwind - t.tailwind.drainPerSecond * dt);

  const downhill = Math.cos(s.heading);
  const across = Math.sin(s.heading);
  let accel = k.gravity * downhill * (input.tuck ? k.tuckBonus : 1);
  if (s.boosting) accel += k.boostAccel;
  const decel =
    k.sideScrub * across * across * s.speed + k.rollFriction + (input.brake ? k.brakeDecel : 0);

  const cap = s.boosting ? k.boostMaxSpeed : input.tuck ? k.tuckMaxSpeed : k.maxSpeed;
  const next = Math.max(0, s.speed + (accel - decel) * dt);
  // Above the cap (e.g. a boost just ended) ease back down instead of snapping.
  s.speed = next > cap ? Math.max(cap, Math.min(next, s.speed) - k.overCapDecel * dt) : next;
}

function land(s: Skier, t: typeof TUNING): SkierEvent[] {
  const fullTurn = Math.PI * 2;
  const rotations = Math.round(s.spin / fullTurn);
  const offBy = Math.abs(s.spin - rotations * fullTurn);
  s.airTime = 0;
  s.airDuration = 0;

  if (s.spin > 0 && offBy > t.air.landingTolerance) {
    crash(s);
    return [{ type: 'bad-landing' }];
  }
  s.mode = 'ground';
  s.spin = 0;
  if (rotations > 0) {
    s.tailwind = Math.min(t.tailwind.max, s.tailwind + rotations * t.tailwind.perRotation);
  }
  return [{ type: 'land', rotations }];
}

/**
 * Resolves contacts between the skier and nearby obstacles.
 * On the ground hazards bite; in the air the same hazards become points.
 */
export function resolveContacts(s: Skier, obstacles: Iterable<Obstacle>, t = TUNING): SkierEvent[] {
  const events: SkierEvent[] = [];
  const stillTouching = new Set<string>();

  for (const o of obstacles) {
    const info = OBSTACLES[o.kind];
    const reach = info.radius + t.skier.radius;
    const dx = o.x - s.x;
    const dy = o.y - s.y;
    if (dx * dx + dy * dy > reach * reach) continue;
    if (info.effect === 'none') continue;

    stillTouching.add(o.id);
    if (s.touching.has(o.id)) continue; // already handled this contact

    if (s.mode === 'air') {
      if (info.effect !== 'launch') {
        events.push({ type: 'air-clear', obstacle: o });
        s.tailwind = Math.min(t.tailwind.max, s.tailwind + t.tailwind.perAirClear);
      }
    } else if (s.mode === 'ground') {
      if (info.effect === 'crash') {
        crash(s);
        events.push({ type: 'crash', obstacle: o });
      } else if (info.effect === 'slow') {
        s.speed *= t.crash.slowFactor;
        events.push({ type: 'slowed', obstacle: o });
      } else {
        const ratio = Math.min(1, s.speed / t.skier.maxSpeed);
        if (o.kind === 'ramp') {
          launch(
            s,
            t.air.rampBaseDuration + t.air.rampSpeedDuration * ratio,
            t.air.rampBaseHeight + t.air.rampSpeedHeight * ratio,
          );
          events.push({ type: 'jump', source: 'ramp' });
        } else {
          launch(s, t.air.bumpDuration, t.air.bumpHeight);
          events.push({ type: 'jump', source: 'bump' });
        }
      }
    }
  }

  s.touching = stillTouching;
  return events;
}
