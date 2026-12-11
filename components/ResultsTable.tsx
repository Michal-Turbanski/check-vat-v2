import type { VatCheckResult, VatStatus } from "@/lib/vat-status";
import { StatusBadge } from "./StatusBadge";

const FALLBACK_DETAILS: Partial<Record<VatStatus, string>> = {
  "invalid-nip": "Niepoprawna suma kontrolna",
};

interface ResultsTableProps {
  results: readonly VatCheckResult[];
}

export function ResultsTable({ results }: ResultsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-subtle">
            <th scope="col" className="px-2.5 py-2 font-medium">
              NIP
            </th>
            <th scope="col" className="px-2.5 py-2 font-medium">
              Status
            </th>
            <th scope="col" className="px-2.5 py-2 font-medium">
              Nazwa
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map(({ nip, status, companyName, details }) => (
            <tr key={nip} className="border-b border-border">
              <td className="px-2.5 py-2.5 font-mono text-foreground">{nip}</td>
              <td className="px-2.5 py-2.5">
                <StatusBadge status={status} />
              </td>
              <td className="px-2.5 py-2.5">
                {companyName ?? details ?? FALLBACK_DETAILS[status] ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
