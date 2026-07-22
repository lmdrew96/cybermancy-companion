import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKey } from "@/lib/store/persistConfig";

interface SettingsState {
  reducedMotionOverride: boolean;
  setReducedMotionOverride: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      reducedMotionOverride: false,
      setReducedMotionOverride: (value) =>
        set({ reducedMotionOverride: value }),
    }),
    {
      name: storageKey("settings"),
      skipHydration: true,
    },
  ),
);
