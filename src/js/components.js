import { COLLECTIONS, CATEGORIES, byId } from './data.js';
import { isListed, toggleList } from './inquiry.js';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Productkaart: productfoto, bij hover een mask-overgang naar sfeerfoto. */
export function productCard(p, { tag = '', reveal = true } = {}) {
  const listed = isListed(p.id);
  const sw = p.finishes.map((f) => `<span style="background:${f.swatch}" title="${esc(f.label)}"></span>`).join('');
  return `
  <article class="pcard" ${reveal ? 'data-reveal' : ''} data-id="${p.id}">
    <div class="pcard__media">
      ${tag ? `<span class="pcard__tag">${esc(tag)}</span>` : ''}
      <img class="pcard__product" src="${p.image.sm}" alt="${esc(p.name)}" loading="lazy" width="720" height="900">
      <img class="pcard__life" src="${p.life.sm}" alt="" loading="lazy" aria-hidden="true">
      <button class="pcard__add" type="button" data-list-toggle="${p.id}" aria-pressed="${listed}">
        ${listed ? 'Op uw lijst' : '+ Interesselijst'}
      </button>
    </div>
    <div class="pcard__body">
      <div>
        <h3 class="pcard__name"><a class="pcard__link" href="./product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <p class="pcard__meta">${COLLECTIONS[p.collection].name} · ${CATEGORIES[p.category].label}</p>
        ${sw ? `<div class="pcard__swatches" aria-label="${p.finishes.length} afwerkingen">${sw}</div>` : ''}
      </div>
    </div>
  </article>`;
}

/** Eén gedelegeerde handler voor alle '+ Interesselijst' knoppen. */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-list-toggle]');
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.listToggle;
  const on = toggleList(id);
  document.querySelectorAll(`[data-list-toggle="${id}"]`).forEach((b) => {
    b.setAttribute('aria-pressed', String(on));
    if (b.classList.contains('pcard__add')) b.textContent = on ? 'Op uw lijst' : '+ Interesselijst';
    const label = b.querySelector('[data-label]');
    if (label) label.textContent = on ? b.dataset.labelOn : b.dataset.labelOff;
  });
  toast(on ? `${byId(id).name} staat op uw interesselijst` : `${byId(id).name} is verwijderd`);
});

let toastTimer;
export function toast(msg) {
  const el = document.querySelector('[data-toast]');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2800);
}

/** Interactieve hotspots in een sfeerbeeld. */
export function mountHotspots(sceneEl, spots, { onHover } = {}) {
  spots.forEach((s, i) => {
    const p = byId(s.id);
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.type = 'button';
    btn.style.left = `${s.x}%`;
    btn.style.top = `${s.y}%`;
    btn.dataset.spot = s.id;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', `Bekijk ${p.name}`);

    const card = document.createElement('div');
    card.className = 'spot-card';
    card.innerHTML = `
      <img src="${p.image.sm}" alt="">
      <div>
        <p class="spot-card__name">${esc(p.name)}</p>
        <p class="spot-card__meta">Collectie ${COLLECTIONS[p.collection].name}</p>
        <a class="link-arrow" href="./product.html?id=${p.id}">Bekijk product <span class="arrow" aria-hidden="true"></span></a>
      </div>`;
    // Kaart aan de juiste kant van de hotspot plaatsen
    const right = s.x > 60;
    const below = s.y < 35;
    card.style.left = right ? '' : `calc(${s.x}% + 26px)`;
    card.style.right = right ? `calc(${100 - s.x}% + 26px)` : '';
    card.style.top = below ? `calc(${s.y}% - 20px)` : '';
    card.style.bottom = below ? '' : `calc(${100 - s.y}% - 50px)`;

    const openCard = (on) => {
      sceneEl.querySelectorAll('.spot-card.is-open').forEach((c) => c !== card && c.classList.remove('is-open'));
      sceneEl.querySelectorAll('.hotspot').forEach((h) => h !== btn && h.setAttribute('aria-expanded', 'false'));
      card.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', String(on));
      onHover?.(on ? s.id : null);
    };
    btn.addEventListener('click', (e) => { e.stopPropagation(); openCard(btn.getAttribute('aria-expanded') !== 'true'); });
    btn.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && openCard(true));
    sceneEl.append(btn, card);
    btn.style.transitionDelay = `${i * 60}ms`;
  });
  sceneEl.addEventListener('mouseleave', () => {
    sceneEl.querySelectorAll('.spot-card').forEach((c) => c.classList.remove('is-open'));
    sceneEl.querySelectorAll('.hotspot').forEach((h) => h.setAttribute('aria-expanded', 'false'));
    onHover?.(null);
  });
  document.addEventListener('click', (e) => {
    if (!sceneEl.contains(e.target)) sceneEl.querySelectorAll('.spot-card').forEach((c) => c.classList.remove('is-open'));
  });
}

/** Horizontale rail: native scroll + knoppen, voortgangslijn en muis-slepen. */
export function initRail(root) {
  const track = root.querySelector('[data-rail-track]');
  const prev = root.querySelector('[data-rail-prev]');
  const next = root.querySelector('[data-rail-next]');
  const bar = root.querySelector('[data-rail-progress]');
  const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 24;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max > 0 ? track.scrollLeft / max : 1;
    const visible = max > 0 ? track.clientWidth / track.scrollWidth : 1;
    if (bar) bar.style.transform = `translateX(${ratio * (1 / visible - 1) * 100}%) scaleX(1)`;
    if (bar) bar.style.width = `${visible * 100}%`;
    if (prev) prev.disabled = track.scrollLeft < 4;
    if (next) next.disabled = track.scrollLeft > max - 4;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next?.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev?.click(); }
  });

  // Slepen met de muis (touch gebruikt native scroll)
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.target.closest('button')) return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-dragging'); }
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    setTimeout(() => track.classList.remove('is-dragging'), 0);
    if (moved) {
      const s = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: 'smooth' });
    }
  });
  update();
  return { update };
}
