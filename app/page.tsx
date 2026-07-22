import Link from "next/link";
import Card from "@/components/ui/Card";

const DESTINATIONS = [
  {
    href: "/tracker",
    title: "Royal Tracker",
    description: "Track firewall and health for your royals during a live game.",
  },
  {
    href: "/campaign",
    title: "Campaign",
    description: "See your chapter progress and unlocked cards.",
  },
  {
    href: "/deck-builder",
    title: "Deck Builder",
    description: "Pick a mode and see what to pull from your deck.",
  },
  {
    href: "/rules",
    title: "Rules",
    description: "Browse the full rulebook.",
  },
] as const;

export default function Home() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 pt-8">
      <div>
        <p className="font-mono text-sm tracking-widest text-accent-alt">
          MATR1X 0VERL0AD: CYBERMANCY
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold tracking-wide text-foreground">
          Companion
        </h1>
        <p className="mt-2 text-base text-foreground-muted">
          Your table-side reference and tracker for a physical game.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {DESTINATIONS.map((dest) => (
          <Link key={dest.href} href={dest.href}>
            <Card className="transition-colors hover:border-accent">
              <p className="font-display text-lg font-semibold tracking-wide text-foreground">
                {dest.title}
              </p>
              <p className="mt-1 text-sm text-foreground-muted">
                {dest.description}
              </p>
            </Card>
          </Link>
        ))}
      </div>

      <Link
        href="/settings"
        className="self-start text-sm text-foreground-muted underline-offset-4 hover:text-foreground hover:underline"
      >
        Settings
      </Link>
    </div>
  );
}
