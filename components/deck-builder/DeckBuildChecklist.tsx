"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";

export default function DeckBuildChecklist({
  instructions,
  resultLabel,
}: {
  instructions: string[];
  resultLabel: string;
}) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    instructions.map(() => false),
  );

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((value, i) => (i === index ? !value : value)));
  };

  const doneCount = checked.filter(Boolean).length;

  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">Deck build</p>
        <p className="text-sm text-foreground-muted">
          {doneCount} of {instructions.length}
        </p>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {instructions.map((step, index) => (
          <li key={index}>
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-pressed={checked[index]}
              className="flex w-full items-start gap-2.5 rounded-lg border border-border bg-surface px-3 py-2.5 text-left transition-colors hover:border-accent/50"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                  checked[index]
                    ? "border-accent bg-accent text-background"
                    : "border-border text-transparent"
                }`}
              >
                ✓
              </span>
              <span
                className={`text-sm ${
                  checked[index]
                    ? "text-foreground-muted line-through"
                    : "text-foreground"
                }`}
              >
                {step}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-medium text-accent">{resultLabel}</p>
    </Card>
  );
}
