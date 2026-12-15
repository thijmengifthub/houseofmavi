import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource-variable/jost';
import '../styles/main.css';

import { initLayout } from './layout.js';
import { initList } from './inquiry.js';
import { initMotion } from './motion.js';

const pages = {
  home: () => import('./pages/home.js'),
  collection: () => import('./pages/collection.js'),
  product: () => import('./pages/product.js'),
  inspiratie: () => import('./pages/inspiratie.js'),
  samenwerken: () => import('./pages/samenwerken.js'),
  verkooppunten: () => import('./pages/verkooppunten.js'),
  dealer: () => import('./pages/dealer.js'),
};

async function boot() {
  initLayout();
  initList();
  const page = document.body.dataset.page;
  if (pages[page]) {
    const mod = await pages[page]();
    await mod.init?.();
  }
  initMotion();
}

boot();
