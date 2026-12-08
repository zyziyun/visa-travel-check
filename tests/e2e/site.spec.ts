import { test, expect, type Page } from '@playwright/test';
import { DEFAULT_INPUT } from '../../src/core/logic/avr';

/** Answers every question still open with the usual answer, then submits. The form never assumes these itself. */
async function submit(page: Page, label = 'See my result') {
  await page.evaluate((defaults) => {
    document.querySelectorAll<HTMLFieldSetElement>('fieldset[data-q]').forEach((fs) => {
      if (fs.hidden) return;
      const name = fs.dataset.q!;
      if (fs.querySelector(`input[name="${name}"]:checked`)) return;
      const r = fs.querySelector<HTMLInputElement>(`input[name="${name}"][value="${(defaults as Record<string, string>)[name]}"]`);
      if (r) r.checked = true;
    });
  }, DEFAULT_INPUT as unknown as Record<string, string>);
  await page.getByRole('button', { name: label }).click();
}

test.describe('checker', () => {
  test('default answers: Chinese F-1 to Mexico is eligible to return but warned about entering Mexico', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('note').first()).toContainText('Not legal advice');
    await submit(page);
    const verdict = page.locator('#avr-verdict');
    await expect(verdict).toHaveAttribute('data-verdict', 'eligible');
    await expect(verdict.locator('h2')).toContainText('you need a visa for Mexico first');
    await expect(page.locator('[data-entry="needs_visa"]')).toBeVisible();
    await expect(page.locator('#avr-checklist li').first()).toBeVisible();
    // Every reason shows a source, and the result says once when the sources were read.
    const cites = page.locator('#avr-reasons .cite a');
    expect(await cites.count()).toBeGreaterThan(0);
    await expect(cites.first()).toHaveAttribute('title', /Verified 2026-/);
    await expect(page.locator('#avr-verified')).toContainText('2026-');
  });

  test('unanswered questions block the result instead of being assumed', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'See my result' }).click();
    await expect(page.locator('#avr-missing')).toBeVisible();
    await expect(page.locator('#avr-output')).toBeHidden();
    await expect(page.locator('fieldset.is-missing').first()).toBeVisible();
    await expect(page.locator('[data-quick] .quick-note').first()).toContainText('unanswered');
  });

  test('a non-Chinese passport is told the destination half is not covered', async ({ page }) => {
    await page.goto('/');
    await page.selectOption('#nationality', 'IN');
    await submit(page);
    await expect(page.locator('[data-entry="other-passport"]')).toContainText('Chinese passports');
  });

  test('a needs-visa result links the official page as the next step', async ({ page }) => {
    await page.goto('/');
    await submit(page);
    await expect(page.locator('.next-step a')).toHaveAttribute('href', /^https:\/\//);
  });

  test('H-1B to the Bahamas is not eligible', async ({ page }) => {
    await page.goto('/');
    await page.selectOption('#status', 'H-1B');
    await page.selectOption('#destination', 'bahamas');
    await submit(page);
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'not_eligible');
    await expect(page.locator('[data-reason="dest_island_other"]')).toBeVisible();
  });

  test('student-only questions hide for H-1B and the OPT EAD question appears on OPT', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('fieldset[data-student]').first()).toBeVisible();
    await page.selectOption('#status', 'H-1B');
    await expect(page.locator('fieldset[data-student]').first()).toBeHidden();
    await page.selectOption('#status', 'F-1');
    await expect(page.locator('fieldset[data-show-opt]')).toBeHidden();
    await page.locator('input[name="onOpt"][value="yes"]').check();
    await expect(page.locator('fieldset[data-show-opt]')).toBeVisible();
  });

  test('31 days fails, exactly 30 is a check', async ({ page }) => {
    await page.goto('/');
    await page.fill('#tripDays', '31');
    await submit(page);
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'not_eligible');
    await page.fill('#tripDays', '30');
    await submit(page);
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'check');
  });

  test('share link in the hash restores the answers and result', async ({ page }) => {
    await page.goto('/');
    await page.locator('#nationality').selectOption('IR');
    await page.locator('#destination').selectOption('canada');
    await submit(page);
    const shared = page.url();
    await page.goto('/');
    await page.goto(shared);
    await page.reload();
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'not_eligible');
    await expect(page.locator('#nationality')).toHaveValue('IR');
    await expect(page.locator('[data-reason="nationality_sst"]')).toBeVisible();
  });

  test('an incomplete share link fills the form but shows no verdict', async ({ page }) => {
    await page.goto('/#destination=bahamas&tripDays=abc');
    await expect(page.locator('#avr-link-note')).toBeVisible();
    await expect(page.locator('#avr-output')).toBeHidden();
    await expect(page.locator('#destination')).toHaveValue('bahamas');
  });

  test('invalid trip length blocks the result', async ({ page }) => {
    await page.goto('/');
    for (const v of ['', '0', '-3', '2.5', '400']) {
      await page.locator('#tripDays').fill(v);
      await submit(page);
      await expect(page.locator('#days-error')).toBeVisible();
      await expect(page.locator('#avr-output')).toBeHidden();
    }
  });

  test('a shown result updates when an answer changes', async ({ page }) => {
    await page.goto('/');
    await page.locator('#nationality').selectOption('IN');
    await submit(page);
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'eligible');
    await page.locator('#destination').selectOption('other');
    await expect(page.locator('#avr-verdict')).toHaveAttribute('data-verdict', 'not_eligible');
    expect(page.url()).toContain('destination=other');
  });

  test('the result is on screen after submit', async ({ page }) => {
    await page.goto('/');
    await submit(page);
    await expect(page.locator('#avr-verdict h2')).toBeInViewport();
  });

  test('a Chinese passport with an expired visa going to Mexico is not shown green', async ({ page }) => {
    await page.goto('/');
    await submit(page);
    await expect(page.locator('#avr-verdict')).toHaveClass(/v-check/);
    await expect(page.locator('[data-entry="needs_visa"]')).toBeVisible();
  });

  test('start over clears the result and the hash', async ({ page }) => {
    await page.goto('/');
    await submit(page);
    await page.getByRole('button', { name: 'Start over' }).click();
    await expect(page.locator('#avr-output')).toBeHidden();
    await expect(page.locator('#avr-empty')).toBeVisible();
    expect(new URL(page.url()).hash).toBe('');
  });

  test('Chinese page works end to end', async ({ page }) => {
    await page.goto('/zh/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.getByRole('note').first()).toContainText('不构成法律意见');
    await submit(page, '查看结果');
    await expect(page.locator('#avr-verdict h2')).toHaveText('回美国大概率没问题，但去墨西哥要先办签证');
  });
});

