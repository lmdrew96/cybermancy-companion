import { CHAPTERS } from "@/content/campaign/chapters";
import type { GameLogEntry } from "@/lib/game/types";
import Card from "@/components/ui/Card";

function describeEntry(entry: GameLogEntry): string {
  const chapter = entry.chapterId
    ? CHAPTERS.find((c) => c.id === entry.chapterId)
    : undefined;
  const where = chapter ? `Chapter ${chapter.id}` : "Campaign";
  return entry.outcome === "win"
    ? `${where} — won`
    : `${where} — not this time`;
}

export default function GameLogList({
  gameLog,
}: {
  gameLog: GameLogEntry[];
}) {
  if (gameLog.length === 0) return null;

  const recent = [...gameLog].reverse();

  return (
    <Card>
      <p className="text-sm font-semibold text-foreground">Game log</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {recent.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between text-sm"
          >
            <span
              className={
                entry.outcome === "win"
                  ? "text-accent"
                  : "text-foreground-muted"
              }
            >
              {describeEntry(entry)}
            </span>
            <span className="text-xs text-foreground-muted">
              {new Date(entry.timestamp).toLocaleDateString()}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
