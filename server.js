/* Mezanety server: the website, the Prices API, accounts, saved plans and subscriptions.
   Run it from VS Code's terminal:   node server.js      then open http://localhost:3000
   Needs Node.js 22.13 or newer (it uses Node's built-in SQLite database, so there is nothing to install).
   The database is the file mezanety.db, created next to this file on the first run. */

// hide Node's "SQLite is experimental" notice, it is noise for this project
const emit = process.emitWarning;
process.emitWarning = (w, ...a) => { if (String(w).includes("SQLite")) return; emit.call(process, w, ...a); };

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DB_FILE = process.env.DB_FILE || path.join(ROOT, "mezanety.db");
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@mezanety.example";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "mezanety-admin";
// optional: the AI kitchen helper uses Claude when you start the server with an API key, e.g.
//   ANTHROPIC_API_KEY=sk-ant-...  node server.js      (Windows PowerShell: $env:ANTHROPIC_API_KEY="sk-ant-..."; node server.js)
// without a key, the website's built-in helper answers instead.
const AI_KEY = process.env.ANTHROPIC_API_KEY || "";
// demo links (?demo=family, ?demo=plus) sign in to ready-made accounts, for showing the plans. Turn off with DEMO_LINKS=0
const DEMO_LINKS = process.env.DEMO_LINKS !== "0";
const AI_MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";

