export function isTestMode(playerName: string): boolean {
  return playerName.trim().toLowerCase() === "tester";
}
