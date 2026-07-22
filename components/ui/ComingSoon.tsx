import Card from "@/components/ui/Card";

export default function ComingSoon({
  whatGoesHere,
}: {
  whatGoesHere: string;
}) {
  return (
    <div className="px-4">
      <Card>
        <p className="text-sm font-semibold text-accent-alt">
          Not built yet
        </p>
        <p className="mt-1 text-base text-foreground-muted">{whatGoesHere}</p>
      </Card>
    </div>
  );
}
