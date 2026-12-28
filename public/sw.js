// Reemplaza el service worker anterior y retira su caché para no servir una versión obsoleta.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('madalab')).map(n => caches.delete(n)))).then(() => self.registration.unregister())));
