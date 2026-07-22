"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import CardComposer from "@/components/royal-tracker/CardComposer";
import RoyalComposer from "@/components/royal-tracker/RoyalComposer";
import KnightComposer from "@/components/royal-tracker/KnightComposer";
import MajorArcanaPanel from "@/components/royal-tracker/MajorArcanaPanel";
import MatrixBoard from "@/components/royal-tracker/MatrixBoard";
import ResumeBanner from "@/components/royal-tracker/ResumeBanner";
import { useTrackerStore } from "@/lib/store/useTrackerStore";
import { useHydrated } from "@/lib/hooks/useHydrated";
import type { GameMode, RoyalRank, Suit } from "@/lib/game/types";

const MODE_OPTIONS: { id: GameMode; label: string; description: string }[] = [
  { id: "basic", label: "Basic", description: "The original 54-card game." },
  {
    id: "campaign",
    label: "Campaign",
    description: "This session's chapter game.",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "The full 78-card deck.",
  },
  {
    id: "randomChallenge",
    label: "Random Challenge",
    description: "Basic plus one random twist.",
  },
];

export default function TrackerPage() {
  const hydrated = useHydrated(useTrackerStore);
  const mode = useTrackerStore((state) => state.mode);
  const royals = useTrackerStore((state) => state.royals);
  const randomChallengeCard = useTrackerStore(
    (state) => state.randomChallengeCard,
  );
  const startNewGame = useTrackerStore((state) => state.startNewGame);
  const resetTracker = useTrackerStore((state) => state.resetTracker);
  const [confirmingNewGame, setConfirmingNewGame] = useState(false);
  const [composedValue, setComposedValue] = useState(2);
  const [composedSuit, setComposedSuit] = useState<Suit | "wild">("wands");
  const [royalRank, setRoyalRank] = useState<RoyalRank>("page");
  const [royalSuit, setRoyalSuit] = useState<Suit>("wands");
  const [knightSuit, setKnightSuit] = useState<Suit>("wands");

  if (!hydrated) {
    return (
      <>
        <PageHeader
          title="Royal Tracker"
          description="Track health and firewall for your royals during a live game."
        />
        <div className="px-4">
          <Card>
            <div className="h-24" />
          </Card>
        </div>
      </>
    );
  }

  if (!mode) {
    return (
      <>
        <PageHeader
          title="Royal Tracker"
          description="Pick a mode to start tracking a live game."
        />
        <div className="flex flex-col gap-3 px-4">
          {MODE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => startNewGame(option.id)}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-left transition-colors hover:border-accent"
            >
              <p className="text-base font-medium text-foreground">
                {option.label}
              </p>
              <p className="mt-0.5 text-sm text-foreground-muted">
                {option.description}
              </p>
            </button>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Royal Tracker"
        description="Compose a card or a royal, then tap where it goes."
      />
      <ResumeBanner />
      {mode === "randomChallenge" && randomChallengeCard ? (
        <p className="mx-4 mb-3 text-sm text-foreground-muted">
          Challenge drawn:{" "}
          <span className="font-medium text-accent-alt">
            {randomChallengeCard}
          </span>
        </p>
      ) : null}
      <div className="flex flex-col gap-4 px-4 pb-6 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-3 lg:sticky lg:top-4 lg:w-[340px] lg:shrink-0">
          <CardComposer
            value={composedValue}
            suit={composedSuit}
            onChangeValue={setComposedValue}
            onChangeSuit={setComposedSuit}
          />
          <RoyalComposer
            rank={royalRank}
            suit={royalSuit}
            onChangeRank={setRoyalRank}
            onChangeSuit={setRoyalSuit}
          />
          {mode === "advanced" ? (
            <>
              <KnightComposer suit={knightSuit} onChangeSuit={setKnightSuit} />
              <MajorArcanaPanel royals={royals} />
            </>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-4">
          <MatrixBoard
            composedCard={{ value: composedValue, suit: composedSuit }}
            royals={royals}
            royalRank={royalRank}
            royalSuit={royalSuit}
            knightSuit={mode === "advanced" ? knightSuit : undefined}
          />
          <button
            type="button"
            onClick={() => setConfirmingNewGame(true)}
            className="self-start text-sm text-foreground-muted underline-offset-4 hover:text-danger hover:underline"
          >
            Start a new game
          </button>
        </div>
      </div>
      <ConfirmDialog
        open={confirmingNewGame}
        title="Start a new game?"
        description="This clears the current tracker session — every royal and firewall entry you've logged."
        confirmLabel="Start new game"
        onConfirm={() => {
          resetTracker();
          setConfirmingNewGame(false);
        }}
        onCancel={() => setConfirmingNewGame(false)}
      />
    </>
  );
}