test.describe('country table and pages', () => {
  test('every row has a source link and a verified date', async ({ page }) => {
    await page.goto('/countries/');
    const rows = page.locator('#ctable tbody tr');
    const n = await rows.count();
    expect(n).toBeGreaterThanOrEqual(40);
    for (let i = 0; i < n; i++) {
      const last = rows.nth(i).locator('td').last();
      await expect(last.locator('a')).toHaveAttribute('href', /^https:\/\//);
      await expect(last).toContainText(/Verified \d{4}-\d{2}-\d{2}/);
    }
  });

  test('filters narrow the table and show an empty state', async ({ page }) => {
    await page.goto('/countries/');
    await page.fill('#q', 'argentina');
    await expect(page.locator('#ctable tbody tr:visible')).toHaveCount(1);
    await page.fill('#q', 'zzzz');
    await expect(page.locator('#noresult')).toBeVisible();
  });

  test('unverified rows say so', async ({ page }) => {
    await page.goto('/countries/guatemala/');
    await expect(page.locator('main')).toContainText('Unverified, check embassy');
  });

  test('country and scenario pages exist in both languages with hreflang', async ({ page }) => {
    for (const path of ['/countries/mexico/', '/zh/countries/mexico/', '/scenarios/h1b-expired-visa-bahamas/', '/zh/scenarios/f1-expired-visa-bahamas/']) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await expect(page.locator('link[hreflang="zh-CN"]')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
    }
  });

  test('scenario page verdict matches the engine', async ({ page }) => {
    await page.goto('/scenarios/h1b-expired-visa-bahamas/');
    await expect(page.locator('.verdict').first()).toHaveAttribute('data-verdict', 'not_eligible');
    await page.goto('/scenarios/f1-cap-gap-travel/');
    await expect(page.locator('.verdict').first()).toHaveAttribute('data-verdict', 'not_eligible');
  });

  test('language switch goes to the same page', async ({ page }) => {
    await page.goto('/countries/peru/');
    await page.getByRole('link', { name: '中文' }).click();
    await expect(page).toHaveURL(/\/zh\/countries\/peru\/$/);
  });
});

test('no placeholder ad or affiliate markup in the production build', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.ad-slot')).toHaveCount(0);
  await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);
  const html = await page.content();
  expect(html).not.toContain('XXXX');
});

