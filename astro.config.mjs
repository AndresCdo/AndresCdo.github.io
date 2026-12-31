import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://andrescdo.github.io',
  base: '/',
  trailingSlash: 'always',

  integrations: [
    sitemap(),
  ],

  // Downloaded at build time and served from this site: no third-party font
  // requests at runtime. Each family is exposed as the CSS variable named here.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Chivo',
      cssVariable: '--font-chivo',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Chivo Mono',
      cssVariable: '--font-chivo-mono',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },

  build: {
    // Inline small assets to reduce round-trips
    inlineStylesheets: 'auto',
  },

  vite: {
    build: {
      // Keep legacy `(max-width: …)` media queries instead of the Media
      // Queries Level 4 range syntax, which older browsers ignore entirely.
      cssTarget: ['safari15', 'chrome100', 'firefox100'],
    },
  },
});
