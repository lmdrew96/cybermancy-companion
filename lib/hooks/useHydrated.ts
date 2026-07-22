import { useEffect, useState } from "react";

interface PersistApi {
  // Zustand's persist middleware only attaches `.persist` when it can reach
  // `window.localStorage` at store-creation time, so it's absent during SSR.
  persist?: {
    hasHydrated: () => boolean;
    onFinishHydration: (fn: () => void) => () => void;
    rehydrate: () => Promise<void> | void;
  };
}

export function useHydrated(store: PersistApi): boolean {
  const [hydrated, setHydrated] = useState(
    () => store.persist?.hasHydrated() ?? false,
  );

  useEffect(() => {
    if (hydrated || !store.persist) return;
    const unsubscribe = store.persist.onFinishHydration(() =>
      setHydrated(true),
    );
    store.persist.rehydrate();
    return unsubscribe;
  }, [store, hydrated]);

  return hydrated;
}
