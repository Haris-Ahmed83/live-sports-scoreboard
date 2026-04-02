export interface Team {
  name: string;
  logo: string;
  score: number | string;
}

export interface CommentaryEntry {
  minute?: number;
  over?: string;
  time?: string;
  text: string;
}

export interface FootballStats {
  possession: number[];
  shots: number[];
  shotsOnTarget: number[];
  corners: number[];
  fouls: number[];
  yellowCards: number[];
  redCards: number[];
}

export interface BasketballStats {
  fieldGoalPct: string[];
  threePointPct: string[];
  rebounds: number[];
  assists: number[];
  turnovers: number[];
  blocks: number[];
}

export interface CricketStats {
  runRate?: number;
  requiredRate?: number;
  partnerships?: string;
  topScorer?: string;
}

export interface Match {
  id: string;
  sport: "football" | "cricket" | "basketball";
  league: string;
  status: "live" | "upcoming" | "finished";
  homeTeam: Team;
  awayTeam: Team;
  venue: string;
  startTime: string;
  commentary: CommentaryEntry[];
  stats: FootballStats | BasketballStats | CricketStats;
  minute?: number;
  quarter?: number;
  timeRemaining?: string;
  overs?: string;
  target?: number;
  batting?: string | null;
}

export interface FootballStanding {
  pos: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
}

export interface BasketballStanding {
  pos: number;
  team: string;
  wins: number;
  losses: number;
  pct: string;
  gb: string;
  streak: string;
}

export interface CricketStanding {
  pos: number;
  team: string;
  played: number;
  won: number;
  lost: number;
  nrr: string;
  points: number;
}

export interface FootballPlayer {
  name: string;
  team: string;
  goals: number;
  assists: number;
  matches: number;
  rating: number;
}

export interface BasketballPlayer {
  name: string;
  team: string;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
}

export interface CricketPlayer {
  name: string;
  team: string;
  runs: number;
  average: number;
  strikeRate: number;
  fifties: number;
  hundreds: number;
}

export type Sport = "all" | "football" | "cricket" | "basketball";

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * TypeScript type definitions for the app.
 * No dependencies - pure type definitions.
 * Used by all frontend components.
 * To run: Automatically compiled by Next.js/TypeScript.
 */
