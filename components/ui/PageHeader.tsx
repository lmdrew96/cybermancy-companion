export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="px-4 pt-6 pb-4">
      <h1 className="font-display text-2xl font-semibold tracking-wide text-foreground">
        {title}
      </h1>
      {description ? (
        <p className="mt-1 text-base text-foreground-muted">{description}</p>
      ) : null}
    </header>
  );
}
