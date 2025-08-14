import { endOfWeek, startOfWeek, isWithinInterval } from 'date-fns';
import { Match } from '../types';

export function computeWeeklyBest(matches: Match[], weekDate = new Date()) {
  const weekStart = startOfWeek(weekDate, { weekStartsOn: 1 }); // Monday
  const weekEnd = endOfWeek(weekDate, { weekStartsOn: 1 });
  const interval = { start: weekStart, end: weekEnd };
  const winsByPlayer: Record<string, number> = {};

  for (const m of matches) {
    if (m.finishedAt && isWithinInterval(new Date(m.finishedAt), interval) && m.winnerSide) {
      const winnerPlayers = m.winnerSide === 'A' ? m.sideA.players : m.sideB.players;
      for (const pid of winnerPlayers) {
        winsByPlayer[pid] = (winsByPlayer[pid] || 0) + 1;
      }
    }
  }

  let topPlayerId: string | undefined;
  let topWins = -1;

  Object.entries(winsByPlayer).forEach(([pid, wins]) => {
    if (wins > topWins) {
      topWins = wins;
      topPlayerId = pid;
    }
  });

  return {
    weekStart: weekStart.getTime(),
    weekEnd: weekEnd.getTime(),
    winsByPlayer,
    topPlayerId,
  };
}
