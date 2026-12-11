import { VatChecker } from "@/components/VatChecker";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-12 pb-20">
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
        Sprawdzarka statusu VAT
      </h1>
      <p className="mb-6 text-muted">
        Wklej listę NIP-ów (po jednym w linii albo po przecinku). Dane pochodzą
        z{" "}
        <a
          href="https://www.podatki.gov.pl/wykaz-podatnikow-vat-wyszukiwarka"
          className="underline underline-offset-2 hover:text-foreground"
          target="_blank"
          rel="noreferrer"
        >
          Białej listy podatników VAT
        </a>{" "}
        Ministerstwa Finansów.
      </p>
      <VatChecker />
    </main>
  );
}
