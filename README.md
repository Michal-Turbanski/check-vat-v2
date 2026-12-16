# check-vat-v2

Bulk VAT status checker for Polish companies, built with Next.js (App Router), TypeScript and Tailwind CSS and exported as a fully static site.

**Live:** https://sprawdz-vat.michalturbanski.pl

Paste a list of NIP numbers, pick a date and the app shows whether each company was an active VAT taxpayer on that day. Data comes from the public [White List of VAT taxpayers](https://www.gov.pl/web/kas/api-wykazu-podatnikow-vat) (Biała lista podatników VAT) run by the Polish Ministry of Finance, queried directly from the browser.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export to ./out
```

## Structure

```
app/          # root layout, page and global styles (theme tokens)
components/   # VAT checker form, results table and status badges
lib/          # NIP parsing and validation, White List API client, date helpers
```

## How it works

- The input is split on whitespace, commas and semicolons; dashes are stripped and duplicates removed.
- Each NIP is validated with its checksum digit first, so invalid numbers never reach the API.
- Valid NIPs are sent in batches of 30 (the API limit per request), one batch at a time.
- Results keep the input order and are summarized by status.

## Deployment

`output: "export"` in `next.config.ts` produces a static site in `out/`, ready for any static host. The live version is deployed at https://sprawdz-vat.michalturbanski.pl.
