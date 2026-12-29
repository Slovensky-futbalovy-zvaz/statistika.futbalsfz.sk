// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Čisto statický web (ADR-0001), hosting Vercel (ADR-0006).
// Interaktívne prvky = React islands (ADR-0007). Dáta z ../data pri builde (data.ts).
export default defineConfig({
  site: 'https://statistika.futbalsfz.sk',
  // Astro 7 má predvolené 'jsx', ktoré vypúšťa medzery medzi riadkovými prvkami.
  compressHTML: true,
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Vite 8 inak vypustí prefixy pre starší Safari (napr. -webkit-backdrop-filter).
    build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
  },
});
