"use client";

import { useTrackerStore } from "@/lib/store/useTrackerStore";

export default function DeadAliveToggle({
  royalId,
  status,
}: {
  royalId: string;
  status: "alive" | "dead";
}) {
  const toggleRoyalStatus = useTrackerStore((state) => state.toggleRoyalStatus);
  const alive = status === "alive";

  return (
    <button
      type="button"
      onClick={() => toggleRoyalStatus(royalId)}
      className={`shrink-0 rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
        alive
          ? "border-accent/50 bg-accent/10 text-accent"
          : "border-border bg-surface-raised text-foreground-muted"
      }`}
    >
      {alive ? "Alive" : "Dead — tap to revive"}
    </button>
  );
}
