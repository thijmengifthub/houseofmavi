import { byId, COLLECTIONS } from './data.js';

/**
 * Interesselijst: een B2B-alternatief voor de winkelwagen.
 * Bezoekers verzamelen producten en sturen één informatieaanvraag of nemen
 * de lijst mee naar een showroomafspraak. Opslag: localStorage (demo).
 * In productie: koppelen aan formulierafhandeling/CRM; eventueel aan het dealerportaal.
 */
const KEY = 'mavi-list';
const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
const write = (ids) => { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {} };

export const getList = () => read().filter(byId);
export const isListed = (id) => read().includes(id);
export function toggleList(id) {
  const ids = read();
  const on = !ids.includes(id);
  write(on ? [...ids, id] : ids.filter((x) => x !== id));
  renderList(true);
  return on;
}

let drawer, lastFocus;

export function initList() {
  drawer = document.querySelector('[data-drawer]');
  document.querySelectorAll('[data-list-open]').forEach((b) => b.addEventListener('click', openDrawer));
  drawer?.querySelectorAll('[data-drawer-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  drawer?.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      toggleList(rm.dataset.remove);
      document.querySelectorAll(`[data-list-toggle="${rm.dataset.remove}"]`).forEach((b) => {
        b.setAttribute('aria-pressed', 'false');
        if (b.classList.contains('pcard__add')) b.textContent = '+ Interesselijst';
        const label = b.querySelector('[data-label]');
        if (label) label.textContent = b.dataset.labelOff;
      });
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer(); });
  initInquiry();
  renderList(false);
}

function openDrawer() {
  lastFocus = document.activeElement;
  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => drawer.querySelector('[data-drawer-close].icon-btn')?.focus(), 50);
}
function closeDrawer() {
  drawer.hidden = true;
  document.body.style.overflow = '';
  lastFocus?.focus?.();
}

function renderList(bump) {
  const ids = getList();
  document.querySelectorAll('[data-list-count]').forEach((c) => {
    c.textContent = ids.length;
    c.toggleAttribute('data-zero', ids.length === 0);
    if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  });
  const ul = document.querySelector('[data-list-items]');
  if (!ul) return;
  ul.innerHTML = ids.map((id) => {
    const p = byId(id);
    return `<li>
      <img src="${p.image.sm}" alt="">
      <div><a href="./product.html?id=${p.id}"><strong>${p.name}</strong></a><small>Collectie ${COLLECTIONS[p.collection].name}</small></div>
      <button class="remove" type="button" data-remove="${p.id}">Verwijder</button>
    </li>`;
  }).join('');
  document.querySelector('[data-list-empty]').hidden = ids.length > 0;
  document.querySelector('[data-list-foot]').hidden = ids.length === 0;
  ul.hidden = ids.length === 0;
}

/* Informatieaanvraag-dialoog (gesimuleerd) */
let currentProducts = [];
function initInquiry() {
  const dlg = document.querySelector('[data-inquiry]');
  if (!dlg) return;
  const form = dlg.querySelector('[data-inquiry-form]');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inquiry-open]');
    if (!btn) return;
    currentProducts = btn.dataset.inquiryProduct ? [btn.dataset.inquiryProduct] : getList();
    const names = currentProducts.map((id) => byId(id).name);
    dlg.querySelector('[data-inquiry-products]').textContent = names.length
      ? `Over: ${names.join(', ')}`
      : 'Vertel ons waar u naar op zoek bent. We reageren persoonlijk.';
    form.querySelector('[data-step="form"]').hidden = false;
    form.querySelector('[data-step="done"]').hidden = true;
    if (!drawer.hidden) closeDrawer();
    dlg.showModal();
  });
  dlg.querySelectorAll('[data-inquiry-close]').forEach((b) => b.addEventListener('click', () => dlg.close()));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form.querySelector('[data-step="form"]'))) return;
    form.querySelector('[data-step="form"]').hidden = true;
    form.querySelector('[data-step="done"]').hidden = false;
    console.info('[Demo] Informatieaanvraag', Object.fromEntries(new FormData(form)), currentProducts);
    form.reset();
  });
}

/** Eenvoudige, vriendelijke validatie die per veld een melding toont. */
export function validate(scope) {
  let ok = true;
  scope.querySelectorAll('input, select, textarea').forEach((el) => {
    const field = el.closest('.field');
    if (!field) return;
    field.classList.remove('is-invalid');
    field.querySelector('.field__err')?.remove();
    let msg = '';
    if (el.required && !el.value.trim()) msg = 'Vul dit veld in';
    else if (el.type === 'email' && el.value && !/^\S+@\S+\.\S+$/.test(el.value)) msg = 'Controleer het e-mailadres';
    if (msg) {
      ok = false;
      field.classList.add('is-invalid');
      field.insertAdjacentHTML('beforeend', `<span class="field__err">${msg}</span>`);
    }
  });
  scope.querySelectorAll('fieldset[data-required]').forEach((fs) => {
    fs.querySelector('.field__err')?.remove();
    if (!fs.querySelector('input:checked')) {
      ok = false;
      fs.insertAdjacentHTML('beforeend', '<span class="field__err">Maak een keuze</span>');
    }
  });
  if (!ok) scope.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea, fieldset .field__err')?.closest('.field, fieldset')?.querySelector('input, select, textarea')?.focus();
  return ok;
}
