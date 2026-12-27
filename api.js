/* Mezanety in the browser: talks to the server (server.js) when it is running.
   - With the server: prices come from the Prices API, accounts and saved plans live in the database.
   - Without it (GitHub Pages, or opening the file): prices come from data/prices.json and accounts are a demo
     kept in this browser only. Every page waits for MZ.ready before drawing. */
/* Owner mode shows the private API Studio on the Prices page in this browser. It unlocks no paid features. */
/* FREE_FOR_ALL: false = everyone gets 14 days from their first visit (Plus, with the Family extras open too), then the planner, recipes and AI helper lock.
   Payments aren't open yet, so people can't pay when their 14 days end. To stop the locking, set it to true:
   then every feature is open for everyone. */
const FREE_FOR_ALL = false;
/* OWNER: this browser sees the private tools, like the API Studio on the Prices page. */
const OWNER = (() => {
  try {
    const q = new URLSearchParams(location.search).get("me");
    if (q === "faris") localStorage.setItem("mezanety-owner", "1");
    if (q === "off") localStorage.removeItem("mezanety-owner");
    if (q) { const u = new URL(location.href); u.searchParams.delete("me"); history.replaceState(null, "", u.pathname + u.search + u.hash); sessionStorage.setItem("mz-owner-msg", q === "off" ? "off" : "on"); }
    return localStorage.getItem("mezanety-owner") === "1";
  } catch (e) { return false; }
})();
const OPEN_ACCESS = FREE_FOR_ALL;
if (OPEN_ACCESS) document.documentElement.classList.add("open-access");
const LIMITS = {
  free:   { days: 3,  saved: 1,    plansPerWeek: 1,    recipes: 10 },
  plus:   { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
  family: { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
};
const WEEK = 7 * 864e5;
/* CLOUD: the online part on Supabase (accounts, Google sign-in, saved plans, messages, the public Prices API).
   The anon key is public by design: what it may do is limited by the database rules in supabase/schema.sql.
   Leave url empty to run without it (then the site works as before: server.js, or the demo in this browser). */
const CLOUD = { url: "https://ogtmztwoxequcncpfcxm.supabase.co", key: "sb_publishable_IcWT3IfwFMJYs4FcXwKQ6w_D_lcONEu", ai: true };
const TRIAL_DAYS = 14;
/* The free trial: everyone gets Plus free for 14 days, counted from the first time this browser opens the site.
   No account needed. When it ends, the planner, recipes and AI helper lock until the person picks Plus or Family. */
const TRIAL = (() => {
  const day = 864e5; let start = Date.now();
  try { const s = +localStorage.getItem("mezanety-trial-start-2"); if (s > 0 && s <= Date.now()) start = s; else localStorage.setItem("mezanety-trial-start-2", String(start)); } catch (e) {}
  const end = start + TRIAL_DAYS * day;
  return { start, end, on: () => Date.now() < end, daysLeft: () => Math.max(0, Math.ceil((end - Date.now()) / day)) };
})();
/* the plan that counts right now: a paid plan on the account, else the free Plus trial, else "free" (locked) */
const effPlan = u => OPEN_ACCESS ? "family" : (u && u.plan && u.plan !== "free") ? u.plan : TRIAL.on() ? "plus" : "free";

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
  // the online price is used unless the one that came with the page was checked on a later day (PRICES_DAY in data.js)
  const newer = n => !n.updatedAt || String(n.updatedAt).slice(0, 10) >= PRICES_DAY;
  function applyPrices(d) {
    if (!d || !Array.isArray(d.items)) return;
    for (const n of d.items) {
      const it = ITEM[n.id]; if (!it || !newer(n)) continue;
      it.price = n.price; it.src = n.src || it.src;
      if (n.d) it.d = typeof locDate === "function" ? locDate(n.d) : n.d;
      it.updatedAt = n.updatedAt;
    }
    if (Array.isArray(d.storePrices)) for (const n of d.storePrices) {
      const sp = STORE_PRICES.find(x => x.id === n.id); if (sp) sp.p = n.p;
    }
    state.updated = [d.updated || "", PRICES_DAY].sort().at(-1);
  }
  // the last prices and account seen in this browser, so the next page can draw at once (Supabase is checked right after)
  const snap = {
    get(k){ try { const v = JSON.parse(localStorage.getItem("mz-snap-" + k)); return v && v.at > Date.now() - 7 * 864e5 ? v : null; } catch (e) { return null; } },
    set(k, data){ try { localStorage.setItem("mz-snap-" + k, JSON.stringify({at: Date.now(), data})); } catch (e) {} },
    clear(k){ try { localStorage.removeItem("mz-snap-" + k); } catch (e) {} }
  };
  async function loadPrices() {
    if (typeof ITEM === "undefined") return;
    try {
      if (state.mode === "server") { applyPrices(await call("GET", "api/prices")); state.source = "api"; return; }
      if (state.mode === "cloud") { const pr = await within(cloud.prices(), 8000); applyPrices(pr); state.source = "api"; snap.set("prices", pr); return; }
      applyPrices(await call("GET", "data/prices.json")); state.source = "copy";
    } catch (e) { if (state.source !== "api") state.source = "built-in"; }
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
  // username accounts: Supabase needs an email, so a username becomes a hidden address that never gets mail
  const UDOM = "@users.mezanety.app";
  const toLogin = x => { x = String(x || "").trim().toLowerCase(); if (x.includes("@")) return x;
    if (!/^[a-z0-9._-]{3,20}$/.test(x)) throw new Error(t("Usernames need 3 to 20 English letters or numbers (you can also use . _ -)"));
    return x + UDOM; };
  const shown = e => String(e || "").endsWith(UDOM) ? "@" + e.slice(0, -UDOM.length) : e;

  let sb = null;   // the Supabase client, in cloud mode
  const loadScript = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); setTimeout(() => no(new Error("slow")), 8000); });
  const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms))]);   // the internet gets a few seconds, never forever
  async function detect() {
    // the Node.js server (when it runs next to the site) wins; otherwise Supabase if it is set up
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    if (CLOUD.url && CLOUD.key && !(local && await serverUp())) {
      try {
        if (!window.supabase) await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.js");
        sb = window.supabase.createClient(CLOUD.url, CLOUD.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" } });
        state.mode = "cloud"; state.ai = !!CLOUD.ai;
        // signing in or out in another tab, or coming back from Google, updates this page too
        sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_IN" || ev === "SIGNED_OUT" || ev === "USER_UPDATED") { const had = state.user && state.user.email; loadMe().then(() => { if ((state.user && state.user.email) !== had) changed(); }); } });
        return;
      } catch (e) { sb = null; state.mode = "offline"; }
    }
    if (state.mode === "server") return;
    // GitHub Pages and opening the file directly have no server, so there is nothing to ask
    if (location.protocol === "file:" || location.hostname.endsWith("github.io")) return;
    // a static copy (GitHub Pages, a preview or a file) has no server, so don't ask and leave a red 404 in the console
    const STATIC = location.protocol === "file:" || /\.github\.io$|claudeusercontent\.com$|\.claude\.ai$|\.pages\.dev$|\.netlify\.app$/.test(location.hostname);
    if (!STATIC) await serverUp();
  }
  async function serverUp() {
    try { const h = await call("GET", "api/health"); if (h && h.ok) { state.mode = "server"; state.ai = !!h.ai; return true; } } catch (e) {}
    return false;
  }
  async function loadMe() {
    if (state.mode === "server") { try { state.user = await call("GET", "api/me"); } catch (e) { state.user = null; } }
    else if (state.mode === "cloud") { try { state.user = await within(cloud.me(), 8000); snap.set("me", state.user); } catch (e) { state.user = null; } }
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
  /* ---------- Supabase (cloud mode) ---------- */
  const say = e => {   // Supabase's English errors, in the site's words
    const m = String(e && (e.message || e.error_description || e) || "");
    if (/invalid login credentials/i.test(m)) return t("Wrong username or password");
    if (/already registered|already exists/i.test(m)) return t("This username is taken. Pick another one, or sign in.");
    if (/email not confirmed/i.test(m)) return t("Please confirm your email first: we sent you a link.");
    if (/password should be at least|weak password/i.test(m)) return t("Password needs at least 8 characters");
    if (/rate limit|too many/i.test(m)) return t("Too many tries. Please wait a few minutes and try again.");
    if (/invalid email|unable to validate email/i.test(m)) return t("Please write a real email");
    if (/failed to fetch|network/i.test(m)) return t("No connection. Check your internet and try again.");
    return t("Something went wrong. Please try again.");
  };
  const ok = r => { if (r.error) throw new Error(say(r.error)); return r.data; };
  const cloud = {
    async prices() {
      const rows = ok(await sb.from("prices").select("id,name,cat,unit,price,src,d,note,updated_at").order("id"));
      const updated = rows.reduce((m, r) => r.updated_at > m ? r.updated_at : m, "");
      return { items: rows.map(r => ({ ...r, price: +r.price, updatedAt: r.updated_at })), updated: updated || "" };   // full date and time
    },
    async me() {
      // an old sign-in saved in this browser that Supabase no longer knows: forget it quietly and carry on signed out
      const { data: { session }, error: sErr } = await sb.auth.getSession();
      if (sErr) { try { await sb.auth.signOut({ scope: "local" }); } catch (e) {} return null; }
      const au = session && session.user; if (!au) return null;
      let p = (await sb.from("profiles").select("name,role,plan,prefs,trial_used").eq("id", au.id).maybeSingle()).data;
      if (!p) { const name = (au.user_metadata && (au.user_metadata.name || au.user_metadata.full_name)) || (au.email || "").split("@")[0];
        p = { name, role: "user", plan: "free", prefs: null }; }
      const saved = (await sb.from("plans").select("id", { count: "exact", head: true })).count || 0;
      const plan = OPEN_ACCESS ? "family" : p.plan || "free";
      const provider = (au.app_metadata && au.app_metadata.provider) || "email";
      return { id: au.id, name: p.name || au.email, email: au.email, role: p.role, plan, prefs: p.prefs, saved, limits: LIMITS[plan], provider,
               avatar: au.user_metadata && au.user_metadata.avatar_url };
    },
    back() { const u = new URL(location.href); u.hash = ""; ["mzt", "mzl", "mzg", "mzgl", "code"].forEach(k => u.searchParams.delete(k)); return u.href; },
  };

  /* The page is drawn at once with what this browser already has: the prices that came with the page (or the last ones seen here),
     and nobody signed in (or the last account seen here). The online prices and the account are asked at the same time and put in when
     they arrive ("mz-online"). Only a sign-in this page knows nothing about yet, or coming back from Google, has to wait. */
  let up = Promise.resolve();   // done when the online part has answered, or has given up
  const signedIn = () => { try { return Object.keys(localStorage).some(k => /^sb-.+-auth-token$/.test(k)); } catch (e) { return false; } };
  const priceKey = () => typeof ITEMS === "undefined" ? "" : ITEMS.map(i => i.price).join() + "|" + STORE_PRICES.map(x => JSON.stringify(x.p)).join();
  async function goOnline() {
    const was = JSON.stringify(state.user), before = priceKey();
    up = detect(); await up; await demoLink();
    await Promise.all([loadPrices(), loadMe()]);
    if (JSON.stringify(state.user) !== was) changed();
    document.dispatchEvent(new CustomEvent("mz-online", { detail: { prices: priceKey() !== before } }));
  }
  const ready = (async () => {
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname), sp = snap.get("prices"), su = snap.get("me");
    const fromLink = /[?&](code|error)=/.test(location.search) || /access_token=/.test(location.hash);   // just back from Google: ask Supabase first
    if (CLOUD.url && CLOUD.key && !local && location.protocol !== "file:" && !fromLink && (su || !signedIn())) {
      state.mode = "cloud"; state.ai = !!CLOUD.ai; state.source = sp ? "api" : "copy"; state.user = su ? su.data : null;
      if (sp) applyPrices(sp.data);
      goOnline();
      if (document.readyState === "loading") await new Promise(r => document.addEventListener("DOMContentLoaded", () => setTimeout(r, 0), { once: true }));   // the menu, the forms and the translations are set up first
      return;
    }
    await detect(); await demoLink();
    await Promise.all([loadPrices(), loadMe()]);
  })();

  const api = {
    newer,
    ready: fn => ready.then(fn).catch(e => { console.error(e); }),
    state, onUser: f => listeners.push(f),
    open: OPEN_ACCESS,
    plan: () => effPlan(state.user),
    limits: () => LIMITS[effPlan(state.user)],
    isPaid: () => effPlan(state.user) !== "free",
    trial: TRIAL,
    onTrial: () => !OPEN_ACCESS && !(state.user && state.user.plan && state.user.plan !== "free") && TRIAL.on(),
    locked: () => effPlan(state.user) === "free",
    toLogin, shown,
    isDemo: () => !!state.user && /-demo@mezanety\.example$/.test(state.user.email || ""),

    async signup(name, email, password) {
      name = name.trim(); email = email.trim().toLowerCase();
      if (state.mode === "server") state.user = await call("POST", "api/signup", { name, email, password });
      else if (state.mode === "cloud") {
        if (!name) throw new Error(t("Please write your name"));
        if (!emailOk(email)) throw new Error(t("Please write a real email"));
        if (password.length < 8) throw new Error(t("Password needs at least 8 characters"));
        const d = ok(await sb.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: cloud.back() } }));
        // a new email gets a session at once; if the project asks people to confirm their email first, say so
        if (!d.session) { if (d.user && Array.isArray(d.user.identities) && !d.user.identities.length) throw new Error(t("This email already has an account. Sign in instead."));
          throw new Error(t("Almost done: we sent a link to {e}. Open it to finish making your account.", { e: email })); }
        state.user = await cloud.me();
      } else {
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
      else if (state.mode === "cloud") { ok(await sb.auth.signInWithPassword({ email, password })); state.user = await cloud.me(); }
      else {
        const d = demo.get(), u = d.users[email];
        if (!u || u.pw !== await demo.hash(password)) throw new Error(t("Wrong username or password"));
        d.me = email; demo.put(d); state.user = demo.user(d);
      }
      changed(); return state.user;
    },
    // "Continue with Google": goes to Google and comes back to this page signed in
    google() {
      if (state.mode !== "cloud") throw new Error(t("Google sign-in works on the online site."));
      return sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: cloud.back(), queryParams: { prompt: "select_account" } } }).then(ok);
    },
    canGoogle: () => state.mode === "cloud",
    online: () => state.mode === "server" || state.mode === "cloud",
    async resetPassword(email) {
      email = String(email || "").trim().toLowerCase();
      if (!emailOk(email)) throw new Error(t("Please write a real email"));
      if (state.mode !== "cloud") throw new Error(t("Password reset works on the online site."));
      ok(await sb.auth.resetPasswordForEmail(email, { redirectTo: cloud.back() }));
    },
    async logout() {
      if (state.mode === "server") await call("POST", "api/logout");
      else if (state.mode === "cloud") await sb.auth.signOut();
      else { const d = demo.get(); d.me = null; demo.put(d); }
      snap.set("me", null); state.user = null; changed();
    },
    /* ---------- account settings (server: checked there; static demo: this browser's copy) ---------- */
    async rename(name) {
      name = String(name || "").trim().slice(0, 60);
      if (!name) throw new Error(t("Please write your name"));
      if (state.mode === "server") state.user = await call("PUT", "api/me", { name });
      else if (state.mode === "cloud") { ok(await sb.from("profiles").update({ name }).eq("id", state.user.id)); state.user = await cloud.me(); }
      else { const d = demo.get(); d.users[d.me].name = name; demo.put(d); state.user = demo.user(d); }
      changed(); return state.user;
    },
    async changePassword(current, next) {
      if (String(next).length < 8) throw new Error(t("Password needs at least 8 characters"));
      if (state.mode === "server") return call("POST", "api/me/password", { current, next });
      if (state.mode === "cloud") {
        if (state.user.provider === "email") { const r = await sb.auth.signInWithPassword({ email: state.user.email, password: current });
          if (r.error) throw new Error(t("Your current password isn't right")); }
        ok(await sb.auth.updateUser({ password: next })); return { ok: true };
      }
      const d = demo.get(), u = d.users[d.me];
      if (u.pw !== await demo.hash(current)) throw new Error(t("Your current password isn't right"));
      u.pw = await demo.hash(next); demo.put(d); return { ok: true };
    },
    // everything Mezanety keeps about you, as a JSON file
    async exportData() {
      let data;
      if (state.mode === "cloud") {
        const prof = ok(await sb.from("profiles").select("name,plan,prefs,created_at").eq("id", state.user.id).maybeSingle());
        const plans = ok(await sb.from("plans").select("id,title,options,summary,created_at").order("created_at"));
        data = { exported: new Date().toISOString(), service: "Mezanety", account: { ...prof, email: state.user.email, signIn: state.user.provider }, plans };
      } else if (state.mode === "server") {
        const r = await fetch("api/me/export", { credentials: "same-origin", cache: "no-store" });
        if (!r.ok) throw new Error(t("Something went wrong. Please try again."));
        data = await r.json();
      } else {
        const d = demo.get(), u = d.users[d.me];
        data = { exported: new Date().toISOString(), service: "Mezanety (kept in this browser)", account: { name: u.name, email: u.email, plan: u.plan, prefs: u.prefs || null },
                 plans: d.plans[u.email] || [] };
      }
      const local = {}; for (const k of ["plan", "shop", "extras", "favs", "prefs", "today", "spend", "basket"]) { const v = store(k); if (v != null) local[k] = v; }
      data.onThisDevice = local;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      a.download = "mezanety-my-data.json"; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    },
    async deleteAccount(password) {
      if (state.mode === "server") await call("DELETE", "api/me", { password });
      else if (state.mode === "cloud") {
        if (state.user.provider === "email") { const r = await sb.auth.signInWithPassword({ email: state.user.email, password });
          if (r.error) throw new Error(t("Your password isn't right")); }
        ok(await sb.rpc("delete_me")); await sb.auth.signOut();
      }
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
      else if (state.mode === "cloud") throw new Error(t("Payments aren't open yet."));   // the database refuses it too: a plan is only set after a real payment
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
      else if (state.mode === "cloud") { try { await sb.from("profiles").update({ prefs: p }).eq("id", state.user.id); } catch (e) {} }
      else { const d = demo.get(); if (d.users[d.me]) { d.users[d.me].prefs = p; demo.put(d); } }
      state.user.prefs = p;
    },
    plans: {
      async list() {
        if (!state.user) return [];
        if (state.mode === "server") return call("GET", "api/plans");
        if (state.mode === "cloud") return ok(await sb.from("plans").select("id,title,options,summary,created_at").order("created_at", { ascending: false }))
          .map(p => ({ id: p.id, title: p.title, options: p.options, summary: p.summary || {}, createdAt: p.created_at }));
        return (demo.get().plans[state.user.email] || []).slice().reverse();
      },
      async save(title, options, summary) {
        if (!state.user) throw new Error(t("Please sign in to save plans"));
        const lim = LIMITS[effPlan(state.user)];
        if (state.mode === "server") await call("POST", "api/plans", { title, options, summary });
        else if (state.mode === "cloud") {
          if (!OPEN_ACCESS && options.days > lim.days) throw new Error(t("Plans longer than {n} days are part of Plus", { n: lim.days }));
          if (!OPEN_ACCESS && state.user.saved >= lim.saved) throw new Error(t("The free plan saves 1 plan. Plus saves as many as you like."));
          ok(await sb.from("plans").insert({ title: String(title).slice(0, 120), options, summary }));
        }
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
        else if (state.mode === "cloud") ok(await sb.from("plans").delete().eq("id", id));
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
    isFamily: () => OPEN_ACCESS || MZ.onTrial() || effPlan(state.user) === "family" || (!!state.user && state.user.role === "admin"),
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
      if (state.mode === "cloud") { ok(await sb.from("waitlist").insert({ name: String(data.name || "").slice(0, 80), contact: String(data.contact || "").slice(0, 200), plan: data.plan, billing: data.billing })); return { ok: true }; }
      try { const l = JSON.parse(localStorage.getItem("mezanety-waitlist")) || []; l.push({ ...data, at: Date.now() }); localStorage.setItem("mezanety-waitlist", JSON.stringify(l)); } catch (e) {}
      return { ok: true };
    },
    async contact(data) {
      if (state.mode === "server") return call("POST", "api/contact", data);
      if (state.mode === "cloud") { ok(await sb.from("messages").insert({ name: String(data.name || "").slice(0, 80), email: String(data.email || "").slice(0, 200), topic: String(data.topic || "").slice(0, 40), body: String(data.message || data.body || "").slice(0, 4000) })); return { ok: true }; }
      try { const l = JSON.parse(localStorage.getItem("mezanety-messages")) || []; l.push({ ...data, at: Date.now() }); localStorage.setItem("mezanety-messages", JSON.stringify(l)); } catch (e) {}
      return { ok: true, local: true };
    },
    async updatePrice(id, price) {
      if (state.mode === "cloud") { const r = ok(await sb.from("prices").update({ price: +price }).eq("id", id).select("id,price,updated_at"));
        if (!r.length) throw new Error(t("Only the admin account can change prices.")); return r[0]; }
      return call("PUT", "api/prices/" + id, { price });
    },
    async history(id) {
      if (state.mode === "cloud") return ok(await sb.from("price_history").select("price,src,changed_at").eq("item_id", id).order("changed_at")).map(h => ({ price: +h.price, src: h.src, at: h.changed_at, changedAt: h.changed_at }));
      return state.mode === "server" ? call("GET", "api/prices/" + id + "/history") : [];
    },
    // the server's addresses, answered by Supabase in cloud mode
    async raw(url) {
      if (state.mode === "cloud") {
        if (url === "api/prices") return cloud.prices();
        if (url === "api/admin/messages") {
          const [m, w, u] = await Promise.all([sb.from("messages").select("*").order("created_at", { ascending: false }), sb.from("waitlist").select("*").order("created_at", { ascending: false }),
            sb.from("profiles").select("id", { count: "exact", head: true })]);
          return { messages: (m.data || []).map(x => ({ ...x, message: x.body, createdAt: x.created_at })), waitlist: (w.data || []).map(x => ({ ...x, createdAt: x.created_at })), users: u.count || 0 };
        }
      }
      return call("GET", url);
    },
    async raw2(url, data) {
      if (state.mode === "cloud" && url === "api/helper") { const r = await sb.functions.invoke("helper", { body: data }); if (r.error) throw new Error(say(r.error)); return r.data; }
      return call("POST", url, data);
    },
    cloudInfo: () => state.mode === "cloud" ? { url: CLOUD.url, key: CLOUD.key } : null,
  };
  for (const o of [api, api.plans]) for (const k of ["signup", "login", "google", "resetPassword", "logout", "rename", "changePassword", "exportData", "deleteAccount", "savePrefs", "list", "save", "remove", "waitlist", "contact", "updatePrice", "history", "raw", "raw2"])
    if (typeof o[k] === "function") { const f = o[k]; o[k] = async function (...a) { await up; return f.apply(this, a); }; }
  return api;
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