/* ---------- plans and what each one allows (the website uses the same numbers) ---------- */
const LIMITS = {
  free:   { days: 3,  saved: 1,    plansPerWeek: 1,    recipes: 10 },
  plus:   { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
  family: { days: 30, saved: 1000, plansPerWeek: 1000, recipes: 1000 },
};
const WEEK = 7 * 864e5;
const TRIAL_DAYS = 14;

/* ---------- the starting data comes from data.js, the same file the pages use ---------- */
function readSeed() {
  const code = fs.readFileSync(path.join(ROOT, "data.js"), "utf8") +
    ";this.__seed={ITEMS,STORES,STORE_PRICES,DAILY,WHOLESALE,YEARS,SRC,SRC_LONG,PRICES_UPDATED};";
  const box = {};
  vm.runInNewContext(code, box);
  return JSON.parse(JSON.stringify(box.__seed));
}
const SEED = readSeed();

/* ---------- database ---------- */
const db = new DatabaseSync(DB_FILE);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS prices (
    id TEXT PRIMARY KEY, name TEXT, cat TEXT, unit TEXT, price REAL, src TEXT, d TEXT, note TEXT, updated_at TEXT);
  CREATE TABLE IF NOT EXISTS price_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT, price REAL, src TEXT, changed_at TEXT, changed_by TEXT);
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, salt TEXT, hash TEXT,
    role TEXT DEFAULT 'user', plan TEXT DEFAULT 'free', billing TEXT, plan_until TEXT, prefs TEXT, created_at TEXT);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER, expires TEXT);
  CREATE TABLE IF NOT EXISTS plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, title TEXT, options TEXT, summary TEXT, created_at TEXT);
  CREATE TABLE IF NOT EXISTS waitlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, contact TEXT, plan TEXT, billing TEXT, created_at TEXT);
  CREATE TABLE IF NOT EXISTS plan_uses (user_id INTEGER PRIMARY KEY, plan_key TEXT, used_at TEXT);
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, topic TEXT, body TEXT, created_at TEXT);
`);
const now = () => new Date().toISOString();

if (!db.prepare("SELECT COUNT(*) n FROM prices").get().n) {
  const add = db.prepare("INSERT INTO prices VALUES (?,?,?,?,?,?,?,?,?)");
  const hist = db.prepare("INSERT INTO price_history (item_id,price,src,changed_at,changed_by) VALUES (?,?,?,?,?)");
  for (const i of SEED.ITEMS) {
    add.run(i.id, i.name, i.cat, i.unit, i.price, i.src, i.d || "", i.note || "", now());
    hist.run(i.id, i.price, i.src, now(), "first data");
  }
  console.log(`Database: added ${SEED.ITEMS.length} prices.`);
}

/* ---------- passwords and sessions ---------- */
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString("hex");
function makeUser(name, email, pw, role = "user") {
  const salt = crypto.randomBytes(16).toString("hex");
  return db.prepare("INSERT INTO users (name,email,salt,hash,role,created_at) VALUES (?,?,?,?,?,?)")
    .run(name, email.toLowerCase(), salt, hashPw(pw, salt), role, now()).lastInsertRowid;
}
if (!db.prepare("SELECT id FROM users WHERE email=?").get(ADMIN_EMAIL)) {
  makeUser("Admin", ADMIN_EMAIL, ADMIN_PASSWORD, "admin");
  db.prepare("UPDATE users SET plan='family' WHERE email=?").run(ADMIN_EMAIL);
}
function checkPw(u, pw) {
  const a = Buffer.from(hashPw(pw, u.salt), "hex"), b = Buffer.from(u.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const cookies = req => Object.fromEntries((req.headers.cookie || "").split(";").map(c => c.trim().split("=")).filter(c => c[0]));
function currentUser(req) {
  const tok = cookies(req).mz_session;
  if (!tok) return null;
  const s = db.prepare("SELECT * FROM sessions WHERE token=?").get(tok);
  if (!s || s.expires < now()) return null;
  return db.prepare("SELECT * FROM users WHERE id=?").get(s.user_id) || null;
}
// the subscription is switched off for now: every account gets every feature. Start with OPEN_ACCESS=0 to bring the plans back
const OPEN_ACCESS = process.env.OPEN_ACCESS !== "0";
function planOf(u) {
  if (OPEN_ACCESS) return "family";
  if (!u) return "free";
  if (u.plan !== "free" && u.plan_until && u.plan_until < now()) return "free"; // trial or period ended
  return u.plan;
}
const publicUser = u => u && ({
  id: u.id, name: u.name, email: u.email, role: u.role, plan: planOf(u), billing: u.billing,
  planUntil: u.plan_until, prefs: u.prefs ? JSON.parse(u.prefs) : null,
  saved: db.prepare("SELECT COUNT(*) n FROM plans WHERE user_id=?").get(u.id).n,
  weekPlan: db.prepare("SELECT plan_key AS key, used_at AS at FROM plan_uses WHERE user_id=?").get(u.id) || null,
  limits: LIMITS[planOf(u)],
});
function startSession(res, userId) {
  const tok = crypto.randomBytes(32).toString("hex");
  const exp = new Date(Date.now() + 30 * 864e5).toISOString();
  db.prepare("INSERT INTO sessions VALUES (?,?,?)").run(tok, userId, exp);
  res.setHeader("Set-Cookie", `mz_session=${tok}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${30 * 86400}`);
}

/* ---------- prices ---------- */
function allPrices() {
  const rows = db.prepare("SELECT * FROM prices ORDER BY rowid").all();
  const updated = rows.reduce((m, r) => (r.updated_at > m ? r.updated_at : m), "");
  return {
    updated, source: "database",
    items: rows.map(r => ({ id: r.id, name: r.name, cat: r.cat, unit: r.unit, price: r.price, src: r.src, d: r.d, note: r.note, updatedAt: r.updated_at })),
    stores: SEED.STORES, storePrices: SEED.STORE_PRICES, daily: SEED.DAILY, wholesale: SEED.WHOLESALE, sources: SEED.SRC_LONG,
  };
}
// keep a copy in data/prices.json, so the GitHub Pages version (no server) shows the newest prices too
function exportPrices() {
  fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
  const d = allPrices(); d.source = "saved copy";
  fs.writeFileSync(path.join(ROOT, "data", "prices.json"), JSON.stringify(d, null, 1));
}
exportPrices();

/* ---------- small helpers ---------- */
function send(res, code, data) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*" });
  res.end(JSON.stringify(data));
}
const fail = (res, code, error) => send(res, code, { error });
function body(req) {
  return new Promise(ok => {
    let s = "";
    req.on("data", c => { s += c; if (s.length > 1e5) req.destroy(); });
    req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch { ok({}); } });
  });
}
const clean = (v, n = 200) => String(v ?? "").trim().slice(0, n);
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const contactOk = c => emailOk(c) || /^(\+?20|0)?1[0125]\d{8}$/.test(c.replace(/[\s-]/g, ""));

/* ---------- the API ---------- */
const routes = [];
const route = (method, pattern, fn) => routes.push({ method, re: new RegExp("^" + pattern.replace(/:(\w+)/g, "(?<$1>[^/]+)") + "$"), fn });

route("GET", "/api/health", (req, res) => send(res, 200, { ok: true, name: "Mezanety API", version: 1, time: now(), ai: !!AI_KEY }));

route("GET", "/api", (req, res) => send(res, 200, {
  name: "Mezanety API", docs: "Every price answer is JSON. Prices are in Egyptian pounds (EGP).",
  endpoints: [
    "GET  /api/prices                 all prices (filter with ?cat=Vegetables or ?q=tomato)",
    "GET  /api/prices/:id             one item, with its price history",
    "GET  /api/prices/:id/history     how one price changed",
    "PUT  /api/prices/:id             change a price (admin only) {price, src}",
    "GET  /api/stores                 Talabat Mart and Carrefour prices",
    "POST /api/signup  /api/login  /api/logout   GET /api/me",
    "GET  /api/plans   POST /api/plans   DELETE /api/plans/:id",
    "POST /api/subscribe {plan, billing}   POST /api/waitlist   POST /api/contact",
  ],
}));

route("GET", "/api/prices", (req, res, p, q) => {
  const d = allPrices();
  const cat = clean(q.get("cat")).toLowerCase(), s = clean(q.get("q")).toLowerCase();
  if (cat) d.items = d.items.filter(i => i.cat.toLowerCase() === cat);
  if (s) d.items = d.items.filter(i => i.name.toLowerCase().includes(s) || i.id.includes(s));
  send(res, 200, d);
});
route("GET", "/api/prices/:id", (req, res, p) => {
  const r = db.prepare("SELECT * FROM prices WHERE id=?").get(p.id);
  if (!r) return fail(res, 404, "No item with that id");
  const history = db.prepare("SELECT price, src, changed_at AS at FROM price_history WHERE item_id=? ORDER BY id").all(p.id);
  send(res, 200, { ...r, history });
});
route("GET", "/api/prices/:id/history", (req, res, p) => {
  send(res, 200, db.prepare("SELECT price, src, changed_at AS at, changed_by AS by FROM price_history WHERE item_id=? ORDER BY id").all(p.id));
});
route("PUT", "/api/prices/:id", async (req, res, p) => {
  const u = currentUser(req);
  if (!u || u.role !== "admin") return fail(res, 403, "Only an admin can change prices");
  const b = await body(req), price = Number(b.price);
  if (!(price > 0 && price < 100000)) return fail(res, 400, "Price must be a number above 0");
  const r = db.prepare("SELECT * FROM prices WHERE id=?").get(p.id);
  if (!r) return fail(res, 404, "No item with that id");
  const src = ["p", "r", "w", "o", "e"].includes(b.src) ? b.src : r.src;
  const day = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  db.prepare("UPDATE prices SET price=?, src=?, d=?, updated_at=? WHERE id=?").run(price, src, day, now(), p.id);
  db.prepare("INSERT INTO price_history (item_id,price,src,changed_at,changed_by) VALUES (?,?,?,?,?)").run(p.id, price, src, now(), u.email);
  exportPrices();
  send(res, 200, db.prepare("SELECT * FROM prices WHERE id=?").get(p.id));
});
route("GET", "/api/stores", (req, res) => send(res, 200, { stores: SEED.STORES, prices: SEED.STORE_PRICES }));

route("POST", "/api/signup", async (req, res) => {
  const b = await body(req), name = clean(b.name, 60), email = clean(b.email, 120).toLowerCase(), pw = String(b.password || "");
  if (!name) return fail(res, 400, "Please write your name");
  if (!emailOk(email)) return fail(res, 400, "Please write a real email");
  if (pw.length < 8) return fail(res, 400, "Password needs at least 8 characters");
  if (db.prepare("SELECT id FROM users WHERE email=?").get(email)) return fail(res, 409, "This email already has an account. Sign in instead.");
  const id = makeUser(name, email, pw);
  startSession(res, id);
  send(res, 201, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(id)));
});
route("POST", "/api/login", async (req, res) => {
  const b = await body(req), u = db.prepare("SELECT * FROM users WHERE email=?").get(clean(b.email, 120).toLowerCase());
  if (!u || !checkPw(u, String(b.password || ""))) return fail(res, 401, "Wrong email or password");
  startSession(res, u.id);
  send(res, 200, publicUser(u));
});
route("POST", "/api/logout", (req, res) => {
  const tok = cookies(req).mz_session;
  if (tok) db.prepare("DELETE FROM sessions WHERE token=?").run(tok);
  res.setHeader("Set-Cookie", "mz_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
  send(res, 200, { ok: true });
});
route("GET", "/api/me", (req, res) => send(res, 200, publicUser(currentUser(req))));
route("PUT", "/api/me/prefs", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const b = await body(req);
  db.prepare("UPDATE users SET prefs=? WHERE id=?").run(JSON.stringify(b).slice(0, 4000), u.id);
  send(res, 200, { ok: true });
});

// free accounts make 1 new meal plan a week; opening that same plan again is fine
route("POST", "/api/usage/plan", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const b = await body(req), key = clean(b.key, 400);
  if (planOf(u) !== "free") return send(res, 200, { ok: true });
  const last = db.prepare("SELECT * FROM plan_uses WHERE user_id=?").get(u.id);
  if (last && Date.now() - Date.parse(last.used_at) < WEEK && last.plan_key !== key)
    return send(res, 200, { ok: false, next: new Date(Date.parse(last.used_at) + WEEK).toISOString(), key: last.plan_key });
  if (!last || Date.now() - Date.parse(last.used_at) >= WEEK)
    db.prepare("INSERT OR REPLACE INTO plan_uses VALUES (?,?,?)").run(u.id, key, now());
  send(res, 200, { ok: true });
});

route("GET", "/api/plans", (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  send(res, 200, db.prepare("SELECT * FROM plans WHERE user_id=? ORDER BY id DESC").all(u.id)
    .map(r => ({ id: r.id, title: r.title, options: JSON.parse(r.options), summary: JSON.parse(r.summary), createdAt: r.created_at })));
});
route("POST", "/api/plans", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in to save plans");
  const lim = LIMITS[planOf(u)], b = await body(req), o = b.options || {};
  if (Number(o.days) > lim.days) return fail(res, 402, `Plans longer than ${lim.days} days are part of Plus`);
  const n = db.prepare("SELECT COUNT(*) n FROM plans WHERE user_id=?").get(u.id).n;
  if (n >= lim.saved) return fail(res, 402, "The free plan saves 1 plan. Plus saves as many as you like.");
  const id = db.prepare("INSERT INTO plans (user_id,title,options,summary,created_at) VALUES (?,?,?,?,?)")
    .run(u.id, clean(b.title, 80) || "My plan", JSON.stringify(o).slice(0, 2000), JSON.stringify(b.summary || {}).slice(0, 4000), now()).lastInsertRowid;
  send(res, 201, { id });
});
route("DELETE", "/api/plans/:id", (req, res, p) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  db.prepare("DELETE FROM plans WHERE id=? AND user_id=?").run(Number(p.id), u.id);
  send(res, 200, { ok: true });
});

route("POST", "/api/demo", async (req, res) => {
  if (!DEMO_LINKS) return fail(res, 403, "Demo links are turned off on this server");
  const b = await body(req), plan = b.plan === "plus" ? "plus" : "family", email = plan + "-demo@mezanety.example";
  let u = db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!u) { makeUser(plan === "family" ? "Family demo" : "Plus demo", email, crypto.randomBytes(18).toString("hex")); u = db.prepare("SELECT * FROM users WHERE email=?").get(email); }
  db.prepare("UPDATE users SET plan=?, billing='month', plan_until=NULL WHERE id=?").run(plan, u.id);   // a demo plan never runs out
  startSession(res, u.id);
  send(res, 200, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(u.id)));
});

route("POST", "/api/subscribe", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in first");
  const b = await body(req);
  if (b.plan === "free") { db.prepare("UPDATE users SET plan='free', billing=NULL, plan_until=NULL WHERE id=?").run(u.id); }
  else {
    if (!["plus", "family"].includes(b.plan)) return fail(res, 400, "Choose Plus or Family");
    // payments are not open yet, so every paid plan starts as a free trial
    const until = new Date(Date.now() + TRIAL_DAYS * 864e5).toISOString();
    db.prepare("UPDATE users SET plan=?, billing=?, plan_until=? WHERE id=?").run(b.plan, b.billing === "year" ? "year" : "month", until, u.id);
  }
  send(res, 200, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(u.id)));
});
route("POST", "/api/waitlist", async (req, res) => {
  const b = await body(req), name = clean(b.name, 60), contact = clean(b.contact, 120);
  if (!name || !contactOk(contact)) return fail(res, 400, "Please write your name and a real email or Egyptian mobile number");
  db.prepare("INSERT INTO waitlist (name,contact,plan,billing,created_at) VALUES (?,?,?,?,?)").run(name, contact, clean(b.plan, 10), clean(b.billing, 10), now());
  send(res, 201, { ok: true, position: db.prepare("SELECT COUNT(*) n FROM waitlist").get().n });
});
route("POST", "/api/contact", async (req, res) => {
  const b = await body(req), name = clean(b.name, 60), email = clean(b.email, 120), msg = clean(b.message, 3000);
  if (!name || !emailOk(email) || msg.length < 5) return fail(res, 400, "Please fill in your name, email and message");
  db.prepare("INSERT INTO messages (name,email,topic,body,created_at) VALUES (?,?,?,?,?)").run(name, email, clean(b.topic, 40), msg, now());
  send(res, 201, { ok: true });
});
/* ---------- the AI kitchen helper (Family) ---------- */
function helperBrief() {
  const price = Object.fromEntries(db.prepare("SELECT id, name, unit, price FROM prices").all().map(r => [r.id, r]));
  const recipes = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") +
    ";RECIPES.map(r => ({id: r.id, name: r.name, meals: r.meals, time: r.time, ing: r.ing}))", {});
  const cost = r => Object.entries(r.ing).reduce((s, [id, q]) => s + (price[id] ? (price[id].unit === "pc" ? q : q / 1000) * price[id].price : 0), 0);
  return [
    "PRICES (EGP): " + Object.values(price).map(p => `${p.name} ${p.price}/${p.unit}`).join("; "),
    "RECIPES (cost per person in EGP, link): " + recipes.map(r => `${r.name} [${r.meals.join("/")}, ${r.time} min, ${cost(r).toFixed(1)} EGP, recipes.html#${r.id}; uses ${Object.keys(r.ing).join(", ")}]`).join("; "),
  ].join("\n");
}
const recent = new Map();   // a simple limit: 20 questions a minute per account
route("POST", "/api/helper", async (req, res) => {
  const u = currentUser(req);
  if (!u && !OPEN_ACCESS) return fail(res, 401, "Please sign in");
  if (!OPEN_ACCESS && planOf(u) !== "family" && u.role !== "admin") return fail(res, 402, "The AI kitchen helper is part of the Family plan");
  if (!AI_KEY) return fail(res, 503, "The AI isn't set up on this server");
  const who = u ? u.id : "ip:" + req.socket.remoteAddress;   // open access: visitors without an account are limited by address
  const times = (recent.get(who) || []).filter(x => Date.now() - x < 60000); times.push(Date.now()); recent.set(who, times);
  if (times.length > 20) return fail(res, 429, "Too many questions. Wait a minute and try again.");
  const b = await body(req), message = clean(b.message, 600);
  if (!message) return fail(res, 400, "Please write a question");
  const lang = { ar: "Egyptian Arabic (عامية مصرية)", fr: "French" }[b.lang] || "English";
  const history = (Array.isArray(b.history) ? b.history : []).slice(-8)
    .filter(m => m && ["user", "assistant"].includes(m.role) && m.content).map(m => ({ role: m.role, content: clean(m.content, 1500) }));
  while (history.length && history[0].role !== "user") history.shift();
  const system = `You are the Mezanety kitchen helper, for Egyptian families cooking on a budget.
Answer in ${lang}. Be warm, short and practical: at most about 120 words, with a short list when useful.
Prefer dishes from the Mezanety recipes below and link them like [Koshary](recipes.html#koshary). Use the prices below, in EGP, and say amounts are estimates.
If someone mentions an allergy or illness, be careful and suggest asking a doctor for medical questions. Only talk about food, cooking, shopping and budgets.
${helperBrief()}`;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": AI_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: AI_MODEL, max_tokens: 600, system, messages: [...history, { role: "user", content: message }] }),
    });
    const j = await r.json();
    if (!r.ok) { console.error("AI error:", j.error && j.error.message); return fail(res, 502, "The AI didn't answer. Try again."); }
    send(res, 200, { reply: (j.content || []).filter(c => c.type === "text").map(c => c.text).join("\n").trim(), source: "ai" });
  } catch (e) { console.error(e); fail(res, 502, "The AI didn't answer. Try again."); }
});

