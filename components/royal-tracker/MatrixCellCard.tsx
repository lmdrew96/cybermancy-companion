"use client";

import { useTrackerStore } from "@/lib/store/useTrackerStore";
import { SUIT_LABEL, SUIT_SYMBOL } from "@/lib/game/constants";
import type { MatrixCellKey, Suit } from "@/lib/game/types";

export default function MatrixCellCard({
  cell,
  composedCard,
  knightSuit,
}: {
  cell: MatrixCellKey;
  composedCard: { value: number; suit: Suit | "wild" };
  knightSuit?: Suit;
}) {
  const cards = useTrackerStore((state) => state.matrix[cell].cards);
  const blockedBy = useTrackerStore((state) => state.matrix[cell].blockedBy);
  const placeOnStack = useTrackerStore((state) => state.placeOnStack);
  const resetStack = useTrackerStore((state) => state.resetStack);
  const blockStack = useTrackerStore((state) => state.blockStack);
  const unblockStack = useTrackerStore((state) => state.unblockStack);

  const topCard = cards[cards.length - 1];
  const composedLabel = `${composedCard.value}${
    composedCard.suit === "wild" ? "★" : SUIT_SYMBOL[composedCard.suit]
  }`;

  return (
    <div className="flex h-full min-h-[8rem] flex-col gap-1.5 rounded-lg border border-border bg-surface p-2 text-center">
      {blockedBy ? (
        <button
          type="button"
          onClick={() => unblockStack(cell)}
          className="rounded-md border border-danger/50 bg-danger/10 px-1.5 py-0.5 text-[11px] font-medium text-danger"
        >
          ⚔ Blocked by {SUIT_LABEL[blockedBy]} Knight — tap to clear
        </button>
      ) : null}
      <div className="flex min-h-[2.5rem] flex-col items-center justify-center">
        {topCard ? (
          <>
            <span className="text-lg font-bold text-foreground">
              {topCard.value}
              {topCard.suit === "wild" ? "★" : SUIT_SYMBOL[topCard.suit]}
            </span>
            {cards.length > 1 ? (
              <span className="text-[11px] text-foreground-muted">
                {cards.length} deep
              </span>
            ) : null}
          </>
        ) : (
          <span className="text-sm text-foreground-muted">Empty</span>
        )}
      </div>
      <button
        type="button"
        onClick={() => placeOnStack(cell, composedCard)}
        className="rounded-md bg-accent px-2 py-1.5 text-xs font-semibold text-background"
      >
        Place {composedLabel}
      </button>
      <button
        type="button"
        onClick={() => resetStack(cell, composedCard)}
        className="text-[11px] text-foreground-muted hover:text-danger"
      >
        Reset pile
      </button>
      {knightSuit ? (
        <button
          type="button"
          onClick={() => blockStack(cell, knightSuit)}
          className="text-[11px] text-foreground-muted hover:text-accent"
        >
          Place {SUIT_LABEL[knightSuit]} Knight here
        </button>
      ) : null}
    </div>
  );
}
