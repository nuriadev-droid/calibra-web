/* Aviso informativo de cookies. Esta web no carga analítica ni publicidad, así que no hay nada que aceptar o rechazar.
   Si algún día se añade, sustituir por un gestor con consentimiento previo (ver consent.js en calibra-studio). */
(function () {
  var KEY = 'calibra-cookie-notice';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { /* sin almacenamiento: se muestra igualmente */ }
  var el = document.createElement('section');
  el.className = 'cknote';
  el.setAttribute('aria-label', 'Cookie notice');
  el.innerHTML = '<p><strong>Cookies</strong> This website uses no analytics or advertising cookies. If you arrive through a partner link, we remember which partner recommended Calibra. <a href="/cookies/">Cookie policy</a> · <a href="/privacy/">Privacy policy</a></p><button class="btn" type="button">Got it</button>';
  el.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* se cierra solo en esta página */ }
    el.remove();
  });
  document.body.appendChild(el);
})();
