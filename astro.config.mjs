import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://samnic-resort-dagat-t1.pages.dev',
  vite: { plugins: [tailwindcss()] },
});
