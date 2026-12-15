import { DEALERS } from '../data.js';

export function init() {
  const list = document.querySelector('[data-dealer-list]');
  const map = document.querySelector('[data-map]');
  const card = document.querySelector('[data-map-card]');
  const search = document.querySelector('[data-dealer-search]');
  const typesEl = document.querySelector('[data-dealer-types]');
  const types = ['Alle', ...new Set(DEALERS.map((d) => d.type))];
  let type = 'Alle';
  let active = null;

  typesEl.innerHTML = types.map((t, i) => `<label><input type="radio" name="dtype" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('');
  map.insertAdjacentHTML('beforeend', DEALERS.map((d, i) =>
    `<button class="map__pin" type="button" style="left:${d.x}%;top:${d.y}%" data-pin="${i}" aria-label="${d.name}, ${d.city}"></button>`).join(''));

  const select = (i) => {
    active = i;
    document.querySelectorAll('[data-pin]').forEach((p) => p.classList.toggle('is-active', +p.dataset.pin === i));
    document.querySelectorAll('[data-dealer]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.dealer === i)));
    const d = DEALERS[i];
    card.innerHTML = `<p class="small">${d.type}</p><p class="display display--s">${d.name}</p><p class="small" style="margin:6px 0 16px">${d.city}, ${d.country}<br><span class="ph">[adres · telefoon · openingstijden]</span></p><a class="btn btn--small btn--block" href="#" onclick="return false">Routebeschrijving (demo)</a>`;
    card.classList.add('is-open');
  };

  const render = () => {
    const q = search.value.trim().toLowerCase();
    const items = DEALERS.map((d, i) => ({ d, i })).filter(({ d }) =>
      (type === 'Alle' || d.type === type) && (!q || `${d.name} ${d.city} ${d.country}`.toLowerCase().includes(q)));
    list.innerHTML = items.map(({ d, i }) => `<li><button type="button" data-dealer="${i}" aria-pressed="${i === active}"><strong>${d.name}</strong><em>${d.type}</em><small>${d.city}, ${d.country}</small></button></li>`).join('')
      || '<li class="small" style="padding:18px 0">Geen verkooppunten gevonden.</li>';
    document.querySelector('[data-dealer-count]').textContent = `${items.length} verkooppunten (voorbeelddata)`;
    const ids = new Set(items.map((x) => x.i));
    document.querySelectorAll('[data-pin]').forEach((p) => (p.style.opacity = ids.has(+p.dataset.pin) ? 1 : 0.2));
  };

  list.addEventListener('click', (e) => { const b = e.target.closest('[data-dealer]'); if (b) select(+b.dataset.dealer); });
  map.addEventListener('click', (e) => { const p = e.target.closest('[data-pin]'); if (p) select(+p.dataset.pin); });
  search.addEventListener('input', render);
  typesEl.addEventListener('change', (e) => { type = e.target.value; render(); });
  render();
}
