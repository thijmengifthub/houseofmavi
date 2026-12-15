import { PRODUCTS, CATEGORIES, COLLECTIONS, IMAGES } from '../data.js';
import { productCard, esc } from '../components.js';
import { refreshMotion } from '../motion.js';

/**
 * Collectiepagina (indoor/outdoor). Filters werken client-side op voorbeelddata
 * en worden in de URL bewaard (?cat=…&coll=…&mat=…&fin=…), zodat een CMS of
 * zoekindex dezelfde parameters server-side kan afhandelen.
 */
const world = document.body.dataset.world;
const base = PRODUCTS.filter((p) => p.worlds.includes(world));
const KEYS = ['cat', 'coll', 'mat', 'fin'];
const state = Object.fromEntries(KEYS.map((k) => [k, []]));
let sort = 'aanbevolen';

const MOOD = {
  indoor: { img: IMAGES.indoorDining, title: 'De ronde tafel', text: 'Hoe Rami en Rupa samen een eetkamer vormen.', href: './inspiratie.html#lange-tafel' },
  outdoor: { img: IMAGES.outdoorPool, title: 'Aan het water', text: 'Kayu ligbedden in een setting rond het zwembad.', href: './inspiratie.html#zwembad' },
};
const QUOTE = {
  indoor: 'Binnen werkt dezelfde taal als buiten: natuurlijke materialen, ruimte en licht.',
  outdoor: 'Een terras is een kamer zonder plafond. Zo richten we het ook in.',
};

const groups = () => ({
  cat: { label: 'Categorie', options: uniq(base.map((p) => p.category)).map((k) => ({ v: k, l: CATEGORIES[k].label })) },
  coll: { label: 'Collectie', options: uniq(base.map((p) => p.collection)).map((k) => ({ v: k, l: COLLECTIONS[k].name })) },
  mat: { label: 'Materiaal', options: uniq(base.flatMap((p) => p.materials)).map((k) => ({ v: k, l: k })) },
  fin: {
    label: 'Afwerking frame',
    options: uniq(base.flatMap((p) => p.finishes.map((f) => f.id))).map((id) => {
      const f = base.flatMap((p) => p.finishes).find((x) => x.id === id);
      return { v: id, l: f.label, sw: f.swatch };
    }),
  },
});
const uniq = (a) => [...new Set(a)];

const matches = (p, skip) =>
  (skip === 'cat' || !state.cat.length || state.cat.includes(p.category)) &&
  (skip === 'coll' || !state.coll.length || state.coll.includes(p.collection)) &&
  (skip === 'mat' || !state.mat.length || state.mat.some((m) => p.materials.includes(m))) &&
  (skip === 'fin' || !state.fin.length || state.fin.some((f) => p.finishes.some((x) => x.id === f)));

export function init() {
  const params = new URLSearchParams(location.search);
  KEYS.forEach((k) => (state[k] = params.get(k)?.split(',').filter(Boolean) || []));
  renderCatNav();
  renderFilterForm();
  renderCollections();
  bindUI();
  render(false);
}

function renderCatNav() {
  const el = document.querySelector('[data-cat-nav]');
  const cats = groups().cat.options;
  const tile = (v, label, img, count) => `
    <button class="cat-tile" type="button" data-cat="${v}" aria-pressed="false">
      <span class="cat-tile__img"><img src="${img}" alt="" loading="lazy"></span>
      <span>${label} <small>${count}</small></span>
    </button>`;
  el.innerHTML =
    tile('', 'Alles', base[0].image.sm, base.length) +
    cats.map((c) => {
      const items = base.filter((p) => p.category === c.v);
      return tile(c.v, c.l, items[0].image.sm, items.length);
    }).join('');
}

function renderFilterForm() {
  const form = document.querySelector('[data-filter-form]');
  const g = groups();
  form.innerHTML = Object.entries(g).map(([key, grp]) => `
    <fieldset>
      <legend>${grp.label}</legend>
      ${grp.options.map((o) => `
        <label class="check">
          <input type="checkbox" name="${key}" value="${esc(o.v)}">
          ${o.sw ? `<span class="check__sw" style="background:${o.sw}"></span>` : ''}
          <span>${esc(o.l)}</span>
          <small data-opt-count="${key}:${esc(o.v)}"></small>
        </label>`).join('')}
    </fieldset>`).join('');
}

function renderCollections() {
  const el = document.querySelector('[data-coll-strip]');
  const colls = uniq(base.map((p) => p.collection)).slice(0, 3);
  el.innerHTML = colls.map((c) => {
    const p = base.find((x) => x.collection === c);
    return `
    <a class="cstrip" href="?coll=${c}" data-coll-link="${c}" data-reveal>
      <div class="cstrip__img"><img src="${p.life.sm}" alt="" loading="lazy"></div>
      <h3>${COLLECTIONS[c].name}</h3>
      <p>${COLLECTIONS[c].line}</p>
    </a>`;
  }).join('');
}

