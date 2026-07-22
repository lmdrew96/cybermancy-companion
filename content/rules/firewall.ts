import type { RuleSection } from "@/lib/game/types";

export const firewallSection: RuleSection = {
  slug: "firewall",
  title: "Firewall",
  summary: "What happens when you draw a card you can't legally place.",
  body: [
    {
      type: "paragraph",
      text: "If the card in your hand has a lower value than every stack showing in the matrix, you can't place it as a program. Instead it becomes Firewall — attached to a royal, and it never returns to the deck or matrix.",
    },
    {
      type: "callout",
      tone: "info",
      text: "This app calls the mechanic Firewall. The physical rulebook and cards call it ICE — Intrusion Countermeasure Electronics — same thing, so the two line up 1:1 if you're cross-referencing your cards.",
    },
    {
      type: "paragraph",
      text: "Firewall goes on the royal it's most similar to, using the same closeness rule as royal placement: nearest matching suit and value first, then colour, then just the highest value. Offset the card so both values stay visible — you'll need to add them up.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Firewall adds its full value to that royal's health. A royal with a lot of Firewall gets a lot harder to kill — and risks Max Firewall if its total climbs past 20.",
    },
    {
      type: "table",
      headers: ["Situation", "Result"],
      rows: [
        [
          "Can't place a 3♠. K♠ and Q♠ are alive, no Firewall yet.",
          "3♠ goes on Q♠ (12 health) rather than K♠ (13) — it's the closer value. The queen's health becomes 15.",
        ],
        [
          "Tie between two equally-close royals.",
          "You choose which one gets the Firewall.",
        ],
        [
          "No royals are out yet when you draw an unplayable card.",
          "It becomes preventative Firewall, placed near the highest-value, closest-suit card in the matrix. Whichever royal later lands on that spot inherits it automatically.",
        ],
      ],
    },
  ],
};
