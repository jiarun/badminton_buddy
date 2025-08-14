export type Player = {
  id: string;
  name: string;
  age: number;
  avatarUrl?: string;
  clubId?: string;
  createdAt: number;
  isChild: boolean;
};

export type Club = {
  id: string;
  name: string;
  createdAt: number;
};

export type MatchSide = {
  players: string[]; // player IDs (1 or 2 players per side)
  score: number;
};

export type Match = {
  id: string;
  createdAt: number;
  scheduledAt?: number;
  startedAt?: number;
  finishedAt?: number;
  status: 'pending' | 'live' | 'finished' | 'paused';
  mode: 'singles' | 'doubles';
  sideA: MatchSide;
  sideB: MatchSide;
  winnerSide?: 'A' | 'B';
  bestOf: number; // sets (usually best of 3)
  setTo: number; // points to win a set (21 by default with 2-point difference cap at 30)
  history: Array<{ set: number; a: number; b: number }>;
};

export type WeeklySummary = {
  weekStart: number;
  weekEnd: number;
  winsByPlayer: Record<string, number>;
  topPlayerId?: string;
};
