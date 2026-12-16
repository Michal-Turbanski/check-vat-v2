import { isValidNip } from "./nip";
import type { VatCheckResult, VatStatus } from "./vat-status";

/**
 * Client for the public "White List" of VAT taxpayers run by the Polish
 * Ministry of Finance. Docs: https://www.gov.pl/web/kas/api-wykazu-podatnikow-vat
 */
const API_URL = "https://wykazpodatnikowvat.mf.gov.pl/api/search/nips";

/** The API accepts at most 30 NIPs in a single search request. */
const MAX_NIPS_PER_REQUEST = 30;

type ApiSubject = {
  name: string;
  nip: string;
  statusVat: "Czynny" | "Zwolniony" | "Niezarejestrowany";
};

type ApiEntry = {
  identifier: string;
  subjects: ApiSubject[] | null;
};

type ApiSearchResponse = {
  result?: {
    entries?: ApiEntry[];
  };
};

type ApiErrorResponse = {
  code?: string;
  message?: string;
};

function toVatStatus(subject: ApiSubject | undefined): VatStatus {
  switch (subject?.statusVat) {
    case "Czynny":
      return "active";
    case "Zwolniony":
      return "exempt";
    default:
      return "unregistered";
  }
}

function chunk<T>(items: readonly T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body: ApiErrorResponse = await response.json();
    if (body.message) return body.message;
  } catch {
    // The body is not JSON; fall back to the HTTP status below.
  }
  return `HTTP ${response.status}`;
}

async function searchNips(
  nips: string[],
  date: string,
  signal?: AbortSignal,
): Promise<VatCheckResult[]> {
  const url = `${API_URL}/${nips.join(",")}?date=${encodeURIComponent(date)}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    const details = await readErrorMessage(response);
    return nips.map((nip) => ({ nip, status: "error", details }));
  }

  const body: ApiSearchResponse = await response.json();
  const entries = new Map(
    (body.result?.entries ?? []).map((entry) => [entry.identifier, entry]),
  );

  return nips.map((nip) => {
    const subject = entries.get(nip)?.subjects?.[0];
    return { nip, status: toVatStatus(subject), companyName: subject?.name };
  });
}

/**
 * Checks the VAT status of every NIP on the given date (YYYY-MM-DD).
 * NIPs with an invalid checksum are reported without querying the API.
 * Results are returned in the same order as the input.
 */
export async function checkVatStatuses(
  nips: readonly string[],
  date: string,
  signal?: AbortSignal,
): Promise<VatCheckResult[]> {
  const validNips = nips.filter(isValidNip);
  const results = new Map<string, VatCheckResult>();

  // Requests run sequentially to stay well within the API's rate limits.
  for (const batch of chunk(validNips, MAX_NIPS_PER_REQUEST)) {
    for (const result of await searchNips(batch, date, signal)) {
      results.set(result.nip, result);
    }
  }

  return nips.map((nip) => results.get(nip) ?? { nip, status: "invalid-nip" });
}
