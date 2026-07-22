"use client";

import SuitButtonRow from "@/components/ui/SuitButtonRow";
import type { Suit } from "@/lib/game/types";
import Card from "@/components/ui/Card";

export default function KnightComposer({
  suit,
  onChangeSuit,
}: {
  suit: Suit;
  onChangeSuit: (suit: Suit) => void;
}) {
  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">Drew a Knight?</p>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Compose its suit, then tap a stack in the matrix to block it.
      </p>
      <div className="mt-3">
        <SuitButtonRow
          value={suit}
          onChange={(value) => onChangeSuit(value as Suit)}
        />
      </div>
    </Card>
  );
}
