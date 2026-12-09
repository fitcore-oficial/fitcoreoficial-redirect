// O app mudou para kaizly.com.br: remove o app antigo salvo neste endereço e leva para o novo.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate("https://kaizly.com.br" + new URL(c.url).pathname);
})()));
