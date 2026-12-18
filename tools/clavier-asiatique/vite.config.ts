/**
 * Clavier chinois et japonais : page HTML autonome (un seul fichier, hors ligne), construite à partir du code d'Abbon.
 * `npm run clavier-asiatique` → dist/clavier-asiatique/clavier-asiatique.html (voir pack.ts).
 */
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  base: './',
  plugins: [svelte({ configFile: false })],
  resolve: { alias: { $lib: fileURLToPath(new URL('../../src/lib', import.meta.url)) } },
  build: {
    outDir: fileURLToPath(new URL('../../dist/clavier-asiatique/build', import.meta.url)),
    emptyOutDir: true,
    assetsInlineLimit: 100_000_000, // polices dans le CSS
    cssCodeSplit: false,
    modulePreload: false,
    chunkSizeWarningLimit: 4000, // une seule page, tout compris
    rolldownOptions: { output: { codeSplitting: false } }, // un seul script
  },
});
