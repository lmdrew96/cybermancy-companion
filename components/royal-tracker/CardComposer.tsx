"use client";

import CardKeypad from "@/components/royal-tracker/CardKeypad";
import { SUIT_SYMBOL } from "@/lib/game/constants";
import type { Suit } from "@/lib/game/types";
import Card from "@/components/ui/Card";

export default function CardComposer({
  value,
  suit,
  onChangeValue,
  onChangeSuit,
}: {
  value: number;
  suit: Suit | "wild";
  onChangeValue: (value: number) => void;
  onChangeSuit: (suit: Suit | "wild") => void;
}) {
  return (
    <Card>
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-foreground">
          Drew a card?
        </p>
        <p className="text-sm text-foreground-muted">
          Selected:{" "}
          <span className="font-semibold text-accent">
            {value}
            {suit === "wild" ? "★" : SUIT_SYMBOL[suit]}
          </span>
        </p>
      </div>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Tap it below, then tap a pile in the matrix or a royal to place it.
      </p>
      <div className="mt-3">
        <CardKeypad
          value={value}
          suit={suit}
          onChangeValue={onChangeValue}
          onChangeSuit={onChangeSuit}
          includeWild
        />
      </div>
    </Card>
  );
}
