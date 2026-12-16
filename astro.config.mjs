import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fpmartinez10.github.io',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
