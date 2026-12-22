// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL to the real domain when building for production.
// Canonical URLs, Open Graph tags, robots.txt and the sitemap all use it.
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/photo-credits') })],
  vite: { plugins: [tailwindcss()] },
});
