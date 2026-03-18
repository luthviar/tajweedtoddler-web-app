export enum PlayerState {
  IDLE = 'idle',
  WALKING = 'walking',
  JUMPING = 'jumping',
  FALLING = 'falling',
  CELEBRATING = 'celebrating',
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
}

export interface ZoneSceneData {
  worldId: number;
  zoneId: number;
}

export interface CelebrationSceneData {
  worldId: number;
  zoneId: number;
  collectedLetterIds: string[];
  starsEarned: number;
}
