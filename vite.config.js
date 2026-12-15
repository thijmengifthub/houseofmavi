import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

// Kleine HTML-include: <!-- include:header --> wordt vervangen door partials/header.html.
// In een CMS (bijv. WordPress, Craft, Statamic) worden dit gewone template-partials.
const includePartials = () => ({
  name: 'html-partials',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      return html.replace(/<!--\s*include:([\w-]+)\s*-->/g, (_, name) =>
        readFileSync(resolve(__dirname, `partials/${name}.html`), 'utf8')
      );
    },
  },
  handleHotUpdate({ file, server }) {
    if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
  },
});

const pages = ['index', 'indoor', 'outdoor', 'product', 'inspiratie', 'over', 'samenwerken', 'verkooppunten', 'dealer'];

export default defineConfig({
  base: './',
  plugins: [includePartials()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}.html`)])),
    },
  },
});
