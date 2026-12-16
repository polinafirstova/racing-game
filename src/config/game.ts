export const GAME_CONFIG = {
  bonusSpawnBaseMs: 1200,
  bonusSpawnMinMs: 450,
  bonusSpawnDecayPerSec: 6,

  obstacleSpawnBaseMs: 1800,
  obstacleSpawnMinMs: 675,
  obstacleSpawnDecayPerSec: 9,

  spawnIntervalRandomMin: 0.9,
  spawnIntervalRandomMax: 1.1,

  baseFallSpeed: 18,
  fallSpeedGrowth: 0.25,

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
  carSpeedGrowth: 0.12,
  carMinX: 6,
  carMaxX: 94,
} as const;
