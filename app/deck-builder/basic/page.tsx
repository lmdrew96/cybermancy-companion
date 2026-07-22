import PageHeader from "@/components/ui/PageHeader";
import DeckBuildChecklist from "@/components/deck-builder/DeckBuildChecklist";
import { BASIC_DECK } from "@/content/modes/deck-configs";

export default function BasicDeckBuilderPage() {
  return (
    <>
      <PageHeader title="Deck Builder — Basic" />
      <div className="px-4">
        <DeckBuildChecklist
          instructions={BASIC_DECK.buildInstructions}
          resultLabel={`Result: ${BASIC_DECK.deckSize} cards`}
        />
      </div>
    </>
  );
}
