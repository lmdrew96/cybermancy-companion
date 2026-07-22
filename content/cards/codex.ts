export interface CardCodexRow {
  card: string;
  setup: string;
  play: string;
}

export interface CardCodexGroup {
  id: string;
  title: string;
  tier: "basic" | "advanced";
  rows: CardCodexRow[];
}

const PROGRAM_PLAY =
  "Place on any stack with lower or equal value, or else play as Firewall.";

export const CARD_CODEX: CardCodexGroup[] = [
  {
    id: "basic-resets",
    title: "Resets",
    tier: "basic",
    rows: [
      {
        card: "The Fool [0t]",
        setup: "Place in matrix as normal",
        play: "Reset any lowest-value stack",
      },
      {
        card: "The Magician [1t]",
        setup: "Place in matrix as normal",
        play: "Reset any lowest-value stack",
      },
      {
        card: "Aces [A]",
        setup: "Place in matrix as normal",
        play: "Reset any stack",
      },
    ],
  },
  {
    id: "basic-programs",
    title: "Programs",
    tier: "basic",
    rows: [
      { card: "2-10 of swords [♠]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
      { card: "2-10 of cups [♥]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
      { card: "2-10 of coins [♦]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
      { card: "2-10 of wands [♣]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
      { card: "2-10 of trumps [t]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
    ],
  },
  {
    id: "basic-royals",
    title: "Royals",
    tier: "basic",
    rows: [
      {
        card: "Paiges [P] — 11 health",
        setup: "Set aside, then place outside matrix.",
        play: "Place outside matrix near the stack closest in suit, colour, and value.",
      },
      {
        card: "Queens [Q] — 12 health",
        setup: "Set aside, then place outside matrix.",
        play: "Place outside matrix near the stack closest in suit, colour, and value.",
      },
      {
        card: "Kings [K] — 13 health",
        setup: "Set aside, then place outside matrix.",
        play: "Place outside matrix near the stack closest in suit, colour, and value.",
      },
    ],
  },
  {
    id: "advanced-resets",
    title: "Resets",
    tier: "advanced",
    rows: [
      { card: "The Star [17t]", setup: "Place in matrix as normal", play: "Reset any stack" },
      { card: "The Moon [18t]", setup: "Place in matrix as normal", play: "Reset any stack" },
      { card: "The Sun [19t]", setup: "Place in matrix as normal", play: "Reset any stack" },
    ],
  },
  {
    id: "advanced-programs",
    title: "Programs",
    tier: "advanced",
    rows: [
      { card: "Strength [11t]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
      { card: "Hanged Man [12t]", setup: "Place in matrix as normal", play: PROGRAM_PLAY },
    ],
  },
  {
    id: "advanced-haunts",
    title: "Haunts",
    tier: "advanced",
    rows: [
      {
        card: "Knights [N]",
        setup: "Place in matrix as normal",
        play: "Place on any stack. Blocks programs from being placed on that stack. Does not trigger an overload.",
      },
    ],
  },
  {
    id: "advanced-burners",
    title: "Burners",
    tier: "advanced",
    rows: [
      {
        card: "Death [13t]",
        setup: "Discard without effect",
        play: "Discard to revive any royal. Flip over the royal card and any Firewall placed on it.",
      },
      {
        card: "Temperance [14t]",
        setup: "Discard without effect",
        play: "Discard to kill any royal.",
      },
      {
        card: "Devil [15t]",
        setup: "Discard without effect",
        play: "Discard to revive any royal. Flip over the royal card and any Firewall placed on it.",
      },
      {
        card: "Tower [16t]",
        setup: "Discard without effect",
        play: "Discard to swap the positions of any two living royals around the matrix.",
      },
      {
        card: "Judgement [20t]",
        setup: "Discard without effect",
        play: "Discard to kill any royal.",
      },
      {
        card: "The World [21t]",
        setup: "Discard without effect",
        play: "Discard to reset any column or row in the matrix, including royals.",
      },
    ],
  },
];
