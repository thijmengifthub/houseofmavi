import { byId, PRODUCTS, COLLECTIONS, CATEGORIES, SCENES } from '../data.js';
import { productCard, initRail, esc } from '../components.js';
import { isListed } from '../inquiry.js';

export function init() {
  const id = new URLSearchParams(location.search).get('id');
  const p = byId(id) || byId('kayu-loungestoel');
  const coll = COLLECTIONS[p.collection];
  const world = p.worlds.includes('outdoor') ? 'outdoor' : 'indoor';
  document.title = `${p.name} · House of MAVI`;

  const listed = isListed(p.id);
  const opts = (list, name) => list.map((o, i) => `
    <button class="swatch" type="button" role="radio" aria-checked="${i === 0}" aria-label="${esc(o.label)}"
      style="background:${o.swatch}" data-${name}="${o.id}" data-label="${esc(o.label)}" ${o.filter ? `data-filter="${o.filter}"` : ''}></button>`).join('');

  document.querySelector('[data-pdp]').innerHTML = `
    <nav class="crumbs" aria-label="Kruimelpad">
      <a class="link-u" href="./index.html">Home</a><span aria-hidden="true">/</span>
      <a class="link-u" href="./${world}.html">${world === 'indoor' ? 'Indoor' : 'Outdoor'}</a><span aria-hidden="true">/</span>
      <a class="link-u" href="./${world}.html?cat=${p.category}">${CATEGORIES[p.category].label}</a><span aria-hidden="true">/</span>
      <span>${esc(p.name)}</span>
    </nav>

    <div class="gallery" data-gallery>
      <div class="gallery__thumbs" role="tablist" aria-label="Productbeelden">
        ${p.gallery.map((g, i) => `<button type="button" role="tab" aria-current="${i === 0}" aria-label="Beeld ${i + 1}" data-g="${i}"><img src="${g.sm}" alt="" loading="lazy"></button>`).join('')}
      </div>
      <div class="gallery__main" data-g-main tabindex="0" aria-label="Productbeeld, klik om in te zoomen">
        <img src="${p.gallery[0].src}" alt="${esc(p.name)}" data-g-img>
        <span class="gallery__note" data-g-note>Visualisatie afwerking · gesimuleerd</span>
        <div class="gallery__nav">
          <button class="icon-btn" type="button" data-g-prev aria-label="Vorig beeld"><span class="arrow" aria-hidden="true"></span></button>
          <button class="icon-btn" type="button" data-g-next aria-label="Volgend beeld"><span class="arrow" aria-hidden="true"></span></button>
        </div>
        <span class="gallery__count" data-g-count>1 / ${p.gallery.length}</span>
      </div>
    </div>

    <div class="pinfo">
      <p class="pinfo__coll">Collectie <a class="link-u" href="./${world}.html?coll=${p.collection}">${coll.name}</a> · ${CATEGORIES[p.category].label}</p>
      <h1>${esc(p.name)}</h1>
      <p class="pinfo__short">${esc(p.short)}</p>
      <div class="pinfo__badges">
        ${p.worlds.length > 1 ? '<span>Binnen &amp; buiten</span>' : `<span>${p.worlds[0] === 'outdoor' ? 'Buiten' : 'Binnen'}</span>`}
        ${p.materials.map((m) => `<span>${m}</span>`).join('')}
        <span>Levertijd op aanvraag</span>
      </div>

      ${p.finishes.length ? `
      <div class="variant">
        <div class="variant__head"><span>Afwerking frame</span><span data-fin-label>${p.finishes[0].label}</span></div>
        <div class="swatches" role="radiogroup" aria-label="Afwerking frame">${opts(p.finishes, 'fin')}</div>
      </div>` : ''}
      ${p.fabrics.length ? `
      <div class="variant">
        <div class="variant__head"><span>Kussenstof</span><span data-fab-label>${p.fabrics[0].label}</span></div>
        <div class="swatches" role="radiogroup" aria-label="Kussenstof">${opts(p.fabrics, 'fab')}</div>
      </div>` : ''}

      <div class="pinfo__ctas">
        <button class="btn btn--block" type="button" data-inquiry-open data-inquiry-product="${p.id}">Vraag informatie aan <span class="arrow" aria-hidden="true"></span></button>
        <div class="pinfo__ctas-row">
          <a class="btn btn--ghost" href="./samenwerken.html?product=${p.id}#afspraak">Bekijk in de showroom</a>
          <button class="btn btn--ghost" type="button" data-list-toggle="${p.id}" aria-pressed="${listed}" data-label-on="Op uw interesselijst" data-label-off="Op interesselijst">
            <span data-label>${listed ? 'Op uw interesselijst' : 'Op interesselijst'}</span>
          </button>
        </div>
        <p class="dealer-hint">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="1"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>
          <span>Dealer? <a href="./dealer.html">Log in</a> voor prijzen, voorraad en beeldmateriaal.</span>
        </p>
      </div>

      <details class="acc" open>
        <summary>Afmetingen</summary>
        <div class="acc__body">
          <div class="dims-drawing">
            <svg viewBox="0 0 140 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><rect x="20" y="30" width="100" height="40"/><path d="M20 80h100M20 77v6M120 77v6M130 30v40M127 30h6M127 70h6"/><text x="64" y="89" font-size="8" fill="currentColor" stroke="none">B</text><text x="133" y="53" font-size="8" fill="currentColor" stroke="none">H</text></svg>
            <dl class="spec">${Object.entries(p.dims).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
          </div>
          <p class="small">Voorbeeldwaarden. Definitieve maten volgen uit de productdata.</p>
        </div>
      </details>
      <details class="acc">
        <summary>Materialen &amp; specificaties</summary>
        <div class="acc__body"><dl class="spec">${Object.entries(p.specs).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
      </details>
      <details class="acc">
        <summary>Downloads</summary>
        <div class="acc__body downloads">
          <a href="#" data-demo>Productblad (PDF) <small>Demo</small></a>
          <a href="#" data-demo>Onderhoudsadvies (PDF) <small>Demo</small></a>
          <a href="./dealer.html">Beeldmateriaal in hoge resolutie <small>Dealerportaal</small></a>
        </div>
      </details>
    </div>`;

  initGallery(p);
  initVariants();
  document.querySelectorAll('[data-demo]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); import('../components.js').then((m) => m.toast('Downloads worden in de definitieve versie gekoppeld aan het CMS.')); }));

  // In context: sfeerbeeld + collectieverhaal
  const scene = SCENES.find((s) => s.spots.some((x) => x.id === p.id));
  document.querySelector('[data-context]').innerHTML = `
    <figure class="media pdp-context__media" data-mask><img src="${p.life.src}" alt="${esc(p.name)} in een sfeervolle setting" loading="lazy" data-parallax="4"></figure>
    <div class="section"><div class="wrap pdp-context__grid">
      <div>
        <p class="eyebrow" data-reveal>Over de collectie</p>
        <h2 class="display display--l" data-lines><span class="line"><span>${coll.name}.</span></span><span class="line"><span><em>${esc(coll.line)}</em></span></span></h2>
        <p class="lead" data-reveal style="margin-top:24px">${esc(coll.text)}</p>
        ${scene ? `<a class="link-arrow" data-reveal href="./inspiratie.html#${scene.id}">Bekijk de setting “${esc(scene.title)}” <span class="arrow" aria-hidden="true"></span></a>` : ''}
      </div>
      <figure class="media pdp-story__img" data-mask><img src="./images/detail-rope.webp" alt="Detail van touw en teak" loading="lazy"></figure>
    </div></div>`;

  // Gerelateerd
  const related = [
    ...PRODUCTS.filter((x) => x.collection === p.collection && x.id !== p.id),
    ...PRODUCTS.filter((x) => x.collection !== p.collection && x.worlds.some((w) => p.worlds.includes(w))),
  ].slice(0, 6);
  document.querySelector('[data-coll-title]').innerHTML = `Maak de setting <em>compleet</em>`;
  document.querySelector('[data-coll-all]').href = `./${world}.html?coll=${p.collection}`;
  const track = document.querySelector('[data-rail-track]');
  track.innerHTML = related.map((r) => productCard(r, { reveal: true, tag: r.collection === p.collection ? `Collectie ${COLLECTIONS[r.collection].name}` : '' })).join('');
  initRail(document.querySelector('[data-rail]'));
}

function initGallery(p) {
  const main = document.querySelector('[data-g-main]');
  const img = main.querySelector('[data-g-img]');
  const thumbs = [...document.querySelectorAll('[data-g]')];
  let i = 0;
  const show = (n) => {
    i = (n + p.gallery.length) % p.gallery.length;
    main.classList.remove('is-zoom');
    img.classList.add('is-out');
    setTimeout(() => {
      img.src = p.gallery[i].src;
      img.style.filter = i === 0 ? (document.querySelector('[data-fin][aria-checked="true"]')?.dataset.filter || 'none') : 'none';
      img.onload = () => img.classList.remove('is-out');
      if (img.complete) img.classList.remove('is-out');
    }, 220);
    thumbs.forEach((t, k) => t.setAttribute('aria-current', String(k === i)));
    document.querySelector('[data-g-count]').textContent = `${i + 1} / ${p.gallery.length}`;
  };
  thumbs.forEach((t) => t.addEventListener('click', () => show(+t.dataset.g)));
  document.querySelector('[data-g-prev]').addEventListener('click', (e) => { e.stopPropagation(); show(i - 1); });
  document.querySelector('[data-g-next]').addEventListener('click', (e) => { e.stopPropagation(); show(i + 1); });
  main.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(i + 1);
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  // Zoom: klik zoomt in op het aangeklikte punt
  main.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    const r = main.getBoundingClientRect();
    img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    main.classList.toggle('is-zoom');
  });
  main.addEventListener('mousemove', (e) => {
    if (!main.classList.contains('is-zoom')) return;
    const r = main.getBoundingClientRect();
    img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });
  // Swipe op touch
  let sx = null;
  main.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  main.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    sx = null;
  });
}

function initVariants() {
  const img = document.querySelector('[data-g-img]');
  const note = document.querySelector('[data-g-note]');
  document.querySelectorAll('.swatches').forEach((group) => {
    group.addEventListener('click', (e) => {
      const b = e.target.closest('.swatch');
      if (!b) return;
      group.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-checked', String(s === b)));
      if (b.dataset.fin) {
        document.querySelector('[data-fin-label]').textContent = b.dataset.label;
        // Afwerking wordt in dit concept gesimuleerd met een CSS-filter op de productfoto.
        if (document.querySelector('[data-g="0"]').getAttribute('aria-current') !== 'true') document.querySelector('[data-g="0"]').click();
        img.style.filter = b.dataset.filter || 'none';
        note.classList.toggle('is-on', (b.dataset.filter || 'none') !== 'none');
      }
      if (b.dataset.fab) document.querySelector('[data-fab-label]').textContent = b.dataset.label;
    });
    group.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const all = [...group.querySelectorAll('.swatch')];
      const cur = all.findIndex((s) => s.getAttribute('aria-checked') === 'true');
      const next = all[(cur + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
      next.click(); next.focus();
    });
  });
}
