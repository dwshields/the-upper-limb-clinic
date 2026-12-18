import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL and BASE_PATH via environment variables in GitHub Actions,
// or update `site` below once your custom domain (www.theupperlimbclinic.co.uk) is connected.
const site = process.env.SITE_URL || 'https://www.theupperlimbclinic.co.uk';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
