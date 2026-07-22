export type RoyalRank = "page" | "queen" | "king";
export type Suit = "wands" | "cups" | "swords" | "pentacles";

export const ROYAL_BASE_HEALTH: Record<RoyalRank, number> = {
  page: 11,
  queen: 12,
  king: 13,
};

export interface FirewallEntry {
  id: string;
  value: number;
  suit: Suit | "wild";
  addedAt: number;
}

export const MATRIX_CELLS = [
  "TL",
  "TM",
  "TR",
  "ML",
  "MR",
  "BL",
  "BM",
  "BR",
] as const;
export type MatrixCellKey = (typeof MATRIX_CELLS)[number];

// Royals sit in one of 4 zones bordering the matrix, not a specific cell.
// Corner stacks (TL/TR/BL/BR) border 2 zones (their row's + their column's);
// edge-middle stacks (TM/BM/ML/MR) border exactly 1.
export const MATRIX_ZONES = ["top", "bottom", "left", "right"] as const;
export type MatrixZone = (typeof MATRIX_ZONES)[number];

export interface Royal {
  id: string;
  rank: RoyalRank;
  suit: Suit;
  firewall: FirewallEntry[];
  status: "alive" | "dead";
  position: MatrixZone;
}

export interface PlacedCard {
  id: string;
  value: number;
  suit: Suit | "wild";
}

export interface OverloadCheckInput {
  royal: Royal;
  card1: { value: number; suit: Suit | "wild" };
  card2: { value: number; suit: Suit | "wild" };
}

export interface OverloadResult {
  sum: number;
  matchRequirementMet: boolean;
  totalHealth: number;
  kills: boolean;
}

export type GameMode = "basic" | "campaign" | "advanced" | "randomChallenge";
export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ModeConfig {
  id: GameMode;
  label: string;
  deckSize: number;
  buildInstructions: string[];
}

export interface ChapterDefinition {
  id: ChapterId;
  title: string;
  unlockCardName?: string;
  ruleSummary: string;
  narrativeText: string;
  deckAddInstructions: string[];
  resultingDeckSize: number;
  requiresWinStreak?: number;
}

export interface GameLogEntry {
  id: string;
  timestamp: number;
  mode: GameMode;
  chapterId?: ChapterId;
  outcome: "win" | "loss";
}

export interface CampaignState {
  currentChapter: ChapterId;
  unlockedCards: string[];
  winStreak: number;
  gameLog: GameLogEntry[];
  completedCampaign: boolean;
}

export type RuleBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; tone: "warning" | "info"; text: string }
  | { type: "flavor"; text: string };

export interface RuleSection {
  slug: string;
  title: string;
  summary: string;
  body: RuleBlock[];
}
