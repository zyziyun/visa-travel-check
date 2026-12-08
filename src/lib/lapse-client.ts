// Pages are static, so a rule that lapses between builds would keep its old badge.
// Any element with data-expires in the past is switched to "unverified" in the browser,
// using the label the page rendered into data-lapsed in the reader's language.
export function markLapsed(now = new Date().toISOString().slice(0, 10)) {
  document.querySelectorAll<HTMLElement>('[data-expires]').forEach((el) => {
    const d = el.dataset.expires;
    if (!d || d >= now) return;
    el.className = el.className.replace(/\bs-[a-z_]+/, 's-unverified');
    if (el.dataset.lapsed) el.textContent = el.dataset.lapsed;
    const row = el.closest<HTMLElement>('[data-status]');
    if (row) row.dataset.status = 'unverified';
  });
}
