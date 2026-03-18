import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, FONTS } from '../constants';

export class PauseScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PAUSE);
  }

  create(): void {
    // Semi-transparent overlay
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.5);
    overlay.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Pause text
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 60, 'Paused', {
      fontFamily: FONTS.UI,
      fontSize: '48px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    // Resume button
    const resumeBtn = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, 'btn_green')
      .setInteractive({ useHandCursor: true });

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, 'Resume', {
      fontFamily: FONTS.UI,
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    resumeBtn.on('pointerdown', () => {
      this.scene.resume(SCENE_KEYS.GAME);
      this.scene.stop();
    });

    // Quit button
    const quitBtn = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 90, 'btn_blue')
      .setInteractive({ useHandCursor: true });

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 90, 'Quit to Menu', {
      fontFamily: FONTS.UI,
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    quitBtn.on('pointerdown', () => {
      this.scene.stop(SCENE_KEYS.GAME);
      this.scene.stop(SCENE_KEYS.UI);
      this.scene.start(SCENE_KEYS.MENU);
    });
  }
}
