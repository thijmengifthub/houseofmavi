import { PRODUCTS, CATEGORIES } from './data.js';
import { toast } from './components.js';

export function initLayout() {
  markActiveNav();
  fillMegaCategories();
  initHeader();
  initMega();
  initMobileMenu();
  initNotes();
  initPageTransitions();
  document.querySelector('.lang')?.addEventListener('click', () =>
    toast('Meertaligheid (NL/EN/DE) is voorzien; in dit concept alleen Nederlands.')
  );
}

function markActiveNav() {
  const page = document.body.dataset.nav;
  document.querySelectorAll(`[data-nav="${page}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
}

function fillMegaCategories() {
  ['indoor', 'outdoor'].forEach((world) => {
    const counts = {};
    PRODUCTS.filter((p) => p.worlds.includes(world)).forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
    const html = Object.keys(CATEGORIES)
      .filter((k) => counts[k])
      .map((k) => `<li><a href="./${world}.html?cat=${k}">${CATEGORIES[k].label} <small>${counts[k]}</small></a></li>`)
      .join('');
    document.querySelectorAll(`[data-mega-cats="${world}"]`).forEach((ul) => (ul.innerHTML = html));
  });
}

function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const topbar = document.querySelector('.topbar');
  const hasHero = document.body.classList.contains('has-hero');
  const setTop = () => document.documentElement.style.setProperty('--topbar-h', `${topbar?.offsetHeight || 0}px`);
  setTop();
  window.addEventListener('resize', setTop);

  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    const threshold = hasHero ? 40 : 0;
    header.classList.toggle('is-solid', y > threshold);
    const goingDown = y > lastY && y > 400;
    const menuOpen = header.classList.contains('mega-open') || document.body.classList.contains('menu-open');
    header.classList.toggle('is-hidden', goingDown && !menuOpen);
    document.body.classList.toggle('header-hidden', goingDown && !menuOpen);
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

function initMega() {
  const header = document.querySelector('[data-header]');
  const items = document.querySelectorAll('[data-mega]');
  let closeTimer;
  const close = () => {
    items.forEach((it) => {
      it.classList.remove('is-open');
      it.querySelector('.nav__link').setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('[data-mega-panel]').forEach((p) => (p.hidden = true));
    header.classList.remove('mega-open');
  };
  const open = (item) => {
    clearTimeout(closeTimer);
    close();
    item.classList.add('is-open');
    item.querySelector('.nav__link').setAttribute('aria-expanded', 'true');
    document.querySelector(`[data-mega-panel="${item.dataset.mega}"]`).hidden = false;
    header.classList.add('mega-open');
  };
  items.forEach((item) => {
    let openTimer;
    item.addEventListener('mouseenter', () => { openTimer = setTimeout(() => open(item), 90); });
    item.addEventListener('mouseleave', () => { clearTimeout(openTimer); closeTimer = setTimeout(close, 220); });
    item.querySelector('.nav__link').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); open(item); document.querySelector(`[data-mega-panel="${item.dataset.mega}"] a`)?.focus(); }
    });
  });
  document.querySelectorAll('[data-mega-panel]').forEach((panel) => {
    panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    panel.addEventListener('mouseleave', () => { closeTimer = setTimeout(close, 220); });
    panel.addEventListener('focusout', (e) => { if (!header.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

function initMobileMenu() {
  const btn = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    document.querySelector('[data-header]').classList.toggle('mega-open', open);
  });
}

/** Ontwerpnotities voor de ontwikkelaar: [data-note] wordt zichtbaar als label. */
function initNotes() {
  const btn = document.querySelector('[data-notes-toggle]');
  if (!btn) return;
  document.querySelectorAll('[data-note]').forEach((el) => {
    const tag = document.createElement('span');
    tag.className = 'note-tag';
    tag.textContent = el.dataset.note;
    tag.setAttribute('aria-hidden', 'true');
    el.prepend(tag);
  });
  const set = (on) => {
    document.body.classList.toggle('show-notes', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.querySelector('[data-notes-label]').textContent = on ? 'notities verbergen' : 'notities tonen';
    try { sessionStorage.setItem('mavi-notes', on ? '1' : ''); } catch {}
  };
  let saved = false; try { saved = sessionStorage.getItem('mavi-notes') === '1'; } catch {}
  set(saved);
  btn.addEventListener('click', () => set(!document.body.classList.contains('show-notes')));
}

/** Korte, rustige overgang tussen pagina's (geen loader). */
function initPageTransitions() {
  if (!document.documentElement.classList.contains('motion')) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(() => (location.href = url.href), 260);
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('is-leaving'); });
}
