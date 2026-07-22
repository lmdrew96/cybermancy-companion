import type { Royal, RoyalRank, Suit } from "@/lib/game/types";
import { MATRIX_CELLS } from "@/lib/game/types";
import MatrixCellCard from "@/components/royal-tracker/MatrixCellCard";
import MatrixZoneSection from "@/components/royal-tracker/MatrixZoneSection";

export default function MatrixBoard({
  composedCard,
  royals,
  royalRank,
  royalSuit,
  knightSuit,
}: {
  composedCard: { value: number; suit: Suit | "wild" };
  royals: Royal[];
  royalRank: RoyalRank;
  royalSuit: Suit;
  knightSuit?: Suit;
}) {
  const zoneProps = { royals, composedCard, royalRank, royalSuit };

  return (
    <div>
      <p className="text-sm font-semibold text-foreground">The matrix</p>
      <p className="mt-0.5 text-sm text-foreground-muted">
        Tap a pile to place your composed card. Corner piles border 2
        zones — pick whichever side the royal sits on.
      </p>
      <div className="mt-3 overflow-x-auto">
        <div
          className="grid min-w-[640px] grid-cols-5 gap-2"
          style={{
            gridTemplateAreas: `
              ".         TL-top    TM-top    TR-top    ."
              "TL-left   TL        TM        TR        TR-right"
              "ML-left   ML        center    MR        MR-right"
              "BL-left   BL        BM        BR        BR-right"
              ".         BL-bottom BM-bottom BR-bottom ."
            `,
          }}
        >
          {MATRIX_CELLS.map((cell) => (
            <div key={cell} className="h-full" style={{ gridArea: cell }}>
              <MatrixCellCard
                cell={cell}
                composedCard={composedCard}
                knightSuit={knightSuit}
              />
            </div>
          ))}
          <div
            aria-hidden="true"
            style={{ gridArea: "center" }}
            className="flex items-center justify-center rounded-lg border border-dashed border-border/50 text-sm text-foreground-muted/40"
          >
            —
          </div>
          <div className="h-full" style={{ gridArea: "TL-top" }}>
            <MatrixZoneSection
              zone="TL-top"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "TM-top" }}>
            <MatrixZoneSection
              zone="TM-top"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "TR-top" }}>
            <MatrixZoneSection
              zone="TR-top"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "TL-left" }}>
            <MatrixZoneSection
              zone="TL-left"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "TR-right" }}>
            <MatrixZoneSection
              zone="TR-right"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "ML-left" }}>
            <MatrixZoneSection
              zone="ML-left"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "MR-right" }}>
            <MatrixZoneSection
              zone="MR-right"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "BL-left" }}>
            <MatrixZoneSection
              zone="BL-left"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "BR-right" }}>
            <MatrixZoneSection
              zone="BR-right"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "BL-bottom" }}>
            <MatrixZoneSection
              zone="BL-bottom"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "BM-bottom" }}>
            <MatrixZoneSection
              zone="BM-bottom"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
          <div className="h-full" style={{ gridArea: "BR-bottom" }}>
            <MatrixZoneSection
              zone="BR-bottom"
              orientation="vertical"
              {...zoneProps}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
