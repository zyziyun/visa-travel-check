// Pages are static, so a rule that lapses between builds would keep its old badge.
// Any element with data-expires in the past is switched to "unverified" in the browser.
const LABEL = { en: 'Unverified, check embassy', zh: '无法核实，请向使馆确认' };

export function markLapsed(now = new Date().toISOString().slice(0, 10)) {
  const zh = document.documentElement.lang.startsWith('zh');
  document.querySelectorAll<HTMLElement>('[data-expires]').forEach((el) => {
    const d = el.dataset.expires;
    if (!d || d >= now) return;
    el.className = el.className.replace(/\bs-[a-z_]+/, 's-unverified');
    el.textContent = zh ? LABEL.zh : LABEL.en;
    const row = el.closest<HTMLElement>('[data-status]');
    if (row) row.dataset.status = 'unverified';
  });
}
