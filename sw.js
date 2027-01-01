const NAME = "oyun";
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "masa-48.png", "masa-192.png", "masa-256.png", "masa-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === "navigate" ? "./" : e.request;
  const fresh = fetch(e.request, { cache: "no-cache" }).then(async r => { if (r.ok) await (await caches.open(NAME)).put(key, r.clone()); return r; });
  const late = new Promise(done => setTimeout(done, 3000)).then(() => caches.match(key));
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(Promise.race([fresh, late]).then(r => r || fresh).catch(() => caches.match(key)));
});
