"use client";

import { SUITS, SUIT_LABEL, SUIT_SYMBOL } from "@/lib/game/constants";
import type { Suit } from "@/lib/game/types";

export default function SuitButtonRow({
  value,
  onChange,
  includeWild = false,
}: {
  value: Suit | "wild";
  onChange: (value: Suit | "wild") => void;
  includeWild?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Suit">
        {SUITS.map((suit) => (
          <button
            key={suit}
            type="button"
            aria-pressed={value === suit}
            onClick={() => onChange(suit)}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-lg border py-2 transition-colors ${
              value === suit
                ? "border-accent bg-accent/15 text-accent"
                : "border-border bg-surface text-foreground-muted hover:text-foreground"
            }`}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              {SUIT_SYMBOL[suit]}
            </span>
            <span className="text-[11px] font-medium">
              {SUIT_LABEL[suit]}
            </span>
          </button>
        ))}
      </div>
      {includeWild ? (
        <button
          type="button"
          aria-pressed={value === "wild"}
          onClick={() => onChange("wild")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border py-1.5 text-sm font-medium transition-colors ${
            value === "wild"
              ? "border-accent bg-accent/15 text-accent"
              : "border-border bg-surface text-foreground-muted hover:text-foreground"
          }`}
        >
          <span aria-hidden="true">★</span> Wild
        </button>
      ) : null}
    </div>
  );
}
