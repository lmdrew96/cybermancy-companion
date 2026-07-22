"use client";

import { useState } from "react";
import { useTrackerStore } from "@/lib/store/useTrackerStore";

export default function ResumeBanner() {
  const [dismissed, setDismissed] = useState(false);
  const mode = useTrackerStore((state) => state.mode);

  if (!mode || dismissed) return null;

  return (
    <div className="mx-4 mb-3 flex items-center justify-between gap-3 rounded-lg border border-accent-alt/40 bg-accent-alt/10 px-3 py-2 text-sm text-accent-alt">
      <span>Resuming your game in progress.</span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-accent-alt/70 hover:text-accent-alt"
      >
        Dismiss
      </button>
    </div>
  );
}
