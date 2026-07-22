import { MATRIX_CELLS } from "@/lib/game/types";
import type { Suit } from "@/lib/game/types";
import MatrixCellCard from "@/components/royal-tracker/MatrixCellCard";

export default function MatrixGrid({
  composedCard,
}: {
  composedCard: { value: number; suit: Suit | "wild" };
}) {
  return (
    <div
      className="grid grid-cols-3 gap-2"
      style={{
        gridTemplateAreas: `"TL TM TR" "ML X MR" "BL BM BR"`,
      }}
    >
      {MATRIX_CELLS.map((cell) => (
        <div key={cell} style={{ gridArea: cell }}>
          <MatrixCellCard cell={cell} composedCard={composedCard} />
        </div>
      ))}
      <div
        aria-hidden="true"
        style={{ gridArea: "X" }}
        className="flex items-center justify-center rounded-lg border border-dashed border-border/50 text-sm text-foreground-muted/40"
      >
        —
      </div>
    </div>
  );
}
