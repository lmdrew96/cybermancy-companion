import { computeTotalHealth, isMaxFirewall } from "@/lib/game/rules-engine";
import type { Royal } from "@/lib/game/types";

export default function HealthBadge({ royal }: { royal: Royal }) {
  const total = computeTotalHealth(royal);
  const maxed = isMaxFirewall(royal);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`font-mono text-2xl font-bold ${maxed ? "text-danger" : "text-foreground"}`}
      >
        {total}
      </span>
      <span className="text-sm text-foreground-muted">health</span>
      {maxed ? (
        <span className="flex items-center gap-1 rounded-full border border-danger/50 bg-danger/10 px-2 py-0.5 text-xs font-medium text-danger">
          <span aria-hidden="true">⚠</span> 20+ — Max Firewall
        </span>
      ) : null}
    </div>
  );
}
