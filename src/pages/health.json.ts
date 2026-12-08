// Static health file for uptime monitors: proves the deploy is live and says which build it is.
import { execSync } from 'node:child_process';
import { SITE } from '../config/site';
import { COUNTRIES } from '../core/data/countries';
import { SOURCES } from '../core/data/sources';

const commit = (() => {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7);
  try { return execSync('git rev-parse --short HEAD').toString().trim(); } catch { return 'unknown'; }
})();

export function GET() {
  const dates = [...COUNTRIES.map((c) => c.verified_date), ...Object.values(SOURCES).map((s) => s.verified).filter(Boolean) as string[]].sort();
  return new Response(JSON.stringify({
    status: 'ok',
    commit,
    built: new Date().toISOString(),
    lastReviewed: SITE.lastReviewed,
    destinations: COUNTRIES.length,
    oldestVerified: dates[0],
    newestVerified: dates[dates.length - 1],
  }, null, 2), { headers: { 'content-type': 'application/json' } });
}
