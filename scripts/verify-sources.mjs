// Source monitor. Fetches every source the site cites, hashes the visible text and
// compares it with research/source-hashes.json. It also lists rows that are getting old
// or whose rule lapses soon. It never edits data: a person re-reads a flagged source.
//
//   npm run verify            report only, exit 1 when something needs a human
//   npm run verify -- --write record the current hashes as the new baseline
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const write = process.argv.includes('--write');
const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS ?? 90);
const LAPSE_WARN_DAYS = 30;
const today = new Date();
const days = (a, b) => Math.round((b - a) / 86_400_000);

const sourcesTs = readFileSync(new URL('src/core/data/sources.ts', root), 'utf8');
const ruleSources = [...sourcesTs.matchAll(/id: '([^']+)'[\s\S]*?url: '([^']+)'[\s\S]*?verified: (?:'([^']+)'|null)/g)].map((m) => ({ id: m[1], url: m[2], verified: m[3] ?? null }));
const countries = JSON.parse(readFileSync(new URL('src/core/data/countries.json', root), 'utf8'));
const targets = [
  ...ruleSources.map((s) => ({ key: `source:${s.id}`, url: s.url, verified: s.verified })),
  ...countries.map((c) => ({ key: `country:${c.slug}`, url: c.source_url, verified: c.verified_date })),
];

const hashFile = new URL('research/source-hashes.json', root);
const old = existsSync(hashFile) ? JSON.parse(readFileSync(hashFile, 'utf8')) : {};
const next = { ...old };

const text = (html) => html
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ')
  .replace(/\s+/g, ' ')
  // Dates, counters and tokens change on every load and say nothing about the rule.
  .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b|\b[0-9a-f]{24,}\b/gi, '')
  .trim();

async function fetchText(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const res = await fetch(url, { signal: ctrl.signal, redirect: 'follow', headers: { 'user-agent': 'visa-travel-check source monitor (+https://github.com/zyziyun/visa-travel-check)' } });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    const type = res.headers.get('content-type') ?? '';
    if (!/html|text|json|xml/.test(type)) return { body: createHash('sha256').update(Buffer.from(await res.arrayBuffer())).digest('hex') };
    return { body: text(await res.text()) };
  } catch (e) {
    return { error: e.name === 'AbortError' ? 'timeout' : e.message };
  } finally {
    clearTimeout(timer);
  }
}

const changed = [], failed = [], stale = [], lapsing = [];
for (const t of targets) {
  if (t.verified && days(new Date(t.verified), today) > MAX_AGE_DAYS) stale.push(`${t.key} last read ${t.verified}`);
}
for (const c of countries) {
  if (c.expires && days(today, new Date(c.expires)) <= LAPSE_WARN_DAYS) lapsing.push(`${c.slug} rule lapses ${c.expires}`);
}

const seen = new Map();
for (const t of targets) {
  if (!seen.has(t.url)) seen.set(t.url, await fetchText(t.url));
  const r = seen.get(t.url);
  if (r.error) { failed.push(`${t.key} ${r.error} ${t.url}`); continue; }
  const h = createHash('sha256').update(r.body).digest('hex').slice(0, 16);
  if (old[t.url] && old[t.url] !== h) changed.push(`${t.key} ${t.url}`);
  next[t.url] = h;
}

const section = (title, list) => (list.length ? `\n## ${title} (${list.length})\n${list.map((x) => `- ${x}`).join('\n')}\n` : '');
const report = `# Source check ${today.toISOString().slice(0, 10)}\n\nChecked ${seen.size} URLs behind ${targets.length} rules and rows.\n`
  + section('Changed since the last baseline, re-read these', changed)
  + section(`Not read for more than ${MAX_AGE_DAYS} days`, stale)
  + section(`Rules lapsing within ${LAPSE_WARN_DAYS} days`, lapsing)
  + section('Could not fetch, often a bot check, check by hand', failed);
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, report, { flag: 'a' });
writeFileSync(new URL('source-report.md', root), report);
if (write) writeFileSync(hashFile, JSON.stringify(Object.fromEntries(Object.entries(next).sort()), null, 2) + '\n');
process.exit(changed.length + stale.length + lapsing.length > 0 ? 1 : 0);
