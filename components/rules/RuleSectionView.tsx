import type { RuleSection } from "@/lib/game/types";
import RuleBlockRenderer from "@/components/rules/RuleBlockRenderer";
import CardCodexTable from "@/components/rules/CardCodexTable";

export default function RuleSectionView({
  section,
}: {
  section: RuleSection;
}) {
  return (
    <article className="flex flex-col gap-4 px-4 pb-8">
      {section.body.map((block, index) => (
        <RuleBlockRenderer key={index} block={block} />
      ))}
      {section.slug === "card-codex" ? <CardCodexTable /> : null}
    </article>
  );
}
