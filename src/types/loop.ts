import type { GameObject, ObstacleType } from "./objects";
import type { GameStats } from "./result";

export interface GameSnapshot {
  elapsed: number;
  carX: number;
  fallSpeed: number;
  objects: GameObject[];
  bonusesCollected: number;
  score: number;
  stats: GameStats;
  bonusSpawnTimer: number;
  obstacleSpawnTimer: number;
  livesLeft: number;
  timerSecondsLeft: number;
}

export interface GameStepEvents {
  hitObstacle: boolean;
  bonusesGoalReached: boolean;
  livesLost: boolean;
  timeOut: boolean;
}

export interface GameStepResult {
  snapshot: GameSnapshot;
  events: GameStepEvents;
}

export interface StepGameParams {
  snapshot: GameSnapshot;
  dt: number;
  fieldW: number;
  fieldH: number;
  keys: KeysState;
  targetBonuses: number;
  isTestMode: boolean;
}

export interface ObjectsStepResult {
  objects: GameObject[];
  bonusesCollected: number;
  score: number;
  stats: GameStats;
  hitObstacle: boolean;
  hitObstacleType: ObstacleType | null;
  bonusesGoalReached: boolean;
}

export interface SpawnStepParams {
  objects: GameObject[];
  dt: number;
  elapsed: number;
  bonusTimer: number;
  obstacleTimer: number;
}

export interface SpawnStepResult {
  objects: GameObject[];
  bonusTimer: number;
  obstacleTimer: number;
}

export interface ResultSnapshot {
  score: number;
  bonusesCollected: number;
  stats: GameStats;
}

export interface KeysState {
  left: boolean;
  right: boolean;
}
