import Card from "@/components/ui/Card";

export default function UnlockedCardList({
  unlockedCards,
}: {
  unlockedCards: string[];
}) {
  if (unlockedCards.length === 0) return null;

  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">
        Unlocked cards
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {unlockedCards.map((card, index) => (
          <span
            key={`${card}-${index}`}
            className="rounded-full border border-border bg-surface-raised px-2.5 py-1 text-xs text-foreground"
          >
            {card}
          </span>
        ))}
      </div>
    </Card>
  );
}
