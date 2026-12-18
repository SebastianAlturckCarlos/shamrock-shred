import Phaser from 'phaser';

const FONT = 'Trebuchet MS, Verdana, sans-serif';

/** A comic-style speech bubble that pops in over a character and hides after a while. */
export class SpeechBubble {
  private container: Phaser.GameObjects.Container;
  private bg: Phaser.GameObjects.Graphics;
  private text: Phaser.GameObjects.Text;
  private hideAt = 0;

  constructor(
    private scene: Phaser.Scene,
    private borderColor: number,
    depth: number,
  ) {
    this.bg = scene.add.graphics();
    this.text = scene.add
      .text(0, -10, '', {
        fontFamily: FONT,
        fontSize: '15px',
        color: '#17324d',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 220 },
      })
      .setOrigin(0.5, 1);
    this.container = scene.add
      .container(0, 0, [this.bg, this.text])
      .setDepth(depth)
      .setVisible(false);
  }

  get visible(): boolean {
    return this.container.visible;
  }

  get currentText(): string {
    return this.visible ? this.text.text : '';
  }

  /** Shows `line` for `durationMs` of scene time. */
  show(line: string, durationMs = 2600): void {
    this.text.setText(line);
    const w = this.text.width + 24;
    const h = this.text.height + 14;
    this.bg
      .clear()
      .fillStyle(0xffffff, 0.97)
      .fillRoundedRect(-w / 2, -h - 3, w, h, 10)
      .fillTriangle(-8, -4, 8, -4, 0, 8)
      .lineStyle(2, this.borderColor)
      .strokeRoundedRect(-w / 2, -h - 3, w, h, 10);
    this.container.setVisible(true).setScale(0.6);
    this.scene.tweens.add({
      targets: this.container,
      scale: 1,
      duration: 140,
      ease: 'Back.easeOut',
    });
    this.hideAt = this.scene.time.now + durationMs;
  }

  hide(): void {
    this.container.setVisible(false);
  }

  /** Moves the bubble's tail to (x, y) and hides it once its time is up. */
  update(x: number, y: number): void {
    if (!this.visible) return;
    if (this.scene.time.now > this.hideAt) {
      this.hide();
      return;
    }
    this.container.setPosition(x, y);
  }
}
