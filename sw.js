// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: sf:wand.and.stars;
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('app').then(cache => cache.addAll(['index.html']))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});