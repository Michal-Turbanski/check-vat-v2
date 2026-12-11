const NIP_LENGTH = 10;
const CHECKSUM_WEIGHTS = [6, 5, 7, 2, 3, 4, 5, 6, 7] as const;

/**
 * Validates a Polish tax identification number (NIP) using its checksum digit.
 * Expects a normalized value: exactly ten digits, no separators.
 */
export function isValidNip(nip: string): boolean {
  if (nip.length !== NIP_LENGTH || !/^\d+$/.test(nip)) return false;

  const digits = Array.from(nip, Number);
  const sum = CHECKSUM_WEIGHTS.reduce(
    (acc, weight, index) => acc + weight * digits[index],
    0,
  );
  const checksum = sum % 11;

  return checksum !== 10 && checksum === digits[NIP_LENGTH - 1];
}

/**
 * Extracts unique NIPs from free-form input. Values may be separated by
 * whitespace, commas or semicolons; dashes inside a NIP are ignored.
 * The original order of first occurrence is preserved.
 */
export function parseNips(input: string): string[] {
  const nips = input
    .split(/[\s,;]+/)
    .map((token) => token.replaceAll("-", ""))
    .filter(Boolean);

  return [...new Set(nips)];
}
