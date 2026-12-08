# Visa Travel Check

A static, bilingual (English and 简体中文) site for people in the U.S. on F-1, J-1, OPT, H-1B and other nonimmigrant statuses who want to take a short trip on an expired visa.

1. **Automatic visa revalidation checker.** Answers whether 22 CFR 41.112(d) lets you return from Canada, Mexico or the adjacent Caribbean islands, with every reason tied to the regulation, the Federal Register, ICE, CBP or USCIS, and a verified date.
2. **Where a U.S. visa gets a Chinese passport in.** 50 destinations, each row sourced from the destination government, its embassy or China's foreign ministry, with a verified date. Conflicting or unreadable sources are shown as "unverified, check embassy".

Not legal advice. Border officers decide.

## Develop

```bash
npm install
npm run dev
npm test          # truth table: 58 sourced AVR cases plus destination-entry cases
npm run test:e2e  # Playwright on the static build, desktop and mobile
npm run build     # merges research/countries_*.json into src/data/countries.json, then builds dist/
```

## Where things live

- `src/lib/avr.ts`: the decision engine. Pure function, every reason lists its source ids.
- `src/data/sources.ts`: every primary source with the date it was read.
- `src/data/avr-cases.ts`: the truth table. Scenario pages are generated from it, so pages and tests cannot drift.
- `research/countries_*.json`: country rows as researched, one file per region. Fix data there, then `npm run data`.
- `src/config/site.ts`: ad, affiliate and analytics placeholders. Nothing renders until real IDs are filled in and `enabled` is true.

## Updating

Rules change. Re-read every source in `src/data/sources.ts` and every `source_url` in `research/`, update `verified` / `verified_date`, and bump `SITE.lastReviewed`.

## License

Code: MIT. The underlying rules are U.S. and foreign government publications.
