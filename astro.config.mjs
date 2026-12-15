import { defineConfig } from 'astro/config';

// cannafinance.co will be served from GitHub Pages. Until the custom domain is
// pointed at Pages, the deploy workflow passes the Pages address and base path
// (for example https://uueird.github.io and /CannaFinance) through SITE and BASE_PATH.
export default defineConfig({
  site: process.env.SITE || 'https://cannafinance.co',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
});
