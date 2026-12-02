import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://site.zerocruft.workers.dev',
  trailingSlash: 'never',
  image: {
    service: passthroughImageService(),
  },
  integrations: [
    sitemap(),
    mdx(),
    react(),
  ],
});
