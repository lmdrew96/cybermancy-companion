import type { Royal, RoyalRank, Suit } from "@/lib/game/types";
import MatrixGrid from "@/components/royal-tracker/MatrixGrid";
import MatrixZoneSection from "@/components/royal-tracker/MatrixZoneSection";

export default function MatrixBoard({
  composedCard,
  royals,
  royalRank,
  royalSuit,
}: {
  composedCard: { value: number; suit: Suit | "wild" };
  royals: Royal[];
  royalRank: RoyalRank;
  royalSuit: Suit;
}) {
  const zoneProps = { royals, composedCard, royalRank, royalSuit };

  return (
    <div>
      <p className="text-sm font-semibold text-foreground">The matrix</p>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Tap a pile to place your composed card. Corner piles border 2
        zones — pick whichever side the royal sits on.
      </p>
      <div className="mt-3 flex flex-col gap-3">
        <MatrixZoneSection zone="top" orientation="horizontal" {...zoneProps} />
        <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
          <div className="lg:w-56 lg:shrink-0">
            <MatrixZoneSection
              zone="left"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="flex-1">
            <MatrixGrid composedCard={composedCard} />
          </div>
          <div className="lg:w-56 lg:shrink-0">
            <MatrixZoneSection
              zone="right"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
        </div>
        <MatrixZoneSection
          zone="bottom"
          orientation="horizontal"
          {...zoneProps}
        />
      </div>
    </div>
  );
}
