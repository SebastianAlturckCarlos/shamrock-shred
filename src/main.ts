import Phaser from 'phaser';
import { BootScene } from './game/scenes/BootScene';
import { RunScene } from './game/scenes/RunScene';

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'app',
  backgroundColor: '#f4f8fb',
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight,
  },
  render: { antialias: true },
  scene: [BootScene, RunScene],
});
