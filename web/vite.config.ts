
/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// ARCHITECTURE.md §4. No deployment: dist/ is produced locally only.
export default defineConfig({
  base: '/my-portfolio/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
  // Content tests read these project docs to compare CV text. Only these are allowed outside web/
  // (never unpublished/). Affects the local dev/test server only, not the built site.
  server: { fs: { allow: ['.', '../BRD.md', '../DESIGN.md', '../stories'] } },
});
