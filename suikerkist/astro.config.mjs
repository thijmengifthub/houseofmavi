// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // sharp is standaard; afbeeldingen worden bij de build geoptimaliseerd.
    responsiveStyles: false,
  },
  devToolbar: { enabled: false },
});
