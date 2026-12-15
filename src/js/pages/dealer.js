import { validate } from '../inquiry.js';

export function init() {
  const form = document.querySelector('[data-login]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    form.querySelector('[data-login-msg]').innerHTML =
      '<strong>Demo:</strong> het dealerportaal is een vervolgfase. Hier komen producten, voorraad, prijzen en orders, mogelijk gekoppeld aan Silvasoft. <a class="link-u" href="./index.html">Terug naar de website</a>.';
  });
}
