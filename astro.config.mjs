// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL to the real domain when building for production.
// Canonical URLs, Open Graph tags, robots.txt and the sitemap all use it.
// On Vercel it falls back to the project's own production address.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/photo-credits') })],
  vite: { plugins: [tailwindcss()] },
});
