/* Service worker : rend le site utilisable hors ligne.
   Pages : réseau d'abord (toujours la dernière version), copie locale si pas de réseau.
   Polices (commun/polices), icônes, PDF : copie locale d'abord, mise à jour en arrière-plan.
   VERSION et PRECACHE sont écrits par outils/site/sw.py (lancé par seo.py) : ne pas les modifier à la main. */
const VERSION = "f36f441618";  // empreinte du contenu, écrite par outils/site/sw.py
const CACHE = "aides-de-jeu-" + VERSION;
const PRECACHE = [
  "./", "index.html", "en/", "mage-knight/",
  "mage-knight/en.html", "imperium/", "imperium/en.html", "aeons-end/",
  "aeons-end/en.html", "puerto-rico/", "puerto-rico/en.html", "nemesis/",
  "nemesis/en.html", "spirit-island/", "spirit-island/en.html", "brass-birmingham/",
  "brass-birmingham/en.html", "twilight-struggle/", "twilight-struggle/en.html", "pax-pamir/",
  "pax-pamir/en.html", "ark-nova/", "ark-nova/en.html", "primal/",
  "primal/en.html", "speakeasy/", "speakeasy/en.html", "manifest.webmanifest",
  "commun/polices.css", "commun/tokens.css", "commun/composants.css", "commun/sauvegarde.js",
  "commun/recherche.js", "commun/schemas.js", "commun/soutien.js", "icons/icon-192.png",
  "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"
];
const NEVER = ["goatcounter", "gc.zgo.at", "docs.google.com", "ko-fi.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("aides-de-jeu-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = req.url;
  if (req.method !== "GET" || NEVER.some(s => url.includes(s))) return;
  const isPage = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isPage) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./"))));
    return;
  }
  if (!url.startsWith(self.location.origin)) return;
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
