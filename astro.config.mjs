// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at its own subdomain, medic-time.poweredbyghosts.com,
// so pages are built at the root (no base path).
export default defineConfig({
  site: 'https://medic-time.poweredbyghosts.com',
  trailingSlash: 'ignore',
  markdown: {
    // Plain code blocks styled by global.css, so they follow light and dark mode.
    syntaxHighlight: false,
  },
  build: {
    // One small stylesheet: inline it so each page is a single request.
    inlineStylesheets: 'always',
  },
});
