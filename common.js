document.documentElement.classList.add("js");
/* Shared by every page: mobile menu + table labels for phones */
{
  const btn = document.getElementById("menuBtn"), links = document.querySelector(".links");
  if (btn && links) {
    // a menu icon that turns into an X; the menu drops down under the bar
    btn.setAttribute("aria-label", typeof t === "function" ? t("Menu") : "Menu");
    btn.innerHTML = '<span class="burger" aria-hidden="true"><i></i><i></i><i></i></span>';
    const scrim = document.createElement("div"); scrim.className = "navScrim"; scrim.hidden = true; document.body.appendChild(scrim);
    let closer;
    const set = open => {
      clearTimeout(closer);
      btn.setAttribute("aria-expanded", open); btn.classList.toggle("x", open);
      if (open) {
        links.classList.remove("closing"); links.classList.add("open"); scrim.hidden = false;
        requestAnimationFrame(() => scrim.classList.add("show"));
        document.dispatchEvent(new CustomEvent("mz-menu", {detail: "nav"}));
      } else if (links.classList.contains("open")) {
        links.classList.add("closing"); scrim.classList.remove("show");
        closer = setTimeout(() => { links.classList.remove("open", "closing"); scrim.hidden = true; }, 180);
      }
    };
    btn.addEventListener("click", () => set(!links.classList.contains("open") || links.classList.contains("closing")));
    scrim.addEventListener("click", () => set(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) { set(false); btn.focus(); } });
    document.addEventListener("mz-menu", e => { if (e.detail !== "nav") set(false); });
    addEventListener("resize", () => { if (innerWidth > 980) set(false); });
  }
  const label = () => {
    for (const c of document.querySelectorAll(".stack td:not([data-l])")) {
      let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
      const head = c.closest("table").querySelector("thead tr");
      c.dataset.l = head && head.cells[i] ? head.cells[i].textContent : "";
    }
  };
  const mo = new MutationObserver(label); mo.observe(document.body, {childList:true, subtree:true}); label();
}

/* ---------- navigation shadow once the page scrolls ---------- */
{
  const nav = document.querySelector("nav.top");
  if (nav) {
    // only touch the menu bar when it actually crosses the line, not on every scroll event
    // a tiny marker at the top of the page tells us when we've scrolled, without reading the scroll position on every frame
    const mark = document.createElement("div");
    mark.setAttribute("aria-hidden", "true"); mark.style.cssText = "position:absolute;top:0;left:0;width:1px;height:9px;pointer-events:none";
    document.body.prepend(mark);
    new IntersectionObserver(([e]) => nav.classList.toggle("scrolled", !e.isIntersecting)).observe(mark);
  }
}

// Installable app + offline pages (sw.js). Skipped on file:// previews.
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

// "Install app" in the menu: Android/desktop Chrome get the real install prompt, iPhone gets the Share → Add to Home Screen hint.
(() => {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (standalone) return;
  const tr = s => (typeof t === "function" ? t(s) : s);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let prompt = null;
  function add() {
    const links = document.getElementById("links");
    if (!links || links.querySelector(".installLink")) return;
    const a = document.createElement("a"); a.href = "#install"; a.className = "installLink"; a.setAttribute("data-nogo", "");
    a.textContent = tr("Install app");
    a.addEventListener("click", async e => {
      e.preventDefault();
      if (prompt) { prompt.prompt(); const r = await prompt.userChoice.catch(() => null); prompt = null; if (r && r.outcome === "accepted") a.remove(); }
      else if (isIOS && typeof toast === "function") toast(tr("On iPhone: tap Share, then Add to Home Screen"));
    });
    const sub = links.querySelector('a[href="subscribe.html"]'); links.insertBefore(a, sub || null);
  }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; add(); });
  addEventListener("appinstalled", () => document.querySelectorAll(".installLink").forEach(a => a.remove()));
  if (isIOS) document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", add) : add();
})();

// No connection: say so once, and again when it comes back.
(() => {
  const tr = s => (typeof t === "function" ? t(s) : s);
  const say = (m, k) => typeof toast === "function" && toast(tr(m), k);
  addEventListener("offline", () => say("You're offline. Saved pages still open."));
  addEventListener("online", () => say("You're back online", "ok"));
  if (!navigator.onLine) addEventListener("load", () => say("You're offline. Saved pages still open."));
})();

