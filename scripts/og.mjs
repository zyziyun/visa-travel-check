// Renders public/og.png (1200x630) from inline HTML with Playwright.
import { chromium } from '@playwright/test';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;background:#0f2a44;color:#fff;font-family:-apple-system,'PingFang SC','Helvetica Neue',sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box}
.k{display:flex;align-items:center;gap:18px;font-size:30px;color:#d6e4f5;font-weight:600}
h1{font-size:68px;line-height:1.12;margin:28px 0 18px;letter-spacing:-0.5px}
p{font-size:34px;color:#f0b429;margin:0 0 34px;font-weight:600}
.row{display:flex;gap:14px;font-size:24px}
.pill{border:2px solid #5b7ea6;border-radius:999px;padding:8px 20px;color:#d6e4f5}
</style></head><body>
<div class="k"><svg width="54" height="54" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#173b5e"/><path d="M16 34l10 10 22-24" fill="none" stroke="#f0b429" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>Visa Travel Check · 美签出行自查</div>
<h1>Expired U.S. visa?<br/>Check the trip before you book.</h1>
<p>美签过期，还能去墨西哥、加拿大、加勒比吗？</p>
<div class="row"><span class="pill">22 CFR 41.112(d)</span><span class="pill">F-1 · J-1 · OPT · H-1B</span><span class="pill">50 destinations, sourced</span></div>
</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: new URL('../public/og.png', import.meta.url).pathname });
await browser.close();
console.log('wrote public/og.png');
