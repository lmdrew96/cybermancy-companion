"use client";

import { useState } from "react";
import CardKeypad from "@/components/royal-tracker/CardKeypad";
import { SUIT_SYMBOL } from "@/lib/game/constants";
import { checkOverload } from "@/lib/game/rules-engine";
import type { Royal, Suit } from "@/lib/game/types";

type CardSlot = "card1" | "card2";

export default function OverloadCalculator({ royal }: { royal: Royal }) {
  const [open, setOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState<CardSlot>("card1");
  const [card1, setCard1] = useState<{ value: number; suit: Suit | "wild" }>({
    value: 5,
    suit: "wands",
  });
  const [card2, setCard2] = useState<{ value: number; suit: Suit | "wild" }>({
    value: 5,
    suit: "wands",
  });

  const result = checkOverload({ royal, card1, card2 });
  const active = activeSlot === "card1" ? card1 : card2;
  const setActive = activeSlot === "card1" ? setCard1 : setCard2;

  const cardLabel = (card: { value: number; suit: Suit | "wild" }) =>
    `${card.value}${card.suit === "wild" ? "★" : SUIT_SYMBOL[card.suit]}`;

  return (
    <div className="rounded-lg border border-border">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-foreground-muted"
      >
        Check an overload
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open ? (
        <div className="flex flex-col gap-3 border-t border-border px-3 py-3">
          <div
            className="grid grid-cols-2 gap-1.5"
            role="tablist"
            aria-label="Which card to compose"
          >
            {(["card1", "card2"] as const).map((slot) => (
              <button
                key={slot}
                type="button"
                role="tab"
                aria-selected={activeSlot === slot}
                onClick={() => setActiveSlot(slot)}
                className={`rounded-lg border py-2 text-sm font-medium transition-colors ${
                  activeSlot === slot
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border bg-surface text-foreground-muted"
                }`}
              >
                {slot === "card1" ? "Card 1" : "Card 2"}: {cardLabel(slot === "card1" ? card1 : card2)}
              </button>
            ))}
          </div>

          <CardKeypad
            value={active.value}
            suit={active.suit}
            onChangeValue={(value) => setActive({ ...active, value })}
            onChangeSuit={(suit) => setActive({ ...active, suit })}
            includeWild
          />

          <div
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              result.kills
                ? "bg-accent/15 text-accent"
                : "bg-surface-raised text-foreground-muted"
            }`}
          >
            Overload: {result.sum} vs {result.totalHealth} health.{" "}
            {result.kills
              ? "Kills the royal."
              : result.matchRequirementMet
                ? "Not enough — survives."
                : "Wrong suit/colour — no effect."}
          </div>
        </div>
      ) : null}
    </div>
  );
}
