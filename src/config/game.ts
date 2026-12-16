export const GAME_CONFIG = {
  bonusSpawnBaseMs: 1200,
  bonusSpawnMinMs: 450,
  bonusSpawnDecayPerSec: 6,

  obstacleSpawnBaseMs: 1800,
  obstacleSpawnMinMs: 675,
  obstacleSpawnDecayPerSec: 9,

  spawnIntervalRandomMin: 0.9,
  spawnIntervalRandomMax: 1.1,

  baseFallSpeed: 32,
  fallSpeedGrowth: 0.32,

  objectSize: 10,
  carSize: 11,
  carBottom: 4,

  sunChance: 0.15,

  spawnMarginX: 8,

  spawnAttempts: 12,
  minGapX: 14,
  spawnCheckZoneY: 35,

  carStartX: 50,
  carSpeedBase: 28,
  carSpeedGrowth: 0.28,
  carMinX: 6,
  carMaxX: 94,

  bonusScore: {
    star: 10,
    gem: 25,
    sun: 50,
  } as const,

  bonusVanishDurationMs: 250,

  hitPauseMs: 1200,

  finishOverlayMs: 1300,
} as const;
