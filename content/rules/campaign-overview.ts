import type { RuleSection } from "@/lib/game/types";

export const campaignOverviewSection: RuleSection = {
  slug: "campaign-overview",
  title: "Campaign — Overview",
  summary: "The shape of the campaign, without spoiling any of it.",
  body: [
    {
      type: "paragraph",
      text: "Campaign mode tells a 6-chapter story, gradually introducing new rules and cards as you win. Each chapter starts as a Basic game plus everything you've unlocked so far.",
    },
    {
      type: "list",
      items: [
        "Win a chapter's game to complete it and unlock the next.",
        "Each of the first 5 chapters permanently adds one new card to your deck going forward.",
        "Chapter 6 is the finale — you'll need to win two games in a row to complete the campaign.",
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "Chapter narrative, mechanics, and deck-build instructions live on the Campaign screen and unlock as you reach them — that's deliberate, the same way the physical Campaign Guide is kept separate from the main rulebook to avoid spoilers.",
    },
  ],
};
