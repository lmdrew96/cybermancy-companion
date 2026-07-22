import type { RuleSection } from "@/lib/game/types";

export const killingRoyalsSection: RuleSection = {
  slug: "killing-royals",
  title: "Killing Royals",
  summary: "Fire an overload at a royal and check it against their health.",
  body: [
    {
      type: "paragraph",
      text: "When you place a card in the matrix directly opposite a royal — two cards in a row between your stack and the royal — those two cards become an overload aimed at that royal. The sum of their values is the overload's power.",
    },
    {
      type: "paragraph",
      text: "If the overload's power is equal to or greater than the royal's total health, the royal dies. If it's less, nothing happens — the royal survives at full health.",
    },
    {
      type: "callout",
      tone: "info",
      text: "Resetting a stack also triggers an overload against whatever royal is opposite it.",
    },
    {
      type: "table",
      headers: ["Rank", "Health", "Overload requirement"],
      rows: [
        ["Paige", "11", "Any suit — both overload cards can be anything."],
        [
          "Queen",
          "12",
          "Both overload cards must match the queen's colour (red/black).",
        ],
        [
          "King",
          "13",
          "Both overload cards must match the king's exact suit.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "In Advanced-tier decks, the 2-10 of trumps (major arcana) are wild-suited — they count as matching any suit or colour requirement.",
    },
    {
      type: "paragraph",
      text: "When a royal dies, flip its card and any Firewall attached to it face down.",
    },
    {
      type: "flavor",
      text: "The lowest of the royals. Glorified middle-managers. It doesn't take much to hack these fools. Some of them still have their passwords set to \"secret\".",
    },
    {
      type: "flavor",
      text: "True royals, these billionaires will take a little creativity to put in the ground.",
    },
    {
      type: "flavor",
      text: "The richest of the rich. Your programs will need to be perfect to crack their cyberware and liquidate their significant assets.",
    },
  ],
};
