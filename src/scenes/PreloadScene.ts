import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PRELOAD);
  }

  create(): void {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    // Background
    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);

    // Title
    this.add.text(cx, cy - 80, 'Tajweed Toddler', {
      fontFamily: FONTS.UI,
      fontSize: '48px',
      fontStyle: 'bold',
      color: '#2E7D32',
    }).setOrigin(0.5);

    // Subtitle in Arabic
    this.add.text(cx, cy - 30, 'تعلم التجويد مع نور', {
      fontFamily: FONTS.ARABIC,
      fontSize: '28px',
      color: '#1B5E20',
    }).setOrigin(0.5);

    // Loading bar background
    const barBg = this.add.image(cx, cy + 40, 'loading_bar_bg');
    barBg.setOrigin(0.5);

    // Loading bar fill (we'll crop it to show progress)
    const barFill = this.add.image(cx - 198, cy + 40, 'loading_bar_fill');
    barFill.setOrigin(0, 0.5);

    // Loading text
    const loadText = this.add.text(cx, cy + 80, 'Loading...', {
      fontFamily: FONTS.UI,
      fontSize: '18px',
      color: '#555555',
    }).setOrigin(0.5);

    // Since we're using procedurally generated textures (BootScene creates them),
    // we don't have external assets to load yet. In the future, this is where
    // tilemap JSONs, sprite atlases, and audio files will be loaded.
    //
    // For now, simulate a brief loading delay then go to menu.

    this.time.delayedCall(500, () => {
      barFill.setCrop(0, 0, 396, 26);
      loadText.setText('Ready!');

      this.time.delayedCall(300, () => {
        this.scene.start(SCENE_KEYS.MENU);
      });
    });
  }
}
