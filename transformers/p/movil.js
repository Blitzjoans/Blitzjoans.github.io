/* En el móvil la página habla con el trabajador (mismo equipo, sin red) en vez de con el programa del PC. */
(function () {
  var robar = /[?&]robar/.test(location.search), w = new Worker('trabajador.js', { name: robar ? 'robar' : 'normal' }), n = 0, esp = {}, oyen = {}, ult = null, lider = false;
  if (robar) history.replaceState(null, '', location.pathname + location.hash);
  function tapa(t, boton, f) { var d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#16181D;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:30px;text-align:center;font:17px/1.5 Inter,system-ui,sans-serif'; d.innerHTML = '<p style="max-width:34ch;margin:0"></p>' + (boton ? '<button style="font:inherit;font-weight:600;min-height:48px;padding:10px 22px;border:0;border-radius:10px;background:#3A78D8;color:#fff"></button>' : ''); d.firstChild.textContent = t; if (boton) { d.lastChild.textContent = boton; d.lastChild.onclick = f; } document.body.appendChild(d); }
  w.onerror = function (e) { tapa('La app no ha podido arrancar: ' + e.message, 'Reintentar', function () { location.reload(); }); };
  w.onmessage = function (e) {
    var m = e.data;
    if (m.ev) {
      if (m.ev === 'estado') ult = m.d; if (m.ev === 'lider') lider = true;
      if (m.ev === 'hay' && !(m.d.C && m.d.P) && !/inicio\.html$/.test(location.pathname)) { location.replace('inicio.html'); return; }
      if (m.ev === 'otra') { tapa('La colección está abierta en otra ventana. Solo puede usarse en una a la vez.', 'Usarla aquí', function () { location.replace(location.pathname + '?robar' + location.hash); }); return; }
      if (m.ev === 'roto') { tapa('La app no ha podido arrancar: ' + m.d, 'Reintentar', function () { location.reload(); }); return; }
      (oyen[m.ev] || []).forEach(function (f) { f({ data: JSON.stringify(m.d) }); }); return;
    }
    var x = esp[m.id]; delete esp[m.id]; if (x) { if (m.error) x[1](new Error(m.error)); else x[0](m.v); }
  };
  function manda(tipo, d) { return new Promise(function (ok, mal) { esp[++n] = [ok, mal]; w.postMessage({ id: n, tipo: tipo, d: d }); }); }
  window.CTF = Object.assign(window.CTF || {}, { movil: true, post: function (r, d) { return manda(r === '/api' ? 'api' : 'pc', d); }, tiempos: function () { return manda('tiempos'); } });
  window.EventSource = function () { return { readyState: 1, close: function () {}, addEventListener: function (t, f) { (oyen[t] = oyen[t] || []).push(f); if (t === 'estado' && ult) setTimeout(function () { f({ data: JSON.stringify(ult) }); }); if (t === 'lider' && lider) setTimeout(function () { f({ data: '{"si":true}' }); }); } }; };
  /** Guarda un archivo de la app en las Descargas del móvil. */
  CTF.bajar = function (x) { var u = URL.createObjectURL(new Blob([x.b])), a = document.createElement('a'); a.href = u; a.download = x.n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); };
  /* Versiones nuevas: se descargan solas, pero solo se ponen cuando lo aceptas. */
  if ('serviceWorker' in navigator) {
    var habia = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(function (r) {
      var mira = function () { if (r.waiting && habia) { CTF.nueva = function () { var v = 0, ya = function () { if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('suelta'); if (r.waiting) r.waiting.postMessage('ya'); if (++v < 5) setTimeout(ya, 700); else if (navigator.onLine) r.unregister().then(function () { location.reload(); }); }; ya(); }; /* se insiste: si la versión de antes está ocupada, a veces el primer aviso no basta */ if (CTF.alNueva) CTF.alNueva(); } };
      mira(); r.addEventListener('updatefound', function () { var s = r.installing; if (s) s.addEventListener('statechange', mira); }); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') r.update().catch(function () {}); });
    }).catch(function () {});
    navigator.serviceWorker.addEventListener('message', function (e) { var c = e.data && e.data.foto, p = e.ports[0]; if (c && p) manda('foto', { c: c, luego: e.data.luego }).then(function (x) { p.postMessage(x); }, function () { p.postMessage(null); }); }); navigator.serviceWorker.startMessages(); // una foto que no está en el móvil: se pide a tu Drive
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (habia) location.reload(); });
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); CTF.instalar = e; if (CTF.alInstalar) CTF.alInstalar(); });
})();
