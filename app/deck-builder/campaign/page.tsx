"use client";

import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import DeckBuildChecklist from "@/components/deck-builder/DeckBuildChecklist";
import { BASIC_DECK } from "@/content/modes/deck-configs";
import { CHAPTERS, getChapter } from "@/content/campaign/chapters";
import { useCampaignStore } from "@/lib/store/useCampaignStore";
import { useHydrated } from "@/lib/hooks/useHydrated";

export default function CampaignDeckBuilderPage() {
  const hydrated = useHydrated(useCampaignStore);
  const currentChapter = useCampaignStore((state) => state.currentChapter);

  if (!hydrated) {
    return (
      <>
        <PageHeader title="Deck Builder — Campaign" />
        <div className="px-4">
          <Card>
            <div className="h-24" />
          </Card>
        </div>
      </>
    );
  }

  const chapter = getChapter(currentChapter);
  const instructions = [
    ...BASIC_DECK.buildInstructions,
    ...CHAPTERS.filter((c) => c.id <= currentChapter).flatMap(
      (c) => c.deckAddInstructions,
    ),
  ];

  return (
    <>
      <PageHeader
        title="Deck Builder — Campaign"
        description={
          chapter
            ? `Chapter ${chapter.id}: ${chapter.title}`
            : undefined
        }
      />
      <div className="px-4">
        <DeckBuildChecklist
          key={`chapter-${currentChapter}`}
          instructions={instructions}
          resultLabel={`Result: ${chapter?.resultingDeckSize ?? BASIC_DECK.deckSize} cards`}
        />
      </div>
    </>
  );
}
