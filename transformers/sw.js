/* Hace que la app abra sin internet y sirve las fotos guardadas en el móvil. */
const V = 'ctf-1.0-ddef436f', BASE = ["./","index.html","inicio.html","trabajador.js","Code.gs","app.webmanifest","p/ayuda.js","p/enlace.js","p/google.js","p/icono-192.png","p/icono-512.png","p/icono-rec.png","p/icono.png","p/inter-latin-400-normal.woff2","p/inter-latin-600-normal.woff2","p/inter-latin-700-normal.woff2","p/inter-latin-ext-400-normal.woff2","p/inter-latin-ext-600-normal.woff2","p/inter-latin-ext-700-normal.woff2","p/local.css","p/local.js","p/movil.js","p/movil_pantallas.js","p/puente.js","p/space-grotesk-latin-600-normal.woff2","p/space-grotesk-latin-700-normal.woff2"]; let mapa = null, sello = 0;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('message', e => { if (e.data === 'ya') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ctf-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
async function archivo(p) { let d = await navigator.storage.getDirectory(); const t = p.split('/').filter(Boolean), n = t.pop(); for (const x of t) d = await d.getDirectoryHandle(x); return (await d.getFileHandle(n)).getFile(); }
async function foto(c) {
  try {
    const f = await archivo('Mis archivos/Archivo de imágenes/archivo_imagenes.json'); if (f.lastModified !== sello) { mapa = JSON.parse(await f.text()).img || {}; sello = f.lastModified; }
    const k = c.split(' ').map(x => mapa[x] || mapa[x.replace(/^http:/i, 'https:')]).find(Boolean); if (!k) throw 0; const b = await archivo('Mis archivos/' + k.replace(/^L:/, ''));
    return new Response(b, { headers: { 'Content-Type': b.type || 'image/jpeg', 'Cache-Control': 'max-age=604800' } });
  } catch (e) { return new Response('', { status: 404 }); }
}
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== 'GET') return; if (/\/foto$/.test(u.pathname)) return e.respondWith(foto(u.searchParams.get('c') || '')); e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
