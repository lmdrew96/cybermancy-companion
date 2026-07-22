"use client";

import Card from "@/components/ui/Card";
import { CHALLENGE_CARDS } from "@/content/modes/deck-configs";
import { useTrackerStore } from "@/lib/store/useTrackerStore";
import { useHydrated } from "@/lib/hooks/useHydrated";

export default function RandomChallengeDraw() {
  const hydrated = useHydrated(useTrackerStore);
  const drawnCard = useTrackerStore((state) => state.randomChallengeCard);
  const drawRandomChallenge = useTrackerStore(
    (state) => state.drawRandomChallenge,
  );

  if (!hydrated) {
    return (
      <Card>
        <div className="h-16" />
      </Card>
    );
  }

  const drawn = CHALLENGE_CARDS.find((entry) => entry.card === drawnCard);

  if (!drawn) {
    return (
      <Card>
        <p className="text-sm font-semibold text-foreground">
          Draw your challenge card
        </p>
        <p className="mt-0.5 text-sm text-foreground-muted">
          One tap, picks randomly from the 5 challenge cards below.
        </p>
        <button
          type="button"
          onClick={drawRandomChallenge}
          className="mt-3 w-full rounded-lg bg-accent px-3 py-2.5 text-sm font-semibold text-background"
        >
          Draw a challenge card
        </button>
      </Card>
    );
  }

  return (
    <Card className="border-accent/50">
      <p className="text-sm font-semibold text-accent-alt">You drew</p>
      <p className="font-display mt-1 text-2xl font-semibold tracking-wide text-foreground">
        {drawn.card}
      </p>
      <p className="mt-1 text-sm text-foreground-muted">
        Shuffle in: <span className="text-foreground">{drawn.adds}</span>
      </p>
      <button
        type="button"
        onClick={drawRandomChallenge}
        className="mt-3 text-sm text-foreground-muted underline-offset-4 hover:text-foreground hover:underline"
      >
        Draw again
      </button>
    </Card>
  );
}
