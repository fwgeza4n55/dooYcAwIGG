/* sw.js｜役割：GitHub Pages PWAインストール対応用・最小限Service Worker（キャッシュ非干渉パススルー型） */
'use strict';

self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function(event) {
  event.respondWith(fetch(event.request));
});
// === END OF FILE: sw.js ===
