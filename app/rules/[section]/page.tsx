import { notFound } from "next/navigation";
import { RULE_SECTIONS, getRuleSection } from "@/content/rules";
import PageHeader from "@/components/ui/PageHeader";
import RuleSectionView from "@/components/rules/RuleSectionView";

export function generateStaticParams() {
  return RULE_SECTIONS.map((section) => ({ section: section.slug }));
}

export default async function RuleSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: slug } = await params;
  const section = getRuleSection(slug);

  if (!section) {
    notFound();
  }

  return (
    <>
      <PageHeader title={section.title} description={section.summary} />
      <RuleSectionView section={section} />
    </>
  );
}
