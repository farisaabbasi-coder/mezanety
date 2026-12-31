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

/* ---------- "Edited by Faris" on the right just under the menu bar, and the free-trial days on the left ---------- */
{
  const L = typeof LANG === "string" ? LANG : "en";
  const css = document.createElement("style");
  css.textContent = `.mzBy{position:relative;z-index:1}.mzBy .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;direction:ltr;padding-top:6px;padding-bottom:2px;font-size:13px;font-weight:500;line-height:1.4;color:var(--muted)}
.mzBy .by{margin-left:auto;white-space:nowrap}.mzBy .tr{color:var(--ink);font-weight:600}.mzBy .tr a{color:var(--redtext,#b3301a);font-weight:700;margin-inline-start:6px}.mzBy .tr.end{color:var(--red,#b3301a)}
@media print{.mzBy,.mzLock{display:none!important}}
.mzLock{position:fixed;inset:0;z-index:19;display:grid;place-items:center;padding:96px 16px 24px;background:color-mix(in srgb,var(--bg,#f6f4ef) 70%,transparent);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}
.mzLock .box{width:min(480px,100%);padding:30px 26px;border-radius:24px;background:var(--card,#fff);border:1px solid var(--line,#ddd);box-shadow:0 30px 80px -30px rgba(0,0,0,.45);text-align:center}
.mzLock h2{margin:0 0 10px;font-size:clamp(22px,3vw,28px);line-height:1.2}.mzLock p{margin:0 0 18px;color:var(--muted)}.mzLock .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.mzLock small{display:block;margin-top:14px;color:var(--muted)}
.mzLock .ic{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 14px;border-radius:50%;background:color-mix(in srgb,var(--red,#b3301a) 12%,transparent);color:var(--red,#b3301a)}`;
  document.head.appendChild(css);

  const nav = document.querySelector("nav.top");
  let by = document.querySelector(".mzBy");
  if (nav && !by) {
    by = document.createElement("aside");
    by.className = "mzBy"; by.setAttribute("data-notr", ""); by.setAttribute("aria-label", "Mezanety");
    by.innerHTML = `<div class="wrap"><span class="tr" dir="auto"></span><span class="by" dir="auto">${L === "ar" ? "تعديل: فارس - سنة أولى" : L === "fr" ? "Par : Faris - 1re année" : "Edited by: Faris - Year 1"}</span></div>`;
    nav.after(by);
  }

  // the planner, the recipes, the diet planner and the AI helper lock when the free 14 days end
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  const LOCKED_PAGES = ["planner", "recipes", "diet"];
  let lock = null;
  function showLock() {
    if (lock) return;
    lock = document.createElement("div");
    lock.className = "mzLock"; lock.setAttribute("role", "dialog"); lock.setAttribute("aria-modal", "true"); lock.setAttribute("aria-labelledby", "mzLockT"); lock.setAttribute("data-notr", "");
    lock.innerHTML = `<div class="box"><div class="ic" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
      <h2 id="mzLockT">${t("Your 14 free days of Plus are over")}</h2>
      <p>${t("Choose Plus or Family to keep planning meals, cooking every recipe and asking the AI helper.")}</p>
      <div class="acts"><a class="btn" href="subscribe.html">${t("See Plus and Family")}</a><a class="btn ghost" href="index.html">${t("Back to home")}</a></div>
      <small>${t("Prices, About and Contact stay open for everyone.")}</small></div>`;
    document.body.appendChild(lock);
    document.querySelector("main")?.setAttribute("inert", "");
    lock.querySelector(".btn").focus();
  }
  function hideLock() { if (!lock) return; lock.remove(); lock = null; document.querySelector("main")?.removeAttribute("inert"); }
  // the AI helper button opens the same message instead of the chat
  document.addEventListener("click", e => {
    if (typeof MZ === "undefined" || !MZ.locked || !MZ.locked()) return;
    const b = e.target.closest(".aiFab,[data-open-ai]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    showLock(); lock.addEventListener("click", ev => { if (ev.target === lock && !LOCKED_PAGES.includes(page)) hideLock(); });
    addEventListener("keydown", function esc(ev) { if (ev.key === "Escape" && !LOCKED_PAGES.includes(page)) { hideLock(); removeEventListener("keydown", esc); } });
  }, true);

  function paint() {
    if (typeof MZ === "undefined" || !MZ.trial) return;
    const tr = by && by.querySelector(".tr");
    if (tr) {
      if (MZ.open) { tr.className = "tr"; tr.innerHTML = `${t("Free for everyone")}<a href="subscribe.html#join">${t("Join the list")}</a>`; }
      else if (MZ.onTrial()) { const n = MZ.trial.daysLeft(); tr.className = "tr"; tr.innerHTML = `${t(n <= 1 ? "Last day of Plus" : "{n} days left of Plus", { n })}<a href="subscribe.html">${t("See plans")}</a>`; }
      else if (MZ.locked()) { tr.className = "tr end"; tr.innerHTML = `${t("Your free trial has ended")}<a href="subscribe.html">${t("Choose a plan")}</a>`; }
      else tr.textContent = "";
    }
    if (MZ.locked() && LOCKED_PAGES.includes(page)) showLock(); else if (!MZ.locked()) hideLock();
  }
  if (typeof MZ !== "undefined") { MZ.ready(paint); MZ.onUser(paint); }
}
