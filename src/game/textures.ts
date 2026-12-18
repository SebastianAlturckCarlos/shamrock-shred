import Phaser from 'phaser';
import { CHARACTERS } from '../config/characters';

/**
 * All art is drawn procedurally at boot as placeholder sprites. Swap any key for a real
 * image in public/assets/ by loading it in BootScene with the same key.
 *
 * Visual language: crash hazards are dark and angular, slow hazards are round and mid-tone,
 * launch features are bright with an upward chevron.
 */
export const TEX = {
  runner: 'runner',
  chaserRider: 'chaser-rider',
  snowball: 'snowball',
  skis: 'skis',
  shadow: 'shadow',
  tree: 'tree',
  rock: 'rock',
  stump: 'stump',
  drift: 'drift',
  flag: 'flag',
  ramp: 'ramp',
  bump: 'bump',
  tea: 'tea',
  clover: 'clover',
  sparkle: 'sparkle',
  statusAvatar: 'status-avatar',
} as const;

type G = Phaser.GameObjects.Graphics;

function bake(scene: Phaser.Scene, key: string, w: number, h: number, draw: (g: G) => void): void {
  const g = scene.add.graphics();
  draw(g);
  g.generateTexture(key, w, h);
  g.destroy();
}

export function createTextures(scene: Phaser.Scene): void {
  const r = CHARACTERS.runner;
  const c = CHARACTERS.chaser;

  // The runner: curly brown hair, blue blazer over a white shirt. 48x60.
  bake(scene, TEX.runner, 48, 60, (g) => {
    g.fillStyle(r.pants).fillRect(17, 42, 6, 12).fillRect(25, 42, 6, 12);
    g.fillStyle(r.jacket).fillRoundedRect(13, 23, 22, 22, 5);
    g.fillStyle(r.jacket).fillRect(8, 25, 6, 15).fillRect(34, 25, 6, 15); // arms
    g.fillStyle(r.skin).fillCircle(11, 41, 3).fillCircle(37, 41, 3); // hands
    g.fillStyle(r.shirt).fillTriangle(19, 23, 29, 23, 24, 34); // shirt V
    g.fillStyle(r.jacket).fillTriangle(19, 23, 23, 23, 22, 31).fillTriangle(25, 23, 29, 23, 26, 31);
    g.fillStyle(r.skin).fillCircle(24, 14, 9);
    g.fillStyle(r.hair); // curls
    for (const [x, y] of [
      [16, 9],
      [19, 6],
      [23, 5],
      [27, 5],
      [31, 7],
      [33, 10],
      [18, 11],
      [30, 11],
      [21, 8],
      [26, 7],
    ] as const) {
      g.fillCircle(x, y, 3.6);
    }
    g.fillStyle(0x2b1d14).fillCircle(21, 15, 1.2).fillCircle(27, 15, 1.2); // eyes
    g.lineStyle(1.5, 0x8a4b3a)
      .beginPath()
      .arc(24, 17, 3.5, 0.2, Math.PI - 0.2)
      .strokePath(); // grin
  });

  // The chaser: short dark hair, tan sweater, light blue collar. 48x52 (sits on the snowball).
  bake(scene, TEX.chaserRider, 48, 52, (g) => {
    g.fillStyle(c.sweater).fillRoundedRect(12, 22, 24, 24, 6);
    g.fillStyle(c.sweater).fillRect(5, 22, 8, 7).fillRect(35, 22, 8, 7); // arms out, mid-push
    g.fillStyle(c.skin).fillCircle(5, 25, 3.5).fillCircle(43, 25, 3.5);
    g.fillStyle(c.collar).fillTriangle(17, 22, 24, 22, 21, 28).fillTriangle(24, 22, 31, 22, 27, 28);
    g.fillStyle(c.skin).fillCircle(24, 13, 9);
    g.fillStyle(c.hair).fillEllipse(24, 6, 19, 8).fillRect(15, 5, 18, 4); // short crop
    g.fillStyle(0x2b1d14).fillCircle(21, 14, 1.2).fillCircle(27, 14, 1.2);
    g.lineStyle(1.5, 0x8a4b3a)
      .beginPath()
      .arc(24, 16, 3.5, 0.2, Math.PI - 0.2)
      .strokePath();
  });

  bake(scene, TEX.snowball, 128, 128, (g) => {
    g.fillStyle(0xdbe8f2).fillCircle(64, 64, 62);
    g.fillStyle(0xffffff).fillCircle(58, 56, 54);
    g.fillStyle(0xc9dbe8, 0.8);
    for (const [x, y, rr] of [
      [88, 80, 6],
      [40, 92, 5],
      [72, 30, 4],
      [30, 50, 4],
      [96, 50, 3],
    ] as const) {
      g.fillCircle(x, y, rr);
    }
    g.lineStyle(3, 0xb8cde0).strokeCircle(64, 64, 62);
  });

  bake(scene, TEX.skis, 16, 46, (g) => {
    g.fillStyle(r.skis).fillRoundedRect(1, 0, 5, 46, 2).fillRoundedRect(10, 0, 5, 46, 2);
    g.fillStyle(0xffffff, 0.6).fillRect(2, 40, 3, 3).fillRect(11, 40, 3, 3);
  });

  bake(scene, TEX.shadow, 34, 12, (g) => {
    g.fillStyle(0x6a8aa5, 0.35).fillEllipse(17, 6, 34, 12);
  });

  // Crash: dark, angular.
  bake(scene, TEX.tree, 44, 60, (g) => {
    g.fillStyle(0x6b4a2b).fillRect(19, 46, 6, 12);
    g.fillStyle(0x1d5c3a).fillTriangle(22, 14, 4, 48, 40, 48);
    g.fillStyle(0x237047).fillTriangle(22, 2, 8, 32, 36, 32);
    g.fillStyle(0xffffff, 0.85).fillTriangle(22, 2, 17, 12, 27, 12); // snow cap
  });
  bake(scene, TEX.rock, 40, 30, (g) => {
    g.fillStyle(0x4a5260).fillPoints(
      [
        { x: 3, y: 28 },
        { x: 8, y: 10 },
        { x: 18, y: 3 },
        { x: 31, y: 6 },
        { x: 38, y: 20 },
        { x: 35, y: 28 },
      ].map((p) => new Phaser.Math.Vector2(p.x, p.y)),
      true,
    );
    g.fillStyle(0x6b7585).fillTriangle(10, 12, 18, 5, 22, 16);
    g.fillStyle(0xffffff, 0.8).fillTriangle(15, 6, 24, 4, 20, 9);
  });
  bake(scene, TEX.stump, 28, 22, (g) => {
    g.fillStyle(0x5a3b22).fillRect(4, 8, 20, 12);
    g.fillStyle(0x8a6240).fillEllipse(14, 8, 20, 9);
    g.lineStyle(1, 0x5a3b22).strokeEllipse(14, 8, 10, 4);
  });

  // Slow: round, mid-tone.
  bake(scene, TEX.drift, 46, 22, (g) => {
    g.fillStyle(0xb9d0e3).fillEllipse(23, 13, 44, 16);
    g.fillStyle(0xe3eef6).fillEllipse(19, 10, 30, 10);
  });
  bake(scene, TEX.flag, 18, 32, (g) => {
    g.fillStyle(0x4a4a4a).fillRect(3, 2, 2, 29);
    g.fillStyle(0xe07a2b).fillCircle(11, 8, 6);
  });

  // Launch: bright, with an upward chevron.
  bake(scene, TEX.ramp, 46, 32, (g) => {
    g.fillStyle(0xf2c230).fillRoundedRect(2, 4, 42, 26, 5);
    g.fillStyle(0xfff3b8).fillRect(6, 7, 34, 5);
    g.lineStyle(4, 0x9a6b00).beginPath().moveTo(13, 26).lineTo(23, 15).lineTo(33, 26).strokePath();
  });
  bake(scene, TEX.bump, 32, 18, (g) => {
    g.fillStyle(0xf6e7a1).fillEllipse(16, 10, 30, 14);
    g.lineStyle(2.5, 0xc99a1a).beginPath().moveTo(9, 13).lineTo(16, 7).lineTo(23, 13).strokePath();
  });

  // Tea: Hunter stops for it, Robert skis past. A cup with a shamrock-green band and steam.
  bake(scene, TEX.tea, 30, 34, (g) => {
    g.lineStyle(2, 0xb8cde0)
      .beginPath()
      .moveTo(11, 10)
      .lineTo(9, 6)
      .lineTo(11, 2)
      .strokePath()
      .beginPath()
      .moveTo(17, 10)
      .lineTo(15, 6)
      .lineTo(17, 2)
      .strokePath();
    g.fillStyle(0x8a6240).fillEllipse(14, 31, 24, 5); // saucer
    g.fillStyle(0xfdf6e8).fillRoundedRect(4, 12, 20, 18, 4);
    g.lineStyle(3, 0xfdf6e8).strokeCircle(25, 20, 4); // handle
    g.fillStyle(0x1f8a4c).fillRect(4, 17, 20, 4);
    g.fillStyle(0xc77d3a).fillEllipse(14, 13, 18, 4); // the tea
  });

  // UI bits.
  bake(scene, TEX.clover, 40, 44, (g) => {
    g.fillStyle(0x1f8a4c);
    g.fillCircle(20, 10, 9).fillCircle(10, 22, 9).fillCircle(30, 22, 9);
    g.fillRect(18, 24, 4, 18);
  });
  // Tiny Robert headshot for the status card.
  bake(scene, TEX.statusAvatar, 28, 28, (g) => {
    g.fillStyle(0xdde9f3).fillRoundedRect(0, 0, 28, 28, 6);
    g.fillStyle(r.jacket).fillRoundedRect(5, 20, 18, 10, 4);
    g.fillStyle(r.skin).fillCircle(14, 14, 7);
    g.fillStyle(r.hair);
    for (const [x, y] of [
      [8, 10],
      [11, 7],
      [15, 6],
      [19, 8],
      [20, 11],
      [13, 8],
    ] as const) {
      g.fillCircle(x, y, 2.8);
    }
  });
  bake(scene, TEX.sparkle, 8, 8, (g) => {
    g.fillStyle(0xffffff).fillCircle(4, 4, 3);
  });
}
