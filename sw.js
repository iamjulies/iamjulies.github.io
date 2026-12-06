// Self-destructing cleanup Service Worker for iamjulies.github.io root
// Deletes legacy root VocaFlow caches, unregisters root SW, and reloads open root tabs.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch (e) {}

      try {
        await self.clients.claim();
      } catch (e) {}

      try {
        await self.registration.unregister();
      } catch (e) {}

      try {
        const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clients) {
          if (client && typeof client.navigate === 'function' && client.url) {
            client.navigate(client.url).catch(() => {});
          }
        }
      } catch (e) {}
    })()
  );
});