"use client";

import SuitButtonRow from "@/components/ui/SuitButtonRow";
import { RANKS, RANK_LABEL } from "@/lib/game/constants";
import type { RoyalRank, Suit } from "@/lib/game/types";
import Card from "@/components/ui/Card";

export default function RoyalComposer({
  rank,
  suit,
  onChangeRank,
  onChangeSuit,
}: {
  rank: RoyalRank;
  suit: Suit;
  onChangeRank: (rank: RoyalRank) => void;
  onChangeSuit: (suit: Suit) => void;
}) {
  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">Drew a royal?</p>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Compose it, then tap a zone around the matrix to place it.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <div
          className="grid grid-cols-3 gap-1.5"
          role="group"
          aria-label="Royal rank"
        >
          {RANKS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={rank === r}
              onClick={() => onChangeRank(r)}
              className={`rounded-lg border py-2 text-sm font-semibold transition-colors ${
                rank === r
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border bg-surface text-foreground hover:border-accent/50"
              }`}
            >
              {RANK_LABEL[r]}
            </button>
          ))}
        </div>
        <SuitButtonRow
          value={suit}
          onChange={(value) => onChangeSuit(value as Suit)}
        />
      </div>
    </Card>
  );
}
