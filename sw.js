// Garde tous les jeux disponibles sans réseau après une première visite.
const CACHE = "jeux-retraite-6";
const FICHIERS = ["./", "./index.html", "./contenu.js", "./plus.js", "./versets.js", "./nouveaux.js", "./camfranglais.js", "./images.js", "./jeux.js", "./pages.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x === "le-pharisien" || (x.startsWith("jeux-retraite-") && x !== CACHE)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Réseau d'abord, pour recevoir les mises à jour ; copie locale sinon.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copie))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match("./index.html"))));
});
