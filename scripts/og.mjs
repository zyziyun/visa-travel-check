// Renders share images with Playwright: the site card at public/og.png, plus one card per
// country and scenario page at public/og/<section>/<slug>.jpg, so a shared Mexico page and a
// shared Bahamas page look different in WeChat and X. Reads the built pages, so run after a build:
//   npm run build && npm run og && npm run build
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').trim();

const TONE = {
  // Radix Colors v3 light, step 3 background with step 12 text, same tokens as src/styles/global.css.
  's-unlocks': ['#e6f6eb', '#193b2d'], 's-visa_free_anyway': ['#e6f4fe', '#113264'], 's-not_unlocked': ['#feebec', '#641723'], 's-unverified': ['#fff7c2', '#4f3422'],
  'v-eligible': ['#e6f6eb', '#193b2d'], 'v-not_eligible': ['#feebec', '#641723'], 'v-check': ['#fff7c2', '#4f3422'], 'v-not_needed': ['#e6f4fe', '#113264'], 'v-not_applicable': ['#e6f4fe', '#113264'],
};

const css = `body{margin:0;width:1200px;height:630px;background:#113264;color:#fff;font-family:'Public Sans',-apple-system,'PingFang SC','Helvetica Neue',sans-serif;box-sizing:border-box;border-bottom:14px solid #ffc53d;display:flex;flex-direction:column;padding:56px 72px}
.k{display:flex;align-items:center;gap:16px;font-size:28px;color:#e8e8ec;font-weight:700}
h1{font-size:60px;line-height:1.12;margin:auto 0 14px;letter-spacing:-0.5px;font-weight:800}
.zh{font-size:36px;color:#e8e8ec;margin:0 0 30px;font-weight:600}
.badge{align-self:flex-start;font-size:30px;font-weight:800;border-radius:8px;padding:12px 22px;max-width:1050px}
p{font-size:34px;color:#ffc53d;margin:0 0 34px;font-weight:700}
.row{display:flex;gap:14px;font-size:24px}.pill{border:2px solid #8ec8f6;border-radius:8px;padding:8px 18px;color:#e8e8ec}`;
const mark = `<svg width="52" height="52" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0d74ce"/><path d="M16 34l10 10 22-24" fill="none" stroke="#ffc53d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function pageInfo(file) {
  const html = readFileSync(file, 'utf8');
  const h1 = decode(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
  const pill = html.match(/class="pill (s-[a-z_]+)"[^>]*>([^<]+)</);
  const verdict = html.match(/class="verdict (v-[a-z_]+)"[^>]*>\s*<h2[^>]*>([\s\S]*?)<\/h2>/);
  const m = pill ?? verdict;
  return { h1, cls: m?.[1], badge: m ? decode(m[2]) : '' };
}

const jobs = [{ out: 'public/og.png', html: `<div class="k">${mark}Visa Travel Check · 美签出行自查</div><h1>Expired U.S. visa?<br/>Check the trip before you book.</h1><p>美签过期，还能去墨西哥、加拿大、加勒比吗？</p><div class="row"><span class="pill">22 CFR 41.112(d)</span><span class="pill">F-1 · J-1 · OPT · H-1B</span><span class="pill">Every rule sourced</span></div>` }];
for (const section of ['countries', 'scenarios']) {
  const dir = new URL(`${section}/`, dist);
  if (!existsSync(dir)) throw new Error('Build the site first: dist/ is missing');
  mkdirSync(new URL(`public/og/${section}/`, root), { recursive: true });
  for (const slug of readdirSync(dir).filter((d) => existsSync(new URL(`${d}/index.html`, dir)))) {
    const en = pageInfo(new URL(`${slug}/index.html`, dir));
    const zh = pageInfo(new URL(`zh/${section}/${slug}/index.html`, dist));
    const [bg, fg] = TONE[en.cls] ?? ['#e6f4fe', '#113264'];
    jobs.push({
      out: `public/og/${section}/${slug}.jpg`,
      html: `<div class="k">${mark}Visa Travel Check · 美签出行自查</div><h1>${esc(en.h1)}</h1><div class="zh">${esc(zh.h1)}</div>${en.badge ? `<div class="badge" style="background:${bg};color:${fg}">${esc(en.badge)}</div>` : ''}`,
    });
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const j of jobs) {
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${j.html}</body></html>`);
  const path = new URL(j.out, root).pathname;
  await page.screenshot(j.out.endsWith('.jpg') ? { path, type: 'jpeg', quality: 82 } : { path });
}
await browser.close();
console.log(`wrote ${jobs.length} share images`);
