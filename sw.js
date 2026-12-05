/* Mezanety offline support.
   - Pages and files are fetched fresh from the internet first, so updates you commit show up right away.
   - Each copy is saved; when there is no connection, the saved copy is used instead.
   - Accounts, Supabase and /api/ requests are never saved here. */
const CACHE = "mezanety-v3";
const CORE = [
  "./", "index.html", "planner.html", "prices.html", "recipes.html", "about.html",
  "contact.html", "subscribe.html", "privacy.html", "style.css", "data/prices.json",
  "favicon.png", "logo-icon.png", "icon-192.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameSite = url.origin === location.origin;
  const supabaseLib = url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("@supabase/supabase-js");
  if (!sameSite && !supabaseLib) return;          // Supabase database, Google sign-in, fonts: leave alone
  if (sameSite && url.pathname.includes("/api/")) return;

  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(async () => {
      const hit = await caches.match(req) || await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") return (await caches.match("index.html")) || Response.error();
      return Response.error();
    })
  );
});
