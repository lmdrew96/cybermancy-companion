import Card from "@/components/ui/Card";

export default function WinStreakCounter({
  winStreak,
  required,
}: {
  winStreak: number;
  required: number;
}) {
  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">Finale streak</p>
      <p className="mt-1 text-sm text-foreground-muted">
        Win {required} games in a row to complete the campaign. A loss
        resets the streak — chapter progress is unaffected.
      </p>
      <div className="mt-2 flex gap-1.5">
        {Array.from({ length: required }).map((_, index) => (
          <div
            key={index}
            className={`h-2 flex-1 rounded-full ${
              index < winStreak ? "bg-accent" : "bg-surface-raised"
            }`}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-foreground-muted">
        {winStreak} of {required}
      </p>
    </Card>
  );
}
