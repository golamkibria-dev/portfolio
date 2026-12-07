// Cleanup service worker.
// The site no longer uses a PWA/service worker. Visitors who installed the old
// one will pick up this file on their next visit; it clears old caches and
// unregisters itself so they always get the latest version of the site.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});
