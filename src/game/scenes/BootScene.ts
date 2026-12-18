import Phaser from 'phaser';
import { createTextures } from '../textures';

/** Builds placeholder textures, then hands off to the run. Load real assets here later. */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('boot');
  }

  create(): void {
    createTextures(this);
    this.scene.start('run');
  }
}
