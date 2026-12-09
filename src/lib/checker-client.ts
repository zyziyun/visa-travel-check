// Browser side of the revalidation checker. The engine, checklist and copy are the same
// modules the static pages and tests use, so a result here matches a scenario page.
import { evaluate, DEFAULT_INPUT, FIELDS, STUDENT_ANY, type AvrInput, type Verdict } from '../core/logic/avr';
import { checklist } from '../core/logic/checklist';
import { destinationEntry, entryText, entryTag, presentVerdict, liveStatus, inLang, type EntryResult, type DestEntry } from '../core/logic/destination';
import { checkerCopy } from '../core/i18n/checker';
import type { Lang } from '../core/i18n/ui';


export interface CheckerData {
  lang: Lang;
  ui: { verdict: Record<Verdict, string>; effect: Record<string, string>; sources: string; verified: string; notVerified: string; colon: string };
  sources: Record<string, { title: string; short: string; url: string; verified: string | null }>;
  destEntry: Record<string, DestEntry>;
  destNames: Record<string, string>;
  /** English to reader's language for engine text; empty for en and zh. */
  tr: Record<string, string>;
  countryBase: string;
}

const esc = (x: string) => x.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function initChecker(data: CheckerData) {
  const C = checkerCopy(data.lang);
  const lang = data.lang;
  const tr = (en: string) => data.tr[en] ?? en;
  const say = (x: { en: string; zh: string }) => (lang === 'zh' ? x.zh : lang === 'en' ? x.en : tr(x.en));
  const $ = (id: string) => document.getElementById(id)!;
  const form = $('avr-form') as HTMLFormElement;
  const track = (name: string, props?: Record<string, string>) => {
    const p = (window as unknown as { plausible?: (n: string, o?: object) => void }).plausible;
    if (p) p(name, props ? { props } : undefined);
  };

  /** Radio groups that are on screen and still unanswered. Nothing is assumed for the user. */
  function missing(): string[] {
    const out: string[] = [];
    form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-q]').forEach((fs) => {
      if (fs.hidden) return;
      const name = fs.dataset.q!;
      if (!fs.querySelector(`input[name="${name}"]:checked`)) out.push(name);
    });
    return out;
  }
  const visibleQuestions = () => Array.from(form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-q]')).filter((f) => !f.hidden).length;

  /** Answers so far, with the usual answer filled in for anything not answered yet. */
  function read(): AvrInput {
    const fd = new FormData(form);
    const o: Record<string, unknown> = { ...DEFAULT_INPUT };
    for (const f of FIELDS) {
      const v = fd.get(f);
      if (v != null && v !== '') o[f] = v;
    }
    o.tripDays = Number(fd.get('tripDays'));
    o.secondNationality = fd.get('secondNationality') ?? '';
    return o as unknown as AvrInput;
  }

  function sync() {
    const v = read();
    const show = (sel: string, on: boolean) => form.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.hidden = !on));
    show('[data-student]', STUDENT_ANY.includes(v.status));
    show('[data-show="F-1"]', v.status === 'F-1');
    show('[data-needs-visa]', v.visaStamp !== 'none');
    show('[data-show-unexpired]', v.visaStamp === 'unexpired');
    show('[data-show-opt]', v.status === 'F-1' && new FormData(form).get('onOpt') === 'yes');
  }

  function destFor(input: AvrInput): { d: DestEntry; entry: EntryResult } | undefined {
    const d = data.destEntry[input.destination];
    if (!d || input.nationality !== 'CN') return undefined;
    return { d, entry: destinationEntry({ status: liveStatus(d), expired_us_visa_ok: d.expiredOk }, input.visaStamp, input.visaEntries) };
  }

  function headline(input: AvrInput) {
    const r = evaluate(input);
    const dest = destFor(input);
    const pv = dest ? presentVerdict(r.verdict, dest.entry, { en: dest.d.name, zh: dest.d.name }) : { cls: r.verdict };
    return { r, dest, cls: pv.cls, text: pv.text ? inLang(lang, pv.text, tr) : data.ui.verdict[r.verdict] };
  }

  function updateQuick() {
    const input = read();
    const ok = (document.getElementById('tripDays') as HTMLInputElement).checkValidity();
    const miss = missing().length;
    const total = visibleQuestions();
    const h = headline(input);
    document.querySelectorAll<HTMLElement>('[data-quick]').forEach((box) => {
      const v = box.querySelector<HTMLElement>('.verdict')!;
      v.className = `verdict compact v-${h.cls}`;
      v.querySelector('strong')!.textContent = ok ? h.text : C.daysError;
      box.querySelector<HTMLElement>('.quick-note')!.textContent = miss ? C.quickAssumes(miss) : C.quickDone;
      const bar = box.querySelector<HTMLElement>('.progress span');
      if (bar) bar.style.width = `${Math.round(((total - miss) / Math.max(total, 1)) * 100)}%`;
      const label = box.querySelector<HTMLElement>('.progress-label');
      if (label) label.textContent = C.progress(total - miss, total);
    });
  }

  function cite(ids: string[], dates: Set<string>) {
    return ids
      .map((id) => {
        const s = data.sources[id];
        if (s.verified) dates.add(s.verified);
        const when = s.verified ? `${data.ui.verified} ${s.verified}` : data.ui.notVerified;
        const flag = s.verified ? '' : ` (${data.ui.notVerified})`;
        return `<a href="${s.url}" target="_blank" rel="noopener" title="${esc(s.title)}. ${esc(when)}">${esc(s.short)}</a>${flag}`;
      })
      .join('; ');
  }

  function render(scroll: boolean) {
    const input = read();
    const { r, dest, cls, text } = headline(input);
    $('avr-empty').hidden = true;
    const out = $('avr-output');
    out.hidden = false;
    const vEl = $('avr-verdict');
    vEl.className = `verdict v-${cls}`;
    vEl.dataset.verdict = r.verdict;
    const h2 = vEl.querySelector('h2')!;
    h2.textContent = text;
    vEl.querySelectorAll('.trip-line').forEach((n) => n.remove());
    if (scroll) track('Verdict', { verdict: r.verdict });
    document.dispatchEvent(new CustomEvent('avr:result'));
    const dates = new Set<string>();
    const order = { fail: 0, check: 1, ok: 2, info: 3 } as const;
    const reasons = r.reasons.filter((x) => r.verdict !== 'not_eligible' || x.effect !== 'ok').slice().sort((a, b) => order[a.effect] - order[b.effect]);
    $('avr-reasons').innerHTML = reasons
      .map((x) => `<li class="${x.effect}" data-reason="${x.id}"><span class="tag ${x.effect}">${esc(data.ui.effect[x.effect])}</span>${esc(say(x))}<div class="cite">${data.ui.sources}${data.ui.colon}${cite(x.sources, dates)}</div></li>`)
      .join('');

    const destWrap = $('avr-dest');
    const destBody = $('avr-dest-body');
    if (dest) {
      const { d, entry } = dest;
      destWrap.hidden = false;
      const nm = { en: d.name, zh: d.name };
      const msg = entryText(entry, nm);
      const tag = entryTag(entry, nm);
      const tone = entry === 'needs_visa' ? 'fail' : entry === 'check' ? 'check' : 'ok';
      if (cls === r.verdict && (entry === 'needs_visa' || entry === 'check')) {
        const line = document.createElement('p');
        line.className = 'trip-line';
        line.dataset.tripWarning = entry;
        line.textContent = entry === 'needs_visa' ? C.tripNeedsVisa(d.name) : C.tripCheck(d.name);
        vEl.appendChild(line);
      }
      dates.add(d.verified);
      const links = [d.applyUrl && entry === 'needs_visa' ? `<a href="${esc(d.applyUrl)}" target="_blank" rel="noopener">${esc(C.applyLink)}</a>` : '', d.timesUrl && entry === 'needs_visa' ? `<a href="${esc(d.timesUrl)}" target="_blank" rel="noopener">${esc(C.timesLink)}</a>` : ''].filter(Boolean);
      const apply = links.length ? `<p class="next-links">${links.join('')}</p>` : '';
      const next = entry === 'needs_visa' || entry === 'check'
        ? `<div class="next-step"><strong>${esc(C.nextTitle)}</strong><p>${esc(entry === 'needs_visa' ? C.nextVisa(d.name) : C.nextCheck(d.name))} <a href="${esc(d.sourceUrl)}" target="_blank" rel="noopener">${esc(d.sourceName)}</a></p>${apply}</div>`
        : '';
      destBody.innerHTML = `<p data-entry="${entry}"><span class="tag ${tone}">${esc(inLang(lang, tag, tr))}</span><strong>${esc(inLang(lang, msg, tr))}</strong></p>${next}<p class="small">${esc(d.text)} <a href="${data.countryBase}${d.slug}/">${esc(C.detailsLink)}</a></p>`;
    } else if (input.nationality !== 'CN' && data.destNames[input.destination]) {
      destWrap.hidden = false;
      destBody.innerHTML = `<p class="small" data-entry="other-passport">${esc(C.destOther(data.destNames[input.destination]))}</p>`;
    } else destWrap.hidden = true;

    const listWrap = $('avr-checklist-wrap');
    if (r.verdict === 'eligible' || r.verdict === 'check') {
      listWrap.hidden = false;
      $('avr-checklist').innerHTML = checklist(input)
        .map((i) => `<li>${esc(say(i))}<div class="cite">${cite(i.sources, dates)}</div></li>`)
        .join('');
    } else listWrap.hidden = true;

    const sorted = [...dates].sort();
    $('avr-verified').textContent = sorted.length === 0 ? '' : sorted.length === 1 ? C.verifiedAll(sorted[0]) : C.verifiedRange(sorted[0], sorted[sorted.length - 1]);

    const params = new URLSearchParams();
    for (const f of FIELDS) params.set(f, String((input as unknown as Record<string, unknown>)[f] ?? ''));
    history.replaceState(null, '', `#${params.toString()}`);
    const box = $('avr-result');
    const top = box.getBoundingClientRect().top;
    if (scroll && (top < 0 || top > window.innerHeight * 0.6)) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    h2.focus({ preventScroll: true });
  }

  function markMissing(names: string[]) {
    form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-q]').forEach((fs) => {
      const bad = names.includes(fs.dataset.q!);
      fs.classList.toggle('is-missing', bad);
      fs.querySelector('.field-error.q-missing')?.toggleAttribute('hidden', !bad);
    });
    const sum = $('avr-missing');
    sum.hidden = names.length === 0;
    sum.textContent = names.length ? C.missingSummary(names.length) : '';
  }

  /** Returns 'full' when every answer in the link was valid, 'partial' when some were, 'none' otherwise. */
  function restore(): 'full' | 'partial' | 'none' {
    if (location.hash.length < 2) return 'none';
    const params = new URLSearchParams(location.hash.slice(1));
    let applied = 0;
    for (const f of FIELDS) {
      const v = params.get(f);
      if (v == null) continue;
      const el = form.elements.namedItem(f);
      if (el instanceof RadioNodeList) {
        const radio = Array.from(el).find((r) => (r as HTMLInputElement).value === v) as HTMLInputElement | undefined;
        if (radio) { radio.checked = true; applied++; }
      } else if (el instanceof HTMLSelectElement) {
        if (Array.from(el.options).some((o) => o.value === v)) { el.value = v; applied++; }
      } else if (el instanceof HTMLInputElement) {
        el.value = v;
        if (el.checkValidity()) applied++;
      }
    }
    if (applied === FIELDS.length) return 'full';
    return applied > 0 ? 'partial' : 'none';
  }

  const days = $('tripDays') as HTMLInputElement;
  const daysOk = () => {
    const ok = days.checkValidity();
    $('days-error').hidden = ok;
    days.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const complete = () => days.checkValidity() && missing().length === 0;

  // Keep a shown result in step with the answers, so a stale verdict never stays on screen.
  form.addEventListener('change', () => {
    sync();
    if (form.querySelector('.is-missing')) markMissing(missing().filter((n) => form.querySelector(`fieldset[data-q="${n}"].is-missing`)));
    updateQuick();
    const out = $('avr-output');
    if (!out.hidden) {
      if (complete()) render(false);
      else { out.hidden = true; $('avr-empty').hidden = false; }
    }
  });
  days.addEventListener('input', () => {
    const out = $('avr-output');
    updateQuick();
    if (!daysOk()) {
      if (!out.hidden) { out.hidden = true; $('avr-empty').hidden = false; }
    } else if (out.hidden && complete() && location.hash.length > 1) render(false);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!daysOk()) { days.focus(); return; }
    const miss = missing();
    markMissing(miss);
    if (miss.length) {
      form.querySelector<HTMLInputElement>(`fieldset[data-q="${miss[0]}"] input`)?.focus();
      return;
    }
    render(true);
  });
  form.addEventListener('reset', () => {
    setTimeout(() => {
      sync();
      markMissing([]);
      $('avr-output').hidden = true;
      $('avr-empty').hidden = false;
      daysOk();
      updateQuick();
      history.replaceState(null, '', location.pathname);
    });
  });
  $('avr-copy').addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    try {
      await navigator.clipboard.writeText(location.href);
      track('Copy Link');
      const old = btn.textContent;
      btn.textContent = btn.dataset.done!;
      setTimeout(() => (btn.textContent = old), 2000);
    } catch {
      const f = $('avr-link') as HTMLInputElement;
      f.value = location.href;
      f.hidden = false;
      f.select();
    }
  });

  /** Applies the answers in the URL hash. Runs on load and again when a link is pasted into an open tab. */
  function openFromHash() {
    const restored = restore();
    sync();
    updateQuick();
    $('avr-link-note').hidden = true;
    if (restored === 'full' && complete()) {
      render(false);
      track('Shared Open');
      $('avr-result').scrollIntoView({ block: 'start' });
    } else if (restored !== 'none') {
      $('avr-link-note').hidden = false;
      daysOk();
    }
  }
  openFromHash();
  // replaceState in render() does not fire this, so it only runs for a hash the reader brought in.
  window.addEventListener('hashchange', openFromHash);
}
