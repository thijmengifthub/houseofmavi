import { SCENES, byId, COLLECTIONS, CATEGORIES } from '../data.js';
import { mountHotspots, esc } from '../components.js';
import { refreshMotion } from '../motion.js';

const PALETTES = {
  terras: ['#EDE6DA', '#C9A27A', '#B86A4B', '#6E7457'],
  patio: ['#F0E7DA', '#A86E45', '#C9B79A', '#B54A5E'],
  woonkamer: ['#E3DACB', '#9C7650', '#D8C9A8', '#5E6650'],
  'lange-tafel': ['#EEE8DF', '#8B5E3C', '#B5694A', '#7B8061'],
  zwembad: ['#E8DFD1', '#8FB0AE', '#A07650', '#5E6650'],
};

export function init() {
  const root = document.querySelector('[data-stories]');
  root.innerHTML = SCENES.map((s, i) => {
    const products = s.spots.map((x) => byId(x.id));
    const portrait = s.ratio === '4 / 5';
    return `
    <section class="story ${portrait ? 'story--portrait' : ''}" id="${s.id}" data-world="${s.world}" data-mood="${s.mood}">
      <div class="wrap story__grid">
        <div class="story__scene">
          <div class="scene" style="aspect-ratio:${s.ratio}" data-scene-id="${s.id}" data-mask>
            <img class="scene__img" src="${s.image.src}" alt="${esc(s.title)}" loading="${i ? 'lazy' : 'eager'}">
          </div>
        </div>
        <div class="story__text">
          <div class="story__meta" data-reveal><span>${s.world === 'outdoor' ? 'Buiten' : 'Binnen'}</span><span>${s.mood}</span></div>
          <h2 class="display display--l" data-reveal>${esc(s.title)}</h2>
          <p class="lead" data-reveal style="margin-top:18px">${esc(s.text)}</p>
          <div class="palette" data-reveal aria-label="Kleurpalet van deze setting">${(PALETTES[s.id] || []).map((c) => `<span style="background:${c}" title="${c}"></span>`).join('')}</div>
          <div class="story__products" data-reveal>
            <p class="small" style="margin:18px 0 6px">In deze setting</p>
            ${products.map((p) => `
              <a href="./product.html?id=${p.id}" data-prod="${p.id}">
                <img src="${p.image.sm}" alt="" loading="lazy">
                <span><strong>${esc(p.name)}</strong><small>${COLLECTIONS[p.collection].name} · ${CATEGORIES[p.category].label}</small></span>
                <span class="arrow" aria-hidden="true"></span>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  }).join('');

  // Hotspots ↔ productlijst laten samen oplichten
  SCENES.forEach((s) => {
    const sceneEl = root.querySelector(`[data-scene-id="${s.id}"]`);
    const story = sceneEl.closest('.story');
    mountHotspots(sceneEl, s.spots, {
      onHover: (id) => story.querySelectorAll('[data-prod]').forEach((a) => a.classList.toggle('is-hl', a.dataset.prod === id)),
    });
    story.querySelectorAll('[data-prod]').forEach((a) => {
      const spot = sceneEl.querySelector(`.hotspot[data-spot="${a.dataset.prod}"]`);
      a.addEventListener('mouseenter', () => spot?.classList.add('is-hl') || spot?.style.setProperty('transform', 'scale(1.3)'));
      a.addEventListener('mouseleave', () => spot?.style.removeProperty('transform'));
    });
  });

  // Filter
  const filter = document.querySelector('[data-mood-filter]');
  filter.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mood]');
    if (!b) return;
    filter.querySelectorAll('[data-mood]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const m = b.dataset.mood;
    root.querySelectorAll('.story').forEach((st) => {
      const show = m === 'alles' || st.dataset.world === m || st.dataset.mood === m;
      st.classList.toggle('is-hidden', !show);
    });
    refreshMotion();
  });
}
