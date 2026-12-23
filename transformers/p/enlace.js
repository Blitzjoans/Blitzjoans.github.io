/* Formulario para enlazar con Drive: lo usan la pantalla de la primera vez y los ajustes. */
function esc2(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function pintarEnlace(el, alTerminar) {
  el.innerHTML = '<h2>Enlazar con tu Drive</h2><p>El programa usa <b>tu web de siempre</b>, con la sesión de Google de este navegador. Tu web sigue siendo solo para ti, no hay ninguna clave y no se publica nada nuevo.</p>' +
    (CTF.movil ? pasosEnlace() : '<ol class="pc-pasos"><li>En el proyecto de Apps Script de tu web, cambia el contenido de <code>Code.gs</code> por este. No toques <code>Config.gs</code>. <button type="button" class="bt" data-e="copiar" style="min-height:36px;padding:6px 12px">Copiar código</button></li>' +
    '<li><b>Implementar › Gestionar implementaciones › Editar › Nueva versión › Implementar</b>. «Quién tiene acceso» se queda en <b>Solo yo</b>.</li>' +
    '<li>Pega aquí la dirección de tu web, la que usas para entrar en ella (acaba en <code>/exec</code>).</li></ol>') +
    '<form><label class="pc-campo"><b>Dirección de tu web</b><input name="url" autocomplete="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" required></label>' +
    '<div class="pc-acc"><button class="bt azul">Enlazar</button></div><div class="pc-res" role="status"></div></form>';
  var res = el.querySelector('.pc-res'), f = el.querySelector('form'), bt = f.querySelector('.azul'), puesta = false;
  if (CTFP.url) f.url.value = CTFP.url;
  el.querySelector('[data-e=copiar]').onclick = function () { var b = this; CTF.pc('codigo').then(function (t) { return navigator.clipboard.writeText(t); }).then(function () { b.textContent = 'Copiado ✓'; }, function () { b.textContent = 'No se ha podido: está en programa/web/Code.gs'; }); };
  CTF.alPaso = function (t) { if (t && bt.disabled) res.textContent = t; };
  function dice(t, malo) { res.className = 'pc-res' + (malo ? ' pc-mal' : ''); res.textContent = t; }
  function enviar(modo) {
    bt.disabled = true; dice('Leyendo tus hojas…');
    CTF.pc('enlazar', { url: CTFP.url, modo: modo }).then(function (r) {
      bt.disabled = false;
      if (!r.elegir) { dice('Enlazado: ' + r.figuras + ' figuras tuyas y ' + r.catalogo + ' del catálogo.'); if (!CTF.movil && CTFP.via === 'ventana') CTFP.soltarVentana(); setTimeout(alTerminar, 900); return; }
      var x = r.elegir, s = x.subir;
      res.innerHTML = '<b>Lo de este equipo (' + x.aqui + ' figuras) no es igual que lo de Drive (' + x.alli + ').</b> ¿Con cuál te quedas?<div class="pc-dos"><button type="button" data-m="drive"><b>Lo de Drive</b><small>Sustituye lo de este equipo. Se guarda una copia de lo que hay ahora.</small></button><button type="button" data-m="mio"><b>Lo de este equipo</b><small>Drive recibirá ' + s.altas + ' figuras nuevas, ' + s.cambios + ' cambiadas y ' + s.bajas + ' quitadas. Antes de enviarlo te lo enseñará.</small></button></div>';
      res.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { enviar(b.getAttribute('data-m')); }; });
    }, function (e) { bt.disabled = false; dice(e.message, true); });
  }
  CTFP.alCambiar(function (e) {
    if (!puesta || !el.isConnected) return;
    if (e === 'listo') { puesta = false; enviar(null); }
    else if (e === 'fallo') {
      bt.disabled = false; res.className = 'pc-res';
      if (CTFP.causa === 'cookies') { res.innerHTML = '<div style="margin-top:14px;border-top:1px solid var(--line);padding-top:14px">' + ayudaCookies().replace('Quitar la segunda ventana', 'Falta un permiso en tu navegador') + '</div><p>Si prefieres no tocarlo, puedes usar una ventana aparte: <button type="button" class="bt" data-v>Abrir ventana</button></p>'; res.querySelector('[data-v]').onclick = function () { CTFP.abrirVentana(); }; return; }
      res.innerHTML = '<p><b>Tu web no ha contestado desde este navegador.</b> ' + (CTF.movil ? 'Repasa que la línea de <code>Config.gs</code> esté puesta y que publicaste la versión nueva. ' : '') + 'Pulsa «Abrir ventana» para ver qué dice Google:</p><ul style="margin:6px 0;padding-left:20px"><li>Si te pide iniciar sesión, hazlo con la cuenta de la colección.</li><li>Si sale tu web normal, falta el paso 2: publicar la versión nueva.</li><li>Si dice «Conectado», déjala abierta y ya está.</li></ul><div class="pc-acc"><button type="button" class="bt azul" data-v>Abrir ventana</button></div>';
      res.querySelector('[data-v]').onclick = function () { CTFP.abrirVentana(); };
    }
  });
  f.onsubmit = function (ev) {
    ev.preventDefault(); var u = CTFP.limpia(f.url.value);
    if (!CTF.pruebas && !/^https:\/\/script\.google\.com\/[\w\/.-]+\/exec$/.test(u)) { dice(/\/dev$/.test(u) ? 'Esa es la dirección de pruebas (/dev). Usa la que acaba en /exec.' : 'Esa dirección no es la de tu web: empieza por https://script.google.com/ y acaba en /exec.', true); return; }
    puesta = true; bt.disabled = true; dice('Conectando con tu web… Puede tardar unos segundos.'); CTFP.iniciar(u);
  };
}
