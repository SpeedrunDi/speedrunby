// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://speedrunby.pages.dev',
  output: 'static',
  compressHTML: true,
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // the print pages are noindex helpers for the CV PDF
      filter: (page) => !page.includes('/cv'),
      i18n: {
        defaultLocale: 'ru',
        locales: { ru: 'ru-RU', en: 'en-US' },
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      // the strict CSP (script-src 'self') forbids inline scripts —
      // never let tiny chunks get inlined into the HTML. Astro's own output
      // goes to /_astro/; /assets/ belongs to the design kit's plain files.
      assetsInlineLimit: 0,
    },
  },
});
