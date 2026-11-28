import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project repositories below /<repository>/.
const pagesBase = process.env.GITHUB_REPOSITORY?.split('/')[1];

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === 'true' && pagesBase ? `/${pagesBase}/` : '/',
});
