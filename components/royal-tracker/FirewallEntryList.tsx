"use client";

import { useTrackerStore } from "@/lib/store/useTrackerStore";
import { SUIT_SYMBOL } from "@/lib/game/constants";
import type { FirewallEntry } from "@/lib/game/types";

export default function FirewallEntryList({
  royalId,
  entries,
}: {
  royalId: string;
  entries: FirewallEntry[];
}) {
  const removeFirewall = useTrackerStore((state) => state.removeFirewall);

  if (entries.length === 0) {
    return <p className="text-sm text-foreground-muted">No firewall yet.</p>;
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="flex items-center gap-1.5 rounded-full border border-border bg-surface-raised px-2.5 py-1 text-sm text-foreground"
        >
          <span>
            {entry.value}
            {entry.suit === "wild" ? "★" : SUIT_SYMBOL[entry.suit]}
          </span>
          <button
            type="button"
            onClick={() => removeFirewall(royalId, entry.id)}
            aria-label={`Remove ${entry.value} firewall`}
            className="leading-none text-foreground-muted hover:text-danger"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
