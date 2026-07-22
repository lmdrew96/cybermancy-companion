"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ChapterProgress from "@/components/campaign/ChapterProgress";
import NarrativePanel from "@/components/campaign/NarrativePanel";
import UnlockedCardList from "@/components/campaign/UnlockedCardList";
import WinStreakCounter from "@/components/campaign/WinStreakCounter";
import WinLossLogger from "@/components/campaign/WinLossLogger";
import GameLogList from "@/components/campaign/GameLogList";
import { getChapter } from "@/content/campaign/chapters";
import { useCampaignStore } from "@/lib/store/useCampaignStore";
import { useHydrated } from "@/lib/hooks/useHydrated";

export default function CampaignPage() {
  const hydrated = useHydrated(useCampaignStore);
  const currentChapter = useCampaignStore((state) => state.currentChapter);
  const unlockedCards = useCampaignStore((state) => state.unlockedCards);
  const winStreak = useCampaignStore((state) => state.winStreak);
  const gameLog = useCampaignStore((state) => state.gameLog);
  const completedCampaign = useCampaignStore((state) => state.completedCampaign);
  const recordWin = useCampaignStore((state) => state.recordWin);
  const recordLoss = useCampaignStore((state) => state.recordLoss);
  const advanceChapter = useCampaignStore((state) => state.advanceChapter);
  const completeCampaign = useCampaignStore((state) => state.completeCampaign);
  const resetCampaign = useCampaignStore((state) => state.resetCampaign);
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!hydrated) {
    return (
      <>
        <PageHeader
          title="Campaign"
          description="Track your progress through the 6-chapter Cybermancy campaign."
        />
        <div className="px-4">
          <Card>
            <div className="h-24" />
          </Card>
        </div>
      </>
    );
  }

  if (completedCampaign) {
    return (
      <>
        <PageHeader title="Campaign Complete" />
        <div className="flex flex-col gap-3 px-4 pb-6">
          <Card>
            <p className="text-lg font-semibold text-accent">You did it.</p>
            <p className="mt-1 text-sm italic text-foreground-muted">
              &ldquo;Congrats, you have done the impossible and can retire to
              a life of revolutionary justice.&rdquo;
            </p>
          </Card>
          <UnlockedCardList unlockedCards={unlockedCards} />
          <GameLogList gameLog={gameLog} />
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="self-start text-sm text-foreground-muted underline-offset-4 hover:text-danger hover:underline"
          >
            Reset campaign
          </button>
        </div>
        <ConfirmDialog
          open={confirmingReset}
          title="Reset campaign progress?"
          description="This clears your chapter, unlocked cards, and game log — you'd start the campaign over from Chapter 1."
          confirmLabel="Reset campaign"
          onConfirm={() => {
            resetCampaign();
            setConfirmingReset(false);
          }}
          onCancel={() => setConfirmingReset(false)}
        />
      </>
    );
  }

  const chapter = getChapter(currentChapter);

  const handleWin = () => {
    recordWin("campaign", currentChapter);
    if (chapter?.requiresWinStreak) {
      if (winStreak + 1 >= chapter.requiresWinStreak) {
        completeCampaign();
      }
    } else if (chapter?.unlockCardName) {
      advanceChapter(chapter.unlockCardName);
    }
  };

  const handleLoss = () => {
    recordLoss("campaign", currentChapter);
  };

  return (
    <>
      <PageHeader
        title="Campaign"
        description="Track your progress through the 6-chapter Cybermancy campaign."
      />
      <div className="flex flex-col gap-3 px-4 pb-6">
        <ChapterProgress
          currentChapter={currentChapter}
          completedCampaign={completedCampaign}
        />
        <NarrativePanel currentChapter={currentChapter} />
        <UnlockedCardList unlockedCards={unlockedCards} />
        {chapter?.requiresWinStreak ? (
          <WinStreakCounter
            winStreak={winStreak}
            required={chapter.requiresWinStreak}
          />
        ) : null}
        <WinLossLogger onWin={handleWin} onLoss={handleLoss} />
        <GameLogList gameLog={gameLog} />
        <button
          type="button"
          onClick={() => setConfirmingReset(true)}
          className="self-start text-sm text-foreground-muted underline-offset-4 hover:text-danger hover:underline"
        >
          Reset campaign
        </button>
      </div>
      <ConfirmDialog
        open={confirmingReset}
        title="Reset campaign progress?"
        description="This clears your chapter, unlocked cards, and game log — you'd start the campaign over from Chapter 1."
        confirmLabel="Reset campaign"
        onConfirm={() => {
          resetCampaign();
          setConfirmingReset(false);
        }}
        onCancel={() => setConfirmingReset(false)}
      />
    </>
  );
}
