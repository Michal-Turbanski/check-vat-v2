"use client";

import { useRef, useState, type FormEvent } from "react";
import { parseNips } from "@/lib/nip";
import { useToday } from "@/lib/use-today";
import type { VatCheckResult } from "@/lib/vat-status";
import { checkVatStatuses } from "@/lib/vat-whitelist-api";
import { ResultsTable } from "./ResultsTable";
import { StatusSummary } from "./StatusSummary";

const INPUT_PLACEHOLDER = ["5260250274", "5252674798", "7342867148"].join("\n");

export function VatChecker() {
  const today = useToday();
  const [input, setInput] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [results, setResults] = useState<VatCheckResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const date = selectedDate ?? today;
  const canSubmit = !isLoading && input.trim() !== "" && date !== "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nips = parseNips(input);
    if (nips.length === 0) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      setResults(await checkVatStatuses(nips, date, controller.signal));
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(
        err instanceof Error ? err.message : "Nie udało się połączyć z API",
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">
            Numery NIP
          </span>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={INPUT_PLACEHOLDER}
            rows={8}
            spellCheck={false}
            className="w-full resize-y rounded-lg border border-border bg-surface px-3.5 py-3 font-mono text-base leading-relaxed text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </label>

        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1 text-xs">
            Na dzień
            <input
              type="date"
              value={date}
              max={today || undefined}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="rounded-lg border border-border bg-surface px-2.5 py-2 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </label>
          <button
            type="submit"
            disabled={!canSubmit}
            className="cursor-pointer rounded-lg bg-accent px-5 py-2.5 font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isLoading ? "Sprawdzam…" : "Sprawdź"}
          </button>
        </div>
      </form>

      <div aria-live="polite" className="flex flex-col gap-3">
        {error && (
          <p role="alert" className="text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        {results.length > 0 && (
          <>
            <StatusSummary results={results} />
            <ResultsTable results={results} />
          </>
        )}
      </div>
    </div>
  );
}
