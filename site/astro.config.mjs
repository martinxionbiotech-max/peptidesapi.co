// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://peptidesapi.co',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
