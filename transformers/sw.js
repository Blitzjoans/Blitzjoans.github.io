/* Hace que la app abra sin internet y sirve las fotos guardadas en el móvil. */
const V = 'ctf-1.3-ff6e9f8a', BASE = ["./","index.html","inicio.html","trabajador.js","Code.gs","app.webmanifest","p/ayuda.js","p/enlace.js","p/google.js","p/icono-192.png","p/icono-512.png","p/icono-rec.png","p/icono.png","p/inter-latin-400-normal.woff2","p/inter-latin-600-normal.woff2","p/inter-latin-700-normal.woff2","p/inter-latin-ext-400-normal.woff2","p/inter-latin-ext-600-normal.woff2","p/inter-latin-ext-700-normal.woff2","p/local.css","p/local.js","p/movil.js","p/movil_pantallas.js","p/puente.js","p/space-grotesk-latin-600-normal.woff2","p/space-grotesk-latin-700-normal.woff2"]; let mapa = null, sello = 0;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('message', e => { if (e.data === 'ya') self.skipWaiting(); if (e.data === 'suelta') { soltado = true; esperan.forEach(f => f(null)); } /* llega una versión nueva: no la entretiene */ });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ctf-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
async function archivo(p) { let d = await navigator.storage.getDirectory(); const t = p.split('/').filter(Boolean), n = t.pop(); for (const x of t) d = await d.getDirectoryHandle(x); return (await d.getFileHandle(n)).getFile(); }
/* Las que no están guardadas llegan de tu Drive según se ven. Se recuerdan las últimas para no pedirlas cada vez. */
const VISTAS = 'fotos-vistas', TOPE = 250e6; let puestas = 0, soltado = false; const esperan = new Set();
function deDrive(c, id, luego) { return self.clients.get(id).then(w => (w && !soltado ? new Promise(ok => { const m = new MessageChannel(), fin = x => { clearTimeout(t); esperan.delete(fin); m.port1.close(); ok(x); }, t = setTimeout(() => fin(null), 30000); esperan.add(fin); m.port1.onmessage = e => fin(e.data); w.postMessage({ foto: c, luego }, [m.port2]); }) : null)); }
/* Si pasan del tope, se quitan las que hace más que se guardaron. */
async function recorta(caja) { const l = (await caja.keys()).reverse(); if (l.length < 1000) return; let t = 0; for (const q of l) { if (t < TOPE) { const r = await caja.match(q); t += Number(r && r.headers.get('X-Tam')) || 80000; } if (t >= TOPE) await caja.delete(q); } }
async function vista(c, e, luego) {
  const caja = await caches.open(VISTAS), k = self.registration.scope + 'vista?c=' + encodeURIComponent(c), ya = await caja.match(k); if (ya) return ya; if (!navigator.onLine || !e.clientId) throw 0;
  const x = await deDrive(c, e.clientId, luego); if (!x) throw 0; const r = new Response(x.b, { headers: { 'Content-Type': x.t, 'Cache-Control': 'max-age=604800', 'X-Tam': x.b.length } });
  e.waitUntil(caja.put(k, r.clone()).then(() => { if (puestas++ % 200 === 0) return recorta(caja); }).catch(() => { /* sin sitio: se verá igual */ })); return r;
}
async function foto(c, e, luego) {
  try { return await guardada(c.replace(/#g(?= |$)/, '')); } catch (x) { /* no está en el móvil */ } try { return await vista(c, e, luego); } catch (x) { return new Response('', { status: 404 }); }
}
async function guardada(c) {
  {
    const f = await archivo('Mis archivos/Archivo de imágenes/archivo_imagenes.json'); if (f.lastModified !== sello) { mapa = JSON.parse(await f.text()).img || {}; sello = f.lastModified; }
    const k = c.split(' ').map(x => mapa[x] || mapa[x.replace(/^http:/i, 'https:')]).find(Boolean); if (!k) throw 0; const b = await archivo('Mis archivos/' + k.replace(/^L:/, ''));
    return new Response(b, { headers: { 'Content-Type': b.type || 'image/jpeg', 'Cache-Control': 'max-age=604800' } });
  }
}
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== 'GET') return; if (/\/foto$/.test(u.pathname)) return e.respondWith(foto(u.searchParams.get('c') || '', e, !!u.searchParams.get('luego'))); e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
