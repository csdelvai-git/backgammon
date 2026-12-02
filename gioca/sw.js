// Il Tutor stava qui (/backgammon/gioca/) fino al 2026-12; ora è su /backgammon-tutor/ e questo indirizzo
// non ha più pagine. Questo file resta solo per i telefoni con la vecchia app: quando il browser cerca un
// aggiornamento del vecchio service worker trova questo, che ne cancella le cache («bg-tutor-…») e si toglie.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter(k => k.startsWith('bg-tutor-')).map(k => caches.delete(k)));
  await self.registration.unregister();
})()));
