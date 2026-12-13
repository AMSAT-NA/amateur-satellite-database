import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// One static page (index.html) with one Svelte component, built to _dist/ for
// Cloudflare Pages. Files in public/ are copied as-is, so their URLs are
// stable (the social image URL in index.html relies on that).
export default defineConfig({
  plugins: [
    svelte(),
    {
      // Fill the copyright year in the footer at build time.
      name: 'build-year',
      transformIndexHtml: (html) =>
        html.replaceAll('%BUILD_YEAR%', String(new Date().getFullYear())),
    },
  ],
  build: {
    outDir: '_dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
});
