/* Evently app: lets the installed app open without internet.
   Pages and scripts always come from the network first, so a new version of the site shows straight away.
   Posters show from the saved copy and refresh in the background.
   Firebase requests are never touched. Add new script files to SHELL. */
const SHELL_CACHE = "evently-shell-v1", IMG_CACHE = "evently-posters-v1", MAX_POSTERS = 150;
const SHELL = ["./", "data.js", "core.js", "cloud.js", "pages1.js", "pages2.js", "tickets.js", "tables.js", "app.js", "messages.js", "pages3.js",
  "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js",
  "manifest.webmanifest", "logo-icon.png", "logo-word-dark.png", "logo-word-white.png", "favicon.png", "icons/icon-192.png"];
const EXTRA_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "cdnjs.cloudflare.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache:"no-cache"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("evently-") && k !== SHELL_CACHE && k !== IMG_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function networkFirst(req, key){
  const c = await caches.open(SHELL_CACHE);
  try {
    const r = await fetch(req, req.mode === "navigate" ? undefined : {cache:"no-cache"});
    if (r.ok && !r.redirected) await c.put(key, r.clone());
    return r;
  } catch(err) {
    const hit = await c.match(key);
    if (hit) return hit;
    throw err;
  }
}
async function savedFirst(e, name, max){
  const c = await caches.open(name), hit = await c.match(e.request);
  const fresh = fetch(e.request).then(async r => {
    if (r.ok || r.type === "opaque") {
      await c.put(e.request, r.clone());
      if (max) { const ks = await c.keys(); await Promise.all(ks.slice(0, Math.max(0, ks.length - max)).map(k => c.delete(k))); }
    }
    return r;
  });
  if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
  return fresh;
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url), root = new URL("./", self.location);
  if (url.origin !== root.origin) { if (EXTRA_HOSTS.includes(url.hostname)) e.respondWith(savedFirst(e, SHELL_CACHE)); return; }
  const path = url.pathname.slice(root.pathname.length);
  if (req.mode === "navigate") { if (path === "") e.respondWith(networkFirst(req, "./")); return; }
  if (path.startsWith("posters/")) { e.respondWith(savedFirst(e, IMG_CACHE, MAX_POSTERS)); return; }
  if (SHELL.includes(path)) e.respondWith(networkFirst(req, path));
});

// The page sends the posters and fonts it loaded before this worker took over, so they are there offline from the first visit.
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "keep") return;
  const root = new URL("./", self.location).href;
  e.waitUntil(Promise.all((e.data.urls || []).slice(0, MAX_POSTERS).map(async u => {
    const poster = u.startsWith(root + "posters/");
    if (!poster && !EXTRA_HOSTS.includes(new URL(u).hostname)) return;
    try {
      const c = await caches.open(poster ? IMG_CACHE : SHELL_CACHE); if (await c.match(u)) return;
      const r = await fetch(new Request(u, {mode: poster || u.includes("gstatic") ? "cors" : "no-cors"}));
      if (r.ok || r.type === "opaque") await c.put(u, r);
    } catch(x) {}
  })));
});

/* ---------- Notifications ---------- */
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch(x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Evently", {body:d.body || "", icon:"icons/icon-192.png", badge:"icons/badge-96.png", tag:d.tag || undefined, data:{link:d.link || ""}}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const link = (e.notification.data || {}).link || "", url = new URL(/^#[\w-]+$/.test(link) ? "./" + link : "./", self.location).href;
  e.waitUntil(self.clients.matchAll({type:"window"}).then(async list => {
    const c = list[0]; if (!c) return self.clients.openWindow(url);
    try { await c.focus(); await c.navigate(url); } catch(x) { return self.clients.openWindow(url); }
  }));
});
