import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Motion-systeem. Alles is declaratief via data-attributen, zodat een CMS-template
 * alleen attributen hoeft mee te geven:
 *   data-reveal            fade + lichte beweging omhoog bij in beeld komen
 *   data-mask              beeld onthult van onder naar boven, beeld schaalt terug
 *   data-lines             .line > span regels schuiven omhoog (koppen)
 *   data-lines="load"      idem, direct bij laden (hero)
 *   data-parallax="8"      lichte parallax in yPercent (alleen grote sfeerbeelden)
 *   data-bar               lijn die meegroeit met scroll (stappen)
 * Zonder JS of met prefers-reduced-motion is alle inhoud direct zichtbaar.
 */
export const motionOK = () => document.documentElement.classList.contains('motion');

export function initMotion() {
  if (!motionOK()) return;
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'expo.out';

  // Hero / laadmoment
  const heroImg = document.querySelector('.hero__media img');
  if (heroImg) gsap.to(heroImg, { scale: 1, duration: 2.6, ease: 'power3.out' });
  document.querySelectorAll('[data-lines="load"]').forEach((el) => {
    gsap.to(el.querySelectorAll('.line > span'), { yPercent: 0, y: 0, duration: 1.4, ease, stagger: 0.09, delay: 0.25 });
  });

  // Koppen per regel
  document.querySelectorAll('[data-lines]:not([data-lines="load"])').forEach((el) => {
    gsap.to(el.querySelectorAll('.line > span'), {
      y: 0, yPercent: 0, duration: 1.3, ease, stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Reveals in batches: elementen die tegelijk binnenkomen verschijnen na elkaar
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.09, overwrite: true }),
  });

  // Mask reveals
  document.querySelectorAll('[data-mask]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut' });
    if (img) tl.to(img, { scale: 1, duration: 1.8, ease }, 0.1);
  });

  // Lichte parallax
  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const v = parseFloat(el.dataset.parallax) || 6;
    gsap.fromTo(el, { yPercent: -v }, {
      yPercent: v, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Groeiende lijnen
  document.querySelectorAll('[data-bar]').forEach((el) => {
    gsap.to(el, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 85%', end: 'top 45%', scrub: true } });
  });

  // Fonts en late afbeeldingen kunnen hoogtes veranderen
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/** Voor dynamisch toegevoegde reveals (bijv. na filteren). */
export function refreshMotion() {
  if (motionOK()) ScrollTrigger.refresh();
}
