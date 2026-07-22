import type { RuleSection } from "@/lib/game/types";

export const endingTheGameSection: RuleSection = {
  slug: "ending-the-game",
  title: "Ending the Game",
  summary: "One way to win. Three ways to lose.",
  body: [
    {
      type: "paragraph",
      text: "There's exactly one way to win: kill all 9 royals in the deck (3 Paiges, 3 Queens, 3 Kings).",
    },
    {
      type: "callout",
      tone: "info",
      text: "There are three ways to lose a run.",
    },
    {
      type: "list",
      items: [
        "Out of Time — the deck runs out while royals are still alive around the matrix.",
        "Max Firewall — any royal's total health (base + all Firewall) climbs above 20. The physical rulebook calls this Black ICE.",
        "Fatal Infinite Recursion Error — you're stuck only able to play reset cards, recycling the same stacks with no way to kill a remaining royal.",
      ],
    },
    {
      type: "flavor",
      text: "Congrats, you have done the impossible and can retire to a life of revolutionary justice.",
    },
    {
      type: "flavor",
      text: "Let's be honest, it was always going to end this way.",
    },
    {
      type: "flavor",
      text: "If the Firewall doesn't kill you then the royals' private security will definitely track you down and burn your entire apartment complex to the ground.",
    },
    {
      type: "flavor",
      text: "Your suite of elite hacking software and black market gear has malfunctioned. Don't worry, you'll be brain dead by the time the cops find you.",
    },
  ],
};
