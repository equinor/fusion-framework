import { defineConfig } from 'astro/config';

import { siteBase } from './src/lib/site-base';
import { thirdPartyNoticesPlugin } from './src/lib/third-party-notices-plugin';

export default defineConfig({
  site: 'https://equinor.github.io',
  base: siteBase,
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-high-contrast',
      },
      transformers: [
        {
          // Match JSX tags to the example's violet identifiers in both high-contrast themes.
          preprocess(_code, options) {
            options.colorReplacements = { '#024c1a': '#622cbc', '#72f088': '#dbb7ff' };
          },
        },
      ],
    },
  },
  vite: {
    optimizeDeps: {
      include: ['mermaid'],
    },
    plugins: [thirdPartyNoticesPlugin()],
  },
});
