// The game used to live at the top of this site and kept itself in this browser. It has moved to play/.
// This takes the old copy away and loads the new front page. Saves are kept elsewhere and are not touched.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    const c = await caches.open(k);
    if ((await c.keys()).some(r => new URL(r.url).pathname.replace(/[^/]*$/, '') === new URL(self.registration.scope).pathname)) await caches.delete(k);
  }
  await self.registration.unregister();
  for (const w of await self.clients.matchAll({type: 'window'})) w.navigate(w.url);
})()));
