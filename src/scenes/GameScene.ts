import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, TILE_SIZE, COLORS, FONTS, EVENTS } from '../constants';
import { ZoneSceneData } from '../types/game';
import { getZoneConfig, getWorldById } from '../data/worlds';
import { Player } from '../objects/Player';
import { LetterCollectible } from '../objects/LetterCollectible';
import { LetterGate } from '../objects/LetterGate';
import { NPC } from '../objects/NPC';
import { StarReward } from '../objects/StarReward';
import { InputManager } from '../systems/InputManager';
import { EventBus } from '../systems/EventBus';
import { SaveManager } from '../systems/SaveManager';

const NPC_DIALOGS: Record<string, string> = {
  owl: 'These letters come from deep in your throat! Listen carefully...',
  cat: 'Your tongue dances to make these sounds! Try to feel where it touches.',
  rabbit: 'Use your lips to say these letters! Watch how they move.',
  nightingale: 'These letters hum through your nose! Can you feel the buzz?',
};

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private inputManager!: InputManager;
  private letterCollectibles: LetterCollectible[] = [];
  private stars: StarReward[] = [];
  private npcs: NPC[] = [];
  private gates: LetterGate[] = [];
  private worldId = 1;
  private zoneId = 1;
  private collectedLetterIds: string[] = [];
  private starsCollected = 0;
  private zoneEndZone: Phaser.GameObjects.Zone | null = null;

  constructor() {
    super(SCENE_KEYS.GAME);
  }

  init(data: ZoneSceneData): void {
    this.worldId = data.worldId ?? 1;
    this.zoneId = data.zoneId ?? 1;
    this.collectedLetterIds = [];
    this.starsCollected = 0;
    this.letterCollectibles = [];
    this.stars = [];
    this.npcs = [];
    this.gates = [];
  }

  create(): void {
    const zoneConfig = getZoneConfig(this.worldId, this.zoneId);
    const worldConfig = getWorldById(this.worldId);

    if (!zoneConfig || !worldConfig) {
      this.scene.start(SCENE_KEYS.WORLD_SELECT);
      return;
    }

    // Set up physics world bounds based on level size
    const levelWidth = Math.max(2000, (zoneConfig.letters.length + 2) * 300);
    const levelHeight = GAME_HEIGHT;

    this.physics.world.setBounds(0, 0, levelWidth, levelHeight);

    // Background
    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);
    this.createProceduralBackground(levelWidth, levelHeight, worldConfig.theme);

    // Spawn player FIRST so colliders can reference it
    this.player = new Player(this, zoneConfig.playerSpawn.x, zoneConfig.playerSpawn.y);
    this.inputManager = new InputManager(this);

    // Create ground and platforms (player must exist first)
    const groundGroup = this.createGround(levelWidth);
    const platformGroup = this.createPlatforms(levelWidth, zoneConfig.letters.length);
    this.physics.add.collider(this.player, groundGroup);
    this.physics.add.collider(this.player, platformGroup);

    // Camera
    this.cameras.main.setBounds(0, 0, levelWidth, levelHeight);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // Spawn letter collectibles spread across the level
    this.spawnLetters(zoneConfig.letters, levelWidth);

    // Spawn NPC at the start
    this.spawnNPC(zoneConfig.npcId, 200, GAME_HEIGHT - 100);

    // Spawn gate if configured
    if (zoneConfig.gateConfig) {
      this.spawnGate(zoneConfig.gateConfig.position.x, GAME_HEIGHT - 100, zoneConfig.gateConfig.requiredLetterId);
    }

    // Spawn stars along the path
    this.spawnStars(zoneConfig.letters.length, levelWidth);

    // Zone end trigger
    this.createZoneEnd(levelWidth - 100, GAME_HEIGHT - 100);

    // Listen for events
    EventBus.on(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
    EventBus.on(EVENTS.STAR_COLLECTED, this.onStarCollected, this);

    // Launch UI scene in parallel
    this.scene.launch(SCENE_KEYS.UI, {
      worldId: this.worldId,
      zoneId: this.zoneId,
      totalLetters: zoneConfig.letters.length,
    });

    // Mark zone as visited
    SaveManager.visitZone(this.worldId, this.zoneId);
    SaveManager.save();
  }

  update(): void {
    const input = this.inputManager.getState();
    this.player.handleInput(input);

    // Check NPC proximity
    this.npcs.forEach(npc => {
      npc.checkProximity(this.player.x, this.player.y);
    });

    // Check zone end overlap
    if (this.zoneEndZone) {
      const playerBounds = this.player.getBounds();
      const zoneBounds = this.zoneEndZone.getBounds();
      if (Phaser.Geom.Rectangle.Overlaps(playerBounds, zoneBounds)) {
        this.completeZone();
      }
    }
  }

  private createProceduralBackground(width: number, height: number, theme: string): void {
    // Sky gradient (via a large rectangle)
    const skyColors: Record<string, number[]> = {
      garden: [0x87CEEB, 0xE3F2FD],
      river: [0x90CAF9, 0xBBDEFB],
      stars: [0x1A237E, 0x311B92],
      sky: [0xFFF8E1, 0xFFECB3],
    };

    const colors = skyColors[theme] ?? skyColors.garden;
    this.cameras.main.setBackgroundColor(colors[0]);

    // Distant mountains/hills
    const hills = this.add.graphics().setDepth(-2);
    hills.fillStyle(0x81C784, 0.4);
    for (let x = 0; x < width; x += 200) {
      const hillHeight = Phaser.Math.Between(80, 160);
      hills.fillEllipse(x, height - 80, 250, hillHeight);
    }

    // Clouds
    const clouds = this.add.graphics().setDepth(-1);
    clouds.fillStyle(0xFFFFFF, 0.5);
    for (let i = 0; i < width / 300; i++) {
      const cx = Phaser.Math.Between(50, width - 50);
      const cy = Phaser.Math.Between(30, 150);
      clouds.fillEllipse(cx, cy, Phaser.Math.Between(80, 150), Phaser.Math.Between(30, 60));
    }

    // Islamic geometric decorations (subtle background pattern)
    const pattern = this.add.graphics().setDepth(-3).setAlpha(0.05);
    pattern.lineStyle(2, 0x2E7D32, 1);
    for (let x = 0; x < width; x += 100) {
      for (let y = 0; y < height - 100; y += 100) {
        // Eight-pointed star pattern (simplified)
        pattern.strokeCircle(x, y, 20);
        pattern.strokeRect(x - 14, y - 14, 28, 28);
      }
    }
  }

  private createGround(levelWidth: number): Phaser.Physics.Arcade.StaticGroup {
    const groundGroup = this.physics.add.staticGroup();

    for (let x = 0; x < levelWidth; x += TILE_SIZE) {
      const tile = groundGroup.create(x + TILE_SIZE / 2, GAME_HEIGHT - TILE_SIZE / 2, 'tile_ground');
      tile.setScale(1).refreshBody();
    }

    // Second row for depth
    for (let x = 0; x < levelWidth; x += TILE_SIZE) {
      const tile = groundGroup.create(x + TILE_SIZE / 2, GAME_HEIGHT - TILE_SIZE / 2 + TILE_SIZE, 'tile_ground');
      tile.setScale(1).refreshBody();
    }

    return groundGroup;
  }

  private createPlatforms(levelWidth: number, letterCount: number): Phaser.Physics.Arcade.StaticGroup {
    const platformGroup = this.physics.add.staticGroup();

    // Create varied platforms throughout the level
    const platformCount = Math.max(5, letterCount);
    const spacing = (levelWidth - 400) / platformCount;

    for (let i = 0; i < platformCount; i++) {
      const x = 300 + i * spacing + Phaser.Math.Between(-40, 40);
      const y = Phaser.Math.Between(GAME_HEIGHT - 200, GAME_HEIGHT - 120);
      const width = Phaser.Math.Between(2, 4);

      for (let w = 0; w < width; w++) {
        const tile = platformGroup.create(x + w * TILE_SIZE, y, 'tile_platform');
        tile.setScale(1).refreshBody();
      }
    }

    // Higher platforms for exploration
    for (let i = 0; i < Math.floor(platformCount / 2); i++) {
      const x = 400 + i * spacing * 2 + Phaser.Math.Between(-30, 30);
      const y = Phaser.Math.Between(GAME_HEIGHT - 200, GAME_HEIGHT - 140);

      for (let w = 0; w < 3; w++) {
        const tile = platformGroup.create(x + w * TILE_SIZE, y, 'tile_platform');
        tile.setScale(1).refreshBody();
      }
    }

    return platformGroup;
  }

  private spawnLetters(letterIds: string[], levelWidth: number): void {
    const spacing = (levelWidth - 400) / (letterIds.length + 1);

    letterIds.forEach((id, i) => {
      const x = 300 + (i + 1) * spacing;
      // Alternate between ground level and platform level
      const y = i % 2 === 0
        ? GAME_HEIGHT - 100
        : Phaser.Math.Between(GAME_HEIGHT - 250, GAME_HEIGHT - 160);

      const collectible = new LetterCollectible(this, x, y, id);
      this.letterCollectibles.push(collectible);

      // Overlap detection with player
      this.physics.add.overlap(this.player, collectible, () => {
        collectible.collect();
      });
    });
  }

  private spawnNPC(npcId: string, x: number, y: number): void {
    const dialog = NPC_DIALOGS[npcId] ?? 'Welcome, little explorer!';
    const npc = new NPC(this, x, y, npcId, dialog);
    this.npcs.push(npc);
  }

  private spawnGate(x: number, y: number, requiredLetterId: string): void {
    const gate = new LetterGate(this, x, y, requiredLetterId);
    this.gates.push(gate);
    this.physics.add.collider(this.player, gate);
  }

  private spawnStars(letterCount: number, levelWidth: number): void {
    const starCount = Math.max(3, Math.floor(letterCount / 2));
    const spacing = (levelWidth - 400) / (starCount + 1);

    for (let i = 0; i < starCount; i++) {
      const x = 350 + (i + 1) * spacing + Phaser.Math.Between(-20, 20);
      const y = Phaser.Math.Between(GAME_HEIGHT - 280, GAME_HEIGHT - 140);

      const star = new StarReward(this, x, y);
      this.stars.push(star);

      this.physics.add.overlap(this.player, star, () => {
        star.collect();
      });
    }
  }

  private createZoneEnd(x: number, y: number): void {
    // Visual marker
    const marker = this.add.image(x, y, 'zone_end');
    marker.setOrigin(0.5, 1).setAlpha(0.6);

    // Pulsing effect
    this.tweens.add({
      targets: marker,
      alpha: 0.3,
      duration: 1000,
      yoyo: true,
      repeat: -1,
    });

    // Finish flag text
    this.add.text(x, y - 80, '\u2605', {
      fontSize: '32px',
      color: '#FFD700',
    }).setOrigin(0.5);

    // Trigger zone
    this.zoneEndZone = this.add.zone(x, y - 32, 48, 64);
  }

  private onLetterCollected(letterId: string): void {
    if (!this.collectedLetterIds.includes(letterId)) {
      this.collectedLetterIds.push(letterId);
      SaveManager.collectLetter(letterId);
    }
  }

  private onStarCollected(): void {
    this.starsCollected++;
  }

  private completeZone(): void {
    if (this.zoneEndZone === null) return; // Already completing
    this.zoneEndZone = null;

    // Save progress
    const zoneKey = `${this.worldId}-${this.zoneId}`;
    SaveManager.addStars(zoneKey, this.starsCollected);
    SaveManager.save();

    // Player celebrates
    this.player.celebrate();

    // Transition to celebration
    this.time.delayedCall(1000, () => {
      EventBus.off(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
      EventBus.off(EVENTS.STAR_COLLECTED, this.onStarCollected, this);
      this.scene.stop(SCENE_KEYS.UI);
      this.scene.start(SCENE_KEYS.CELEBRATION, {
        worldId: this.worldId,
        zoneId: this.zoneId,
        collectedLetterIds: this.collectedLetterIds,
        starsEarned: this.starsCollected,
      });
    });
  }

  shutdown(): void {
    EventBus.off(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
    EventBus.off(EVENTS.STAR_COLLECTED, this.onStarCollected, this);
    this.inputManager?.destroy();
  }
}
