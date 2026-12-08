import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Real last-modified dates, keyed by URL (format: 'YYYY-MM-DD').
// Add an entry only when you know the date the page's content actually changed.
// Pages not listed here get no <lastmod>, which is better than a wrong one.
const LASTMOD = {
  // 'https://klair.ca/blog/choosing-between-microsoft-365-and-google-workspace-for-alberta-businesses/': '2026-11-20',
  // 'https://klair.ca/blog/what-does-managed-it-cost-for-a-10-person-office-in-alberta/': '2026-12-04',
};

export default defineConfig({
  site: 'https://klair.ca',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const excluded = ['admin-blog', 'dashboard', 'dashboard-demo', 'login', 'monitoring-live'];
        const path = new URL(page).pathname.replace(/^\/|\/$/g, ''); // strip leading/trailing slash
        return !excluded.includes(path);
      },
      serialize(item) {
        const lastmod = LASTMOD[item.url];
        if (lastmod) item.lastmod = new Date(lastmod).toISOString();
        return item;
      },
    }),
  ],
  output: 'static',
});