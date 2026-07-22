"use client";

import { useState, type ReactNode } from "react";
import { useTrackerStore } from "@/lib/store/useTrackerStore";
import {
  MATRIX_LINE_LABEL,
  RANK_LABEL,
  SUIT_LABEL,
} from "@/lib/game/constants";
import { MATRIX_LINES, type Royal } from "@/lib/game/types";
import Card from "@/components/ui/Card";

function royalLabel(royal: Royal): string {
  return `${RANK_LABEL[royal.rank]} of ${SUIT_LABEL[royal.suit]}`;
}

function ActionSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-border">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-foreground-muted"
      >
        {title}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open ? (
        <div className="flex flex-col gap-1.5 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export default function MajorArcanaPanel({ royals }: { royals: Royal[] }) {
  const setRoyalStatus = useTrackerStore((state) => state.setRoyalStatus);
  const swapRoyalPositions = useTrackerStore(
    (state) => state.swapRoyalPositions,
  );
  const resetMatrixLine = useTrackerStore((state) => state.resetMatrixLine);
  const [swapSelection, setSwapSelection] = useState<string[]>([]);

  const deadRoyals = royals.filter((royal) => royal.status === "dead");
  const aliveRoyals = royals.filter((royal) => royal.status === "alive");

  const toggleSwapSelection = (royalId: string) => {
    setSwapSelection((current) => {
      if (current.includes(royalId)) {
        return current.filter((id) => id !== royalId);
      }
      if (current.length >= 2) return current;
      return [...current, royalId];
    });
  };

  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">Major Arcana</p>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Discard-and-trigger effects from Advanced-tier majors.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <ActionSection title="Revive a royal — Death / Devil">
          {deadRoyals.length === 0 ? (
            <p className="text-sm text-foreground-muted">No dead royals.</p>
          ) : (
            deadRoyals.map((royal) => (
              <button
                key={royal.id}
                type="button"
                onClick={() => setRoyalStatus(royal.id, "alive")}
                className="rounded-lg border border-border bg-surface px-2 py-1.5 text-left text-sm text-foreground hover:border-accent/50"
              >
                Revive {royalLabel(royal)}
              </button>
            ))
          )}
        </ActionSection>

        <ActionSection title="Kill a royal — Temperance / Judgement">
          {aliveRoyals.length === 0 ? (
            <p className="text-sm text-foreground-muted">No living royals.</p>
          ) : (
            aliveRoyals.map((royal) => (
              <button
                key={royal.id}
                type="button"
                onClick={() => setRoyalStatus(royal.id, "dead")}
                className="rounded-lg border border-border bg-surface px-2 py-1.5 text-left text-sm text-foreground hover:border-danger/50"
              >
                Kill {royalLabel(royal)}
              </button>
            ))
          )}
        </ActionSection>

        <ActionSection title="Swap two royals — Tower">
          {aliveRoyals.length < 2 ? (
            <p className="text-sm text-foreground-muted">
              Need 2 living royals to swap.
            </p>
          ) : (
            <>
              {aliveRoyals.map((royal) => (
                <button
                  key={royal.id}
                  type="button"
                  aria-pressed={swapSelection.includes(royal.id)}
                  onClick={() => toggleSwapSelection(royal.id)}
                  className={`rounded-lg border px-2 py-1.5 text-left text-sm transition-colors ${
                    swapSelection.includes(royal.id)
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border bg-surface text-foreground hover:border-accent/50"
                  }`}
                >
                  {royalLabel(royal)}
                </button>
              ))}
              <button
                type="button"
                disabled={swapSelection.length !== 2}
                onClick={() => {
                  swapRoyalPositions(swapSelection[0], swapSelection[1]);
                  setSwapSelection([]);
                }}
                className="mt-1 rounded-lg bg-accent px-2 py-1.5 text-sm font-semibold text-background disabled:opacity-40"
              >
                Swap selected
              </button>
            </>
          )}
        </ActionSection>

        <ActionSection title="Reset a row or column — The World">
          {MATRIX_LINES.map((line) => (
            <button
              key={line}
              type="button"
              onClick={() => resetMatrixLine(line)}
              className="rounded-lg border border-border bg-surface px-2 py-1.5 text-left text-sm text-foreground hover:border-accent/50"
            >
              Reset {MATRIX_LINE_LABEL[line]}
            </button>
          ))}
        </ActionSection>
      </div>
    </Card>
  );
}
