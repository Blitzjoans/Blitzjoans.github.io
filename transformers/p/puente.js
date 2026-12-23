/*
 * La conexión con Drive. Esta página abre, escondida, una página mínima de tu web de Google (…/exec?pc=8417) con tu sesión
 * del navegador, y le pasa los encargos del programa. No hay claves: si no tienes la sesión abierta, no hay conexión.
 */
(function () {
  var P = window.CTFP = { estado: 'nada', url: '', via: '' }, cid = Math.random().toString(36).slice(2) + Date.now().toString(36);
  var GOOGLE = window.CTF.pruebas ? /^http:\/\/(localhost|127\.0\.0\.1):95\d\d$/ : /^https:\/\/[\w-]+\.googleusercontent\.com$/;
  var marcos = [], lentos = window.CTF.nueva ? 2 : 0, ventana = null, canal = null, relojes = [], lider = false, avisar = [], fallos = 0, vivos = {}, turno = Promise.resolve(), intento = 0, t0 = 0, prueba = window.CTF.pruebas;
  P.causa = ''; P.diag = [];
  function apunta(t) { P.diag.push(((Date.now() - t0) / 1000).toFixed(1) + ' s  ' + t); }
  P.cid = cid; P.alCambiar = function (f) { avisar.push(f); };
  function pon(e) { P.estado = e; var l = lider; turno = turno.then(function () { return l ? CTF.pc('puente', { c: cid, estado: e, via: P.via, causa: P.causa }) : null; }).catch(function () {}).then(function () { if (P.estado === e) avisar.forEach(function (f) { f(e); }); }); } // primero lo sabe el programa y luego las pantallas
  function limpiar(menos) { marcos = marcos.filter(function (m) { if (m === menos) return true; m.remove(); return false; }); relojes.forEach(clearTimeout); relojes = []; }

  // Con varias cuentas de Google en el navegador, Google puede contestar con la que no es: si la dirección tal cual no responde, se prueba con las demás.
  function variantes(u) {
    var q = function (x, n) { return x + '?pc=' + (window.CTF.movil ? 'movil' : location.port) + (n === undefined ? '' : '&authuser=' + n); }, l = [q(u)], m = /^(https?:\/\/[^\/]+\/macros\/)(?:u\/\d+\/)?(s\/.+)$/.exec(u);
    [0, 1, 2, 3].forEach(function (n) { if (m) l.push(q(m[1] + 'u/' + n + '/' + m[2])); else l.push(q(u, n)); });
    var g = leerG(); if (g && l.indexOf(g) > 0) { l.splice(l.indexOf(g), 1); l.unshift(g); } return l;
  }
  function leerG() { try { return localStorage.getItem('ctf-puente'); } catch (e) { return null; } }
  function marco(src) {
    var f = document.createElement('iframe'); f.src = src; f.title = 'Conexión con Drive'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:fixed;left:0;bottom:0;width:240px;height:160px;border:0;opacity:0;z-index:-1;pointer-events:none';
    var n = intento, nom = src.replace(/^.*?\/macros\//, '').replace(/s\/[^\/]{8,}\//, 's/…/'); marcos.push(f);
    f.onload = function () { // cargada pero sin nada dentro = Google la ha mandado a iniciar sesión, y esa pantalla no se deja incrustar
      setTimeout(function () { if (n !== intento || marcos.indexOf(f) < 0 || (canal && canal.q === f)) return; var dentro = 0; try { dentro = f.contentWindow.length; } catch (e) { /* nada */ } if (dentro) { apunta(nom + ': ha cargado, pero no contesta'); return; } apunta(nom + ': Google no deja abrirla aquí'); f._no = true; if (marcos.every(function (m) { return m._no; })) siguiente(); }, prueba ? 500 : 2500);
    };
    document.body.appendChild(f);
  }
  var resto = null; // las demás cuentas, si la primera no responde
  function siguiente() { if (resto) { var l = resto; resto = null; l.forEach(marco); } else seAcabo('rechazo'); }
  function seAcabo(causa) { limpiar(); resto = null; if (canal) return; fallos++; P.causa = causa; CTF.pc('diagnostico', { t: 'Conexión con Drive (' + causa + '): ' + P.diag.join(' | ') + ' | ' + navigator.userAgent }).catch(function () {}); pon('fallo'); relojes.push(setTimeout(otra, window.CTF.oculto ? (prueba ? 1500 : Math.min(8, fallos) * 15000) : Math.min(10, fallos) * 60000)); }
  /** ¿Deja el navegador que una página incrustada use su sesión? Se prueba con una propia, desde 127.0.0.1 (para el navegador es «otra web»). */
  function cookies() {
    if (window.CTF.movil) return Promise.resolve(null); // ahí no hay con qué probarlo
    return new Promise(function (ok) {
      var f = document.createElement('iframe'), hecho = false, fin = function (v) { if (hecho) return; hecho = true; window.removeEventListener('message', oye); f.remove(); ok(v); };
      var oye = function (ev) { if (ev.source === f.contentWindow && ev.data && ev.data.ctf === 'cookies') fin(ev.data.si); }; window.addEventListener('message', oye);
      f.style.cssText = 'position:fixed;width:10px;height:10px;opacity:0;z-index:-1'; f.src = 'http://127.0.0.1:' + location.port + '/p/prueba.html'; document.body.appendChild(f); setTimeout(function () { fin(null); }, 3000);
    });
  }
  /* Sin ventana a la vista (navegador propio del programa): aquí sí se puede abrir tu web en su propia pestaña, que es lo que Google acepta. */
  function porDentro(u) {
    P.url = u; canal = null; limpiar(); intento++; t0 = Date.now(); P.diag = []; P.causa = ''; pon('conectando'); ventana = window.open(u + '?pc=' + location.port, 'ctf-puente'); var v = ventana, n = intento;
    relojes.push(setTimeout(function () { if (n === intento && !canal) { ventana = null; try { v.close(); } catch (e) { /* ya no está */ } if (!navigator.onLine) return seAcabo('red'); apunta('sin respuesta'); seAcabo(++lentos < 3 ? 'tiempo' : 'duda'); } }, prueba ? 4000 : 30000)); // Google tarda a veces en despertar: se insiste, y a la tercera se ofrece además iniciar sesión
  }
  P.iniciar = function (u) {
    if (window.CTF.oculto) return porDentro(P.limpia(u));
    u = P.limpia(u); P.url = u; canal = null; limpiar(); if (!u) { pon('nada'); return; } pon('conectando');
    var l = variantes(u), n = ++intento; t0 = Date.now(); P.diag = []; P.causa = ''; resto = l.slice(1); marco(l[0]);
    cookies().then(function (si) { if (n !== intento || canal) return; apunta('cookies de terceros: ' + (si === null ? 'no se sabe' : si ? 'permitidas' : 'bloqueadas')); if (si === false) seAcabo('cookies'); });
    relojes.push(setTimeout(function () { if (resto) siguiente(); }, prueba ? 1500 : 7000));
    relojes.push(setTimeout(function () { apunta('se acabó el tiempo'); seAcabo('tiempo'); }, prueba ? 4000 : 25000));
  };
  /** Cierra la ventana aparte: a partir de ahora conecta el programa por su cuenta. */
  P.soltarVentana = function () { var v = ventana; ventana = null; canal = null; try { if (v) v.close(); } catch (e) { /* ya no está */ } };
  P.limpia = function (u) { return String(u || '').trim().replace(/[?#].*$/, ''); };
  P.parar = function () { if (window.CTF.oculto && ventana) { try { ventana.close(); } catch (e) { /* ya no está */ } ventana = null; } intento++; limpiar(); canal = null; P.url = ''; P.estado = 'nada'; };
  function otra() { if (P.url && lider && P.estado === 'fallo' && (P.causa !== 'sesion' || window.CTF.oculto)) P.iniciar(P.url); }
  /** Con el clic de un botón: ventana visible, para iniciar sesión o si el navegador no deja hacerlo escondido. */
  P.abrirVentana = function () { ventana = window.open(P.url + '?pc=' + (window.CTF.movil ? 'movil' : location.port), 'ctf-puente', 'popup,width=480,height=560'); return !!ventana; };

  function dueno(w) { // solo se hace caso a lo que he abierto yo
    for (var i = 0; w && i < 8; i++) { for (var k = 0; k < marcos.length; k++) if (marcos[k].contentWindow === w) return marcos[k]; if (ventana && w === ventana) return 'ventana'; if (w.parent === w) return null; w = w.parent; } return null;
  }
  window.addEventListener('message', function (ev) {
    var d = ev.data; if (!d || typeof d !== 'object' || !GOOGLE.test(ev.origin) || !ev.source) return;
    if (d.ctf === 'hola') {
      var q = dueno(ev.source); if (!q || (canal && canal.q !== 'ventana') || (canal && q === 'ventana')) return;
      var habia = !!canal; resto = null; lentos = 0; canal = { w: ev.source, o: ev.origin, q: q }; fallos = 0; ev.source.postMessage({ ctf: 'vale' }, ev.origin);
      if (q !== 'ventana') { P.via = 'marco'; try { localStorage.setItem('ctf-puente', q.src); } catch (e) { /* da igual */ } limpiar(q); cerrarVentana(); }
      else { P.via = 'ventana'; limpiar(); if (P.causa !== 'cookies' && P.causa !== 'sesion' && !window.CTF.oculto) marco(variantes(P.url)[0]); } // ya con la sesión abierta, quizá valga escondido: si contesta, la ventana se cierra sola
      if (!habia || q !== 'ventana') pon('listo');
    } else if (d.ctf === 'da' && vivos[d.id] === ev.source) { delete vivos[d.id]; contestar(d.id, d.t, d.e); }
  });
  function cerrarVentana() { // cuando termine lo que tenga a medias
    if (!ventana) return; if (Object.keys(vivos).some(function (k) { return vivos[k] !== canal.w; })) { setTimeout(cerrarVentana, 500); return; }
    try { ventana.close(); } catch (e) { /* ya no está */ } ventana = null;
  }
  function contestar(id, t, e) {
    CTF.pc('da', e === undefined ? { id: id, t: t } : { id: id, e: 'Drive no ha contestado (' + e + ').' }).catch(function () {});
    if (e !== undefined && /NetworkError|HTTP 0|PERMISSION_DENIED|Authorization|sign/i.test(e)) reconecta(); // la página lleva mucho rato abierta: se abre otra
  }
  function reconecta() { if (!P.url) return; if (window.CTF.oculto) { var v = ventana; ventana = null; limpiar(); try { if (v) v.close(); } catch (e) { /* ya no está */ } setTimeout(function () { P.iniciar(P.url); }, 500); } else if (canal && canal.q !== 'ventana') P.iniciar(P.url); }

  P.escuchar = function (es) {
    es.addEventListener('lider', function (e) { var d = JSON.parse(e.data); lider = d.si; if (window.CTF.oculto && !P.url) P.url = window.CTF.web; if (lider && d.espera && !canal) { limpiar(); P.causa = 'sesion'; pon('fallo'); return; } if (!lider) { limpiar(); canal = null; P.estado = 'nada'; } else if (canal) pon('listo'); else if (P.url) P.iniciar(P.url); });
    es.addEventListener('pide', function (e) { var d = JSON.parse(e.data); if (canal) { vivos[d.id] = canal.w; canal.w.postMessage({ ctf: 'pide', id: d.id, t: d.t }, canal.o); } else contestar(d.id, null, 'sin conexión'); });
    es.addEventListener('reconecta', reconecta);
    es.addEventListener('estado', function (e) { var u = JSON.parse(e.data).web || ''; if (window.CTF.oculto) return; if (u && u !== P.url && lider && P.causa !== 'sesion') P.iniciar(u); else if (u && !P.url) P.url = u; });
  };
  var visto = function () { if (!window.CTF.oculto && document.visibilityState === 'visible') { CTF.pc('visto', { c: cid }).catch(function () {}); if (Date.now() - (visto.t || 0) < 4000) return; visto.t = Date.now();
    if (P.estado === 'fallo') otra(); else if (canal && canal.q === 'ventana' && P.causa === 'cookies') cookies().then(function (si) { if (si && canal && canal.q === 'ventana') { P.causa = ''; marco(variantes(P.url)[0]); } }); } }; // ya lo ha permitido: sobra la ventana
  document.addEventListener('visibilitychange', visto); window.addEventListener('focus', visto); window.addEventListener('online', function () { otra(); });
  // la ventana de conexión se ha cerrado: se vuelve a intentar escondido
  setInterval(function () { if (!ventana) return; var c = true; try { c = ventana.closed; } catch (e) { /* cerrada */ } if (!c) return; ventana = null; if (window.CTF.oculto) { if (canal) P.iniciar(P.url); else { apunta('Google pide iniciar sesión'); limpiar(); seAcabo('sesion'); } return; } if (P.causa === 'sesion') { canal = null; pon('fallo'); return; } if (!canal || canal.q === 'ventana') { canal = null; if (P.url) P.iniciar(P.url); } }, 1000);
})();
