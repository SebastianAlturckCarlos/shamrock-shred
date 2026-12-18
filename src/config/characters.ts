/**
 * The two characters. Display names and colors live here so the team can rename or restyle
 * them without touching game code. Sprites are drawn in code from these colors
 * (see src/game/textures.ts); no photos are bundled.
 */
export const CHARACTERS = {
  runner: {
    displayName: 'The Runner',
    skin: 0xf2c9a8,
    hair: 0x6b4428, // curly brown
    jacket: 0x2f5d93, // blue blazer
    shirt: 0xffffff,
    pants: 0x2a2f3a,
    skis: 0x1f8a4c, // shamrock green
  },
  chaser: {
    displayName: 'The Chaser',
    skin: 0xf0c4a0,
    hair: 0x3b2a1e, // short dark hair
    sweater: 0x8f7a5e, // tan sweater
    collar: 0xd6e6f5, // light blue collar
    pants: 0x3a3f4a,
  },
} as const;

/** Lines shown on the game-over slip. One is picked at random. */
export const CAUGHT_LINES = [
  'Delivery status: intercepted.',
  'Shipment rerouted into a snowball.',
  'Proof of delivery: unavailable.',
  'Freight status: rolled up.',
  'Load secured. Unfortunately, by the snowball.',
] as const;
