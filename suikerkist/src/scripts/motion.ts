/**
 * Suikerkist: interactie en beweging (±2 KB).
 * - Reveal-animaties via IntersectionObserver
 * - Lichte parallax op [data-parallax] (factor = snelheid, max. enkele tientallen px)
 * - Header: verbergen bij omlaag scrollen, tonen bij omhoog
 * - Mobiele navigatie + mobiele actiebalk
 * Alles respecteert prefers-reduced-motion.
 */
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Reveals ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal], [data-lines]');
if (reduceMotion.matches || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Parallax ---------- */
const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
const finePointer = window.matchMedia('(min-width: 900px)');
let ticking = false;

function updateParallax() {
  ticking = false;
  if (reduceMotion.matches) return;
  const vh = window.innerHeight;
  for (const el of parallaxEls) {
    const host = el.parentElement ?? el;
    const r = host.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    // Op mobiel alleen decoratieve elementen bewegen, geen foto's
    if (!finePointer.matches && el.closest('figure')) {
      el.style.transform = '';
      continue;
    }
    const speed = parseFloat(el.dataset.parallax || '0');
    let offset = (r.top + r.height / 2 - vh / 2) * speed;
    // Foto's nooit verder verschuiven dan de overmaat, zodat er geen rand zichtbaar wordt
    if (el.closest('figure')) {
      const room = Math.max(0, (el.offsetHeight - host.clientHeight) / 2);
      offset = Math.max(-room, Math.min(room, offset));
    }
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
}

/* ---------- Header + mobiele balk ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const bar = document.querySelector<HTMLElement>('[data-mobile-bar]');
const hero = document.querySelector<HTMLElement>('.hero');
const footer = document.querySelector<HTMLElement>('footer');
let lastY = window.scrollY;

function updateChrome() {
  const y = window.scrollY;
  const navOpen = root.classList.contains('nav-open');
  if (header) {
    header.classList.toggle('is-scrolled', y > 40);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (!navOpen && goingDown && y > window.innerHeight * 0.9) header.classList.add('is-hidden');
    else if (goingUp || y < 80) header.classList.remove('is-hidden');
  }
  if (bar && hero && footer) {
    const pastHero = hero.getBoundingClientRect().bottom < window.innerHeight * 0.4;
    const atFooter = footer.getBoundingClientRect().top < window.innerHeight * 0.85;
    bar.classList.toggle('is-visible', pastHero && !atFooter && !navOpen);
  }
  lastY = y;
}

function onScroll() {
  updateChrome();
  if (!ticking && parallaxEls.length) {
    ticking = true;
    requestAnimationFrame(updateParallax);
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();
updateParallax();

/* ---------- Mobiele navigatie ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const panel = document.querySelector<HTMLElement>('[data-mobile-nav]');

function setNav(open: boolean) {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only')!.textContent = open ? 'Menu sluiten' : 'Menu openen';
  root.classList.toggle('nav-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-open'));
    header?.classList.remove('is-hidden');
  } else {
    panel.classList.remove('is-open');
    const hide = () => {
      if (!panel.classList.contains('is-open')) panel.hidden = true;
    };
    reduceMotion.matches ? hide() : setTimeout(hide, 600);
  }
  updateChrome();
}

toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
panel?.querySelectorAll('[data-close-nav]').forEach((a) => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('nav-open')) {
    setNav(false);
    toggle?.focus();
  }
});
window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => e.matches && setNav(false));
