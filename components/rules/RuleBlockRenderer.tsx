import type { RuleBlock } from "@/lib/game/types";

export default function RuleBlockRenderer({ block }: { block: RuleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-base text-foreground-muted">{block.text}</p>;

    case "list":
      return (
        <ul className="flex flex-col gap-2 text-base text-foreground-muted">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="text-accent">
                ▸
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr className="bg-surface-raised">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="border-b border-border px-3 py-2 text-left font-semibold text-foreground"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="odd:bg-surface even:bg-surface-raised/40"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="border-b border-border px-3 py-2 align-top text-foreground-muted"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "callout": {
      const isWarning = block.tone === "warning";
      return (
        <div
          className={`flex gap-2 rounded-lg border px-3 py-2.5 text-sm ${
            isWarning
              ? "border-warning/50 bg-warning/10 text-warning"
              : "border-accent-alt/50 bg-accent-alt/10 text-accent-alt"
          }`}
        >
          <span aria-hidden="true">{isWarning ? "⚠" : "ℹ"}</span>
          <span>{block.text}</span>
        </div>
      );
    }

    case "flavor":
      return (
        <p className="border-l-2 border-border pl-3 font-mono text-sm italic text-foreground-muted/80">
          {block.text}
        </p>
      );

    default:
      return null;
  }
}
