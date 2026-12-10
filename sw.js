// Erhöhe die Versionsnummer bei jeder Änderung an den Dateien, damit Geräte die neue Fassung laden.
var VERSION = 'turniere-v13';
var FILES = ['./', 'index.html', 'racketsports.html', 'teamsports.html', 'teamsport-roundrobin.html', 'mexicano.html', 'roundrobin.html', 'americano.html', 'swiss.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (/[?&]nc=/.test(e.request.url)) return; // Versionsprüfung immer über das Netz
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).catch(function () { return caches.match('index.html'); });
    })
  );
});
