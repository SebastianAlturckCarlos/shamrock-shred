/**
 * Every gameplay number lives here so designers can tune feel without hunting through code.
 * Units: pixels, seconds, radians. +y is downhill.
 */
export const TUNING = {
  pxPerMeter: 10,

  skier: {
    radius: 8,
    gravity: 420, // downhill acceleration when pointed straight down
    tuckBonus: 1.2, // acceleration multiplier while tucking
    rollFriction: 40,
    sideScrub: 3.0, // speed bleed when turned across the slope
    brakeDecel: 520,
    maxSpeed: 380,
    tuckMaxSpeed: 460,
    boostMaxSpeed: 660,
    boostAccel: 320,
    overCapDecel: 300, // how fast speed eases back after a boost ends
    steerRate: 3.2, // rad/s with keys
    aimRate: 6.0, // rad/s when following a mouse/touch aim
    maxHeading: Math.PI / 2, // fully sideways = stopped stance
  },

  air: {
    hopDuration: 0.45,
    hopHeight: 18,
    rampBaseDuration: 0.5,
    rampSpeedDuration: 0.9, // extra air time at max speed
    rampBaseHeight: 30,
    rampSpeedHeight: 50,
    bumpDuration: 0.3,
    bumpHeight: 12,
    spinDelay: 0.12, // hold jump this long after takeoff to start spinning
    spinRate: Math.PI * 2 * 1.6,
    landingTolerance: 0.55, // radians from upright that still count as a clean landing
  },

  crash: {
    duration: 1.1,
    slideDamping: 5,
    slowFactor: 0.5, // speed multiplier when hitting a "slow" obstacle
  },

  tailwind: {
    max: 100,
    perRotation: 35,
    perAirClear: 8,
    drainPerSecond: 45,
  },

  score: {
    airClear: 25,
    rotationBase: 50,
    rotationSquared: 100,
  },

  chaser: {
    warnAtMeters: 700,
    spawnAtMeters: 800,
    spawnBehind: 520,
    baseSpeed: 250,
    speedRampPerSecond: 4,
    speedCap: 560,
    speedPerRadius: 0.8,
    leash: 700, // never further than this behind the player
    startRadius: 34,
    minRadius: 26,
    maxRadius: 110,
    absorbGrowth: 2.5,
    rockShrink: 12,
    rockStun: 0.9,
    teaStun: 1.5, // Hunter stops for a sip
    catchFactor: 0.75,
    jumpOverFactor: 0.9, // air height above radius * this escapes a catch
  },

  world: {
    chunkSize: 640,
    cellSize: 128,
    cellMargin: 32, // keeps neighbours >= 2 * margin apart: a guaranteed gap
    spawnClearRadius: 320,
    baseDensity: 0.18,
    extraDensityAtMax: 0.27,
    maxDifficultyMeters: 3000,
  },
} as const;

export type Tuning = typeof TUNING;
