"use client";

import { useState } from "react";
import { CHAPTERS } from "@/content/campaign/chapters";
import type { ChapterId } from "@/lib/game/types";
import Card from "@/components/ui/Card";

export default function NarrativePanel({
  currentChapter,
}: {
  currentChapter: ChapterId;
}) {
  const [showHistory, setShowHistory] = useState(false);
  const current = CHAPTERS.find((chapter) => chapter.id === currentChapter);
  const past = CHAPTERS.filter((chapter) => chapter.id < currentChapter);

  if (!current) return null;

  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-alt">
        Chapter {current.id} of 6
      </p>
      <h2 className="font-display mt-0.5 text-xl font-semibold tracking-wide text-foreground">
        {current.title}
      </h2>
      <p className="mt-2 text-sm italic text-foreground-muted">
        &ldquo;{current.narrativeText}&rdquo;
      </p>
      <p className="mt-2 text-sm text-foreground">{current.ruleSummary}</p>

      {past.length > 0 ? (
        <div className="mt-3 border-t border-border pt-3">
          <button
            type="button"
            onClick={() => setShowHistory((value) => !value)}
            aria-expanded={showHistory}
            className="text-sm text-foreground-muted hover:text-foreground"
          >
            {showHistory ? "Hide" : "Show"} the story so far ({past.length})
          </button>
          {showHistory ? (
            <div className="mt-2 flex flex-col gap-3">
              {past.map((chapter) => (
                <div key={chapter.id}>
                  <p className="text-sm font-semibold text-foreground">
                    Chapter {chapter.id}: {chapter.title}
                  </p>
                  <p className="mt-1 text-sm italic text-foreground-muted">
                    &ldquo;{chapter.narrativeText}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
