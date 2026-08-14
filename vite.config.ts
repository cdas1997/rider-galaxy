import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the build deployable on any static host,
// including sub-path hosting like GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Product photos are shared as links inside WhatsApp messages;
        // spaces/parentheses in the raw filenames would break WhatsApp's
        // URL detection, so emit clean kebab-case asset names.
        assetFileNames: (assetInfo) => {
          const original = assetInfo.names?.[0] ?? 'asset';
          const dot = original.lastIndexOf('.');
          const base = dot === -1 ? original : original.slice(0, dot);
          const ext = dot === -1 ? '' : original.slice(dot);
          const clean = base
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
          return `assets/${clean}-[hash]${ext}`;
        },
      },
    },
  },
});
