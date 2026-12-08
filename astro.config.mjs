// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// The date the rules were last re-read, so every URL's lastmod moves with a content review.
const lastmod = readFileSync(new URL('./src/config/site.ts', import.meta.url), 'utf8').match(/lastReviewed: '([\d-]+)'/)?.[1];

export default defineConfig({
  site: 'https://visa-travel-check.vercel.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN', fr: 'fr', es: 'es' } },
      serialize(item) {
        if (lastmod) item.lastmod = lastmod;
        const en = item.links?.find((l) => l.lang === 'en');
        if (en) item.links = [...item.links, { lang: 'x-default', url: en.url }];
        return item;
      },
    }),
  ],
});
