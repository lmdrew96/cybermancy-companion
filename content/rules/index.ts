import type { RuleSection } from "@/lib/game/types";
import { setupSection } from "./setup";
import { playSection } from "./play";
import { killingRoyalsSection } from "./killing-royals";
import { firewallSection } from "./firewall";
import { endingTheGameSection } from "./ending-the-game";
import { gameModesSection } from "./game-modes";
import { cardCodexSection } from "./card-codex";
import { campaignOverviewSection } from "./campaign-overview";

export const RULE_SECTIONS: RuleSection[] = [
  setupSection,
  playSection,
  killingRoyalsSection,
  firewallSection,
  endingTheGameSection,
  gameModesSection,
  cardCodexSection,
  campaignOverviewSection,
];

export function getRuleSection(slug: string): RuleSection | undefined {
  return RULE_SECTIONS.find((section) => section.slug === slug);
}
