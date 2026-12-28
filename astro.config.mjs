import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = (process.env.BASE_PATH ?? '/madalab').replace(/\/$/, '') || '/';
const legacy = ['/analisis-clinicos/', '/preparacion/', '/preguntas-frecuentes/', '/404/'];
export default defineConfig({
  site: process.env.SITE_URL || 'https://pedrochiozza5.github.io',
  base,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  integrations: [sitemap({
    filter: (page) => !legacy.some((route) => new URL(page).pathname === (base === '/' ? '' : base) + route),
  })],
});
