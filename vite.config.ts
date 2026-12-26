import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages sub-paths, Netlify or a custom domain.
export default defineConfig({
  base: './',
});
