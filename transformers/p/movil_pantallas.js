/* Lo que cambia en las pantallas cuando esto corre como app del móvil. */
window.CTFMovil = {
  tab: 'Este móvil',
  /* Al entrar en una línea se van trayendo todas sus fotos por detrás, con wifi o con datos. */
  adelanta: function (estado) {
    var de = '', hechas = {}, van = 0, cola = [];
    function sigue() { while (van < 24 && cola.length && !document.hidden && estado().puente === 'listo') { van++; var c = cola.shift(); hechas[c] = true; fetch('foto?luego=1&c=' + c, { priority: 'low' }).then(function (r) { return r.blob(); }).catch(function () {}).then(function () { van--; sigue(); }); } }
    setInterval(function () {
      var PC = estado(), f = PC.fotos || {}; if (document.hidden || PC.puente !== 'listo' || S.vistaInicio || !S.linea || (f.fase === 'hecho' && f.modo === 'todas')) return;
      var clave = S.linea + '|' + !!S.plantilla[S.linea]; if (clave !== de && S.plantilla[S.linea]) { de = clave; cola = []; items(S.linea).forEach(function (it) { (imagen(it, false).match(/foto\?c=([^"&]+)/g) || []).forEach(function (x) { x = x.slice(7); if (!hechas[x] && cola.indexOf(x) < 0) cola.push(x); }); }); }
      sigue();
    }, 1500);
  },
  fotos: function (PC, u) {
    var f = PC.fotos || {}, b = u.b, num = u.num, megas = u.megas, mias = f.modo === 'mias';
    if (f.fase === 'mirando') return [ajFila('Fotos', 'Mirando qué fotos hay en Drive… ' + (f.n ? num(f.n) + ' vistas.' : ''), '')];
    if (f.fase === 'listo') return [ajFila('Fotos', f.faltan ? 'Son ' + num(f.faltan) + ' y ocupan ' + megas(f.bytes) + '. Mejor con wifi.' : 'Ya están todas.', b('bajarFotos', 'Descargar', 'azul') + b('sinFotos', 'Dejarlo'))];
    if (f.fase === 'bajando') { var p = f.bytes ? Math.round(100 * f.van / f.bytes) : 0; return ['<div class="aj-fila"><div class="tx"><b>Descargando fotos</b><div class="pc-prog"><i style="width:' + p + '%"></i></div><small>' + num(f.hechas) + ' de ' + num(f.faltan) + ' · ' + megas(f.van) + ' de ' + megas(f.bytes) + '. Deja la app a la vista mientras baja. Si la cierras, luego sigue por donde iba.</small></div><div class="aj-acc">' + (f.parando ? '<small>Parando…</small>' : b('pararFotos', 'Parar')) + '</div></div>']; }
    if (f.fase === 'pausa') return [ajFila('Fotos', 'Se ha parado en ' + num(f.hechas) + ' de ' + num(f.faltan) + '. ' + esc(f.error || ''), b('mirarFotos', 'Seguir', 'azul') + b('borrarFotos', 'Borrar las bajadas'))];
    if (f.fase === 'vacio') return [ajFila('Fotos', mias ? 'En Drive no hay fotos guardadas de tus figuras.' : 'En Drive no hay fotos guardadas.', b('mirarFotos', 'Volver a mirar'))];
    var lento = PC.versionWeb && PC.versionWeb < 4 ? [ajFila('Fotos más rápidas', 'Tu web usa un Code.gs anterior, que abre las fotos una a una. Cópialo, cámbialo en Apps Script y publica una versión nueva.', b('copiaCodigo', 'Copiar código', 'azul'))] : [];
    var elegir = b('fotosMias', 'Solo las de mis figuras') + b('fotosTodas', 'Todas');
    if (f.fase === 'hecho') return [ajFila(mias ? 'Guardadas las fotos de tus figuras' : 'Guardadas todas las fotos', 'Se ven sin internet. Las nuevas se traen solas.', b('mirarFotos', 'Comprobar')), ajFila('Cambiar', '', (mias ? b('fotosTodas', 'Bajar todas') : '') + b('borrarFotos', 'Borrarlas del móvil'))];
    return lento.concat([ajFila('Guardar fotos en el móvil', 'No hace falta: las que vas viendo se quedan guardadas, hasta unos 250 MB. Descárgalas si quieres tenerlas todas y a tamaño completo.' + (f.error ? ' ' + esc(f.error) : ''), elegir)]);
  },
  pestana: function (PC, u) {
    var b = u.b, L = [], r = u.resumenEstado();
    if (CTF.instalar) L.push(ajFila('Instalar la app', 'Le pone un icono y la abre a pantalla completa.', b('instalar', 'Instalar', 'azul')));
    if (CTF.nueva) L.push(ajFila('Hay una versión nueva', 'Se pone al momento. Tus datos no se tocan.', b('nueva', 'Actualizar', 'azul')));
    if (!PC.enlazado) L.push(ajFila('Enlazar con Drive', 'Ahora mismo todo se guarda solo en este móvil.', b('enlazar', 'Enlazar', 'azul')));
    else {
      L.push(ajFila(esc(r[0]), PC.tipoError && !u.SINRED(PC.tipoError) ? esc(PC.error) : 'Última vez: ' + u.cuando(PC.ultimaOk) + '.' + (PC.pendientes ? ' Por enviar: ' + u.num(PC.pendientes) + '.' : ''), PC.puente === 'fallo' ? b('ayudaMovil', 'No conecta', 'azul') : b('ahora', 'Sincronizar ahora')));
      if (PC.conflictos) L.push(ajFila('Datos distintos en los dos sitios', u.n(PC.conflictos, 'dato', 'datos') + ' por decidir.', b('verConf', 'Elegir', 'azul')));
      if (PC.pendientes && !PC.automatico) L.push(ajFila('Cambios por enviar', 'Míralos antes de que lleguen a Drive.', b('verPend', 'Revisar', 'azul')));
      L.push(ajFila('Enviar mis cambios solo', 'Al momento si hay internet; si no, en cuanto vuelva.', '<label class="sw"><input type="checkbox" role="switch" data-pcs="automatico"' + (PC.automatico ? ' checked' : '') + ' aria-label="Enviar mis cambios solo"><span aria-hidden="true"></span></label>'));
    }
    var franja = CTFMovil.llena.fila();
    return ajSec('Drive', L) + (franja ? ajSec('Pantalla', [franja]) : '') + (PC.enlazado ? ajSec('Fotos', this.fotos(PC, u)) : '') +
      ajSec('Tus archivos', [ajFila('Tu colección en Excel', '', b('bajaC', 'Descargar')), ajFila('La plantilla en Excel', '', b('bajaP', 'Descargar')), ajFila('Todo en un zip', 'Los dos Excel, las copias de seguridad y los datos. Las fotos no van dentro.', b('bajaTodo', 'Descargar'))],
        'La app guarda tus datos dentro de Chrome. Si borras en Chrome las «cookies y datos de sitios», se borra la copia de este móvil: lo sincronizado seguiría en Drive.') +
      (PC.enlazado ? ajSec('Otros', [ajFila('Desenlazar de Drive', 'Todo se queda en este móvil y deja de sincronizarse.', b('soltar', 'Desenlazar')), ajFila('Detalles de la conexión', 'Por si hay que averiguar por qué no conecta.', b('detalles', 'Copiar'))], 'Versión ' + esc(PC.version || '') + '.') : '');
  },
  ayuda: function () {
    return '<h2>No conecta con Drive</h2><p>Lo que guardes se queda aquí y se enviará cuando conecte. Prueba en este orden:</p><ol class="pc-pasos"><li>Abre <a href="' + esc(CTFP.url) + '" target="_blank" rel="noopener">tu web de siempre</a> en Chrome. Si te pide iniciar sesión, hazlo y vuelve aquí.</li>' +
      '<li>En Chrome: <b>⋮ › Configuración › Configuración de sitios › Cookies de terceros</b>. Si están bloqueadas, añade este sitio a los permitidos: <code>' + esc(location.hostname) + '</code> <button type="button" class="bt" data-copia="' + esc(location.hostname) + '" style="min-height:36px;padding:6px 12px">Copiar</button></li>' +
      '<li>Comprueba que en <code>Config.gs</code> está la línea de la app y que publicaste una versión nueva.</li></ol><div class="pc-acc"><button class="bt azul" data-pc="reintentar">Volver a probar</button><button class="bt" data-pc="detalles">Copiar detalles</button></div>';
  },
  hacer: function (u) {
    var pc = CTF.pc, baja = function (que, d) { return function () { pc(que, d).then(function (x) { CTF.bajar(x); aviso('Descargado: ' + x.n); }, u.falla); }; };
    return {
      bajaC: baja('leer', { r: 'Coleccion_Transformers.xlsx' }), bajaP: baja('leer', { r: 'Plantilla_Coleccion_Transformers.xlsx' }), bajaTodo: baja('todo'),
      fotosMias: function () { pc('mirarFotos', { modo: 'mias' }).catch(u.falla); }, fotosTodas: function () { pc('mirarFotos', { modo: 'todas' }).catch(u.falla); }, sinFotos: function () { pc('dejarFotos').catch(u.falla); },
      copiaCodigo: function () { pc('codigo').then(function (t) { return navigator.clipboard.writeText(t); }).then(function () { aviso('Copiado. Pégalo en Code.gs, en lugar de lo que hay.'); }, u.falla); },
      borrarFotos: function () { pc('borrarFotos').then(function () { aviso('Fotos borradas del móvil. En Drive siguen.'); }, u.falla); },
      instalar: function () { var e = CTF.instalar; if (!e) return; CTF.instalar = null; e.prompt(); }, nueva: function () { if (CTF.nueva) CTF.nueva(); },
      ayudaMovil: function () { u.abrirV(function (c) { c.innerHTML = CTFMovil.ayuda(); }); }, reintentar: function () { u.cerrarV(); CTFP.iniciar(CTFP.url); aviso('Probando otra vez…'); }
    };
  },
  cambios: [['Cada domingo por la noche, aunque no abras la web.', 'Cada semana, al abrir la app.'], ['Se guardan las 12 últimas y las anteriores van a la papelera de Drive.', 'Se guardan las 12 últimas.'], ['El día 1 de cada mes.', 'Una vez al mes, al abrir la app. Si ya lo ha hecho Drive, no se repite.'], ['La hoja de Google Sheets donde se guarda todo.', 'El Excel de este móvil.']]
};
/* La franja de la cámara. En los plegables abiertos y tumbados con la cámara abajo, Chrome deja sin usar una banda de lado a lado.
 * Solo la suelta si la página está a pantalla completa, y eso exige un toque: se pide en el primero. Al cambiar de postura se sale solo. */
CTFMovil.llena = (function () {
  var guardado = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }, sabe = {}, reloj = 0;
  try { sabe = JSON.parse(guardado('ctf-camara') || '{}'); } catch (e) { /* se vuelve a mirar */ }
  var hay = !!(document.fullscreenEnabled && document.documentElement.requestFullscreen), quiere = function () { return hay && guardado('ctf-llena') === '1'; };
  var tumbada = function () { return innerWidth > innerHeight && Math.min(screen.width, screen.height) >= 600; }, postura = function () { return ((screen.orientation || {}).angle || 0) + '|' + Math.max(screen.width, screen.height); };
  function huecos() { var d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.appendChild(d); var c = getComputedStyle(d), r = [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat); d.remove(); return r; }
  function mide() { // ya a pantalla completa: ¿está la cámara abajo? Si no, no hacía falta y se deja como estaba
    clearTimeout(reloj); reloj = setTimeout(function () { if (!document.fullscreenElement) return; var h = huecos(); if (!tumbada()) return sal(); if (h[0] + h[1] + h[2] + h[3] < 1) return; sabe[postura()] = h[2] >= 20 ? 1 : 0; guardado('ctf-camara', JSON.stringify(sabe)); if (h[2] < 20) sal(); }, 700);
  }
  function entra() { if (!quiere() || document.fullscreenElement || !tumbada() || sabe[postura()] === 0) return; document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(mide, function () { /* sin permiso: se queda como estaba */ }); }
  function sal() { if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); }
  document.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('input,textarea,select,label'))) entra(); }, true);
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', function () { if (!document.fullscreenElement) return; if (!tumbada() || sabe[postura()] === 0) sal(); else mide(); });
  document.addEventListener('change', function (e) { if (!e.target.getAttribute || e.target.getAttribute('data-pm') !== 'llena') return; e.stopPropagation(); guardado('ctf-llena', e.target.checked ? '1' : '0'); if (e.target.checked) { sabe = {}; guardado('ctf-camara', '{}'); entra(); } else sal(); }, true);
  return { fila: function () { return hay ? ajFila('Aprovechar la franja de la cámara', 'Con el móvil abierto y tumbado, si la cámara queda abajo, usa toda la pantalla. Mientras, no se ve la barra de la hora.', '<label class="sw"><input type="checkbox" role="switch" data-pm="llena"' + (quiere() ? ' checked' : '') + ' aria-label="Aprovechar la franja de la cámara"><span aria-hidden="true"></span></label>') : ''; } };
})();
function pasosEnlace() {
  var o = location.origin, linea = "const APP_MOVIL = '" + o + "';";
  return '<ol class="pc-pasos"><li>En el proyecto de Apps Script de tu web, abre <code>Config.gs</code> y añade esta línea al final, sin tocar lo demás: <code>' + esc2(linea) + '</code> <button type="button" class="bt" data-copia="' + esc2(linea) + '" style="min-height:36px;padding:6px 12px">Copiar línea</button><br><small class="pc-nota">Así tu web solo le hace caso a esta app.</small></li>' +
    '<li>Cambia el contenido de <code>Code.gs</code> por este: <button type="button" class="bt" data-e="copiar" style="min-height:36px;padding:6px 12px">Copiar código</button></li>' +
    '<li><b>Implementar › Gestionar implementaciones › Editar › Nueva versión › Implementar</b>. «Quién tiene acceso» se queda en <b>Solo yo</b>.</li><li>Pega aquí la dirección de tu web (acaba en <code>/exec</code>).</li></ol>';
}