route("GET", "/api/admin/messages", (req, res) => {
  const u = currentUser(req); if (!u || u.role !== "admin") return fail(res, 403, "Admins only");
  send(res, 200, {
    messages: db.prepare("SELECT * FROM messages ORDER BY id DESC").all(),
    waitlist: db.prepare("SELECT * FROM waitlist ORDER BY id DESC").all(),
    users: db.prepare("SELECT COUNT(*) n FROM users").get().n,
  });
});

/* ---------- the website's own files ---------- */
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".pdf": "application/pdf" };
function serveFile(req, res, pathname) {
  let file = path.normalize(path.join(ROOT, decodeURIComponent(pathname)));
  if (!file.startsWith(ROOT) || /mezanety\.db|server\.js|\.git|node_modules/.test(file)) { res.writeHead(404); return res.end("Not found"); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
    if (req.method === "OPTIONS") { res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET", "Access-Control-Allow-Headers": "Content-Type" }); return res.end(); }
    for (const r of routes) {
      const m = r.method === req.method && url.pathname.replace(/\/$/, "").match(r.re);
      if (m) {
        try { return await r.fn(req, res, m.groups || {}, url.searchParams); }
        catch (e) { console.error(e); return fail(res, 500, "Something went wrong on the server"); }
      }
    }
    return fail(res, 404, "No such API address. See /api for the list.");
  }
  serveFile(req, res, url.pathname);
}).listen(PORT, () => {
  console.log(`\nMezanety is running:  http://localhost:${PORT}`);
  console.log(`Prices API:           http://localhost:${PORT}/api/prices`);
  console.log(`AI kitchen helper:    ${AI_KEY ? "Claude (" + AI_MODEL + ")" : "built-in (set ANTHROPIC_API_KEY to use Claude)"}`);
  console.log(`Admin sign-in:        ${ADMIN_EMAIL}  /  ${ADMIN_PASSWORD}   (change it with ADMIN_PASSWORD=...)\n`);
});
