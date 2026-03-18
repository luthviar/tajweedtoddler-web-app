export interface SessionRecord {
  date: string;
  durationSeconds: number;
  zonesVisited: string[];
}

export interface SaveData {
  version: number;
  createdAt: string;
  lastPlayedAt: string;
  settings: {
    musicVolume: number;
    sfxVolume: number;
    voiceVolume: number;
  };
  progress: {
    visitedZones: string[];
    collectedLetters: string[];
    collectedStars: Record<string, number>;
    completedWorlds: number[];
  };
  sessions: SessionRecord[];
}
