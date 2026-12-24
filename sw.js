// Capitan RioPla - uso sin conexion (v1.9.17)
// Guarda la app, sus librerias y la carta ya vista. NO guarda respuestas de viento,
// marea, METAR ni radioavisos: la app maneja su propio cache y muestra su antiguedad.
const APP = 'rdlp-app-v1917b', MAP = 'rdlp-mapa-v1', MAX_TILES = 1200;
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://unpkg.com/leaflet-rotate@0.2.8/dist/leaflet-rotate-src.js',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'unpkg.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const TILE_HOSTS = ['wms.ign.gob.ar', 'tiles.openseamap.org'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(async c => {
    await c.put('./index.html', await okFetch(new Request('./index.html', { cache: 'reload' })));
    await Promise.all(LIBS.map(async u => c.put(u, await okFetch(new Request(u, { mode: 'cors' })))));
  }).then(() => self.skipWaiting()));
});
async function okFetch(r) { const x = await fetch(r); if (!x.ok) throw new Error(r.url + ' ' + x.status); return x; }

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(
    ks.filter(k => k.startsWith('rdlp-app-') && k !== APP).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' && u.origin === location.origin) return e.respondWith(page(e));
  if (LIB_HOSTS.includes(u.hostname)) return e.respondWith(lib(e.request));
  if (TILE_HOSTS.includes(u.hostname)) return e.respondWith(tile(e));
});

// La pagina: primero la red (para recibir versiones nuevas); si tarda mas de 4 s o falla, la guardada
async function page(e) {
  const c = await caches.open(APP);
  // no-cache: consulta siempre al servidor, para no guardar una version vieja
  const net = fetch(new Request(e.request.url, { cache: 'no-cache' })).then(async r => { if (r.ok) await c.put('./index.html', r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const saved = await c.match('./index.html');
  if (!saved) return net;
  return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(() => ok(saved), 4000))]);
}
async function lib(req) {
  const c = await caches.open(APP), hit = await c.match(req.url);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') c.put(req.url, r.clone());
  return r;
}
let puts = 0;
async function tile(e) {
  const c = await caches.open(MAP), hit = await c.match(e.request.url);
  if (hit) return hit;
  const r = await fetch(e.request);
  if (r.ok || r.type === 'opaque') {
    const copy = r.clone();
    e.waitUntil(c.put(e.request.url, copy).then(async () => {
      if (++puts % 50 === 0) { const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - MAX_TILES))) await c.delete(k); }
    }).catch(() => {}));
  }
  return r;
}
