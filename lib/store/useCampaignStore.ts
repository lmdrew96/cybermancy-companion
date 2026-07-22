import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKey } from "@/lib/store/persistConfig";
import type { ChapterId, GameLogEntry, GameMode } from "@/lib/game/types";

interface CampaignStoreState {
  currentChapter: ChapterId;
  unlockedCards: string[];
  winStreak: number;
  gameLog: GameLogEntry[];
  completedCampaign: boolean;
  recordWin: (mode: GameMode, chapterId?: ChapterId) => void;
  recordLoss: (mode: GameMode, chapterId?: ChapterId) => void;
  advanceChapter: (unlockedCardName: string) => void;
  completeCampaign: () => void;
  resetCampaign: () => void;
}

const INITIAL_STATE = {
  currentChapter: 1 as ChapterId,
  unlockedCards: [] as string[],
  winStreak: 0,
  gameLog: [] as GameLogEntry[],
  completedCampaign: false,
};

function logEntry(
  mode: GameMode,
  outcome: GameLogEntry["outcome"],
  chapterId?: ChapterId,
): GameLogEntry {
  return {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    mode,
    chapterId,
    outcome,
  };
}

export const useCampaignStore = create<CampaignStoreState>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,

      recordWin: (mode, chapterId) =>
        set((state) => ({
          gameLog: [...state.gameLog, logEntry(mode, "win", chapterId)],
          winStreak: state.winStreak + 1,
        })),

      recordLoss: (mode, chapterId) =>
        set((state) => ({
          gameLog: [...state.gameLog, logEntry(mode, "loss", chapterId)],
          winStreak: 0,
        })),

      advanceChapter: (unlockedCardName) =>
        set((state) => ({
          unlockedCards: [...state.unlockedCards, unlockedCardName],
          currentChapter:
            state.currentChapter < 6
              ? ((state.currentChapter + 1) as ChapterId)
              : state.currentChapter,
        })),

      completeCampaign: () => set({ completedCampaign: true }),

      resetCampaign: () => set({ ...INITIAL_STATE }),
    }),
    {
      name: storageKey("campaign"),
      skipHydration: true,
    },
  ),
);
