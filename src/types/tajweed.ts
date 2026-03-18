export type MakhrajGroup = 'throat' | 'tongue' | 'lips' | 'nasal' | 'empty_space';

export interface ArabicLetter {
  id: string;
  character: string;
  name: string;
  nameArabic: string;
  makhrajGroup: MakhrajGroup;
  makhrajDescription: string;
  audioKey: string;
  color: string;
  isQalqalah: boolean;
  sortOrder: number;
}

export type HarakatEffect = 'jump_boost' | 'crouch' | 'float' | 'stop';

export interface Harakat {
  id: string;
  character: string;
  name: string;
  nameArabic: string;
  position: 'above' | 'below';
  audioKey: string;
  description: string;
  gameplayEffect: HarakatEffect;
}

export type TajweedMechanic = 'bounce' | 'bridge';

export interface TajweedRule {
  id: string;
  name: string;
  nameArabic: string;
  description: string;
  letters: string[];
  audioExample: string;
  color: string;
  gameplayMechanic: TajweedMechanic;
}

export interface TajweedMark {
  startIndex: number;
  endIndex: number;
  ruleId: string;
}

export interface Ayah {
  number: number;
  text: string;
  audioKey: string;
  tajweedMarks: TajweedMark[];
}

export interface Surah {
  id: string;
  name: string;
  nameArabic: string;
  number: number;
  ayahs: Ayah[];
}

export interface GateConfig {
  position: { x: number; y: number };
  requiredLetterId: string;
}

export interface ZoneConfig {
  id: number;
  worldId: number;
  name: string;
  tilemapKey: string;
  tilesetKeys: string[];
  letters: string[];
  harakat?: string[];
  tajweedRules?: string[];
  surahId?: string;
  npcId: string;
  playerSpawn: { x: number; y: number };
  gateConfig?: GateConfig;
}

export interface WorldConfig {
  id: number;
  name: string;
  nameArabic: string;
  theme: string;
  musicKey: string;
  zones: ZoneConfig[];
}
