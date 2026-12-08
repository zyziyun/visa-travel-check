import { CHANGES } from '../core/data/changes';
import { SOURCES } from '../core/data/sources';
import { SITE } from '../config/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = CHANGES.map((c) => {
    const links = [...c.sources.map((id) => SOURCES[id]?.url), ...(c.countries ?? []).map((slug) => `${SITE.url}/countries/${slug}/`)].filter(Boolean).join(' ');
    const id = [c.date, ...c.sources, ...(c.countries ?? [])].join('-');
    return `<item><title>${esc(c.date)}: ${esc(c.en.split('. ')[0])}</title><link>${SITE.url}/changes/</link><guid isPermaLink="false">${id}</guid><pubDate>${new Date(c.date + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc(c.en + ' ' + c.zh + (links ? ' Sources: ' + links : ''))}</description></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.name)} rule changes</title><link>${SITE.url}/changes/</link><description>Official rule changes for automatic visa revalidation and visa-free travel on a U.S. visa.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
