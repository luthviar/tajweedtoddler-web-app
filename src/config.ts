import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, GRAVITY, IS_DEV } from './constants';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { MenuScene } from './scenes/MenuScene';
import { WorldSelectScene } from './scenes/WorldSelectScene';
import { ZoneSelectScene } from './scenes/ZoneSelectScene';
import { GameScene } from './scenes/GameScene';
import { UIScene } from './scenes/UIScene';
import { PauseScene } from './scenes/PauseScene';
import { CelebrationScene } from './scenes/CelebrationScene';
import { ParentDashboardScene } from './scenes/ParentDashboardScene';
import { SettingsScene } from './scenes/SettingsScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    min: { width: 640, height: 360 },
    max: { width: 1920, height: 1080 },
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: GRAVITY },
      debug: IS_DEV,
    },
  },
  scene: [
    BootScene,
    PreloadScene,
    MenuScene,
    WorldSelectScene,
    ZoneSelectScene,
    GameScene,
    UIScene,
    PauseScene,
    CelebrationScene,
    ParentDashboardScene,
    SettingsScene,
  ],
  pixelArt: true,
  backgroundColor: '#87CEEB',
  banner: false,
  input: {
    activePointers: 3,
  },
};
