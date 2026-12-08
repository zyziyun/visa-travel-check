// Merges the researched rows in research/countries_*.json into src/core/data/countries.json.
// Rows are only copied, never edited here; corrections go in the research files.
// With --check it only compares, so CI catches a hand edit to the generated file.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const STATUSES = new Set(['unlocks', 'visa_free_anyway', 'not_unlocked', 'unverified']);
const dir = new URL('../research/', import.meta.url);
const rows = [];
for (const f of readdirSync(dir).filter((f) => /^countries_.*\.json$/.test(f)).sort()) {
  for (const r of JSON.parse(readFileSync(new URL(f, dir), 'utf8'))) {
    if (!STATUSES.has(r.status)) throw new Error(`${r.slug}: bad status ${r.status}`);
    if (!/^https:\/\//.test(r.source_url)) throw new Error(`${r.slug}: source_url must be https`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.verified_date)) throw new Error(`${r.slug}: bad verified_date`);
    for (const k of ['nameZh', 'source_name_zh']) {
      if (typeof r[k] !== 'string' || !r[k].trim()) throw new Error(`${r.slug}: missing ${k}`);
    }
    if (r.max_stay == null && !r.max_stay_note) throw new Error(`${r.slug}: max_stay is null and there is no max_stay_note`);
    if (rows.some((x) => x.slug === r.slug)) throw new Error(`duplicate slug ${r.slug}`);
    rows.push(r);
  }
}
const out = new URL('../src/core/data/countries.json', import.meta.url);
const json = JSON.stringify(rows, null, 2) + '\n';
// --check: fail when the committed countries.json is not what the research files produce.
if (process.argv.includes('--check')) {
  if (readFileSync(out, 'utf8') !== json) {
    console.error('src/core/data/countries.json is out of date. Run npm run data and commit it.');
    process.exit(1);
  }
  console.log(`countries.json is in sync, ${rows.length} rows`);
} else {
  writeFileSync(out, json);
  console.log(`wrote ${rows.length} rows`);
}
