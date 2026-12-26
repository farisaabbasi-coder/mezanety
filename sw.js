/* Mezanety offline support and speed.
   - Pages open from the copy saved on this device straight away, and the newest version is fetched in the background
     for the next visit (so a page change takes effect after one more click or refresh; Ctrl+Shift+R gets it at once).
   - Files with a version in their address (style.css?v=130, app.js?v=124, the Supabase library) never change,
     so they come from the saved copy without asking the internet at all.
   - The fonts are saved too: the site's own (fonts folder, they have a version in their address) and Google's, which the
     accessibility tools use.
   - Accounts, Supabase data and /api/ requests are never saved here. */
const CACHE = "mezanety-v24";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const save = (req, res) => { if (res && res.ok && res.type !== "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameSite = url.origin === location.origin;
  const supabaseLib = url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("@supabase/supabase-js@");
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameSite && !supabaseLib && !fonts) return;       // Supabase data and Google sign-in: leave alone
  if (sameSite && url.pathname.includes("/api/")) return;

  // pages: the saved copy at once, the fresh one saved for next time
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const key = url.origin + url.pathname;              // ?mzl=ar or ?code=… still open the same saved page
      const saved = await cache.match(key);
      // always check with GitHub itself (not the browser's 10-minute copy), so an upload shows up on the next click
      const fresh = fetch(req.url, {cache: "no-cache", credentials: "same-origin", redirect: "follow"}).then(res => { if (res.ok) cache.put(key, res.clone()); return res; });
      if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
      try { return await fresh; }
      catch (err) { return (await cache.match(url.origin + url.pathname.replace(/[^/]*$/, "index.html"))) || Response.error(); }
    })());
    return;
  }

  // the fonts' stylesheet and font files: saved copy first (the page waits for the stylesheet before it shows)
  if (fonts) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  // versioned files never change: saved copy first, internet only the first time
  if (supabaseLib || url.searchParams.has("v")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => save(req, res))));
    return;
  }

  // everything else on the site (prices.json, pictures): saved copy at once, refreshed in the background
  e.respondWith(caches.match(req).then(hit => {
    const fresh = fetch(req).then(res => save(req, res));
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  }));
});
