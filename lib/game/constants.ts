import type { MatrixLine, MatrixZone, RoyalRank, Suit } from "@/lib/game/types";

export const SUIT_SYMBOL: Record<Suit, string> = {
  swords: "♠",
  cups: "♥",
  pentacles: "♦",
  wands: "♣",
};

export const SUIT_LABEL: Record<Suit, string> = {
  swords: "Swords",
  cups: "Cups",
  pentacles: "Pentacles",
  wands: "Wands",
};

export const RANK_LABEL: Record<RoyalRank, string> = {
  page: "Page",
  queen: "Queen",
  king: "King",
};

export const SUITS: Suit[] = ["wands", "cups", "swords", "pentacles"];
export const RANKS: RoyalRank[] = ["page", "queen", "king"];

export const MATRIX_ZONE_LABEL: Record<MatrixZone, string> = {
  "TL-top": "TL · Top",
  "TM-top": "TM · Top",
  "TR-top": "TR · Top",
  "TL-left": "TL · Left",
  "TR-right": "TR · Right",
  "ML-left": "ML · Left",
  "MR-right": "MR · Right",
  "BL-left": "BL · Left",
  "BR-right": "BR · Right",
  "BL-bottom": "BL · Bottom",
  "BM-bottom": "BM · Bottom",
  "BR-bottom": "BR · Bottom",
};

export const MATRIX_LINE_LABEL: Record<MatrixLine, string> = {
  "row-top": "Top row",
  "row-mid": "Middle row",
  "row-bottom": "Bottom row",
  "col-left": "Left column",
  "col-mid": "Middle column",
  "col-right": "Right column",
};

export interface KeypadKey {
  label: string;
  value: number;
}

// 1-10 as a phone-keypad layout: 3 rows of 3, then 10 and 0 sharing the
// bottom row (like * and 0 on a phone dialer). Royals (Page/Queen/King) are
// composed separately via RoyalComposer, so this only needs pip/reset values:
// 0 = the Fool, 1 = Ace/Magician, 2-10 = programs.
export const CARD_KEYPAD_RANKS: KeypadKey[] = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
  { label: "10", value: 10 },
  { label: "0", value: 0 },
];
