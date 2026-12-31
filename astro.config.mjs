import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writing } from './src/data/writing.js';

/* Unlisted essays, and superseded versions kept at their own address (noindex). */
const hidden = [
  ...writing.filter((entry) => entry.hidden).map((entry) => entry.href),
  '/writing/mine-or-yours/v1/',
  '/writing/mine-or-yours/v2/',
];

export default defineConfig({
  site: 'https://dracoxu.com',
  output: 'static',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  /* 404 is served by the Worker, not crawled as a page. */
  integrations: [sitemap({
    // The standalone simulation in public/ is outside Astro's page tree.
    customPages: ['https://dracoxu.com/icarus/'],
    filter: (page) => !page.endsWith('/404/') && !hidden.some((href) => page.endsWith(href)),
  })],
});
