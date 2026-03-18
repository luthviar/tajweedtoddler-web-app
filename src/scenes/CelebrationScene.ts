import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { CelebrationSceneData } from '../types/game';
import { getLetterById } from '../data/letters';

export class CelebrationScene extends Phaser.Scene {
  private worldId = 1;
  private zoneId = 1;
  private collectedLetterIds: string[] = [];
  private starsEarned = 0;

  constructor() {
    super(SCENE_KEYS.CELEBRATION);
  }

  init(data: CelebrationSceneData): void {
    this.worldId = data.worldId ?? 1;
    this.zoneId = data.zoneId ?? 1;
    this.collectedLetterIds = data.collectedLetterIds ?? [];
    this.starsEarned = data.starsEarned ?? 0;
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0x1A237E);

    // Confetti particles
    const colors = [COLORS.GOLD_STAR, COLORS.CELEBRATION_PINK, COLORS.GARDEN_GREEN, 0x2196F3, 0xFF9800];

    for (let i = 0; i < 3; i++) {
      this.add.particles(
        Phaser.Math.Between(100, GAME_WIDTH - 100),
        -20,
        'particle',
        {
          speed: { min: 50, max: 200 },
          angle: { min: 60, max: 120 },
          scale: { start: 1.5, end: 0.5 },
          lifespan: 3000,
          quantity: 1,
          frequency: 100,
          tint: colors,
          gravityY: 80,
        },
      );
    }

    // Masya Allah text
    this.add.text(GAME_WIDTH / 2, 80, 'Masya Allah!', {
      fontFamily: FONTS.UI,
      fontSize: '52px',
      fontStyle: 'bold',
      color: '#FFD700',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 130, 'ما شاء الله', {
      fontFamily: FONTS.ARABIC,
      fontSize: '36px',
      color: '#FFD700',
    }).setOrigin(0.5);

    // Stars earned
    if (this.starsEarned > 0) {
      this.add.text(GAME_WIDTH / 2, 190, `\u2605 ${this.starsEarned} Stars Collected!`, {
        fontFamily: FONTS.UI,
        fontSize: '24px',
        color: '#FFFFFF',
      }).setOrigin(0.5);
    }

    // Show collected letters in a row
    if (this.collectedLetterIds.length > 0) {
      this.add.text(GAME_WIDTH / 2, 240, 'Letters you found:', {
        fontFamily: FONTS.UI,
        fontSize: '18px',
        color: '#BBDEFB',
      }).setOrigin(0.5);

      const letterSpacing = Math.min(60, (GAME_WIDTH - 200) / this.collectedLetterIds.length);
      const startX = GAME_WIDTH / 2 - (this.collectedLetterIds.length - 1) * letterSpacing / 2;

      this.collectedLetterIds.forEach((id, i) => {
        const letter = getLetterById(id);
        if (!letter) return;

        const x = startX + i * letterSpacing;
        const letterText = this.add.text(x, 300, letter.character, {
          fontFamily: FONTS.ARABIC,
          fontSize: '40px',
          fontStyle: 'bold',
          color: letter.color,
        }).setOrigin(0.5).setAlpha(0);

        // Staggered appear animation
        this.tweens.add({
          targets: letterText,
          alpha: 1,
          y: 290,
          duration: 400,
          delay: i * 150,
          ease: 'Back.easeOut',
        });
      });
    }

    // Noor celebrating
    const noor = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT - 180, 'player').setScale(4);
    this.tweens.add({
      targets: noor,
      y: noor.y - 30,
      duration: 400,
      yoyo: true,
      repeat: -1,
      ease: 'Bounce.easeOut',
    });

    // Continue button (after short delay)
    this.time.delayedCall(2000, () => {
      const btn = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT - 60, 'btn_green')
        .setInteractive({ useHandCursor: true })
        .setAlpha(0);

      const btnText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 60, 'Continue', {
        fontFamily: FONTS.UI,
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#FFFFFF',
      }).setOrigin(0.5).setAlpha(0);

      this.tweens.add({
        targets: [btn, btnText],
        alpha: 1,
        duration: 500,
      });

      btn.on('pointerdown', () => {
        this.scene.start(SCENE_KEYS.ZONE_SELECT, { worldId: this.worldId });
      });
    });

    // Also allow tapping anywhere after 4 seconds
    this.time.delayedCall(4000, () => {
      this.input.on('pointerdown', () => {
        this.scene.start(SCENE_KEYS.ZONE_SELECT, { worldId: this.worldId });
      });
    });
  }
}
