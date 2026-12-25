/* Affiche les notifications de la Liste interminable, même appli fermée. Il ne garde aucune page en mémoire : l'appli se met à jour comme avant. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titre || 'Liste interminable', { body: d.texte || '', tag: (d.quoi || 'liste') + '-' + Date.now(), lang: 'fr', data: { quoi: d.quoi } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const c = l.find((x) => x.url.startsWith(self.registration.scope)); return c ? c.focus() : self.clients.openWindow(self.registration.scope); }));
});
