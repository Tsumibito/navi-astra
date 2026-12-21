import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { previewMedia } from './scripts/preview-media.mjs';

// https://docs.astro.build
export default defineConfig({
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    server: { proxy: { '/media/': { bypass: previewMedia } } },
    preview: { proxy: { '/media/': { bypass: previewMedia } } },
    resolve: {
      alias: { '~': path.resolve(process.cwd(), 'src') },
    },
  },
});
