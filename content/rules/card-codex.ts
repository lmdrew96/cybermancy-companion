import type { RuleSection } from "@/lib/game/types";

export const cardCodexSection: RuleSection = {
  slug: "card-codex",
  title: "Card Codex",
  summary: "What every card does — setup and play — across both tiers.",
  body: [
    {
      type: "paragraph",
      text: "Basic-tier cards appear in every mode. Advanced-tier cards only come into play in Advanced mode, Random Challenge, or once your Campaign chapter has unlocked them.",
    },
  ],
};
