/* after the first page of a visit, pages open crisply: the entrance animations play once per visit, not on every click */
try { if (sessionStorage.getItem("mz-seen")) document.documentElement.classList.add("seen"); sessionStorage.setItem("mz-seen", "1"); } catch (e) {}
/* light / dark: set before anything draws, so the page never flashes the wrong colours */
/* the choice is kept in three places, because some previews and private windows block localStorage;
   window.name lives on in the same tab from page to page even then */
window.MZTheme = {
  get(){
    let v = null;
    try { v = localStorage.getItem("mezanety-theme"); } catch (e) {}
    if (!v) try { v = sessionStorage.getItem("mezanety-theme"); } catch (e) {}
    if (!v) { const m = /(?:^|;)mz-theme=(dark|light)/.exec(window.name || ""); if (m) v = m[1]; }
    return v === "dark" || v === "light" ? v : null;
  },
  set(v){
    try { localStorage.setItem("mezanety-theme", v); } catch (e) {}
    try { sessionStorage.setItem("mezanety-theme", v); } catch (e) {}
    try { window.name = (window.name || "").replace(/(?:^|;)mz-theme=(dark|light)/g, "") + ";mz-theme=" + v; } catch (e) {}
  }
};
/* the theme can also come in the address (?mzt=dark), for previews that start every page with nothing saved;
   it's kept, then taken out of the address */
