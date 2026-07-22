"use client";

import { useTrackerStore } from "@/lib/store/useTrackerStore";
import {
  MATRIX_ZONE_LABEL,
  RANK_LABEL,
  SUIT_SYMBOL,
} from "@/lib/game/constants";
import type { MatrixZone, Royal, RoyalRank, Suit } from "@/lib/game/types";
import RoyalCard from "@/components/royal-tracker/RoyalCard";

export default function MatrixZoneSection({
  zone,
  royals,
  composedCard,
  royalRank,
  royalSuit,
  orientation,
}: {
  zone: MatrixZone;
  royals: Royal[];
  composedCard: { value: number; suit: Suit | "wild" };
  royalRank: RoyalRank;
  royalSuit: Suit;
  orientation: "horizontal" | "vertical";
}) {
  const addRoyal = useTrackerStore((state) => state.addRoyal);
  const zoneRoyals = royals.filter((royal) => royal.position === zone);

  return (
    <div className="rounded-xl border border-dashed border-border/70 p-2">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
        {MATRIX_ZONE_LABEL[zone]}
      </p>
      <div
        className={`flex gap-2 ${
          orientation === "horizontal"
            ? "flex-row flex-wrap items-start"
            : "flex-col"
        }`}
      >
        {zoneRoyals.map((royal) => (
          <div
            key={royal.id}
            className={orientation === "horizontal" ? "w-64 shrink-0" : ""}
          >
            <RoyalCard royal={royal} composedCard={composedCard} />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => addRoyal(royalRank, royalSuit, zone)}
        className="mt-2 w-full rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-medium text-foreground-muted transition-colors hover:border-accent/50 hover:text-foreground"
      >
        + Add {SUIT_SYMBOL[royalSuit]} {RANK_LABEL[royalRank]} here
      </button>
    </div>
  );
}
