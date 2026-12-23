/* La página habla con el programa igual que en la web habla con Google. */
(function () {
  function post(ruta, d, adios) {
    if (window.CTF.post) return window.CTF.post(ruta, d); // en el móvil
    return fetch(ruta, { method: 'POST', keepalive: !!adios, headers: { 'Content-Type': 'application/json', 'X-Token': window.CTF.token }, body: JSON.stringify(d) }).catch(function () { throw new Error('El programa está cerrado. Ábrelo otra vez y recarga esta página.'); })
      .then(function (r) { return r.json(); }).then(function (x) { if (x.error === 'token') { location.reload(); return new Promise(function () {}); } if (x.error) throw new Error(x.error); return x.v; });
  }
  window.CTF.pc = function (accion, d, adios) { return post('/pc', Object.assign({ accion: accion }, d || {}), adios); };
  function correr(ok, mal) {
    return new Proxy({}, { get: function (_, k) {
      if (k === 'withSuccessHandler') return function (f) { return correr(f, mal); };
      if (k === 'withFailureHandler') return function (f) { return correr(ok, f); };
      return function () { post('/api', { fn: k, args: Array.prototype.slice.call(arguments) }).then(function (v) { if (ok) ok(v); }, function (e) { if (mal) mal(e); }); };
    } });
  }
  var lista = new Promise(function (ok) { if (document.readyState !== 'loading') ok(); else document.addEventListener('DOMContentLoaded', ok); });
  var sitio = function () { return { hash: location.hash.replace(/^#/, ''), parameter: {}, parameters: {} }; };
  window.google = { script: { run: correr(), host: { close: function () {} },
    url: { getLocation: function (f) { lista.then(function () { f(sitio()); }); } },
    history: { push: function (s, p, h) { history.pushState(s, '', h ? '#' + h : location.pathname); }, replace: function (s, p, h) { history.replaceState(s, '', h ? '#' + h : location.pathname); }, setChangeHandler: function (f) { window.addEventListener('popstate', function (ev) { f({ state: ev.state, location: sitio() }); }); } }
  } };
})();
