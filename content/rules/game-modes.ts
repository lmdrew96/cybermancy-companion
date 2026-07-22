import type { RuleSection } from "@/lib/game/types";

export const gameModesSection: RuleSection = {
  slug: "game-modes",
  title: "Game Modes",
  summary: "Basic, Campaign, Advanced, and Random Challenge.",
  body: [
    {
      type: "paragraph",
      text: "Cybermancy can be played four ways. If you're new to MATR1X 0VERL0AD, start with Basic, then Campaign, then Advanced and Random Challenge.",
    },
    {
      type: "table",
      headers: ["Mode", "Deck", "Notes"],
      rows: [
        [
          "Basic",
          "54 cards",
          "Mirrors the original playing-card game. Remove the 2t-21t major arcana, keeping only the Fool [0t] and Magician [1t] as your wild resets.",
        ],
        [
          "Campaign",
          "Starts at 54, grows each chapter",
          "6 narrative chapters, each unlocked by winning the previous one. See the Campaign screen for your current chapter — deliberately kept separate here to avoid spoilers.",
        ],
        [
          "Advanced",
          "78 cards (full deck)",
          "Every major arcana card plus all 4 Knights, active from the start. See the Card Codex for what each one does.",
        ],
        [
          "Random Challenge",
          "54 cards + 1 random twist",
          "Set up as Basic, but first draw one card from a 5-card challenge deck and shuffle in whatever it calls for.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The Random Challenge deck is built from five major arcana cards, each pulled from a specific Campaign chapter:",
    },
    {
      type: "table",
      headers: ["Challenge card", "Shuffle into your deck"],
      rows: [
        ["Strength [11t]", "All 4 Knights"],
        ["Hanged Man [12t]", "Death [13t]"],
        ["Temperance [14t]", "Devil [15t]"],
        ["Tower [16t]", "The Star [17t], The Moon [18t], The Sun [19t]"],
        ["Judgement [20t]", "The World [21t]"],
      ],
    },
  ],
};
