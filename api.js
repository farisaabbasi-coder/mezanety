/* Mezanety in the browser: talks to the server (server.js) when it is running.
   - With the server: prices come from the Prices API, accounts and saved plans live in the database.
   - Without it (GitHub Pages, or opening the file): prices come from data/prices.json and accounts are a demo
     kept in this browser only. Every page waits for MZ.ready before drawing. */
/* Owner mode: open https://…/mezanety/?me=faris once and this browser gets every feature and the private
   API Studio. Everyone else never sees the API. ?me=off turns it off again. */
/* FREE_FOR_ALL: set it to true to switch the subscription off and give everyone every feature.
   It's false: Free, Plus and Family each get their own features (owner mode below still gets everything). */
const FREE_FOR_ALL = false;
/* OWNER: only this browser (after ?me=faris) sees the private tools, like the API Studio on the Prices page. */
const OWNER = (() => {
  try {
    const q = new URLSearchParams(location.search).get("me");
    if (q === "faris") localStorage.setItem("mezanety-owner", "1");
    if (q === "off") localStorage.removeItem("mezanety-owner");
    if (q) { const u = new URL(location.href); u.searchParams.delete("me"); history.replaceState(null, "", u.pathname + u.search + u.hash); sessionStorage.setItem("mz-owner-msg", q === "off" ? "off" : "on"); }
    return localStorage.getItem("mezanety-owner") === "1";
  } catch (e) { return false; }
})();
const OPEN_ACCESS = FREE_FOR_ALL || OWNER;
if (OPEN_ACCESS) document.documentElement.classList.add("open-access");
const LIMITS = {
  free:   { days: 3,  saved: 1,    plansPerWeek: 1,    recipes: 10 },
  plus:   { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
  family: { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
};
const WEEK = 7 * 864e5;
const TRIAL_DAYS = 14;

const MZ = (() => {
  const state = { mode: "offline", source: "built-in", updated: "", user: null };
  const listeners = [];

  async function call(method, url, data) {
    const r = await fetch(url, {
      method, credentials: "same-origin", cache: "no-store",
      headers: data ? { "Content-Type": "application/json" } : {},
      body: data ? JSON.stringify(data) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(t(j.error || "Something went wrong. Please try again."));
    return j;
  }

  /* ---------- prices: API first, then the saved copy, then the prices built into data.js ---------- */
  function applyPrices(d) {
    if (!d || !Array.isArray(d.items)) return;
    for (const n of d.items) {
      const it = ITEM[n.id]; if (!it) continue;
      it.price = n.price; it.src = n.src || it.src;
      if (n.d) it.d = typeof locDate === "function" ? locDate(n.d) : n.d;
      it.updatedAt = n.updatedAt;
    }
    if (Array.isArray(d.storePrices)) for (const n of d.storePrices) {
      const sp = STORE_PRICES.find(x => x.id === n.id); if (sp) sp.p = n.p;
    }
    state.updated = d.updated || "";
  }
  async function loadPrices() {
    if (typeof ITEM === "undefined") return;
    try {
      if (state.mode === "server") { applyPrices(await call("GET", "api/prices")); state.source = "api"; return; }
      applyPrices(await call("GET", "data/prices.json")); state.source = "copy";
    } catch (e) { state.source = "built-in"; }
  }

  /* ---------- the demo account kept in this browser (used only when there is no server) ---------- */
  const demo = {
    get() { try { return JSON.parse(localStorage.getItem("mezanety-demo")) || { users: {}, me: null, plans: {} }; } catch (e) { return { users: {}, me: null, plans: {} }; } },
    put(d) { try { localStorage.setItem("mezanety-demo", JSON.stringify(d)); } catch (e) {} },
    async hash(s) {
      try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
      catch (e) { return btoa(unescape(encodeURIComponent(s))); }
    },
    user(d) {
      const u = d.me && d.users[d.me]; if (!u) return null;
      let plan = OPEN_ACCESS ? "family" : u.plan || "free"; if (!OPEN_ACCESS) if (plan !== "free" && u.planUntil && u.planUntil < new Date().toISOString()) plan = "free";
      return { name: u.name, email: u.email, role: "user", plan, billing: u.billing, planUntil: u.planUntil, prefs: u.prefs || null, saved: (d.plans[u.email] || []).length, limits: LIMITS[plan], demo: true };
    },
  };
  const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  async function detect() {
    // GitHub Pages and opening the file directly have no server, so there is nothing to ask
    if (location.protocol === "file:" || location.hostname.endsWith("github.io")) return;
    // a static copy (GitHub Pages, a preview or a file) has no server, so don't ask and leave a red 404 in the console
    const STATIC = location.protocol === "file:" || /\.github\.io$|claudeusercontent\.com$|\.claude\.ai$|\.pages\.dev$|\.netlify\.app$/.test(location.hostname);
    if (!STATIC) try { const h = await call("GET", "api/health"); if (h && h.ok) { state.mode = "server"; state.ai = !!h.ai; } } catch (e) {}
  }
  async function loadMe() {
    if (state.mode === "server") { try { state.user = await call("GET", "api/me"); } catch (e) { state.user = null; } }
    else state.user = demo.user(demo.get());
    // keep the food survey answers with the account, so they follow you
    if (state.user && state.user.prefs && typeof store === "function" && !store("prefs")) store("prefs", state.user.prefs);
  }
  const changed = () => { for (const f of listeners) f(state.user); };

  /* demo links: ?demo=family or ?demo=plus opens the site signed in to a ready-made account with that plan
     (for showing what each plan unlocks); ?demo=free leaves the demo */
  async function demoLink() {
    let want = null;
    try { want = new URLSearchParams(location.search).get("demo"); } catch (e) {}
    if (!want || !["family", "plus", "free"].includes(want)) return;
    try { const u = new URL(location.href); u.searchParams.delete("demo"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
    if (want === "free") {
      if (state.mode === "server") { try { await call("POST", "api/logout"); } catch (e) {} }
      else { const d = demo.get(); if (d.me && d.me.endsWith("-demo@mezanety.example")) { d.me = null; demo.put(d); } }
      return;
    }
    if (state.mode === "server") { try { await call("POST", "api/demo", { plan: want }); } catch (e) {} return; }
    const d = demo.get(), email = want + "-demo@mezanety.example";
    d.users[email] = { name: want === "family" ? "Family demo" : "Plus demo", email, pw: "", plan: want, billing: "month", planUntil: null, prefs: (d.users[email] || {}).prefs };
    d.me = email; demo.put(d);
  }
  const ready = (async () => { await detect(); await demoLink(); await Promise.all([loadPrices(), loadMe()]); })();

  return {
    ready: fn => ready.then(fn).catch(e => { console.error(e); }),
    state, onUser: f => listeners.push(f),
    open: OPEN_ACCESS,
    plan: () => (OPEN_ACCESS ? "family" : state.user ? state.user.plan : "free"),
    limits: () => LIMITS[OPEN_ACCESS ? "family" : state.user ? state.user.plan : "free"],
    isPaid: () => OPEN_ACCESS || (!!state.user && state.user.plan !== "free"),
    isDemo: () => !!state.user && /-demo@mezanety\.example$/.test(state.user.email || ""),

    async signup(name, email, password) {
      name = name.trim(); email = email.trim().toLowerCase();
      if (state.mode === "server") state.user = await call("POST", "api/signup", { name, email, password });
      else {
        if (!name) throw new Error(t("Please write your name"));
        if (!emailOk(email)) throw new Error(t("Please write a real email"));
        if (password.length < 8) throw new Error(t("Password needs at least 8 characters"));
        const d = demo.get();
        if (d.users[email]) throw new Error(t("This email already has an account. Sign in instead."));
        d.users[email] = { name, email, pw: await demo.hash(password), plan: "free" }; d.me = email; demo.put(d);
        state.user = demo.user(d);
      }
      changed(); return state.user;
    },
    async login(email, password) {
      email = email.trim().toLowerCase();
      if (state.mode === "server") state.user = await call("POST", "api/login", { email, password });
      else {
        const d = demo.get(), u = d.users[email];
        if (!u || u.pw !== await demo.hash(password)) throw new Error(t("Wrong email or password"));
        d.me = email; demo.put(d); state.user = demo.user(d);
      }
      changed(); return state.user;
    },
    async logout() {
      if (state.mode === "server") await call("POST", "api/logout");
      else { const d = demo.get(); d.me = null; demo.put(d); }
      state.user = null; changed();
    },
    /* ---------- account settings (server: checked there; static demo: this browser's copy) ---------- */
    async rename(name) {
      name = String(name || "").trim().slice(0, 60);
      if (!name) throw new Error(t("Please write your name"));
      if (state.mode === "server") state.user = await call("PUT", "api/me", { name });
      else { const d = demo.get(); d.users[d.me].name = name; demo.put(d); state.user = demo.user(d); }
      changed(); return state.user;
    },
    async changePassword(current, next) {
      if (String(next).length < 8) throw new Error(t("Password needs at least 8 characters"));
      if (state.mode === "server") return call("POST", "api/me/password", { current, next });
      const d = demo.get(), u = d.users[d.me];
      if (u.pw !== await demo.hash(current)) throw new Error(t("Your current password isn't right"));
      u.pw = await demo.hash(next); demo.put(d); return { ok: true };
    },
    // everything Mezanety keeps about you, as a JSON file
    async exportData() {
      let data;
      if (state.mode === "server") {
        const r = await fetch("api/me/export", { credentials: "same-origin", cache: "no-store" });
        if (!r.ok) throw new Error(t("Something went wrong. Please try again."));
        data = await r.json();
      } else {
        const d = demo.get(), u = d.users[d.me];
        data = { exported: new Date().toISOString(), service: "Mezanety (kept in this browser)", account: { name: u.name, email: u.email, plan: u.plan, prefs: u.prefs || null },
                 plans: d.plans[u.email] || [] };
      }
      const local = {}; for (const k of ["plan", "shop", "extras", "favs", "prefs", "today"]) { const v = store(k); if (v != null) local[k] = v; }
      data.onThisDevice = local;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      a.download = "mezanety-my-data.json"; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    },
    async deleteAccount(password) {
      if (state.mode === "server") await call("DELETE", "api/me", { password });
      else {
        const d = demo.get(), u = d.users[d.me];
        if (u.pw && u.pw !== await demo.hash(password)) throw new Error(t("Your password isn't right"));
        delete d.users[d.me]; delete d.plans[u.email]; d.me = null; demo.put(d);
      }
      state.user = null; changed();
    },
    async subscribe(plan, billing) {
      if (!state.user) throw new Error(t("Please sign in first"));
      if (state.mode === "server") state.user = await call("POST", "api/subscribe", { plan, billing });
      else {
        const d = demo.get(), u = d.users[d.me];
        u.plan = plan; u.billing = plan === "free" ? null : billing;
        u.planUntil = plan === "free" ? null : new Date(Date.now() + TRIAL_DAYS * 864e5).toISOString();
        demo.put(d); state.user = demo.user(d);
      }
      changed(); return state.user;
    },
    async savePrefs(p) {
      if (!state.user) return;
      if (state.mode === "server") { try { await call("PUT", "api/me/prefs", p); } catch (e) {} }
      else { const d = demo.get(); if (d.users[d.me]) { d.users[d.me].prefs = p; demo.put(d); } }
      state.user.prefs = p;
    },
    plans: {
      async list() {
        if (!state.user) return [];
        if (state.mode === "server") return call("GET", "api/plans");
        return (demo.get().plans[state.user.email] || []).slice().reverse();
      },
      async save(title, options, summary) {
        if (!state.user) throw new Error(t("Please sign in to save plans"));
        const lim = LIMITS[state.user.plan];
        if (state.mode === "server") await call("POST", "api/plans", { title, options, summary });
        else {
          if (options.days > lim.days) throw new Error(t("Plans longer than {n} days are part of Plus", { n: lim.days }));
          const d = demo.get(), list = d.plans[state.user.email] = d.plans[state.user.email] || [];
          if (list.length >= lim.saved) throw new Error(t("The free plan saves 1 plan. Plus saves as many as you like."));
          list.push({ id: Date.now(), title, options, summary, createdAt: new Date().toISOString() }); demo.put(d);
        }
        state.user.saved++; changed();
      },
      async remove(id) {
        if (state.mode === "server") await call("DELETE", "api/plans/" + id);
        else { const d = demo.get(); d.plans[state.user.email] = (d.plans[state.user.email] || []).filter(p => p.id !== id); demo.put(d); }
        state.user.saved = Math.max(0, state.user.saved - 1); changed();
      },
    },
    // the recipes this person can use: 10 on Free, all of them on Plus and Family
    recipes() {
      const base = this.isPaid() ? RECIPES : RECIPES.filter(r => FREE_RECIPES.has(r.id));
      return this.worldOn() ? base.concat(WORLD) : base;
    },
    // Family only: the AI helper without a limit, the diet planner and 400+ dishes from around the world
    isFamily: () => OPEN_ACCESS || (!!state.user && (state.user.plan === "family" || state.user.role === "admin")),
    // dishes from around the world are an option (Mezanety stays Egyptian first): off until a Family member turns them on
    worldOn() { return typeof WORLD !== "undefined" && this.isFamily() && store("world") === true; },
    recipeOpen(r) { return r.world ? this.isFamily() : this.isPaid() || FREE_RECIPES.has(r.id); },
    // Free makes 1 new meal plan a week. Returns {ok:true} or {ok:false, next: date of the next free plan}
    async usePlan(key) {
      if (this.isPaid()) return { ok: true };
      if (state.mode === "server" && state.user) return call("POST", "api/usage/plan", { key });
      let rec = null; try { rec = JSON.parse(localStorage.getItem("mezanety-week")); } catch (e) {}
      const mine = state.user ? state.user.email : "guest";
      if (rec && rec.who === mine && Date.now() - rec.at < WEEK && rec.key !== key) return { ok: false, next: new Date(rec.at + WEEK).toISOString(), key: rec.key };
      if (!rec || rec.who !== mine || Date.now() - rec.at >= WEEK) try { localStorage.setItem("mezanety-week", JSON.stringify({ who: mine, key, at: Date.now() })); } catch (e) {}
      return { ok: true };
    },
    async waitlist(data) {
      if (state.mode === "server") return call("POST", "api/waitlist", data);
      try { const l = JSON.parse(localStorage.getItem("mezanety-waitlist")) || []; l.push({ ...data, at: Date.now() }); localStorage.setItem("mezanety-waitlist", JSON.stringify(l)); } catch (e) {}
      return { ok: true };
    },
    async contact(data) {
      if (state.mode === "server") return call("POST", "api/contact", data);
      try { const l = JSON.parse(localStorage.getItem("mezanety-messages")) || []; l.push({ ...data, at: Date.now() }); localStorage.setItem("mezanety-messages", JSON.stringify(l)); } catch (e) {}
      return { ok: true, local: true };
    },
    async updatePrice(id, price) { return call("PUT", "api/prices/" + id, { price }); },
    async history(id) { return state.mode === "server" ? call("GET", "api/prices/" + id + "/history") : []; },
    async raw(url) { return call("GET", url); },
    async raw2(url, data) { return call("POST", url, data); },
  };
})();

/* ---------- small pop-up messages ---------- */
function toast(msg, kind, action) {
  let box = document.querySelector(".toasts");
  if (!box) { box = document.createElement("div"); box.className = "toasts"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
  const el = document.createElement("div"); el.className = "toast" + (kind ? " " + kind : ""); el.textContent = msg;
  // an optional link in the message, e.g. {label: "Open the list", href: "planner.html#list"}
  if (action && action.href) {
    const a = document.createElement("a"); a.href = action.href; a.className = "toast-a";
    a.innerHTML = `<span></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${document.dir === "rtl" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"}"/></svg>`;
    a.firstChild.textContent = action.label; el.classList.add("has-a"); el.append(a);
  }
  box.appendChild(el);
  // a message with a button stays while the pointer or focus is on it, so it can be pressed
  let hold = false, timer;
  const go = () => { timer = setTimeout(() => { if (hold) return go(); el.classList.add("out"); setTimeout(() => el.remove(), 400); }, action ? 6500 : 3200); };
  el.addEventListener("pointerenter", () => hold = true); el.addEventListener("pointerleave", () => hold = false);
  el.addEventListener("focusin", () => hold = true); el.addEventListener("focusout", () => hold = false);
  go();
  return el;
}

/* ---------- numbers that count up when they change ---------- */
function countTo(el, to, fmt) {
  fmt = fmt || (n => nf(LANG === "fr" ? "fr-FR" : "en-US", 0).format(Math.round(n)));
  const from = parseFloat(el.dataset.v || "0") || 0; el.dataset.v = to;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 650;
  const step = n => { const k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- a locked box for Plus features: shows what you get and how to unlock it ---------- */
function plusLock(el, what) {
  if (!el || MZ.isPaid()) { if (el) { el.classList.remove("locked"); el.querySelector(":scope > .lockbar")?.remove(); } return false; }
  if (el.classList.contains("locked")) return true;
  el.classList.add("locked"); el.dataset.lockable = "";
  const bar = document.createElement("div"); bar.className = "lockbar";
  bar.innerHTML = `<span class="plusbadge">Plus</span><p><b>${esc(what)}</b> ${esc(t("is part of Plus and Family."))}</p>
    <button type="button" class="btn small">${esc(t("Try Plus free for 14 days"))}</button>`;
  bar.querySelector("button").addEventListener("click", () => Account.trial("plus"));
  el.prepend(bar);
  return true;
}
