import { SaveManager } from './SaveManager';
import { WORLDS } from '../data/worlds';

class ProgressionManagerClass {
  isZoneUnlocked(worldId: number, zoneId: number): boolean {
    // First zone of first world is always unlocked
    if (worldId === 1 && zoneId === 1) return true;

    // Check if the world itself is unlocked
    if (!this.isWorldUnlocked(worldId)) return false;

    // Within a world, zones unlock linearly: zone N requires zone N-1 visited
    if (zoneId > 1) {
      return SaveManager.isZoneVisited(worldId, zoneId - 1);
    }

    return true;
  }

  isWorldUnlocked(worldId: number): boolean {
    if (worldId === 1) return true;

    // World N requires all zones of World N-1 to be visited
    const prevWorld = WORLDS.find(w => w.id === worldId - 1);
    if (!prevWorld) return false;

    return prevWorld.zones.every(z =>
      SaveManager.isZoneVisited(prevWorld.id, z.id)
    );
  }

  getZoneStars(worldId: number, zoneId: number): number {
    const progress = SaveManager.getProgress();
    return progress.collectedStars[`${worldId}-${zoneId}`] ?? 0;
  }

  getTotalStars(): number {
    const stars = SaveManager.getProgress().collectedStars;
    return Object.values(stars).reduce((sum, n) => sum + n, 0);
  }

  getTotalLetters(): number {
    return SaveManager.getProgress().collectedLetters.length;
  }

  getWorldProgress(worldId: number): { visited: number; total: number } {
    const world = WORLDS.find(w => w.id === worldId);
    if (!world) return { visited: 0, total: 0 };

    const visited = world.zones.filter(z =>
      SaveManager.isZoneVisited(worldId, z.id)
    ).length;

    return { visited, total: world.zones.length };
  }
}

export const ProgressionManager = new ProgressionManagerClass();
