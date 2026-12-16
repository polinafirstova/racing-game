export const VALIDATION = {
  nameMaxLength: 20,
  bonusesMin: 1,
  bonusesMax: 999,
  livesMin: 1,
  livesMax: 99,
  timerMinSeconds: 10,
  timerMaxMinutes: 10,
  timerMinutesMax: 10,
  timerSecondsMax: 59,
} as const;

export const DEFAULTS: {
  playerName: string;
  targetBonuses: string;
  lives: string;
  timerMinutes: string;
  timerSeconds: string;
} = {
  playerName: "Игрок",
  targetBonuses: "10",
  lives: "3",
  timerMinutes: "0",
  timerSeconds: "30",
};
