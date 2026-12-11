import type { VatStatus } from "@/lib/vat-status";

export const STATUS_LABELS: Record<VatStatus, string> = {
  active: "Czynny",
  exempt: "Zwolniony",
  unregistered: "Niezarejestrowany",
  "invalid-nip": "Błędny NIP",
  error: "Błąd",
};

const STATUS_STYLES: Record<VatStatus, string> = {
  active: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  exempt: "bg-amber-500/20 text-amber-800 dark:text-amber-300",
  unregistered: "bg-red-500/15 text-red-800 dark:text-red-300",
  "invalid-nip": "bg-border text-muted",
  error: "bg-border text-muted",
};

interface StatusBadgeProps {
  status: VatStatus;
  count?: number;
}

export function StatusBadge({ status, count }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
      {count !== undefined && `: ${count}`}
    </span>
  );
}