test('robots, sitemap and 404', async ({ request, page }) => {
  expect((await request.get('/robots.txt')).status()).toBe(200);
  const sm = await request.get('/sitemap-0.xml');
  expect(sm.status()).toBe(200);
  expect(await sm.text()).toContain('/zh/countries/mexico/');
  const res = await page.goto('/no-such-page/');
  expect(res?.status()).toBe(404);
});

test('change log page, RSS feed and follow box under the verdict', async ({ request, page }) => {
  const rss = await request.get('/changes.xml');
  expect(rss.status()).toBe(200);
  const xml = await rss.text();
  expect(xml).toContain('<rss');
  expect(xml).toContain('fam.state.gov');
  await page.goto('/zh/changes/');
  await expect(page.locator('ol.changes > li')).toHaveCount(6);
  await page.goto('/');
  await submit(page);
  await expect(page.locator('#avr-output .follow a[href="/changes.xml"]')).toBeVisible();
});

test('Chinese country pages have no long English runs outside quotes and notes', async ({ page }) => {
  for (const slug of ['mexico', 'argentina', 'british-virgin-islands', 'japan']) {
    await page.goto(`/zh/countries/${slug}/`);
    const text = await page.locator('main .facts').innerText();
    expect(text, slug).not.toMatch(/[A-Za-z]+( [A-Za-z,.]+){6,}/);
  }
});

test('the zh home island list has no English stay text', async ({ page }) => {
  await page.goto('/zh/');
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/days|Sources conflict|Up to/);
});

test('opening a full share link shows the result on screen', async ({ page }) => {
  await page.goto('/');
  await submit(page);
  const shared = page.url();
  await page.goto('about:blank');
  await page.goto(shared);
  await expect(page.locator('#avr-verdict h2')).toBeInViewport();
});

test('scenario pages show the same headline as the checker for the same answers', async ({ page }) => {
  for (const slug of ['f1-expired-visa-mexico', 'f1-expired-visa-canada', 'h1b-expired-visa-mexico']) {
    await page.goto(`/scenarios/${slug}/`);
    const scen = (await page.locator('.verdict h2').first().innerText()).trim();
    const cls = await page.locator('.verdict').first().getAttribute('class');
    const link = await page.locator('a[href^="/#"]').first().getAttribute('href');
    await page.goto(link!);
    await expect(page.locator('#avr-verdict h2')).toHaveText(scen);
    expect(await page.locator('#avr-verdict').getAttribute('class')).toBe(cls);
  }
});

test('country pages carry no raw research notes', async ({ page }) => {
  for (const path of ['/countries/mexico/', '/zh/countries/north-macedonia/', '/zh/countries/oman/']) {
    await page.goto(path);
    const text = await page.locator('main').innerText();
    expect(text, path).not.toMatch(/expired_us_visa_ok|fetched today|re-check before publishing|verified today/i);
  }
});

test('a shared result draws no focus ring around the verdict', async ({ page }) => {
  await page.goto('/');
  await submit(page);
  const shared = page.url();
  await page.goto('about:blank');
  await page.goto(shared);
  const h2 = page.locator('#avr-verdict h2');
  await expect(h2).toBeFocused();
  expect(await h2.evaluate((e) => getComputedStyle(e).outlineStyle + '|' + getComputedStyle(e).boxShadow)).toBe('none|none');
});
