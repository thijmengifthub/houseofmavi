import { PRODUCTS, COLLECTIONS, CATEGORIES, SCENES } from '../data.js';
import { productCard, mountHotspots, initRail, esc } from '../components.js';

export function init() {
  worldCats();
  featured();
  const scene = document.querySelector('[data-scene]');
  if (scene) mountHotspots(scene, SCENES.find((s) => s.id === scene.dataset.scene).spots);
  cursorImage();
  document.querySelectorAll('[data-audience] [data-tab]').forEach((row) =>
    row.addEventListener('click', () => { try { sessionStorage.setItem('mavi-tab', row.dataset.tab); } catch {} })
  );
}

function worldCats() {
  document.querySelectorAll('[data-world-cats]').forEach((el) => {
    const world = el.dataset.worldCats;
    const cats = [...new Set(PRODUCTS.filter((p) => p.worlds.includes(world)).map((p) => p.category))];
    el.innerHTML = cats.map((c) => `<a href="./${world}.html?cat=${c}">${CATEGORIES[c].label}</a>`).join('');
  });
}

function featured() {
  const tabs = document.querySelector('[data-coll-tabs]');
  const root = document.querySelector('[data-rail]');
  const track = root.querySelector('[data-rail-track]');
  const colls = ['alle', 'kayu', 'rupa', 'rami'];
  tabs.innerHTML = colls
    .map((c, i) => `<button class="chip" type="button" data-coll="${c}" aria-pressed="${i === 0}">${c === 'alle' ? 'Alle collecties' : COLLECTIONS[c].name}</button>`)
    .join('');
  const rail = initRail(root);

  const render = (coll) => {
    const list = PRODUCTS.filter((p) => (coll === 'alle' ? p.featured : p.collection === coll));
    const intro = coll === 'alle'
      ? { name: 'Eerste selectie', line: '', text: 'Stukken uit de collecties Kayu, Rupa en Rami: teak, touw en linnen in rustige, mediterrane tinten.' }
      : COLLECTIONS[coll];
    track.innerHTML = `
      <div class="rail__intro">
        <p class="small" style="color:rgba(244,239,231,.7)">Collectie</p>
        <div>
          <p class="display display--l" style="margin-bottom:14px">${esc(intro.name)}</p>
          <p style="color:rgba(244,239,231,.8)">${esc(intro.text)}</p>
        </div>
        <a class="link-arrow" href="./outdoor.html${coll === 'alle' ? '' : `?coll=${coll}`}">Bekijk de collectie <span class="arrow" aria-hidden="true"></span></a>
      </div>
      ${list.map((p) => productCard(p, { reveal: false })).join('')}`;
    track.querySelectorAll('.pcard, .rail__intro').forEach((el, i) => {
      el.classList.add('is-entering');
      el.style.animationDelay = `${i * 60}ms`;
    });
    track.scrollTo({ left: 0 });
    rail.update();
  };
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('[data-coll]');
    if (!b) return;
    tabs.querySelectorAll('[data-coll]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render(b.dataset.coll);
  });
  render('alle');
}

/** Beeld dat de cursor volgt over de doelgroeprijen (alleen met muis). */
function cursorImage() {
  const box = document.querySelector('[data-cursor-img]');
  const list = document.querySelector('[data-audience]');
  if (!box || !list || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const img = box.querySelector('img');
  let x = 0, y = 0, cx = 0, cy = 0, raf;
  const loop = () => {
    cx += (x - cx) * 0.14; cy += (y - cy) * 0.14;
    box.style.left = `${cx}px`; box.style.top = `${cy}px`;
    raf = requestAnimationFrame(loop);
  };
  list.querySelectorAll('[data-img]').forEach((row) => {
    row.addEventListener('mouseenter', (e) => {
      img.src = row.dataset.img;
      if (!box.classList.contains('is-on')) { cx = e.clientX; cy = e.clientY; }
      box.classList.add('is-on');
      cancelAnimationFrame(raf); loop();
    });
  });
  list.addEventListener('mousemove', (e) => { x = e.clientX + 150; y = e.clientY; });
  list.addEventListener('mouseleave', () => { box.classList.remove('is-on'); setTimeout(() => cancelAnimationFrame(raf), 400); });
}
