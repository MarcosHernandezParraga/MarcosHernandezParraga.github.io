// Work — trabajo sin conexión: guarda la app en el dispositivo para abrirla sin Internet.
// Copyright (c) 2026 Marcos Hernández Párraga. Todos los derechos reservados.
const CACHE = 'work-0.1.0-c0cb18966c13';
const FILES = ["./","index.html","boot.js","boot.css","sw-register.js","manifest.webmanifest","icons/icon.svg","chunks/mod-qr.js","chunks/mod-docs.js","chunks/mod-sheets.js","chunks/mod-slides.js","chunks/mod-pdf.js","chunks/mod-photo.js","chunks/mod-audio.js","chunks/mod-video.js","chunks/lib-jsqr.js","chunks/notices.js","chunks/font-dyslexia.js","chunks/font-office.js","chunks/font-free.js","chunks/lib-pdfjs.js","chunks/lib-pdfworker.js","chunks/lib-pdflib.js","chunks/lib-sync.js","chunks/lib-sync-pm.js","chunks/lib-ai.js","chunks/lib-audioworker.js","chunks/lib-face.js","chunks/lib-recworklet.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];
const LOCALE = /\/chunks\/locale-[a-zA-Z-]+\.js$/;
// los idiomas que ya se usaban con la versión anterior
const mine = () => caches.keys().then((ks) => Promise.all(ks.map((k) => caches.open(k).then((c) => c.keys())))).then((l) => [...new Set(l.flat().map((r) => new URL(r.url).pathname).filter((p) => LOCALE.test(p)))]);
self.addEventListener('install', (e) => { e.waitUntil(Promise.all([caches.open(CACHE), mine()]).then(([c, more]) => c.addAll([...FILES, ...more])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => {
    if (res.ok && LOCALE.test(new URL(e.request.url).pathname)) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return res;
  })));
});