/* the language is kept the same three ways */
window.MZLang = {
  get(){ let v = null; try { v = localStorage.getItem("mezanety-lang"); } catch (e) {}
    if (!v) try { v = sessionStorage.getItem("mezanety-lang"); } catch (e) {}
    if (!v) { const m = /(?:^|;)mz-lang=(en|ar|fr)/.exec(window.name || ""); if (m) v = m[1]; }
    return v === "ar" || v === "fr" || v === "en" ? v : null; },
  set(v){ try { localStorage.setItem("mezanety-lang", v); } catch (e) {} try { sessionStorage.setItem("mezanety-lang", v); } catch (e) {}
    try { window.name = (window.name || "").replace(/(?:^|;)mz-lang=(en|ar|fr)/g, "") + ";mz-lang=" + v; } catch (e) {} }
};
try { const u = new URL(location.href), q = u.searchParams.get("mzt"), l = u.searchParams.get("mzl");
  if (q === "dark" || q === "light") { MZTheme.set(q); window.__mzt = q; }
  if (l === "en" || l === "ar" || l === "fr") { MZLang.set(l); window.__mzl = l; }
  const g = u.searchParams.get("mzg"), gl = u.searchParams.get("mzgl");
  if (g) window.__mzg = g; if (gl) window.__mzgl = 1;
  if (q || l || g || gl) { ["mzt", "mzl", "mzg", "mzgl"].forEach(k => u.searchParams.delete(k)); try { history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {} }
} catch (e) {}
{ const th = window.__mzt || MZTheme.get(); if (th) document.documentElement.dataset.theme = th; }
/* coming from "Open the list": start under the green cover; the planner takes it away once the list is in view */
try { let flag = window.__mzgl; try { flag = flag || sessionStorage.getItem("mz-golist"); sessionStorage.removeItem("mz-golist"); } catch (e) {}
  if (flag && location.hash === "#list") { document.documentElement.classList.add("golist");
  setTimeout(() => window.MZLeaveCover && MZLeaveCover(), 3000);   // never stay covered
} } catch (e) {}
window.MZLeaveCover = () => {
  const h = document.documentElement; if (!h.classList.contains("golist") || h.classList.contains("golist-out")) return;
  h.classList.add("golist-out"); setTimeout(() => h.classList.remove("golist", "golist-out"), 700);
};
/* Mezanety loading screen.
   - First visit (once per browser session): the logo appears, a green ring loads around it,
     then we zoom through the hole in the red م and land on the page.
   - Changing language: the same logo and ring, then a soft fade (no zoom).
   Loaded in <head>, so the page never flashes before the logo. */
const Splash = (() => {
  const HOLE = { x: 0.744, y: 0.572, r: 0.044 };   // the hole in the م, as a share of the logo's size
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flag = null, seen = false;
  try { flag = sessionStorage.getItem("mz-splash"); seen = !!sessionStorage.getItem("mz-intro"); sessionStorage.removeItem("mz-splash"); } catch (e) {}
  const mode = flag === "lang" ? "lang" : (!seen ? "intro" : null);

  function build(fadeIn, lang) {
    const s = document.createElement("div");
    s.className = "splash" + (fadeIn ? " in" : "") + (lang ? " lang" : ""); s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<div class="splash-logo">
        <svg class="ring" viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="56"/><circle class="arc" cx="60" cy="60" r="56" pathLength="1"/></svg>
        <img src="logo-icon.png?v=2" alt="" width="132" height="132">
      </div>`;
    return s;
  }

  // shown before the page reloads in another language, so the logo is already there when it comes back
  function cover() {
    try { sessionStorage.setItem("mz-splash", "lang"); } catch (e) {}
    if (calm) return Promise.resolve();
    const s = build(true, true); document.body.appendChild(s);   // the page blurs behind the logo
    return new Promise(r => setTimeout(r, 200));
  }

  if (!mode) return { cover };
  document.documentElement.classList.add("splashing");
  try { sessionStorage.setItem("mz-intro", "1"); } catch (e) {}

  const started = performance.now();
  document.addEventListener("DOMContentLoaded", () => {
    const s = build(false, mode === "lang"); document.body.prepend(s);
    // language change: show the new page, blurred, behind the logo (the page's own animations wait)
    if (mode === "lang") document.documentElement.classList.remove("splashing");
    const img = s.querySelector("img"), box = s.querySelector(".splash-logo");
    const minTime = mode === "intro" ? 950 : 500;   // language change: the logo loads for half a second
    const ready = typeof MZ !== "undefined" ? new Promise(r => MZ.ready(r)) : Promise.resolve();
    const loaded = img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; });
    const cap = new Promise(r => setTimeout(r, 2600));   // never wait longer than this
    Promise.race([Promise.all([ready, loaded, new Promise(r => setTimeout(r, Math.max(0, minTime - (performance.now() - started))))]), cap]).then(finish);

    function done() { s.remove(); document.documentElement.classList.remove("splashing", "splash-hold"); }
    function finish() {
      s.classList.add("full");                          // the ring closes
      if (mode === "lang" || calm) {
        setTimeout(() => { document.documentElement.classList.remove("splashing", "splash-hold"); s.classList.add("fade"); setTimeout(done, 360); }, calm ? 0 : 150);
        return;
      }
      // zoom through the hole: the logo grows a little around the hole of the م (never past its sharp size),
      // and at the same time a round window opens through that hole until it shows the whole page.
      setTimeout(() => {
        const b = box.getBoundingClientRect(), r = img.getBoundingClientRect();
        const hx = r.left + r.width * HOLE.x, hy = r.top + r.height * HOLE.y, hole = r.width * HOLE.r;
        const far = Math.max(Math.hypot(hx, hy), Math.hypot(innerWidth - hx, hy), Math.hypot(hx, innerHeight - hy), Math.hypot(innerWidth - hx, innerHeight - hy)) * 1.04;
        const MAX = 3.8, DUR = 1000;
        box.style.transformOrigin = `${hx - b.left}px ${hy - b.top}px`;
        s.style.setProperty("--hx", hx + "px"); s.style.setProperty("--hy", hy + "px"); s.style.setProperty("--r", hole + "px");
        s.classList.add("zoom");
        const easeIn = p => p * p * p, easeInOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        const smooth = (a, b, p) => { const k = Math.min(1, Math.max(0, (p - a) / (b - a))); return k * k * (3 - 2 * k); };
        const t0 = performance.now(); let shown = false;
        const frame = now => {
          const p = Math.min(1, (now - t0) / DUR);
          const sc = 1 + (MAX - 1) * easeInOut(Math.min(1, p / .8));             // the logo: 1x to 3.8x
          const hr = hole * sc, win = hr + (far - hr) * easeIn(smooth(.18, 1, p) ** .85);   // the window through the hole
          box.style.transform = `scale(${sc})`;
          box.style.opacity = 1 - smooth(.5, .9, p);
          s.style.setProperty("--r", win + "px");
          if (!shown && p > .3) { shown = true; document.documentElement.classList.remove("splashing"); }   // the page's own opening starts behind the window
          if (p < 1) requestAnimationFrame(frame); else done();
        };
        requestAnimationFrame(frame);
      }, 240);
    }
  });
  return { cover, mode };
})();

/* ---------- going somewhere: every link to another page opens through a cover ----------
   Each page has its own colour, icon and name. Leaving: the cover grows out of what you pressed and the icon draws
   itself. Arriving: the new page starts under the same cover, which slides up once the page is ready.
   Skipped for new tabs, other sites, links on the same page and reduced motion. */
(function () {
  const doc = document.documentElement;
  const L = window.__mzl || MZLang.get() || "en";
  const S = 'fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const P = {
    index:    {bg:"#14231B,#24402f", n:["Home","الرئيسية","Accueil"],
               d:["M4 11.5 12 5l8 6.5","M6.5 10v9h11v-9","M10 19v-5h4v5"]},
    planner:  {bg:"#D93D22,#ef6a3f", n:["Meal Planner","خطة الأكل","Planificateur de repas"],
               d:["M5 7h14v12H5z","M5 11h14","M9 4.5v4","M15 4.5v4","M9 15l2 2 4-4"]},
    prices:   {bg:"#1F6E45,#2f8f5c", n:["Prices","الأسعار","Prix"],
               d:["M5 19h14","M7.5 19v-5","M12 19V9","M16.5 19v-8","M6 10.5l5-4 3.5 2.5L19 5"]},
    recipes:  {bg:"#b4471f,#d8693a", n:["Recipes","الوصفات","Recettes"],
               d:["M4.5 11h15","M6 11v5.5a2.5 2.5 0 0 0 2.5 2.5h7a2.5 2.5 0 0 0 2.5-2.5V11","M9 4.5c.8 1 .8 2 0 3","M12 4c.8 1 .8 2.2 0 3.3","M15 4.5c.8 1 .8 2 0 3"]},
    about:    {bg:"#14231B,#2a4a37", n:["About","عن ميزانيتي","À propos"],
               d:["M12 19s-6.5-4-6.5-8.5A3.5 3.5 0 0 1 12 8.6a3.5 3.5 0 0 1 6.5 1.9C18.5 15 12 19 12 19z"]},
    contact:  {bg:"#D93D22,#f0794a", n:["Contact","كلّمنا","Contact"],
               d:["M4.5 6.5h15v11h-15z","M4.5 7l7.5 6 7.5-6"]},
    subscribe:{bg:"#1F6E45,#14231B", n:["Subscribe","اشترك","S'abonner"],
               d:["M12 4.5l2.3 4.7 5.2.8-3.8 3.6.9 5.1L12 16.3l-4.6 2.4.9-5.1-3.8-3.6 5.2-.8z"]}
  };
  const keyOf = path => { const m = /([a-z]+)\.html$/.exec(path); return m ? m[1] : /\/$/.test(path) ? "index" : null; };
  const nameOf = p => p.n[L === "ar" ? 1 : L === "fr" ? 2 : 0];
  const svg = (p, draw) => `<svg viewBox="0 0 24 24" width="64" height="64" ${S} aria-hidden="true">${p.d.map((d, i) => `<path d="${d}"${draw ? ` pathLength="1" style="--i:${i}"` : ""}/>`).join("")}</svg>`;
  const grad = p => { const [a, b] = p.bg.split(","); return `radial-gradient(120% 90% at 50% 38%, ${b}, ${a} 70%)`; };
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* arriving */
  let arriving = null;
  try { arriving = sessionStorage.getItem("mz-go"); sessionStorage.removeItem("mz-go"); } catch (e) {}
  arriving = arriving || window.__mzg || null;
  if (arriving === "soft" && !reduce()) {
    doc.classList.add("soft-in");
    setTimeout(() => doc.classList.remove("soft-in"), 420);
    arriving = null;
  }
  if (arriving && P[arriving] && !doc.classList.contains("golist") && !reduce()) {
    const p = P[arriving];
    doc.classList.add("go");
    doc.style.setProperty("--go-bg", grad(p));
    doc.style.setProperty("--go-icon", `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='64' height='64' ${S.replace(/"/g, "'")}>${p.d.map(d => `<path d='${d}'/>`).join("")}</svg>`)}")`);
    doc.style.setProperty("--go-label", JSON.stringify(nameOf(p)));
    const lift = () => { if (!doc.classList.contains("go") || doc.classList.contains("go-out")) return;
      doc.classList.add("go-out"); setTimeout(() => doc.classList.remove("go", "go-out"), 650); };
    const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(lift, 90)));
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ready) : ready();
    setTimeout(lift, 2500);   // never stay covered
  }
  // this cover replaces the browser's own page crossfade
  const skip = vt => { if (!vt) return; [vt.ready, vt.finished, vt.updateCallbackDone].forEach(pr => pr && pr.catch(() => {})); vt.skipTransition(); };
  addEventListener("pagereveal", e => { if (doc.classList.contains("go") || doc.classList.contains("golist")) skip(e.viewTransition); });
  addEventListener("pageswap", e => { if (doc.classList.contains("going")) skip(e.viewTransition); });

  /* leaving */
  function leave(href, from, opt) {
    let url; try { url = new URL(href, location.href); } catch (e) { location.href = href; return; }
    // menus, the tab bar and the footer go straight there. When this browser remembers language and theme by itself,
    // the address stays clean, so a page the browser got ready in advance (while hovering) opens instantly.
    const fromBar = !!(from && from.closest && from.closest(".tabbar, nav, footer"));
    // the top menu and the tab bar: a quick blur and swoosh, then the next page blurs in
    const fromMenu = !!(from && from.closest && from.closest(".tabbar, nav.top"));
    if (fromMenu && url.origin === location.origin && keyOf(url.pathname) && url.pathname !== location.pathname && !reduce() && !doc.classList.contains("going")) {
      doc.classList.add("going", "soft-out");
      let kept = false; try { sessionStorage.setItem("mz-go", "soft"); kept = sessionStorage.getItem("mz-go") === "soft"; } catch (e) {}
      if (!kept) { url.searchParams.set("mzg", "soft"); const th = doc.dataset.theme; if (th) url.searchParams.set("mzt", th); const lg = window.__mzl || MZLang.get(); if (lg && lg !== "en") url.searchParams.set("mzl", lg); }
      setTimeout(() => { location.href = url.href; }, 220);
      return;
    }
    if (fromBar || keyOf(location.pathname) !== "index") {
      let keeps = false; try { localStorage.setItem("mz-t", "1"); localStorage.removeItem("mz-t"); keeps = true; } catch (e) {}
      if (keeps || url.origin !== location.origin) { location.href = url.href; return; }
    }
    // carry the light/dark choice to the next page in its address too
    const th = doc.dataset.theme; if ((th === "dark" || th === "light") && url.origin === location.origin) url.searchParams.set("mzt", th);
    const lg = window.__mzl || MZLang.get(); if (lg && lg !== "en" && url.origin === location.origin) url.searchParams.set("mzl", lg);
    href = url.href;
    const k = keyOf(url.pathname);
    // the cover only plays for things pressed on the home page itself; menus, the bottom tab bar and the footer go straight there
    const onHome = keyOf(location.pathname) === "index";
    if (fromBar || !onHome || !k || !P[k] || url.origin !== location.origin || reduce() || !Element.prototype.animate || doc.classList.contains("going")) { location.href = href; return; }
    const p = P[k], cover = document.createElement("div");
    cover.className = "go-cover"; cover.style.background = grad(p);
    cover.innerHTML = `${svg(p, true)}<b>${nameOf(p)}</b>`;
    document.body.appendChild(cover); doc.classList.add("going");
    const w = innerWidth, h = innerHeight;
    let r = from && from.getBoundingClientRect ? from.getBoundingClientRect() : null;
    if (!r || !r.width || r.bottom < 0 || r.top > h) r = {top: h / 2 - 20, bottom: h / 2 + 20, left: w / 2 - 20, right: w / 2 + 20};
    cover.animate([
      {clipPath: `inset(${r.top}px ${w - r.right}px ${h - r.bottom}px ${r.left}px round 14px)`},
      {clipPath: "inset(0px 0px 0px 0px round 0px)"}
    ], {duration: 430, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards"});
    requestAnimationFrame(() => cover.classList.add("on"));
    try { sessionStorage.setItem("mz-go", k); } catch (e) {}
    url.searchParams.set("mzg", k);
    setTimeout(() => { location.href = url.href; }, 600);
  }
  window.MZGo = {leave};

  // back/forward from the browser's page cache: take the leaving cover away
  addEventListener("pageshow", e => { if (e.persisted) { doc.classList.remove("going", "soft-out"); document.querySelectorAll(".go-cover").forEach(c => c.remove()); } });

  // every ordinary link to another page of the site
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-nogo")) return;
    let url; try { url = new URL(a.href); } catch (er) { return; }
    if (url.origin !== location.origin || !keyOf(url.pathname)) return;
    if (url.pathname === location.pathname) return;   // the same page (a #section): no cover
    e.preventDefault(); leave(url.href, a, a.closest("nav.top, .tabbar, .menuSheet") ? {soft: true} : null);
  });
  // warm the next page up while the finger or mouse is on the link
  const warm = new Set();
  const pre = e => { const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    try { const u = new URL(a.href); if (u.origin !== location.origin || !keyOf(u.pathname) || u.pathname === location.pathname || warm.has(u.pathname)) return;
      warm.add(u.pathname); const l = document.createElement("link"); l.rel = "prefetch"; l.href = u.pathname; document.head.appendChild(l); } catch (er) {} };
  document.addEventListener("pointerover", pre, {passive: true}); document.addEventListener("touchstart", pre, {passive: true});
})();
