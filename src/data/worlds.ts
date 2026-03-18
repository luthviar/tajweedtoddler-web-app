import { WorldConfig } from '../types/tajweed';

export const WORLDS: WorldConfig[] = [
  {
    id: 1,
    name: 'Emerald Garden',
    nameArabic: 'حديقة الزمرد',
    theme: 'garden',
    musicKey: 'music_world1',
    zones: [
      {
        id: 1,
        worldId: 1,
        name: 'Throat Cave',
        tilemapKey: 'map_w1z1',
        tilesetKeys: ['tiles_garden'],
        letters: ['hamzah', 'ha_deep', 'ain', 'hha', 'ghain', 'kha'],
        npcId: 'owl',
        playerSpawn: { x: 64, y: 400 },
        gateConfig: { position: { x: 1800, y: 400 }, requiredLetterId: 'ain' },
      },
      {
        id: 2,
        worldId: 1,
        name: 'Tongue River',
        tilemapKey: 'map_w1z2',
        tilesetKeys: ['tiles_garden'],
        letters: ['qaf', 'kaf', 'jim', 'shin', 'ya', 'dad', 'lam', 'nun', 'ra'],
        npcId: 'cat',
        playerSpawn: { x: 64, y: 400 },
        gateConfig: { position: { x: 2400, y: 400 }, requiredLetterId: 'qaf' },
      },
      {
        id: 3,
        worldId: 1,
        name: 'Tongue Valley',
        tilemapKey: 'map_w1z3',
        tilesetKeys: ['tiles_garden'],
        letters: ['ta', 'dal', 'ta_light', 'zha', 'dhal', 'tha', 'sad', 'zay', 'sin'],
        npcId: 'cat',
        playerSpawn: { x: 64, y: 400 },
        gateConfig: { position: { x: 2400, y: 400 }, requiredLetterId: 'dal' },
      },
      {
        id: 4,
        worldId: 1,
        name: 'Lip Meadow',
        tilemapKey: 'map_w1z4',
        tilesetKeys: ['tiles_garden'],
        letters: ['ba', 'mim', 'waw', 'fa', 'alif'],
        npcId: 'rabbit',
        playerSpawn: { x: 64, y: 400 },
        gateConfig: { position: { x: 1800, y: 400 }, requiredLetterId: 'ba' },
      },
    ],
  },
  {
    id: 2,
    name: 'Crystal River',
    nameArabic: 'نهر البلور',
    theme: 'river',
    musicKey: 'music_world2',
    zones: [
      {
        id: 1, worldId: 2, name: 'Fathah Falls', tilemapKey: 'map_w2z1',
        tilesetKeys: ['tiles_river'], letters: [], harakat: ['fathah'],
        npcId: 'fish', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 2, worldId: 2, name: 'Kasrah Stream', tilemapKey: 'map_w2z2',
        tilesetKeys: ['tiles_river'], letters: [], harakat: ['kasrah'],
        npcId: 'fish', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 3, worldId: 2, name: 'Dhammah Lake', tilemapKey: 'map_w2z3',
        tilesetKeys: ['tiles_river'], letters: [], harakat: ['dhammah'],
        npcId: 'turtle', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 4, worldId: 2, name: 'Sukun Shore', tilemapKey: 'map_w2z4',
        tilesetKeys: ['tiles_river'], letters: [], harakat: ['sukun'],
        npcId: 'turtle', playerSpawn: { x: 64, y: 400 },
      },
    ],
  },
  {
    id: 3,
    name: 'Starlight Forest',
    nameArabic: 'غابة النجوم',
    theme: 'stars',
    musicKey: 'music_world3',
    zones: [
      {
        id: 1, worldId: 3, name: 'Bouncing Letters', tilemapKey: 'map_w3z1',
        tilesetKeys: ['tiles_stars'], letters: ['qaf', 'ta', 'ba', 'jim', 'dal'],
        tajweedRules: ['qalqalah'], npcId: 'nightingale',
        playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 2, worldId: 3, name: 'Humming Bridge', tilemapKey: 'map_w3z2',
        tilesetKeys: ['tiles_stars'], letters: ['nun', 'mim'],
        tajweedRules: ['ghunnah'], npcId: 'nightingale',
        playerSpawn: { x: 64, y: 400 },
      },
    ],
  },
  {
    id: 4,
    name: 'Golden Sky',
    nameArabic: 'السماء الذهبية',
    theme: 'sky',
    musicKey: 'music_world4',
    zones: [
      {
        id: 1, worldId: 4, name: 'Al-Fatihah', tilemapKey: 'map_w4z1',
        tilesetKeys: ['tiles_sky'], letters: [], surahId: 'al-fatihah',
        npcId: 'dove', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 2, worldId: 4, name: 'Al-Ikhlas', tilemapKey: 'map_w4z2',
        tilesetKeys: ['tiles_sky'], letters: [], surahId: 'al-ikhlas',
        npcId: 'dove', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 3, worldId: 4, name: 'Al-Falaq', tilemapKey: 'map_w4z3',
        tilesetKeys: ['tiles_sky'], letters: [], surahId: 'al-falaq',
        npcId: 'dove', playerSpawn: { x: 64, y: 400 },
      },
      {
        id: 4, worldId: 4, name: 'An-Nas', tilemapKey: 'map_w4z4',
        tilesetKeys: ['tiles_sky'], letters: [], surahId: 'an-nas',
        npcId: 'dove', playerSpawn: { x: 64, y: 400 },
      },
    ],
  },
];

export function getWorldById(id: number): WorldConfig | undefined {
  return WORLDS.find(w => w.id === id);
}

export function getZoneConfig(worldId: number, zoneId: number) {
  const world = getWorldById(worldId);
  return world?.zones.find(z => z.id === zoneId);
}
