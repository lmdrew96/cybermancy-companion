import type { ModeConfig } from "@/lib/game/types";

export const BASIC_DECK: ModeConfig = {
  id: "basic",
  label: "Basic",
  deckSize: 54,
  buildInstructions: [
    "Start with a full 78-card tarot deck.",
    "Pull every major arcana card except The Fool [0t] and The Magician [1t] — that's cards 2t through 21t, 20 cards total.",
    "Pull all 4 Knights (one per suit).",
    "What's left — Ace through King in all 4 suits, plus The Fool and The Magician — is your 54-card Basic deck.",
  ],
};

export const ADVANCED_DECK: ModeConfig = {
  id: "advanced",
  label: "Advanced",
  deckSize: 78,
  buildInstructions: [
    "Use the complete 78-card tarot deck, exactly as it comes — nothing removed.",
    "That's all 4 suits Ace through King including Knights, plus the full 22-card major arcana.",
  ],
};

export const RANDOM_CHALLENGE_DECK: ModeConfig = {
  id: "randomChallenge",
  label: "Random Challenge",
  deckSize: 54,
  buildInstructions: [
    "Build a Basic deck (see the Basic guide) — 54 cards.",
    "Before you lay out the matrix, draw one card from a separate 5-card challenge deck: Strength, the Hanged Man, Temperance, the Tower, and Judgement.",
    "Shuffle whatever that challenge card calls for into your 54-card deck, then set up and play as normal.",
  ],
};

export const CHALLENGE_CARDS: { card: string; adds: string }[] = [
  { card: "Strength [11t]", adds: "All 4 Knights" },
  { card: "Hanged Man [12t]", adds: "Death [13t]" },
  { card: "Temperance [14t]", adds: "Devil [15t]" },
  {
    card: "Tower [16t]",
    adds: "The Star [17t], The Moon [18t], The Sun [19t]",
  },
  { card: "Judgement [20t]", adds: "The World [21t]" },
];
