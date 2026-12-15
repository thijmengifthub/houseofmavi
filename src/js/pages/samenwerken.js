import { byId } from '../data.js';
import { getList, validate } from '../inquiry.js';
import { toast } from '../components.js';

export function init() {
  initTabs();
  initBooking();
  initLookbook();
}

function initTabs() {
  const list = document.querySelector('[data-tabs]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-in', on);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t) => t.addEventListener('click', () => select(t)));
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
    if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
  });
  // Doelgroep vanaf de homepage voorselecteren
  let pre = null; try { pre = sessionStorage.getItem('mavi-tab'); sessionStorage.removeItem('mavi-tab'); } catch {}
  if (pre) {
    const t = tabs.find((x) => x.dataset.tab === pre);
    if (t) select(t);
  }
}

function initBooking() {
  const form = document.querySelector('[data-booking]');
  const steps = [...form.querySelectorAll('.form-step')];
  const bars = [...form.querySelectorAll('.form-progress span')];
  let cur = 0;

  // Datum: niet in het verleden
  const date = form.querySelector('[data-date]');
  const tomorrow = new Date(Date.now() + 864e5);
  date.min = tomorrow.toISOString().slice(0, 10);

  // Producten uit ?product= of de interesselijst
  const fromUrl = new URLSearchParams(location.search).get('product');
  const ids = [...new Set([fromUrl, ...getList()].filter((id) => id && byId(id)))];
  if (ids.length) {
    form.querySelector('[data-chosen-wrap]').hidden = false;
    form.querySelector('[data-chosen]').innerHTML = ids.map((id) => `<span><img src="${byId(id).image.sm}" alt="">${byId(id).name}</span>`).join('');
  }

  const go = (n) => {
    steps[cur].hidden = true;
    cur = n;
    steps[cur].hidden = false;
    steps[cur].classList.remove('is-in'); void steps[cur].offsetWidth; steps[cur].classList.add('is-in');
    bars.forEach((b, i) => b.classList.toggle('is-done', i <= cur));
    if (cur === 2) summary();
    const top = form.getBoundingClientRect().top + window.scrollY - 120;
    if (form.getBoundingClientRect().top < 80) window.scrollTo({ top, behavior: 'smooth' });
    steps[cur].querySelector('input, select, textarea')?.focus({ preventScroll: true });
  };
  form.addEventListener('click', (e) => {
    if (e.target.closest('[data-next]') && validate(steps[cur])) go(cur + 1);
    if (e.target.closest('[data-prev]')) go(cur - 1);
  });
  form.addEventListener('change', (e) => {
    const fs = e.target.closest('fieldset[data-required]');
    fs?.querySelector('.field__err')?.remove();
  });

  const summary = () => {
    const d = new FormData(form);
    const rows = [
      ['Bedrijf', `${d.get('bedrijf')} · ${d.get('type') || ''}`],
      ['Plaats', `${d.get('plaats')}, ${d.get('land')}`],
      ['Aanleiding', d.get('aanleiding')],
      ['Interesse', d.getAll('interesse').join(' & ') || '—'],
      ['Voorkeur', `${formatDate(d.get('datum'))}, ${d.get('dagdeel').toLowerCase()} · ${d.get('personen')} pers.`],
    ];
    if (ids.length) rows.push(['Producten', ids.map((id) => byId(id).name).join(', ')]);
    form.querySelector('[data-summary]').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(steps[cur])) return;
    const d = new FormData(form);
    steps[cur].hidden = true;
    form.querySelector('.form-progress').hidden = true;
    const done = form.querySelector('[data-step="done"]');
    done.hidden = false;
    form.querySelector('[data-success-text]').textContent =
      `Dank u, ${d.get('naam').split(' ')[0]}. We hebben uw voorkeur voor ${formatDate(d.get('datum'))} (${d.get('dagdeel').toLowerCase()}) ontvangen en bevestigen de afspraak persoonlijk.`;
    done.focus();
    console.info('[Demo] Showroomafspraak', Object.fromEntries(d), ids);
  });
}

function initLookbook() {
  const form = document.querySelector('[data-lookbook]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    form.reset();
    toast('Dank u. Het lookbook komt naar u toe (demo).');
  });
}

const formatDate = (v) => (v ? new Date(v).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }) : '—');
const escapeHtml = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
