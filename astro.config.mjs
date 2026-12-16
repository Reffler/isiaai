// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves the site at https://reffler.github.io/isiaai/, everything else (local work) at the root.
// With a custom domain: set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://reffler.github.io',
  base: process.env.GITHUB_ACTIONS ? '/isiaai/' : '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
