import type { ChapterId } from "@/lib/game/types";

export default function ChapterProgress({
  currentChapter,
  completedCampaign,
}: {
  currentChapter: ChapterId;
  completedCampaign: boolean;
}) {
  return (
    <div
      className="flex gap-1.5"
      role="img"
      aria-label={
        completedCampaign
          ? "Campaign complete"
          : `Chapter ${currentChapter} of 6`
      }
    >
      {[1, 2, 3, 4, 5, 6].map((n) => {
        const done = completedCampaign || n < currentChapter;
        const active = !completedCampaign && n === currentChapter;
        return (
          <div
            key={n}
            className={`h-2 flex-1 rounded-full ${
              done
                ? "bg-accent"
                : active
                  ? "bg-accent/50"
                  : "bg-surface-raised"
            }`}
          />
        );
      })}
    </div>
  );
}
