// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.sophias-gardens.co.uk',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto', format: 'directory' },
  // Images: Astro + sharp emit AVIF/WebP at responsive widths with width/height set (no CLS).
  image: { layout: 'constrained', responsiveStyles: true },
  compressHTML: true,
});
