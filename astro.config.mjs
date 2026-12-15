import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.mimicimmersive.com',
  base: process.env.PREVIEW_BASE || '/',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' }
});
