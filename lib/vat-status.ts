export type VatStatus =
  "active" | "exempt" | "unregistered" | "invalid-nip" | "error";

export type VatCheckResult = {
  nip: string;
  status: VatStatus;
  companyName?: string;
  details?: string;
};