// A light tick under the finger (Android phones) for the bottom tabs and ticking off the shopping list.
(() => {
  if (!navigator.vibrate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tick = () => { try { navigator.vibrate(8); } catch (e) {} };
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".tabbar a, .sl-step")) tick(); }, true);
  document.addEventListener("change", e => { if (e.target.matches && e.target.matches("[data-tick]")) tick(); }, true);
})();

// The phone's top bar follows the site's own light/dark switch, not only the phone's setting.
(() => {
  const paint = () => {
    const th = document.documentElement.dataset.theme;
    const dark = th === "dark" || (th !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute("content", dark ? "#111814" : "#d93d22"));
  };
  paint(); new MutationObserver(paint).observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});
})();

// "Prices checked …": the date written into the pages (30 Nov 2026) is replaced by the day prices were really last updated
(() => {
  if (typeof MZ === "undefined") return;
  const OLD = /30 Nov 2026|30 نوفمبر 2026|30 nov\. 2026/g;
  MZ.ready(() => {
    const iso = MZ.state && MZ.state.updated; if (!iso || iso.length < 10 || MZ.state.source !== "api") return;
    const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso); if (isNaN(d)) return;
    const m = d.getMonth(), lang = typeof LANG !== "undefined" ? LANG : "en";
    const MON = { en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      ar: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
      fr: ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."] };
    const label = `${d.getDate()} ${(MON[lang] || MON.en)[m]} ${d.getFullYear()}`;
    const fix = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) if (OLD.test(n.nodeValue)) { OLD.lastIndex = 0; n.nodeValue = n.nodeValue.replace(OLD, label); } OLD.lastIndex = 0; };
    fix(document.body);
    new MutationObserver(list => { for (const r of list) for (const n of r.addedNodes) if (n.nodeType === 1 || n.nodeType === 3) fix(n.nodeType === 3 ? n.parentNode || document.body : n); })
      .observe(document.body, { childList: true, subtree: true, characterData: false });
  });
})();

// Top bar: if everything doesn't fit on one line, squeeze it in steps (nav1 → nav3) instead of letting items overlap.
(() => {
  const H = document.documentElement;
  function fits() {
    const w = document.querySelector("nav.top .wrap"); if (!w) return true;
    const kids = [...w.children].filter(e => e.offsetWidth);
    const used = kids.reduce((s, e) => s + e.getBoundingClientRect().width, 0);
    const gap = parseFloat(getComputedStyle(w).columnGap) || 0;
    const links = document.getElementById("links");
    const linksOver = links && links.scrollWidth > links.clientWidth + 1;
    return used + gap * (kids.length - 1) <= w.clientWidth + 1 && !linksOver;
  }
  function fit() {
    H.classList.remove("nav1", "nav2", "nav3");
    if (innerWidth <= 980) return;
    for (const c of ["nav1", "nav2", "nav3"]) { if (fits()) break; H.classList.add(c); }
    try { localStorage.setItem("mz-nav:" + Math.round(innerWidth / 20) + ":" + (localStorage.getItem("mezanety-lang") || "en"), (H.className.match(/nav\d/g) || []).join(" ")); } catch (e) {}
  }
  let raf = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
  addEventListener("resize", go); addEventListener("load", go);
  fit();
  new MutationObserver(go).observe(document.documentElement, { subtree: true, childList: true, attributeFilter: ["lang", "dir"] });
  if (document.fonts) document.fonts.ready.then(go);
})();

/* ---------- "Edited by Faris", small, on the right just under the menu bar ---------- */
{
  const nav = document.querySelector("nav.top");
  if (nav && !document.querySelector(".mzBy")) {
    const L = typeof LANG === "string" ? LANG : "en";
    const by = document.createElement("div");
    by.className = "mzBy"; by.setAttribute("data-notr", "");
    by.innerHTML = `<div class="wrap">${L === "ar" ? "تعديل: فارس" : L === "fr" ? "Modifié par Faris" : "Edited by Faris"}</div>`;
    const css = document.createElement("style");
    css.textContent = ".mzBy{position:relative;z-index:1}.mzBy .wrap{display:block;text-align:right;padding-top:6px;padding-bottom:2px;font-size:13px;font-weight:500;line-height:1.4;color:var(--muted)}@media print{.mzBy{display:none}}";
    document.head.appendChild(css);
    nav.after(by);
  }
}
