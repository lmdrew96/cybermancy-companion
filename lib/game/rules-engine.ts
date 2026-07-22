import {
  ROYAL_BASE_HEALTH,
  type OverloadCheckInput,
  type OverloadResult,
  type Royal,
  type Suit,
} from "@/lib/game/types";

const SUIT_COLOR: Record<Suit, "red" | "black"> = {
  cups: "red",
  pentacles: "red",
  wands: "black",
  swords: "black",
};

export function computeTotalHealth(royal: Royal): number {
  const base = ROYAL_BASE_HEALTH[royal.rank];
  const firewallTotal = royal.firewall.reduce(
    (sum, entry) => sum + entry.value,
    0,
  );
  return base + firewallTotal;
}

export function isMaxFirewall(royal: Royal): boolean {
  return computeTotalHealth(royal) > 20;
}

function cardMatchesRoyal(
  card: { suit: Suit | "wild" },
  royal: Royal,
): boolean {
  if (royal.rank === "page") return true;
  if (card.suit === "wild") return true;
  if (royal.rank === "king") return card.suit === royal.suit;
  return SUIT_COLOR[card.suit] === SUIT_COLOR[royal.suit];
}

export function checkOverload(input: OverloadCheckInput): OverloadResult {
  const { royal, card1, card2 } = input;
  const sum = card1.value + card2.value;
  const matchRequirementMet =
    cardMatchesRoyal(card1, royal) && cardMatchesRoyal(card2, royal);
  const totalHealth = computeTotalHealth(royal);
  const kills = matchRequirementMet && sum >= totalHealth;

  return { sum, matchRequirementMet, totalHealth, kills };
}
