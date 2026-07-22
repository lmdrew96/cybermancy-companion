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

// Royals sit adjacent to a specific matrix cell, on one of that cell's
// exposed edges. Corner cells (TL/TR/BL/BR) have 2 exposed edges each;
// edge-middle cells (TM/BM/ML/MR) have exactly 1. That's 4×2 + 4×1 = 12
// distinct zones, named `${cell}-${side}`.
export const MATRIX_ZONES = [
  "TL-top",
  "TM-top",
  "TR-top",
  "TL-left",
  "TR-right",
  "ML-left",
  "MR-right",
  "BL-left",
  "BR-right",
  "BL-bottom",
  "BM-bottom",
  "BR-bottom",
] as const;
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

export interface MatrixCellState {
  cards: PlacedCard[];
  blockedBy: Suit | null;
}

// The 3x3 matrix's rows/columns, skipping the always-empty center. Mid
// row/column only have 2 real cells since the center has no card.
export const MATRIX_LINES = [
  "row-top",
  "row-mid",
  "row-bottom",
  "col-left",
  "col-mid",
  "col-right",
] as const;
export type MatrixLine = (typeof MATRIX_LINES)[number];

export const MATRIX_LINE_CELLS: Record<MatrixLine, MatrixCellKey[]> = {
  "row-top": ["TL", "TM", "TR"],
  "row-mid": ["ML", "MR"],
  "row-bottom": ["BL", "BM", "BR"],
  "col-left": ["TL", "ML", "BL"],
  "col-mid": ["TM", "BM"],
  "col-right": ["TR", "MR", "BR"],
};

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
