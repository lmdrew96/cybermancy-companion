export default function WinLossLogger({
  onWin,
  onLoss,
}: {
  onWin: () => void;
  onLoss: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        onClick={onWin}
        className="rounded-lg bg-accent px-3 py-2.5 text-sm font-semibold text-background"
      >
        I won this game
      </button>
      <button
        type="button"
        onClick={onLoss}
        className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm font-semibold text-foreground-muted transition-colors hover:text-foreground"
      >
        Not this time
      </button>
    </div>
  );
}
