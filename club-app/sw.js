// Replaces the old offline copy of the Club App: clears it from the phone and sends open pages to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    const u = new URL(c.url);
    c.navigate('https://ahgpc-club-app.web.app/' + u.pathname.replace(/^\/club-app\/?/, '') + u.search + u.hash).catch(() => {});
  }
})()));
