// Game dimensions
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;
export const TILE_SIZE = 32;

// Physics
export const GRAVITY = 600;
export const PLAYER_SPEED = 150;
export const PLAYER_JUMP_VELOCITY = -500;
export const PLAYER_BOUNCE = 0.1;
export const COYOTE_TIME_MS = 100;

// Gameplay
export const STARS_PER_LETTER = 1;
export const SESSION_GENTLE_NUDGE_MS = 8 * 60 * 1000;
export const SESSION_BREAK_REMINDER_MS = 10 * 60 * 1000;
export const SESSION_STRONG_NUDGE_MS = 12 * 60 * 1000;
export const AUTO_SAVE_INTERVAL_MS = 60 * 1000;

// Scene keys
export const SCENE_KEYS = {
  BOOT: 'BootScene',
  PRELOAD: 'PreloadScene',
  MENU: 'MenuScene',
  WORLD_SELECT: 'WorldSelectScene',
  ZONE_SELECT: 'ZoneSelectScene',
  GAME: 'GameScene',
  UI: 'UIScene',
  PAUSE: 'PauseScene',
  CELEBRATION: 'CelebrationScene',
  PARENT_DASHBOARD: 'ParentDashboardScene',
  SETTINGS: 'SettingsScene',
} as const;

// Event names (for EventBus)
export const EVENTS = {
  LETTER_COLLECTED: 'letter:collected',
  STAR_COLLECTED: 'star:collected',
  GATE_UNLOCKED: 'gate:unlocked',
  ZONE_COMPLETE: 'zone:complete',
  NPC_INTERACT: 'npc:interact',
  BREAK_REMINDER: 'session:break',
  PAUSE_TOGGLE: 'game:pause',
  AUDIO_UNLOCK: 'audio:unlock',
} as const;

// Colors
export const COLORS = {
  SKY_BLUE: 0x87CEEB,
  GARDEN_GREEN: 0x2E7D32,
  GOLD_STAR: 0xFFD700,
  WHITE: 0xFFFFFF,
  DARK_TEXT: 0x2C3E50,
  QALQALAH_GREEN: 0x4CAF50,
  GHUNNAH_BLUE: 0x2196F3,
  CELEBRATION_PINK: 0xE91E63,
} as const;

// Fonts
export const FONTS = {
  ARABIC: 'Amiri',
  UI: 'Nunito',
} as const;

// Save
export const SAVE_KEY = 'tajweedtoddler_v1';
export const SAVE_VERSION = 1;

// Dev
export const IS_DEV = import.meta.env.DEV;
