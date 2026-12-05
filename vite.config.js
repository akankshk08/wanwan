import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Reuse the production security headers from vercel.json for `npm run preview`,
// so the Content-Security-Policy is exercised locally before deploying.
const prodHeaders = Object.fromEntries(
  JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')).headers[0].headers.map((h) => [h.key, h.value]),
);
delete prodHeaders['Strict-Transport-Security'];
const previewHeaders = { ...prodHeaders, 'Content-Security-Policy': prodHeaders['Content-Security-Policy'].replace('; upgrade-insecure-requests', '') };

export default defineConfig({
  plugins: [react()],
  preview: { headers: previewHeaders },
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: { manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] } },
    },
  },
});
