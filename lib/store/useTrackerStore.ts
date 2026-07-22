import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKey } from "@/lib/store/persistConfig";
import { CHALLENGE_CARDS } from "@/content/modes/deck-configs";
import {
  MATRIX_CELLS,
  type FirewallEntry,
  type GameMode,
  type MatrixCellKey,
  type MatrixZone,
  type PlacedCard,
  type Royal,
  type RoyalRank,
  type Suit,
} from "@/lib/game/types";

interface TrackerState {
  royals: Royal[];
  matrix: Record<MatrixCellKey, PlacedCard[]>;
  mode: GameMode | null;
  startedAt: number | null;
  randomChallengeCard: string | null;
  startNewGame: (mode: GameMode) => void;
  resetTracker: () => void;
  drawRandomChallenge: () => void;
  addRoyal: (rank: RoyalRank, suit: Suit, position: MatrixZone) => void;
  removeRoyal: (royalId: string) => void;
  toggleRoyalStatus: (royalId: string) => void;
  addFirewall: (
    royalId: string,
    entry: { value: number; suit: Suit | "wild" },
  ) => void;
  removeFirewall: (royalId: string, entryId: string) => void;
  placeOnStack: (
    cell: MatrixCellKey,
    card: { value: number; suit: Suit | "wild" },
  ) => void;
  resetStack: (
    cell: MatrixCellKey,
    card: { value: number; suit: Suit | "wild" },
  ) => void;
}

function emptyMatrix(): Record<MatrixCellKey, PlacedCard[]> {
  return Object.fromEntries(
    MATRIX_CELLS.map((cell) => [cell, [] as PlacedCard[]]),
  ) as Record<MatrixCellKey, PlacedCard[]>;
}

const INITIAL_STATE = {
  royals: [] as Royal[],
  matrix: emptyMatrix(),
  mode: null as GameMode | null,
  startedAt: null as number | null,
  randomChallengeCard: null as string | null,
};

export const useTrackerStore = create<TrackerState>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,

      startNewGame: (mode) =>
        set({
          royals: [],
          matrix: emptyMatrix(),
          mode,
          startedAt: Date.now(),
          randomChallengeCard: null,
        }),

      resetTracker: () => set({ ...INITIAL_STATE, matrix: emptyMatrix() }),

      drawRandomChallenge: () =>
        set({
          randomChallengeCard:
            CHALLENGE_CARDS[Math.floor(Math.random() * CHALLENGE_CARDS.length)]
              .card,
        }),

      addRoyal: (rank, suit, position) =>
        set((state) => ({
          royals: [
            ...state.royals,
            {
              id: crypto.randomUUID(),
              rank,
              suit,
              firewall: [],
              status: "alive",
              position,
            } satisfies Royal,
          ],
        })),

      removeRoyal: (royalId) =>
        set((state) => ({
          royals: state.royals.filter((royal) => royal.id !== royalId),
        })),

      toggleRoyalStatus: (royalId) =>
        set((state) => ({
          royals: state.royals.map((royal) =>
            royal.id === royalId
              ? {
                  ...royal,
                  status: royal.status === "alive" ? "dead" : "alive",
                }
              : royal,
          ),
        })),

      addFirewall: (royalId, entry) =>
        set((state) => ({
          royals: state.royals.map((royal) =>
            royal.id === royalId
              ? {
                  ...royal,
                  firewall: [
                    ...royal.firewall,
                    {
                      id: crypto.randomUUID(),
                      value: entry.value,
                      suit: entry.suit,
                      addedAt: Date.now(),
                    } satisfies FirewallEntry,
                  ],
                }
              : royal,
          ),
        })),

      removeFirewall: (royalId, entryId) =>
        set((state) => ({
          royals: state.royals.map((royal) =>
            royal.id === royalId
              ? {
                  ...royal,
                  firewall: royal.firewall.filter(
                    (entry) => entry.id !== entryId,
                  ),
                }
              : royal,
          ),
        })),

      placeOnStack: (cell, card) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [cell]: [
              ...state.matrix[cell],
              {
                id: crypto.randomUUID(),
                value: card.value,
                suit: card.suit,
              } satisfies PlacedCard,
            ],
          },
        })),

      resetStack: (cell, card) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [cell]: [
              {
                id: crypto.randomUUID(),
                value: card.value,
                suit: card.suit,
              } satisfies PlacedCard,
            ],
          },
        })),
    }),
    {
      name: storageKey("tracker"),
      skipHydration: true,
    },
  ),
);
