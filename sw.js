// Garde le site sur le téléphone : il s'ouvre tout de suite, même sans réseau ou avec un réseau lent.
// À CHAQUE PUBLICATION : augmenter VERSION ici et les « ?v= » dans index.html.
const VERSION = 8, CACHE = "jeux-retraite-" + VERSION;
const FICHIERS = ["./", "./index.html", "./contenu.js?v=" + VERSION, "./plus.js?v=" + VERSION, "./versets.js?v=" + VERSION, "./nouveaux.js?v=" + VERSION, "./camfranglais.js?v=" + VERSION, "./images.js?v=" + VERSION, "./jeux.js?v=" + VERSION, "./solo.js?v=" + VERSION, "./pages.js?v=" + VERSION];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(u => new Request(u, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x === "le-pharisien" || (x.startsWith("jeux-retraite-") && x !== CACHE)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch:true})).then(r => r || fetch(e.request)));
});
