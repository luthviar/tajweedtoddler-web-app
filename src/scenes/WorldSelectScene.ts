import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { WORLDS } from '../data/worlds';
import { ProgressionManager } from '../systems/ProgressionManager';

export class WorldSelectScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.WORLD_SELECT);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);

    // Title
    this.add.text(GAME_WIDTH / 2, 50, 'Choose a World', {
      fontFamily: FONTS.UI,
      fontSize: '36px',
      fontStyle: 'bold',
      color: '#2E7D32',
    }).setOrigin(0.5);

    // Back button
    const backBtn = this.add.text(40, 40, '\u2190 Back', {
      fontFamily: FONTS.UI,
      fontSize: '22px',
      color: '#555555',
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start(SCENE_KEYS.MENU));

    // World cards
    const cardWidth = 240;
    const cardHeight = 300;
    const gap = 30;
    const totalWidth = WORLDS.length * cardWidth + (WORLDS.length - 1) * gap;
    const startX = (GAME_WIDTH - totalWidth) / 2 + cardWidth / 2;

    WORLDS.forEach((world, i) => {
      const x = startX + i * (cardWidth + gap);
      const y = GAME_HEIGHT / 2 + 20;
      const unlocked = ProgressionManager.isWorldUnlocked(world.id);
      const progress = ProgressionManager.getWorldProgress(world.id);

      this.createWorldCard(x, y, cardWidth, cardHeight, world, unlocked, progress);
    });
  }

  private createWorldCard(
    x: number, y: number,
    w: number, h: number,
    world: typeof WORLDS[0],
    unlocked: boolean,
    progress: { visited: number; total: number },
  ): void {
    const themeColors: Record<string, number> = {
      garden: 0x4CAF50,
      river: 0x2196F3,
      stars: 0x9C27B0,
      sky: 0xFFB300,
    };

    const color = themeColors[world.theme] ?? 0x9E9E9E;

    // Card background
    const card = this.add.graphics();
    card.fillStyle(unlocked ? color : 0xBDBDBD, 1);
    card.fillRoundedRect(x - w / 2, y - h / 2, w, h, 16);

    if (unlocked) {
      // World number
      this.add.text(x, y - 80, `${world.id}`, {
        fontFamily: FONTS.UI,
        fontSize: '64px',
        fontStyle: 'bold',
        color: '#FFFFFF',
      }).setOrigin(0.5).setAlpha(0.3);

      // World name
      this.add.text(x, y - 10, world.name, {
        fontFamily: FONTS.UI,
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#FFFFFF',
      }).setOrigin(0.5);

      // Arabic name
      this.add.text(x, y + 20, world.nameArabic, {
        fontFamily: FONTS.ARABIC,
        fontSize: '20px',
        color: '#FFFFFF',
      }).setOrigin(0.5);

      // Progress
      this.add.text(x, y + 60, `${progress.visited} / ${progress.total} zones`, {
        fontFamily: FONTS.UI,
        fontSize: '16px',
        color: '#FFFFFF',
      }).setOrigin(0.5).setAlpha(0.8);

      // Stars
      const stars = ProgressionManager.getZoneStars(world.id, 1); // TODO: sum all zone stars
      if (stars > 0) {
        this.add.text(x, y + 85, `\u2605 ${stars}`, {
          fontFamily: FONTS.UI,
          fontSize: '18px',
          color: '#FFD700',
        }).setOrigin(0.5);
      }

      // Interactive zone
      const hitArea = this.add.zone(x, y, w, h).setInteractive({ useHandCursor: true });
      hitArea.on('pointerdown', () => {
        this.scene.start(SCENE_KEYS.ZONE_SELECT, { worldId: world.id });
      });
    } else {
      // Locked state
      this.add.text(x, y - 20, '\uD83D\uDD12', {
        fontSize: '48px',
      }).setOrigin(0.5);

      this.add.text(x, y + 30, 'Coming Soon', {
        fontFamily: FONTS.UI,
        fontSize: '18px',
        color: '#757575',
      }).setOrigin(0.5);
    }
  }
}
