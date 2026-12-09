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
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  vite: {
    optimizeDeps: {
      include: ['mermaid'],
    },
    plugins: [thirdPartyNoticesPlugin()],
  },
});
