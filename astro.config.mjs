// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production: GitHub Pages project site. Override for local QA with SITE/BASE env vars:
//   BASE=/ npm run build   → serve dist at the root
const SITE = process.env.SITE || 'https://fatihdurmayaz.github.io';
const BASE = process.env.BASE ?? '/arimis-koltuk';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});
