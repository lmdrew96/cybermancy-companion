import PageHeader from "@/components/ui/PageHeader";
import TableOfContents from "@/components/rules/TableOfContents";

export default function RulesPage() {
  return (
    <>
      <PageHeader
        title="Rules"
        description="The full rulebook, browsable at the table."
      />
      <TableOfContents />
    </>
  );
}
