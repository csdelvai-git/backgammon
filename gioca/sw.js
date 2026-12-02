// Il Tutor si è spostato su /backgammon-tutor/. Questo service worker prende il posto di quello
// vecchio di /backgammon/gioca/, ne cancella le cache («bg-tutor-…»), si toglie e ricarica le pagine
// aperte, che così ricevono dalla rete il reindirizzamento al nuovo indirizzo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter(k => k.startsWith('bg-tutor-')).map(k => caches.delete(k)));
  await self.registration.unregister();
  const pagine = await self.clients.matchAll({ type: 'window' });
  pagine.forEach(p => p.navigate(p.url));
})()));
