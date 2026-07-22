import type { RuleSection } from "@/lib/game/types";

export const playSection: RuleSection = {
  slug: "play",
  title: "Play",
  summary: "Draw a card, then place it as a royal, a program, or a reset.",
  body: [
    {
      type: "paragraph",
      text: "Play by drawing one card from the deck at a time. What you do with it depends on what it is.",
    },
    {
      type: "list",
      items: [
        "Royal (Paige, Queen, King) — one of your targets. Place it using the setup placement rule (nearest matching suit, then colour, then value).",
        "Program (value 2-10, any suit) — place it on any matrix stack with the same or lower top value, forming a stack.",
        "Reset (Ace, the Fool, or the Magician) — recycles a stack. See below.",
      ],
    },
    {
      type: "flavor",
      text: "We started calling them royals after the climate apocalypse. All that power and money spread across so few people. Of course we worshipped them, we needed to eat.",
    },
    {
      type: "flavor",
      text: "Well-known exploits, malware, multi-headed worms, trojan packages, storage doublers, and an entire flat of Amazing Prime™ energy drinks. Everything a hacker needs.",
    },
    {
      type: "paragraph",
      text: "When you reset a stack, pick up the whole stack and add it to the bottom of the deck. Then place the reset card where that stack was.",
    },
    {
      type: "table",
      headers: ["Reset", "Value", "Suit", "Targets"],
      rows: [
        ["Ace", "1", "Its own", "Any stack you choose (soft reset)."],
        [
          "The Fool / The Magician",
          "0 / 1",
          "Wild — every suit",
          "Must target the stack with the lowest value showing on top (hard reset). Ties: you choose.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "Empty matrix spaces count as value zero.",
    },
  ],
};
