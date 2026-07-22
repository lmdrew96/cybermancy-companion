"use client";

import { useTrackerStore } from "@/lib/store/useTrackerStore";
import { RANK_LABEL, SUIT_LABEL, SUIT_SYMBOL } from "@/lib/game/constants";
import type { Royal, Suit } from "@/lib/game/types";
import HealthBadge from "@/components/royal-tracker/HealthBadge";
import DeadAliveToggle from "@/components/royal-tracker/DeadAliveToggle";
import FirewallEntryList from "@/components/royal-tracker/FirewallEntryList";
import OverloadCalculator from "@/components/royal-tracker/OverloadCalculator";
import Card from "@/components/ui/Card";

export default function RoyalCard({
  royal,
  composedCard,
}: {
  royal: Royal;
  composedCard: { value: number; suit: Suit | "wild" };
}) {
  const removeRoyal = useTrackerStore((state) => state.removeRoyal);
  const addFirewall = useTrackerStore((state) => state.addFirewall);
  const dead = royal.status === "dead";

  return (
    <Card className={dead ? "opacity-60" : undefined}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold tracking-wide text-foreground">
            {SUIT_SYMBOL[royal.suit]} {RANK_LABEL[royal.rank]} of{" "}
            {SUIT_LABEL[royal.suit]}
          </p>
          <div className="mt-1">
            <HealthBadge royal={royal} />
          </div>
        </div>
        <DeadAliveToggle royalId={royal.id} status={royal.status} />
      </div>

      {dead ? null : (
        <button
          type="button"
          onClick={() => addFirewall(royal.id, composedCard)}
          className="mt-3 w-full rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-background"
        >
          File {composedCard.value}
          {composedCard.suit === "wild" ? "★" : SUIT_SYMBOL[composedCard.suit]}{" "}
          as Firewall
        </button>
      )}

      <div className="mt-3 flex flex-col gap-2">
        <FirewallEntryList royalId={royal.id} entries={royal.firewall} />
      </div>

      <div className="mt-3">
        <OverloadCalculator royal={royal} />
      </div>

      <button
        type="button"
        onClick={() => removeRoyal(royal.id)}
        className="mt-3 text-xs text-foreground-muted hover:text-danger"
      >
        Remove this royal
      </button>
    </Card>
  );
}
