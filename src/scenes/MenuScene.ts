import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { ProgressionManager } from '../systems/ProgressionManager';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.MENU);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    // Decorative background elements
    this.createBackground();

    // Title
    this.add.text(cx, 120, 'Tajweed Toddler', {
      fontFamily: FONTS.UI,
      fontSize: '56px',
      fontStyle: 'bold',
      color: '#2E7D32',
    }).setOrigin(0.5);

    // Arabic subtitle
    this.add.text(cx, 180, 'مغامرة نور لتعلم التجويد', {
      fontFamily: FONTS.ARABIC,
      fontSize: '30px',
      color: '#1B5E20',
    }).setOrigin(0.5);

    // Character display
    const noor = this.add.image(cx, cy - 20, 'player').setScale(4);
    this.tweens.add({
      targets: noor,
      y: cy - 30,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Play button
    const playBtn = this.add.image(cx, cy + 80, 'btn_green').setInteractive({ useHandCursor: true });
    this.add.text(cx, cy + 80, 'Play!', {
      fontFamily: FONTS.UI,
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    playBtn.on('pointerdown', () => {
      this.tweens.add({
        targets: playBtn,
        scaleX: 0.95, scaleY: 0.95,
        duration: 80,
        yoyo: true,
        onComplete: () => this.scene.start(SCENE_KEYS.WORLD_SELECT),
      });
    });

    // Stats display
    const totalStars = ProgressionManager.getTotalStars();
    const totalLetters = ProgressionManager.getTotalLetters();

    if (totalStars > 0 || totalLetters > 0) {
      this.add.text(cx, cy + 160, `Stars: ${totalStars}  |  Letters: ${totalLetters}/29`, {
        fontFamily: FONTS.UI,
        fontSize: '18px',
        color: '#555555',
      }).setOrigin(0.5);
    }

    // Settings button (top right)
    const settingsBtn = this.add.text(GAME_WIDTH - 30, 30, '\u2699', {
      fontSize: '36px',
      color: '#555555',
    }).setOrigin(1, 0).setInteractive({ useHandCursor: true });

    settingsBtn.on('pointerdown', () => {
      this.scene.start(SCENE_KEYS.SETTINGS);
    });
  }

  private createBackground(): void {
    // Simple floating clouds
    for (let i = 0; i < 5; i++) {
      const cloud = this.add.graphics();
      cloud.fillStyle(0xFFFFFF, 0.4);
      const x = Phaser.Math.Between(50, GAME_WIDTH - 50);
      const y = Phaser.Math.Between(30, 200);
      cloud.fillEllipse(x, y, Phaser.Math.Between(60, 120), Phaser.Math.Between(30, 50));

      this.tweens.add({
        targets: cloud,
        x: Phaser.Math.Between(-20, 20),
        duration: Phaser.Math.Between(4000, 8000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    // Ground
    const ground = this.add.graphics();
    ground.fillStyle(0x4CAF50, 1);
    ground.fillRect(0, GAME_HEIGHT - 60, GAME_WIDTH, 60);
    ground.fillStyle(0x388E3C, 1);
    ground.fillRect(0, GAME_HEIGHT - 60, GAME_WIDTH, 8);

    // Simple flowers
    for (let i = 0; i < 8; i++) {
      const fx = Phaser.Math.Between(50, GAME_WIDTH - 50);
      const flower = this.add.graphics();
      flower.fillStyle(Phaser.Math.RND.pick([0xE91E63, 0xFF9800, 0x9C27B0, 0xFFEB3B]), 1);
      flower.fillCircle(fx, GAME_HEIGHT - 68, 6);
      flower.fillStyle(0x388E3C, 1);
      flower.fillRect(fx - 1, GAME_HEIGHT - 66, 2, 10);
    }

    // Simple geometric pattern (Islamic style)
    const pattern = this.add.graphics();
    pattern.lineStyle(1, 0x2E7D32, 0.1);
    for (let i = 0; i < GAME_WIDTH; i += 80) {
      for (let j = 0; j < GAME_HEIGHT - 60; j += 80) {
        pattern.strokeCircle(i, j, 30);
        pattern.strokeRect(i - 15, j - 15, 30, 30);
      }
    }
  }
}
