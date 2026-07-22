import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKey } from "@/lib/store/persistConfig";
import { CHALLENGE_CARDS } from "@/content/modes/deck-configs";
import {
  MATRIX_CELLS,
  MATRIX_LINE_CELLS,
  type FirewallEntry,
  type GameMode,
  type MatrixCellKey,
  type MatrixCellState,
  type MatrixLine,
  type MatrixZone,
  type PlacedCard,
  type Royal,
  type RoyalRank,
  type Suit,
} from "@/lib/game/types";

interface TrackerState {
  royals: Royal[];
  matrix: Record<MatrixCellKey, MatrixCellState>;
  mode: GameMode | null;
  startedAt: number | null;
  randomChallengeCard: string | null;
  startNewGame: (mode: GameMode) => void;
  resetTracker: () => void;
  drawRandomChallenge: () => void;
  addRoyal: (rank: RoyalRank, suit: Suit, position: MatrixZone) => void;
  removeRoyal: (royalId: string) => void;
  toggleRoyalStatus: (royalId: string) => void;
  setRoyalStatus: (royalId: string, status: "alive" | "dead") => void;
  swapRoyalPositions: (royalId1: string, royalId2: string) => void;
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
  blockStack: (cell: MatrixCellKey, suit: Suit) => void;
  unblockStack: (cell: MatrixCellKey) => void;
  resetMatrixLine: (line: MatrixLine) => void;
}

function emptyMatrix(): Record<MatrixCellKey, MatrixCellState> {
  return MATRIX_CELLS.reduce(
    (matrix, cell) => {
      matrix[cell] = { cards: [], blockedBy: null };
      return matrix;
    },
    {} as Record<MatrixCellKey, MatrixCellState>,
  );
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

      setRoyalStatus: (royalId, status) =>
        set((state) => ({
          royals: state.royals.map((royal) =>
            royal.id === royalId ? { ...royal, status } : royal,
          ),
        })),

      swapRoyalPositions: (royalId1, royalId2) =>
        set((state) => {
          const royal1 = state.royals.find((royal) => royal.id === royalId1);
          const royal2 = state.royals.find((royal) => royal.id === royalId2);
          if (!royal1 || !royal2) return state;

          return {
            royals: state.royals.map((royal) => {
              if (royal.id === royalId1) return { ...royal, position: royal2.position };
              if (royal.id === royalId2) return { ...royal, position: royal1.position };
              return royal;
            }),
          };
        }),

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
            [cell]: {
              ...state.matrix[cell],
              cards: [
                ...state.matrix[cell].cards,
                {
                  id: crypto.randomUUID(),
                  value: card.value,
                  suit: card.suit,
                } satisfies PlacedCard,
              ],
            },
          },
        })),

      resetStack: (cell, card) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [cell]: {
              ...state.matrix[cell],
              cards: [
                {
                  id: crypto.randomUUID(),
                  value: card.value,
                  suit: card.suit,
                } satisfies PlacedCard,
              ],
            },
          },
        })),

      blockStack: (cell, suit) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [cell]: { ...state.matrix[cell], blockedBy: suit },
          },
        })),

      unblockStack: (cell) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [cell]: { ...state.matrix[cell], blockedBy: null },
          },
        })),

      resetMatrixLine: (line) =>
        set((state) => {
          const nextMatrix = { ...state.matrix };
          for (const cell of MATRIX_LINE_CELLS[line]) {
            nextMatrix[cell] = { ...nextMatrix[cell], cards: [] };
          }
          return { matrix: nextMatrix };
        }),
    }),
    {
      name: storageKey("tracker"),
      skipHydration: true,
      version: 1,
      migrate: (persisted, version) => {
        const state = persisted as { matrix?: Record<MatrixCellKey, unknown> };
        if (version < 1 && state?.matrix) {
          const migratedMatrix = MATRIX_CELLS.reduce(
            (matrix, cell) => {
              const cellState = state.matrix?.[cell];
              matrix[cell] = Array.isArray(cellState)
                ? { cards: cellState as PlacedCard[], blockedBy: null }
                : (cellState as MatrixCellState) ?? { cards: [], blockedBy: null };
              return matrix;
            },
            {} as Record<MatrixCellKey, MatrixCellState>,
          );
          return { ...state, matrix: migratedMatrix };
        }
        return state;
      },
    },
  ),
);
