import type { RuleSection } from "@/lib/game/types";

export const setupSection: RuleSection = {
  slug: "setup",
  title: "Setup",
  summary: "Lay out the matrix and place any royals you draw along the way.",
  body: [
    {
      type: "paragraph",
      text: "Cybermancy renames the tarot suits: swords (♠), cups (♥), coins (♦), wands (♣), and trumps (t) for the major arcana. Start with your shuffled deck — which deck you use depends on your mode, see Game Modes.",
    },
    {
      type: "paragraph",
      text: "With the deck face-down, draw cards one by one and lay them face up in a 3×3 grid, skipping the center position. This is the matrix — a representation of the internet.",
    },
    {
      type: "callout",
      tone: "info",
      text: "If you draw a royal (Paige, Queen, or King) while laying out the grid, set it face down in a separate pile and keep drawing until the grid is full with no royals.",
    },
    {
      type: "paragraph",
      text: "Once the grid is complete, place any set-aside royals outside the matrix, adjacent to the card they're most similar to:",
    },
    {
      type: "list",
      items: [
        "Same suit as the royal, highest value — place there first.",
        "No card of that suit? Same colour, highest value.",
        "No card of that colour either? The single highest-value card in the matrix, regardless of suit or colour.",
        "Ties: you choose where to place the royal.",
        "If the closest card is on a corner, you choose which side to place the royal on.",
      ],
    },
    {
      type: "table",
      headers: ["Matrix", "Result"],
      rows: [
        [
          "5♥ 2♥ 4♣ / 10♣ · 6t / 3♥ 7♣ 5♣",
          "Starting grid, center skipped, 3 royals drawn and set aside.",
        ],
        [
          "K♣ next to 10♣",
          "Highest-value club in the matrix — direct suit match.",
        ],
        [
          "Q♦ next to 6t",
          "No coins in the matrix, so it falls back to colour — trumps are wild-suited, so 6t counts as a match.",
        ],
        [
          "P♠ next to 7♣",
          "No swords in the matrix either — 7♣ is the highest card of the matching colour.",
        ],
      ],
    },
  ],
};
