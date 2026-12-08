# Visa Travel Check

A static site in English, 简体中文, français and español for people in the U.S. on F-1, J-1, OPT, H-1B and other nonimmigrant statuses who want to take a short trip on an expired visa.

1. **Automatic visa revalidation checker.** Answers whether 22 CFR 41.112(d) lets you return from Canada, Mexico or the adjacent Caribbean islands, with every reason tied to the regulation, the Federal Register, ICE, CBP or USCIS, and a verified date.
2. **Where a U.S. visa gets a Chinese passport in.** 69 destinations, each row sourced from the destination government, its embassy or China's foreign ministry, with a verified date. Conflicting or unreadable sources are shown as "unverified, check embassy".

Not legal advice. Border officers decide.

## Develop

```bash
npm install
npm run dev
npm test          # truth table: 69 sourced AVR cases, destination entry, and fr/es translation coverage
npm run test:e2e  # Playwright on the static build, desktop and mobile
npm run build     # merges research/countries_*.json into src/core/data/countries.json, then builds dist/
```

## Where things live

- `src/core/`: everything a future mini program or native shell would reuse. Plain TypeScript, no DOM.
  - `core/logic/avr.ts`: the decision engine. Pure function, every reason lists its source ids.
  - `core/data/sources.ts`: every primary source with the date it was read.
  - `core/data/avr-cases.ts`: the truth table. Scenario pages are generated from it, so pages and tests cannot drift.
  - `core/i18n/`: UI copy per locale in `locales/<lang>/`, and French and Spanish data text in `content/<lang>/`, keyed on the English. `tests/unit/i18n.test.ts` fails when a string has no translation; `WRITE_I18N=1 npx vitest run tests/unit/i18n.test.ts` writes the English source lists to `research/i18n/`.
  - `core/tokens.ts`: Radix Colors design tokens, exported as CSS variables and as a plain object.
- `research/countries_*.json`: country rows as researched, one file per region. Fix data there, then `npm run data`.
- `src/config/site.ts`: ad, affiliate and analytics placeholders. Nothing renders until real IDs are filled in and `enabled` is true.

## Languages

English is the default. `/zh/`, `/fr/` and `/es/` hold the other locales, and `?lang=zh` on any link picks one and remembers it, so a post in a Chinese group can link `/?lang=zh`. With no hint, the root page follows the browser language.

## Updating

Rules change. Run `npm run verify` to see which sources changed, re-read every source in `src/core/data/sources.ts` and every `source_url` in `research/`, update `verified` / `verified_date`, and bump `SITE.lastReviewed`.

## License

Code: MIT. The underlying rules are U.S. and foreign government publications.
