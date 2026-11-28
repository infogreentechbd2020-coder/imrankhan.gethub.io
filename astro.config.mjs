// @ts-check
import { defineConfig } from 'astro/config';

/*
 * GITHUB PAGES SETTINGS — edit these two lines before you publish.
 *
 * 1. If your repository is named  <username>.github.io
 *      site: 'https://<username>.github.io'
 *      base: '/'
 *
 * 2. If your repository has any other name, e.g. "portfolio"
 *      site: 'https://<username>.github.io'
 *      base: '/portfolio'
 *
 * 3. If you later connect a custom domain (e.g. imrankhan.design)
 *      site: 'https://imrankhan.design'
 *      base: '/'
 */
export default defineConfig({
  site: 'https://your-username.github.io',
  base: '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
