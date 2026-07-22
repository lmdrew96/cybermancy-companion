import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";

const MODES = [
  {
    href: "/deck-builder/basic",
    title: "Basic",
    description: "The original 54-card game, played with tarot substitutes.",
  },
  {
    href: "/deck-builder/campaign",
    title: "Campaign",
    description: "6-chapter narrative mode — deck depends on your chapter.",
  },
  {
    href: "/deck-builder/advanced",
    title: "Advanced",
    description: "The full 78-card tarot deck, all mechanics active.",
  },
  {
    href: "/deck-builder/random-challenge",
    title: "Random Challenge",
    description: "Basic mode plus one random drawn twist.",
  },
] as const;

export default function DeckBuilderPage() {
  return (
    <>
      <PageHeader
        title="Deck Builder"
        description="Pick a mode to see exactly which cards to pull for setup."
      />
      <div className="flex flex-col gap-3 px-4">
        {MODES.map((mode) => (
          <Link key={mode.href} href={mode.href}>
            <Card className="transition-colors hover:border-accent">
              <p className="font-display text-lg font-semibold tracking-wide text-foreground">
                {mode.title}
              </p>
              <p className="mt-1 text-sm text-foreground-muted">
                {mode.description}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
