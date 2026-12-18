import { TUNING } from './tuning';
import { OBSTACLES, type Obstacle } from './world';

export type ChaserPhase = 'dormant' | 'warning' | 'chasing' | 'caught';

/** The pursuer: a rider on a snowball that grows as it rolls. */
export interface Chaser {
  phase: ChaserPhase;
  x: number;
  y: number;
  radius: number;
  chaseTime: number;
  stun: number;
}

export type ChaserEvent =
  | { type: 'warning' }
  | { type: 'spawn' }
  | { type: 'absorbed'; obstacle: Obstacle }
  | { type: 'chipped'; obstacle: Obstacle }
  | { type: 'tea'; obstacle: Obstacle }
  | { type: 'caught' };

export interface ChaserTarget {
  x: number;
  y: number;
  /** Height above the snow: a big enough jump sails over the snowball. */
  height: number;
}

export function createChaser(t = TUNING): Chaser {
  return { phase: 'dormant', x: 0, y: 0, radius: t.chaser.startRadius, chaseTime: 0, stun: 0 };
}

export function chaserSpeed(c: Chaser, t = TUNING): number {
  const k = t.chaser;
  return (
    Math.min(k.speedCap, k.baseSpeed + k.speedRampPerSecond * c.chaseTime) +
    k.speedPerRadius * c.radius
  );
}

/**
 * Advances the chaser. `obstacles` are the ones near it; any it absorbs or breaks are
 * reported so the world can remove them.
 */
export function stepChaser(
  c: Chaser,
  target: ChaserTarget,
  distanceMeters: number,
  obstacles: Iterable<Obstacle>,
  dt: number,
  t = TUNING,
): ChaserEvent[] {
  const k = t.chaser;
  const events: ChaserEvent[] = [];

  if (c.phase === 'caught') return events;

  if (c.phase === 'dormant' && distanceMeters >= k.warnAtMeters) {
    c.phase = 'warning';
    events.push({ type: 'warning' });
  }
  if (c.phase === 'warning') {
    if (distanceMeters < k.spawnAtMeters) return events;
    c.phase = 'chasing';
    c.x = target.x;
    c.y = target.y - k.spawnBehind;
    events.push({ type: 'spawn' });
  }
  if (c.phase !== 'chasing') return events;

  c.chaseTime += dt;
  if (c.stun > 0) {
    c.stun = Math.max(0, c.stun - dt);
  } else {
    const dx = target.x - c.x;
    const dy = target.y - c.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 0) {
      const step = Math.min(dist, chaserSpeed(c, t) * dt);
      c.x += (dx / dist) * step;
      c.y += (dy / dist) * step;
    }
  }

  // The leash: you can build a lead, but it never falls out of the story.
  const lag = Math.hypot(target.x - c.x, target.y - c.y);
  if (lag > k.leash) {
    const f = (lag - k.leash) / lag;
    c.x += (target.x - c.x) * f;
    c.y += (target.y - c.y) * f;
  }

  for (const o of obstacles) {
    const info = OBSTACLES[o.kind];
    if (info.chaser === 'ignore') continue;
    if (Math.hypot(o.x - c.x, o.y - c.y) > c.radius + info.radius) continue;
    if (info.chaser === 'absorb') {
      c.radius = Math.min(k.maxRadius, c.radius + k.absorbGrowth);
      events.push({ type: 'absorbed', obstacle: o });
    } else if (info.chaser === 'sip') {
      c.stun = Math.max(c.stun, k.teaStun);
      events.push({ type: 'tea', obstacle: o });
    } else {
      c.radius = Math.max(k.minRadius, c.radius - k.rockShrink);
      c.stun = k.rockStun;
      events.push({ type: 'chipped', obstacle: o });
    }
  }

  const reach = c.radius * k.catchFactor + t.skier.radius;
  const overhead = target.height > c.radius * k.jumpOverFactor;
  if (!overhead && Math.hypot(target.x - c.x, target.y - c.y) < reach) {
    c.phase = 'caught';
    events.push({ type: 'caught' });
  }
  return events;
}
