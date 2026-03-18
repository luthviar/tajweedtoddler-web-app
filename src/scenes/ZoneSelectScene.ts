import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { getWorldById } from '../data/worlds';
import { ProgressionManager } from '../systems/ProgressionManager';
import { SaveManager } from '../systems/SaveManager';

export class ZoneSelectScene extends Phaser.Scene {
  private worldId = 1;

  constructor() {
    super(SCENE_KEYS.ZONE_SELECT);
  }

  init(data: { worldId: number }): void {
    this.worldId = data.worldId ?? 1;
  }

  create(): void {
    const world = getWorldById(this.worldId);
    if (!world) {
      this.scene.start(SCENE_KEYS.WORLD_SELECT);
      return;
    }

    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);

    // Title
    this.add.text(GAME_WIDTH / 2, 40, world.name, {
      fontFamily: FONTS.UI,
      fontSize: '36px',
      fontStyle: 'bold',
      color: '#2E7D32',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 75, world.nameArabic, {
      fontFamily: FONTS.ARABIC,
      fontSize: '22px',
      color: '#1B5E20',
    }).setOrigin(0.5);

    // Back button
    const backBtn = this.add.text(40, 40, '\u2190 Back', {
      fontFamily: FONTS.UI,
      fontSize: '22px',
      color: '#555555',
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start(SCENE_KEYS.WORLD_SELECT));

    // Zone path - draw a winding trail
    const zones = world.zones;
    const pathY = GAME_HEIGHT / 2 + 20;
    const zoneSpacing = GAME_WIDTH / (zones.length + 1);

    // Draw connecting path
    const path = this.add.graphics();
    path.lineStyle(6, 0xBCAAA4, 0.6);

    for (let i = 0; i < zones.length - 1; i++) {
      const x1 = zoneSpacing * (i + 1);
      const x2 = zoneSpacing * (i + 2);
      const yOff1 = i % 2 === 0 ? -20 : 20;
      const yOff2 = (i + 1) % 2 === 0 ? -20 : 20;
      path.lineBetween(x1, pathY + yOff1, x2, pathY + yOff2);
    }

    // Zone nodes
    zones.forEach((zone, i) => {
      const x = zoneSpacing * (i + 1);
      const yOff = i % 2 === 0 ? -20 : 20;
      const y = pathY + yOff;
      const unlocked = ProgressionManager.isZoneUnlocked(world.id, zone.id);
      const visited = SaveManager.isZoneVisited(world.id, zone.id);
      const stars = ProgressionManager.getZoneStars(world.id, zone.id);

      this.createZoneNode(x, y, zone, unlocked, visited, stars);
    });

    // Ground decoration
    const ground = this.add.graphics();
    ground.fillStyle(0x4CAF50, 1);
    ground.fillRect(0, GAME_HEIGHT - 40, GAME_WIDTH, 40);
  }

  private createZoneNode(
    x: number, y: number,
    zone: { id: number; name: string; letters: string[] },
    unlocked: boolean,
    visited: boolean,
    stars: number,
  ): void {
    const radius = 40;

    const circle = this.add.graphics();

    if (visited) {
      // Completed - gold
      circle.fillStyle(0xFFD700, 1);
      circle.fillCircle(x, y, radius);
      circle.lineStyle(3, 0xFFA000, 1);
      circle.strokeCircle(x, y, radius);
    } else if (unlocked) {
      // Available - green
      circle.fillStyle(0x4CAF50, 1);
      circle.fillCircle(x, y, radius);
      circle.lineStyle(3, 0x2E7D32, 1);
      circle.strokeCircle(x, y, radius);

      // Pulsing effect for available zones
      this.tweens.add({
        targets: circle,
        alpha: 0.8,
        duration: 800,
        yoyo: true,
        repeat: -1,
      });
    } else {
      // Locked - grey
      circle.fillStyle(0xBDBDBD, 1);
      circle.fillCircle(x, y, radius);
    }

    // Zone number
    this.add.text(x, y - 5, `${zone.id}`, {
      fontFamily: FONTS.UI,
      fontSize: '28px',
      fontStyle: 'bold',
      color: unlocked ? '#FFFFFF' : '#9E9E9E',
    }).setOrigin(0.5);

    // Zone name below
    this.add.text(x, y + radius + 15, zone.name, {
      fontFamily: FONTS.UI,
      fontSize: '14px',
      color: unlocked ? '#333333' : '#9E9E9E',
    }).setOrigin(0.5);

    // Stars below name
    if (stars > 0) {
      this.add.text(x, y + radius + 35, '\u2605'.repeat(Math.min(stars, 5)), {
        fontSize: '14px',
        color: '#FFD700',
      }).setOrigin(0.5);
    }

    // Letter count
    if (unlocked && zone.letters.length > 0) {
      this.add.text(x, y + radius + 55, `${zone.letters.length} letters`, {
        fontFamily: FONTS.UI,
        fontSize: '12px',
        color: '#777777',
      }).setOrigin(0.5);
    }

    // Interactive area
    if (unlocked) {
      const hitArea = this.add.zone(x, y, radius * 2, radius * 2).setInteractive({ useHandCursor: true });
      hitArea.on('pointerdown', () => {
        this.scene.start(SCENE_KEYS.GAME, { worldId: this.worldId, zoneId: zone.id });
      });
    }
  }
}
