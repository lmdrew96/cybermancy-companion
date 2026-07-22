"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/lib/store/useSettingsStore";
import { useHydrated } from "@/lib/hooks/useHydrated";

export default function ReducedMotionSync() {
  const hydrated = useHydrated(useSettingsStore);
  const reducedMotionOverride = useSettingsStore(
    (state) => state.reducedMotionOverride,
  );

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.reducedMotion = String(
      reducedMotionOverride,
    );
  }, [hydrated, reducedMotionOverride]);

  return null;
}
