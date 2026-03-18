import { SaveData } from '../types/save';
import { SAVE_KEY, SAVE_VERSION } from '../constants';

function createDefaultSave(): SaveData {
  const now = new Date().toISOString();
  return {
    version: SAVE_VERSION,
    createdAt: now,
    lastPlayedAt: now,
    settings: {
      musicVolume: 0.7,
      sfxVolume: 1.0,
      voiceVolume: 1.0,
    },
    progress: {
      visitedZones: [],
      collectedLetters: [],
      collectedStars: {},
      completedWorlds: [],
    },
    sessions: [],
  };
}

class SaveManagerClass {
  private data: SaveData;

  constructor() {
    this.data = this.load();
  }

  private load(): SaveData {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultSave();

      const parsed = JSON.parse(raw) as SaveData;
      if (parsed.version < SAVE_VERSION) {
        return this.migrate(parsed);
      }
      return parsed;
    } catch {
      return createDefaultSave();
    }
  }

  private migrate(old: SaveData): SaveData {
    // Future migrations go here
    return { ...createDefaultSave(), ...old, version: SAVE_VERSION };
  }

  save(): void {
    this.data.lastPlayedAt = new Date().toISOString();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    } catch {
      // localStorage full or unavailable -- silently fail
    }
  }

  getData(): SaveData {
    return this.data;
  }

  getProgress() {
    return this.data.progress;
  }

  getSettings() {
    return this.data.settings;
  }

  updateSettings(partial: Partial<SaveData['settings']>): void {
    Object.assign(this.data.settings, partial);
    this.save();
  }

  collectLetter(letterId: string): void {
    if (!this.data.progress.collectedLetters.includes(letterId)) {
      this.data.progress.collectedLetters.push(letterId);
    }
  }

  addStars(zoneKey: string, count: number): void {
    const current = this.data.progress.collectedStars[zoneKey] ?? 0;
    this.data.progress.collectedStars[zoneKey] = Math.max(current, count);
  }

  visitZone(worldId: number, zoneId: number): void {
    const key = `${worldId}-${zoneId}`;
    if (!this.data.progress.visitedZones.includes(key)) {
      this.data.progress.visitedZones.push(key);
    }
  }

  completeWorld(worldId: number): void {
    if (!this.data.progress.completedWorlds.includes(worldId)) {
      this.data.progress.completedWorlds.push(worldId);
    }
  }

  isZoneVisited(worldId: number, zoneId: number): boolean {
    return this.data.progress.visitedZones.includes(`${worldId}-${zoneId}`);
  }

  addSession(durationSeconds: number, zonesVisited: string[]): void {
    this.data.sessions.push({
      date: new Date().toISOString(),
      durationSeconds,
      zonesVisited,
    });
    // Keep last 30 sessions
    if (this.data.sessions.length > 30) {
      this.data.sessions = this.data.sessions.slice(-30);
    }
    this.save();
  }

  reset(): void {
    this.data = createDefaultSave();
    this.save();
  }
}

export const SaveManager = new SaveManagerClass();
