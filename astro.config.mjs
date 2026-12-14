import { writeFile } from 'node:fs/promises';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL?.trim() || undefined;
if (site) {
  const url = new URL(site);
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, path, query or fragment.');
  }
}

// Build the sitemap from the rendered routes so new case studies are included automatically.
const indexing = {
  name: 'portfolio-indexing',
  hooks: {
    async 'astro:build:done'({ dir, pages }) {
      const urls = pages.map(({ pathname }) => {
        const location = new URL(pathname, site).href.replaceAll('&', '&amp;');
        return `  <url><loc>${location}</loc></url>`;
      });
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        '</urlset>',
      ].join('\n');
      await writeFile(new URL('sitemap.xml', dir), sitemap + '\n');
      const robots = `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site)}\n`;
      await writeFile(new URL('robots.txt', dir), robots);
    },
  },
};

export default defineConfig({
  site,
  integrations: site ? [react(), indexing] : [react()],
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
