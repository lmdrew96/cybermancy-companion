import { CARD_CODEX } from "@/content/cards/codex";

export default function CardCodexTable() {
  return (
    <div className="flex flex-col gap-6">
      {CARD_CODEX.map((group) => (
        <div key={group.id} className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold tracking-wide text-foreground">
              {group.title}
            </h3>
            <span className="rounded-full border border-border px-2 py-0.5 text-xs text-foreground-muted">
              {group.tier === "advanced" ? "Advanced tier" : "Basic tier"}
            </span>
          </div>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="bg-surface-raised">
                  <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
                    Card
                  </th>
                  <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
                    Setup
                  </th>
                  <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
                    Play
                  </th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => (
                  <tr
                    key={row.card}
                    className="odd:bg-surface even:bg-surface-raised/40"
                  >
                    <td className="border-b border-border px-3 py-2 align-top font-medium text-foreground">
                      {row.card}
                    </td>
                    <td className="border-b border-border px-3 py-2 align-top text-foreground-muted">
                      {row.setup}
                    </td>
                    <td className="border-b border-border px-3 py-2 align-top text-foreground-muted">
                      {row.play}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
