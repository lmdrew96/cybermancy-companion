"use client";

import { CARD_KEYPAD_RANKS } from "@/lib/game/constants";
import SuitButtonRow from "@/components/ui/SuitButtonRow";
import type { Suit } from "@/lib/game/types";

const ROWS = [
  CARD_KEYPAD_RANKS.slice(0, 3),
  CARD_KEYPAD_RANKS.slice(3, 6),
  CARD_KEYPAD_RANKS.slice(6, 9),
];
// "10" and "0" share the bottom row, like * and 0 on a phone dialer.
const BOTTOM_ROW = CARD_KEYPAD_RANKS.slice(9, 11);

export default function CardKeypad({
  value,
  suit,
  onChangeValue,
  onChangeSuit,
  includeWild = false,
}: {
  value: number;
  suit: Suit | "wild";
  onChangeValue: (value: number) => void;
  onChangeSuit: (suit: Suit | "wild") => void;
  includeWild?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div
        className="flex flex-col gap-1.5"
        role="group"
        aria-label="Card value"
      >
        {ROWS.map((row) => (
          <div key={row[0].label} className="grid grid-cols-3 gap-1.5">
            {row.map((rank) => (
              <button
                key={rank.label}
                type="button"
                aria-pressed={value === rank.value}
                onClick={() => onChangeValue(rank.value)}
                className={`rounded-lg border py-3 text-base font-semibold transition-colors ${
                  value === rank.value
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border bg-surface text-foreground hover:border-accent/50"
                }`}
              >
                {rank.label}
              </button>
            ))}
          </div>
        ))}
        <div className="grid grid-cols-3 gap-1.5">
          {BOTTOM_ROW.map((rank) => (
            <button
              key={rank.label}
              type="button"
              aria-pressed={value === rank.value}
              onClick={() => onChangeValue(rank.value)}
              className={`rounded-lg border py-3 text-base font-semibold transition-colors ${
                value === rank.value
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border bg-surface text-foreground hover:border-accent/50"
              }`}
            >
              {rank.label}
            </button>
          ))}
          <div aria-hidden="true" />
        </div>
      </div>
      <SuitButtonRow
        value={suit}
        onChange={onChangeSuit}
        includeWild={includeWild}
      />
    </div>
  );
}
