import PageHeader from "@/components/ui/PageHeader";
import DeckBuildChecklist from "@/components/deck-builder/DeckBuildChecklist";
import { ADVANCED_DECK } from "@/content/modes/deck-configs";

export default function AdvancedDeckBuilderPage() {
  return (
    <>
      <PageHeader title="Deck Builder — Advanced" />
      <div className="px-4">
        <DeckBuildChecklist
          instructions={ADVANCED_DECK.buildInstructions}
          resultLabel={`Result: ${ADVANCED_DECK.deckSize} cards`}
        />
      </div>
    </>
  );
}
