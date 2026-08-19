import { Player, SquadReport } from "../types/report.types";

export const runSquadAnalysis = async (
  players: Player[],
  teamName: string,
): Promise<SquadReport> => {
  const generatedAt = new Date().toLocaleString("tr-TR");

  const totalPlayers = players.length;

  const localPlayers = players.filter((player) =>
    player.nationality.toLowerCase().includes("turkey"),
  ).length;

  const foreignPlayers = totalPlayers - localPlayers;

  const positionMap = new Map<string, number>();
  const nationalityMap = new Map<string, number>();

  players.forEach((player) => {
    positionMap.set(player.position, (positionMap.get(player.position) || 0) + 1);
    nationalityMap.set(
      player.nationality,
      (nationalityMap.get(player.nationality) || 0) + 1,
    );
  });

  const positionSummary = Array.from(positionMap.entries()).map(
    ([position, count]) => ({
      position,
      count,
    }),
  );

  const nationalitySummary = Array.from(nationalityMap.entries()).map(
    ([nationality, count]) => ({
      nationality,
      count,
    }),
  );

  return {
    teamName,
    generatedAt,
    totalPlayers,
    localPlayers,
    foreignPlayers,
    averageAge: null,
    youngestPlayer: null,
    oldestPlayer: null,
    averageHeightCm: null,
    tallestPlayer: null,
    shortestPlayer: null,
    positionSummary,
    nationalitySummary,
    players,
  };
};