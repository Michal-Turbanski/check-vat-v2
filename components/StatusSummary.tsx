import type { VatCheckResult, VatStatus } from "@/lib/vat-status";
import { StatusBadge } from "./StatusBadge";

interface StatusSummaryProps {
  results: readonly VatCheckResult[];
}

export function StatusSummary({ results }: StatusSummaryProps) {
  const counts = new Map<VatStatus, number>();
  for (const { status } of results) {
    counts.set(status, (counts.get(status) ?? 0) + 1);
  }

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Podsumowanie">
      {[...counts].map(([status, count]) => (
        <li key={status}>
          <StatusBadge status={status} count={count} />
        </li>
      ))}
    </ul>
  );
}
