import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.BOOT);
  }

  preload(): void {
    // Generate minimal assets for the loading screen
    this.createLoadingAssets();
  }

  create(): void {
    this.scene.start(SCENE_KEYS.PRELOAD);
  }

  private createLoadingAssets(): void {
    // Create a simple progress bar background texture
    const barBg = this.make.graphics({ x: 0, y: 0 });
    barBg.fillStyle(0x333333, 1);
    barBg.fillRoundedRect(0, 0, 400, 30, 15);
    barBg.generateTexture('loading_bar_bg', 400, 30);
    barBg.destroy();

    // Create progress bar fill texture
    const barFill = this.make.graphics({ x: 0, y: 0 });
    barFill.fillStyle(COLORS.GARDEN_GREEN, 1);
    barFill.fillRoundedRect(0, 0, 396, 26, 13);
    barFill.generateTexture('loading_bar_fill', 396, 26);
    barFill.destroy();

    // Create a simple star texture for decorations
    const star = this.make.graphics({ x: 0, y: 0 });
    star.fillStyle(COLORS.GOLD_STAR, 1);
    star.fillCircle(16, 16, 12);
    star.generateTexture('star', 32, 32);
    star.destroy();

    // Create a simple square button texture
    const btn = this.make.graphics({ x: 0, y: 0 });
    btn.fillStyle(COLORS.GARDEN_GREEN, 1);
    btn.fillRoundedRect(0, 0, 200, 60, 12);
    btn.generateTexture('btn_green', 200, 60);
    btn.destroy();

    const btnBlue = this.make.graphics({ x: 0, y: 0 });
    btnBlue.fillStyle(0x1976D2, 1);
    btnBlue.fillRoundedRect(0, 0, 200, 60, 12);
    btnBlue.generateTexture('btn_blue', 200, 60);
    btnBlue.destroy();

    // Create placeholder player sprite (simple colored rectangle)
    const player = this.make.graphics({ x: 0, y: 0 });
    // Body
    player.fillStyle(0x8D6E63, 1); // brown bear color
    player.fillRoundedRect(4, 4, 24, 28, 6);
    // Eyes
    player.fillStyle(0xFFFFFF, 1);
    player.fillCircle(12, 12, 4);
    player.fillCircle(20, 12, 4);
    player.fillStyle(0x000000, 1);
    player.fillCircle(13, 12, 2);
    player.fillCircle(21, 12, 2);
    // Nose
    player.fillStyle(0x5D4037, 1);
    player.fillCircle(16, 18, 3);
    // Ears
    player.fillStyle(0x8D6E63, 1);
    player.fillCircle(8, 4, 4);
    player.fillCircle(24, 4, 4);
    player.generateTexture('player', 32, 32);
    player.destroy();

    // Letter collectible glow circle
    const glow = this.make.graphics({ x: 0, y: 0 });
    glow.fillStyle(COLORS.GOLD_STAR, 0.3);
    glow.fillCircle(24, 24, 24);
    glow.fillStyle(COLORS.GOLD_STAR, 0.6);
    glow.fillCircle(24, 24, 16);
    glow.generateTexture('letter_glow', 48, 48);
    glow.destroy();

    // Touch control button textures
    const touchBtn = this.make.graphics({ x: 0, y: 0 });
    touchBtn.fillStyle(0xFFFFFF, 0.3);
    touchBtn.fillCircle(32, 32, 32);
    touchBtn.lineStyle(2, 0xFFFFFF, 0.5);
    touchBtn.strokeCircle(32, 32, 32);
    touchBtn.generateTexture('touch_btn', 64, 64);
    touchBtn.destroy();

    // Arrow left texture
    const arrowL = this.make.graphics({ x: 0, y: 0 });
    arrowL.fillStyle(0xFFFFFF, 0.7);
    arrowL.fillTriangle(8, 24, 40, 8, 40, 40);
    arrowL.generateTexture('arrow_left', 48, 48);
    arrowL.destroy();

    // Arrow right texture
    const arrowR = this.make.graphics({ x: 0, y: 0 });
    arrowR.fillStyle(0xFFFFFF, 0.7);
    arrowR.fillTriangle(40, 24, 8, 8, 8, 40);
    arrowR.generateTexture('arrow_right', 48, 48);
    arrowR.destroy();

    // Jump arrow texture
    const arrowUp = this.make.graphics({ x: 0, y: 0 });
    arrowUp.fillStyle(0xFFFFFF, 0.7);
    arrowUp.fillTriangle(24, 4, 4, 40, 44, 40);
    arrowUp.generateTexture('arrow_up', 48, 48);
    arrowUp.destroy();

    // Create simple ground tile
    const ground = this.make.graphics({ x: 0, y: 0 });
    ground.fillStyle(0x5D4037, 1);
    ground.fillRect(0, 0, 32, 32);
    ground.fillStyle(0x4E342E, 1);
    ground.fillRect(0, 0, 32, 4);
    ground.fillStyle(0x388E3C, 1);
    ground.fillRect(0, 0, 32, 6);
    ground.generateTexture('tile_ground', 32, 32);
    ground.destroy();

    // Platform tile
    const platform = this.make.graphics({ x: 0, y: 0 });
    platform.fillStyle(0x795548, 1);
    platform.fillRoundedRect(0, 2, 32, 28, 4);
    platform.fillStyle(0x388E3C, 1);
    platform.fillRect(0, 0, 32, 6);
    platform.generateTexture('tile_platform', 32, 32);
    platform.destroy();

    // Gate texture
    const gate = this.make.graphics({ x: 0, y: 0 });
    gate.fillStyle(0x9E9E9E, 1);
    gate.fillRect(0, 0, 32, 64);
    gate.fillStyle(0x757575, 1);
    gate.fillRect(4, 4, 24, 8);
    gate.fillRect(4, 16, 24, 8);
    gate.fillRect(4, 28, 24, 8);
    gate.fillRect(4, 40, 24, 8);
    gate.fillRect(4, 52, 24, 8);
    gate.generateTexture('gate', 32, 64);
    gate.destroy();

    // NPC: Owl
    const npcOwl = this.make.graphics({ x: 0, y: 0 });
    npcOwl.fillStyle(0x6D4C41, 1);
    npcOwl.fillRoundedRect(4, 8, 24, 24, 8);
    npcOwl.fillStyle(0xFFFFFF, 1);
    npcOwl.fillCircle(11, 16, 5);
    npcOwl.fillCircle(21, 16, 5);
    npcOwl.fillStyle(0x000000, 1);
    npcOwl.fillCircle(12, 16, 2);
    npcOwl.fillCircle(22, 16, 2);
    npcOwl.fillStyle(0xFF9800, 1);
    npcOwl.fillTriangle(16, 22, 13, 18, 19, 18);
    npcOwl.generateTexture('npc_owl', 32, 32);
    npcOwl.destroy();

    // NPC: Cat (orange with pointy ears)
    const npcCat = this.make.graphics({ x: 0, y: 0 });
    npcCat.fillStyle(0xFF8F00, 1);
    npcCat.fillRoundedRect(4, 10, 24, 20, 6);
    // Ears
    npcCat.fillTriangle(6, 10, 2, 2, 12, 8);
    npcCat.fillTriangle(26, 10, 30, 2, 20, 8);
    // Eyes
    npcCat.fillStyle(0x4CAF50, 1);
    npcCat.fillEllipse(11, 16, 6, 7);
    npcCat.fillEllipse(21, 16, 6, 7);
    npcCat.fillStyle(0x000000, 1);
    npcCat.fillEllipse(12, 16, 2, 5);
    npcCat.fillEllipse(22, 16, 2, 5);
    // Nose
    npcCat.fillStyle(0xE91E63, 1);
    npcCat.fillTriangle(16, 22, 13, 19, 19, 19);
    npcCat.generateTexture('npc_cat', 32, 32);
    npcCat.destroy();

    // NPC: Rabbit (white/pink)
    const npcRabbit = this.make.graphics({ x: 0, y: 0 });
    npcRabbit.fillStyle(0xF5F5F5, 1);
    npcRabbit.fillRoundedRect(4, 12, 24, 18, 8);
    // Long ears
    npcRabbit.fillStyle(0xF5F5F5, 1);
    npcRabbit.fillRoundedRect(8, 0, 6, 16, 3);
    npcRabbit.fillRoundedRect(18, 0, 6, 16, 3);
    // Inner ears
    npcRabbit.fillStyle(0xF48FB1, 1);
    npcRabbit.fillRoundedRect(10, 2, 2, 12, 1);
    npcRabbit.fillRoundedRect(20, 2, 2, 12, 1);
    // Eyes
    npcRabbit.fillStyle(0xE91E63, 1);
    npcRabbit.fillCircle(11, 18, 3);
    npcRabbit.fillCircle(21, 18, 3);
    npcRabbit.fillStyle(0x000000, 1);
    npcRabbit.fillCircle(12, 18, 1);
    npcRabbit.fillCircle(22, 18, 1);
    // Nose
    npcRabbit.fillStyle(0xF48FB1, 1);
    npcRabbit.fillCircle(16, 23, 2);
    npcRabbit.generateTexture('npc_rabbit', 32, 32);
    npcRabbit.destroy();

    // NPC: Nightingale (blue bird)
    const npcBird = this.make.graphics({ x: 0, y: 0 });
    npcBird.fillStyle(0x1565C0, 1);
    npcBird.fillEllipse(16, 18, 20, 16);
    // Head
    npcBird.fillCircle(16, 10, 8);
    // Beak
    npcBird.fillStyle(0xFFB300, 1);
    npcBird.fillTriangle(24, 10, 28, 12, 24, 14);
    // Eye
    npcBird.fillStyle(0xFFFFFF, 1);
    npcBird.fillCircle(19, 9, 3);
    npcBird.fillStyle(0x000000, 1);
    npcBird.fillCircle(20, 9, 1);
    // Wing
    npcBird.fillStyle(0x0D47A1, 1);
    npcBird.fillEllipse(10, 20, 12, 8);
    npcBird.generateTexture('npc_nightingale', 32, 32);
    npcBird.destroy();

    // NPC: Fish (for world 2)
    const npcFish = this.make.graphics({ x: 0, y: 0 });
    npcFish.fillStyle(0x00BCD4, 1);
    npcFish.fillEllipse(14, 16, 20, 14);
    // Tail
    npcFish.fillTriangle(4, 10, 0, 6, 0, 26);
    npcFish.fillTriangle(4, 22, 0, 6, 0, 26);
    // Eye
    npcFish.fillStyle(0xFFFFFF, 1);
    npcFish.fillCircle(20, 14, 3);
    npcFish.fillStyle(0x000000, 1);
    npcFish.fillCircle(21, 14, 1);
    npcFish.generateTexture('npc_fish', 32, 32);
    npcFish.destroy();

    // NPC: Turtle (for world 2)
    const npcTurtle = this.make.graphics({ x: 0, y: 0 });
    npcTurtle.fillStyle(0x388E3C, 1);
    npcTurtle.fillEllipse(16, 18, 22, 16);
    // Shell pattern
    npcTurtle.lineStyle(1, 0x1B5E20, 1);
    npcTurtle.strokeEllipse(16, 18, 16, 12);
    npcTurtle.lineBetween(16, 12, 16, 24);
    npcTurtle.lineBetween(10, 15, 22, 21);
    npcTurtle.lineBetween(10, 21, 22, 15);
    // Head
    npcTurtle.fillStyle(0x4CAF50, 1);
    npcTurtle.fillCircle(24, 14, 5);
    // Eye
    npcTurtle.fillStyle(0x000000, 1);
    npcTurtle.fillCircle(26, 13, 1);
    npcTurtle.generateTexture('npc_turtle', 32, 32);
    npcTurtle.destroy();

    // NPC: Dove (for world 4)
    const npcDove = this.make.graphics({ x: 0, y: 0 });
    npcDove.fillStyle(0xF5F5F5, 1);
    npcDove.fillEllipse(16, 20, 22, 14);
    npcDove.fillCircle(16, 12, 7);
    // Beak
    npcDove.fillStyle(0xFFB300, 1);
    npcDove.fillTriangle(23, 12, 27, 14, 23, 16);
    // Eye
    npcDove.fillStyle(0xE91E63, 1);
    npcDove.fillCircle(19, 11, 2);
    npcDove.fillStyle(0x000000, 1);
    npcDove.fillCircle(20, 11, 1);
    // Wing
    npcDove.fillStyle(0xE0E0E0, 1);
    npcDove.fillEllipse(10, 20, 12, 8);
    npcDove.generateTexture('npc_dove', 32, 32);
    npcDove.destroy();

    // Zone end marker
    const zoneEnd = this.make.graphics({ x: 0, y: 0 });
    zoneEnd.fillStyle(COLORS.GOLD_STAR, 0.5);
    zoneEnd.fillRect(0, 0, 32, 64);
    zoneEnd.generateTexture('zone_end', 32, 64);
    zoneEnd.destroy();

    // Particle texture for celebrations
    const particle = this.make.graphics({ x: 0, y: 0 });
    particle.fillStyle(0xFFFFFF, 1);
    particle.fillCircle(4, 4, 4);
    particle.generateTexture('particle', 8, 8);
    particle.destroy();
  }
}