function bindUI() {
  const drawer = document.querySelector('[data-filters]');
  const scrim = document.querySelector('[data-scrim]');
  const open = (on) => {
    drawer.classList.toggle('is-open', on);
    drawer.setAttribute('aria-hidden', String(!on));
    scrim.classList.toggle('is-on', on);
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) drawer.querySelector('input')?.focus();
  };
  document.querySelector('[data-filters-open]').addEventListener('click', () => open(true));
  drawer.querySelectorAll('[data-filters-close]').forEach((b) => b.addEventListener('click', () => open(false)));
  scrim.addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && open(false));

  drawer.querySelector('[data-filter-form]').addEventListener('change', (e) => {
    const { name, value, checked } = e.target;
    state[name] = checked ? [...state[name], value] : state[name].filter((v) => v !== value);
    render();
  });
  drawer.querySelector('[data-filters-reset]').addEventListener('click', () => { KEYS.forEach((k) => (state[k] = [])); render(); });

  document.querySelector('[data-cat-nav]').addEventListener('click', (e) => {
    const t = e.target.closest('[data-cat]');
    if (!t) return;
    state.cat = t.dataset.cat ? [t.dataset.cat] : [];
    render();
    scrollToGrid();
  });
  document.querySelector('[data-active-filters]').addEventListener('click', (e) => {
    const c = e.target.closest('[data-remove-filter]');
    if (!c) return;
    const [k, v] = c.dataset.removeFilter.split(':');
    state[k] = state[k].filter((x) => x !== v);
    render();
  });
  document.querySelector('[data-sort]').addEventListener('change', (e) => { sort = e.target.value; render(); });
  document.querySelector('[data-coll-strip]').addEventListener('click', (e) => {
    const a = e.target.closest('[data-coll-link]');
    if (!a) return;
    e.preventDefault();
    KEYS.forEach((k) => (state[k] = []));
    state.coll = [a.dataset.collLink];
    render();
    scrollToGrid();
  });
}

function scrollToGrid() {
  const y = document.querySelector('.cat-nav').getBoundingClientRect().top + window.scrollY - 60;
  window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function render(animate = true) {
  let list = base.filter((p) => matches(p));
  if (sort === 'naam') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'collectie') list = [...list].sort((a, b) => a.collection.localeCompare(b.collection));

  // URL bijwerken
  const params = new URLSearchParams();
  KEYS.forEach((k) => state[k].length && params.set(k, state[k].join(',')));
  try { history.replaceState(null, '', params.toString() ? `?${params}` : location.pathname); } catch {}

  // Grid, afgewisseld met een sfeerbeeld en een citaat
  const filtered = KEYS.some((k) => state[k].length);
  const cards = list.map((p) => productCard(p, { reveal: !animate }));
  if (!filtered && cards.length > 3) {
    const m = MOOD[world];
    cards.splice(3, 0, `
      <a class="mood" href="${m.href}" ${animate ? '' : 'data-reveal'}>
        <img src="${m.img.src}" alt="" loading="lazy">
        <div class="mood__body"><p class="small" style="color:rgba(244,239,231,.75)">Inspiratie</p><p class="display display--m" style="color:var(--kalk)">${m.title}</p><p>${m.text}</p><span class="link-arrow">Bekijk de setting <span class="arrow" aria-hidden="true"></span></span></div>
      </a>`);
    if (cards.length > 7) cards.splice(8, 0, `<div class="quote" ${animate ? '' : 'data-reveal'}><p class="display display--m">“${QUOTE[world]}”</p></div>`);
  }
  const grid = document.querySelector('[data-grid]');
  grid.innerHTML = cards.length
    ? cards.join('')
    : `<div class="grid-empty"><p class="display display--m">Geen producten met deze combinatie</p><p class="small">Pas de filters aan of <button class="link-u" type="button" data-filters-reset-inline>wis alle filters</button>.</p></div>`;
  grid.querySelector('[data-filters-reset-inline]')?.addEventListener('click', () => { KEYS.forEach((k) => (state[k] = [])); render(); });
  if (animate) grid.querySelectorAll('.pcard, .mood, .quote').forEach((el, i) => { el.classList.add('is-entering'); el.style.animationDelay = `${Math.min(i, 8) * 50}ms`; });

  // Tellers, checkboxen, chips
  document.querySelector('[data-count]').textContent = `${list.length} ${list.length === 1 ? 'product' : 'producten'}`;
  const nActive = KEYS.reduce((n, k) => n + state[k].length, 0);
  document.querySelector('[data-filter-count]').textContent = nActive ? `(${nActive})` : '';
  document.querySelectorAll('[data-filter-form] input').forEach((i) => (i.checked = state[i.name].includes(i.value)));
  document.querySelectorAll('[data-opt-count]').forEach((el) => {
    const [k, v] = el.dataset.optCount.split(':');
    const n = base.filter((p) => matches(p, k) && ({ cat: p.category === v, coll: p.collection === v, mat: p.materials.includes(v), fin: p.finishes.some((f) => f.id === v) })[k]).length;
    el.textContent = n;
    el.closest('.check').style.opacity = n ? 1 : 0.45;
  });
  document.querySelectorAll('[data-cat]').forEach((t) =>
    t.setAttribute('aria-pressed', String(t.dataset.cat ? state.cat.length === 1 && state.cat[0] === t.dataset.cat : state.cat.length === 0))
  );
  const g = groups();
  document.querySelector('[data-active-filters]').innerHTML = KEYS.flatMap((k) =>
    state[k].map((v) => `<button class="chip" type="button" data-remove-filter="${k}:${esc(v)}" aria-label="Verwijder filter ${esc(g[k].options.find((o) => o.v === v)?.l || v)}">${esc(g[k].options.find((o) => o.v === v)?.l || v)}</button>`)
  ).join('');

  refreshMotion();
}
