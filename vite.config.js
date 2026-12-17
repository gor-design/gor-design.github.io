import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative URLs, so the site works at any GitHub Pages path (/repo-name/ or /).
  base: './',
  plugins: [react()],
});
