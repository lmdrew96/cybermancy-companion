import Link from "next/link";
import { RULE_SECTIONS } from "@/content/rules";
import Card from "@/components/ui/Card";

export default function TableOfContents() {
  return (
    <div className="flex flex-col gap-3 px-4">
      {RULE_SECTIONS.map((section) => (
        <Link key={section.slug} href={`/rules/${section.slug}`}>
          <Card className="transition-colors hover:border-accent">
            <p className="font-display text-lg font-semibold tracking-wide text-foreground">
              {section.title}
            </p>
            <p className="mt-1 text-sm text-foreground-muted">
              {section.summary}
            </p>
          </Card>
        </Link>
      ))}
    </div>
  );
}
