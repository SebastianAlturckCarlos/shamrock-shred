import Phaser from 'phaser';
import { NO_INPUT, type SkierInput } from '../core/skier';

/** How long after the last mouse movement aim-steering stays in control (ms). */
const AIM_TIMEOUT = 1500;

/**
 * Turns keyboard and mouse/touch state into one engine-free SkierInput per frame.
 *
 * Keyboard: Left/A, Right/D steer. Down/S tuck. Up/W brake. Space jump (hold in air to spin).
 *           Shift boost.
 * Mouse:    aim to steer. Left button jump (hold to spin). Right button boost.
 */
export class InputMapper {
  private keys: Record<
    'left' | 'right' | 'up' | 'down' | 'a' | 'd' | 'w' | 's' | 'space' | 'shift',
    Phaser.Input.Keyboard.Key
  >;
  private lastPointerMove = -Infinity;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private pointerWasDown = false;

  constructor(private scene: Phaser.Scene) {
    const kb = scene.input.keyboard!;
    const K = Phaser.Input.Keyboard.KeyCodes;
    this.keys = kb.addKeys({
      left: K.LEFT,
      right: K.RIGHT,
      up: K.UP,
      down: K.DOWN,
      a: K.A,
      d: K.D,
      w: K.W,
      s: K.S,
      space: K.SPACE,
      shift: K.SHIFT,
    }) as InputMapper['keys'];
    kb.addCapture([K.SPACE, K.UP, K.DOWN, K.LEFT, K.RIGHT]);
    scene.input.mouse?.disableContextMenu();
  }

  /** Reads this frame's input. `skierScreen` is the skier's position on screen, for aiming. */
  read(skierScreen: { x: number; y: number }): SkierInput {
    const k = this.keys;
    const pointer = this.scene.input.activePointer;
    const now = this.scene.time.now;

    if (pointer.x !== this.lastPointerX || pointer.y !== this.lastPointerY) {
      this.lastPointerMove = now;
      this.lastPointerX = pointer.x;
      this.lastPointerY = pointer.y;
    }

    const steer = (k.right.isDown || k.d.isDown ? 1 : 0) - (k.left.isDown || k.a.isDown ? 1 : 0);
    let aimHeading: number | null = null;
    if (steer === 0 && now - this.lastPointerMove < AIM_TIMEOUT) {
      const dx = pointer.x - skierScreen.x;
      const dy = pointer.y - skierScreen.y;
      if (Math.hypot(dx, dy) > 24) {
        // Pointer above the skier means "turn sideways": the stopped stance.
        aimHeading = dy <= 0 ? Math.sign(dx) * (Math.PI / 2) : Math.atan2(dx, dy);
      }
    }

    const leftDown = pointer.isDown && pointer.leftButtonDown();
    const rightDown = pointer.isDown && pointer.rightButtonDown();
    const pointerPressed = leftDown && !this.pointerWasDown;
    this.pointerWasDown = leftDown;

    return {
      ...NO_INPUT,
      steer,
      aimHeading,
      tuck: k.down.isDown || k.s.isDown,
      brake: k.up.isDown || k.w.isDown,
      jumpPressed: Phaser.Input.Keyboard.JustDown(k.space) || pointerPressed,
      jumpHeld: k.space.isDown || leftDown,
      boost: k.shift.isDown || rightDown,
    };
  }
}
