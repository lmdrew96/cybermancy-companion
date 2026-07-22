import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import DeckBuildChecklist from "@/components/deck-builder/DeckBuildChecklist";
import RandomChallengeDraw from "@/components/deck-builder/RandomChallengeDraw";
import {
  RANDOM_CHALLENGE_DECK,
  CHALLENGE_CARDS,
} from "@/content/modes/deck-configs";

export default function RandomChallengeDeckBuilderPage() {
  return (
    <>
      <PageHeader title="Deck Builder — Random Challenge" />
      <div className="flex flex-col gap-3 px-4">
        <RandomChallengeDraw />
        <DeckBuildChecklist
          instructions={RANDOM_CHALLENGE_DECK.buildInstructions}
          resultLabel={`Result: ${RANDOM_CHALLENGE_DECK.deckSize} cards, plus whatever your challenge card adds`}
        />
        <Card>
          <p className="text-sm font-semibold text-foreground">
            The 5 challenge cards
          </p>
          <p className="mt-0.5 text-sm text-foreground-muted">
            Draw one before setup and shuffle in what it calls for.
          </p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[360px] border-collapse text-sm">
              <thead>
                <tr className="bg-surface-raised">
                  <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
                    Draw
                  </th>
                  <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
                    Shuffle in
                  </th>
                </tr>
              </thead>
              <tbody>
                {CHALLENGE_CARDS.map((entry) => (
                  <tr
                    key={entry.card}
                    className="odd:bg-surface even:bg-surface-raised/40"
                  >
                    <td className="border-b border-border px-3 py-2 align-top font-medium text-foreground">
                      {entry.card}
                    </td>
                    <td className="border-b border-border px-3 py-2 align-top text-foreground-muted">
                      {entry.adds}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
