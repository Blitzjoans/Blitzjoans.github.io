/* Cómo dejar que la página se conecte sin la segunda ventana. */
function navegadorAct() { var b = ((navigator.userAgentData && navigator.userAgentData.brands) || []).map(function (x) { return x.brand; }).join(' '); return /Brave/.test(b) || navigator.brave ? 'Brave' : /Edge/.test(b) ? 'Edge' : /Chrom/.test(b) || /Chrome\//.test(navigator.userAgent) ? 'Chrome' : 'otro'; }
function ayudaCookies() {
  var n = navegadorAct(), dir = { Chrome: 'chrome://settings/cookies', Edge: 'edge://settings/privacy/cookies', Brave: 'brave://settings/cookies' }[n];
  if (!dir) return '<h2>Tu navegador necesita la ventana</h2><p>Este navegador no deja que una página use tu sesión de Google en segundo plano. Con Chrome puedes evitarlo; en este, deja la ventana de conexión minimizada.</p>';
  return '<h2>Quitar la segunda ventana</h2><p>Tu ' + n + ' bloquea las «cookies de terceros», y por eso esta página no puede usar tu sesión de Google en segundo plano. Se le da permiso una sola vez:</p>' +
    '<ol class="pc-pasos"><li>Copia esta dirección y ábrela en una pestaña normal de ' + n + ': <code>' + dir + '</code> <button type="button" class="bt" data-copia="' + dir + '" style="min-height:36px;padding:6px 12px">Copiar</button></li>' +
    '<li>Baja hasta la lista de sitios que <b>pueden</b> usar cookies de terceros y pulsa <b>Añadir</b>.</li><li>Escribe <code>localhost</code> y acepta.</li><li>Vuelve aquí. Se conecta sola y la otra ventana se cierra.</li></ol>' +
    '<p class="pc-nota">El permiso es solo para los programas de tu propio PC. El resto de webs siguen bloqueadas.</p>';
}
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-copia]'); if (!b) return; e.preventDefault(); e.stopPropagation(); navigator.clipboard.writeText(b.getAttribute('data-copia')).then(function () { b.textContent = 'Copiado ✓'; }, function () {}); }, true);
