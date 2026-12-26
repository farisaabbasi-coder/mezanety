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
const PROD = process.env.NODE_ENV === "production";
const DB_FILE = process.env.DB_FILE || path.join(ROOT, "mezanety.db");
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@mezanety.example").toLowerCase();
// No built-in admin password any more. Set ADMIN_PASSWORD, or on the first run a random one is made and saved
// to admin-password.txt next to this file (never served to the browser). In production ADMIN_PASSWORD is required.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
if (PROD && !ADMIN_PASSWORD) { console.error("Set ADMIN_PASSWORD (12+ characters) to run in production."); process.exit(1); }
if (ADMIN_PASSWORD && ADMIN_PASSWORD.length < 12 && PROD) { console.error("ADMIN_PASSWORD must have at least 12 characters."); process.exit(1); }
// the address people use, e.g. https://mezanety.com (used to check where POST requests come from). Optional in development.
const SITE_ORIGIN = (process.env.SITE_ORIGIN || "").replace(/\/$/, "");
// behind a proxy that sets X-Forwarded-For / -Proto (Render, Railway, nginx): TRUST_PROXY=1
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
// optional: the AI kitchen helper uses Claude when you start the server with an API key, e.g.
//   ANTHROPIC_API_KEY=sk-ant-...  node server.js      (Windows PowerShell: $env:ANTHROPIC_API_KEY="sk-ant-..."; node server.js)
// without a key, the website's built-in helper answers instead.
const AI_KEY = process.env.ANTHROPIC_API_KEY || "";
// demo links (?demo=family, ?demo=plus) sign in to ready-made accounts, for showing the plans. Turn off with DEMO_LINKS=0
const DEMO_LINKS = process.env.DEMO_LINKS ? process.env.DEMO_LINKS !== "0" : !PROD;   // off in production unless DEMO_LINKS=1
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
  CREATE INDEX IF NOT EXISTS plans_user ON plans(user_id);
  CREATE INDEX IF NOT EXISTS hist_item ON price_history(item_id);
`);
// columns added in V6 (older databases get them on start)
for (const [t, c] of [["users", "trial_used INTEGER DEFAULT 0"]]) { try { db.exec(`ALTER TABLE ${t} ADD COLUMN ${c}`); } catch (e) {} }
const now = () => new Date().toISOString();

if (!db.prepare("SELECT COUNT(*) n FROM prices").get().n) {
  const add = db.prepare("INSERT INTO prices VALUES (?,?,?,?,?,?,?,?,?)");
  const hist = db.prepare("INSERT INTO price_history (item_id,price,src,changed_at,changed_by) VALUES (?,?,?,?,?)");
  for (const i of SEED.ITEMS) {
    add.run(i.id, i.name, i.cat, i.unit, i.price, i.src, i.d || "", i.note || "", now());
    hist.run(i.id, i.price, i.src, now(), "first data");
  }
  console.log(`Database: added ${SEED.ITEMS.length} prices.`);
} else {
  // an older database: replace prices that were still estimates once data.js has a sourced price for them
  // (an admin's own edits are kept: those are never marked as estimates by the site's data)
  const get = db.prepare("SELECT src FROM prices WHERE id=?");
  const add = db.prepare("INSERT INTO prices VALUES (?,?,?,?,?,?,?,?,?)");
  const upd = db.prepare("UPDATE prices SET price=?, src=?, d=?, note=?, updated_at=? WHERE id=?");
  const hist = db.prepare("INSERT INTO price_history (item_id,price,src,changed_at,changed_by) VALUES (?,?,?,?,?)");
  let n = 0;
  for (const i of SEED.ITEMS) {
    const row = get.get(i.id);
    if (!row) add.run(i.id, i.name, i.cat, i.unit, i.price, i.src, i.d || "", i.note || "", now());
    else if (row.src === "e" && i.src !== "e") upd.run(i.price, i.src, i.d || "", i.note || "", now(), i.id);
    else continue;
    hist.run(i.id, i.price, i.src, now(), "site data"); n++;
  }
  if (n) console.log(`Database: ${n} estimated prices replaced with sourced ones.`);
}

/* ---------- passwords and sessions ---------- */
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString("hex");
function makeUser(name, email, pw, role = "user") {
  const salt = crypto.randomBytes(16).toString("hex");
  return db.prepare("INSERT INTO users (name,email,salt,hash,role,created_at) VALUES (?,?,?,?,?,?)")
    .run(name, email.toLowerCase(), salt, hashPw(pw, salt), role, now()).lastInsertRowid;
}
const PW_FILE = path.join(ROOT, "admin-password.txt");
if (!db.prepare("SELECT id FROM users WHERE email=?").get(ADMIN_EMAIL)) {
  let pw = ADMIN_PASSWORD;
  if (!pw) {
    pw = crypto.randomBytes(12).toString("base64url");
    fs.writeFileSync(PW_FILE, `Mezanety admin (development)\nemail:    ${ADMIN_EMAIL}\npassword: ${pw}\n\nDelete this file once you've noted the password. Set ADMIN_PASSWORD to choose your own.\n`, { mode: 0o600 });
    console.log(`Admin account made. Its password is in ${path.basename(PW_FILE)} (development only).`);
  }
  makeUser("Admin", ADMIN_EMAIL, pw, "admin");
  db.prepare("UPDATE users SET plan='family' WHERE email=?").run(ADMIN_EMAIL);
} else if (ADMIN_PASSWORD) {
  // ADMIN_PASSWORD always wins, so a lost password can be reset by restarting with a new one
  const salt = crypto.randomBytes(16).toString("hex");
  db.prepare("UPDATE users SET salt=?, hash=?, role='admin' WHERE email=?").run(salt, hashPw(ADMIN_PASSWORD, salt), ADMIN_EMAIL);
}
function checkPw(u, pw) {
  const a = Buffer.from(hashPw(pw, u.salt), "hex"), b = Buffer.from(u.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const cookies = req => Object.fromEntries((req.headers.cookie || "").split(";").map(c => { const i = c.indexOf("="); return [c.slice(0, i).trim(), c.slice(i + 1).trim()]; }).filter(c => c[0]));
// the database keeps only a hash of each session token, so a copied database can't be used to sign in
const tokHash = tok => crypto.createHash("sha256").update(String(tok)).digest("hex");
function currentUser(req) {
  if (req._user !== undefined) return req._user;
  const tok = cookies(req).mz_session;
  let u = null;
  if (tok && /^[a-f0-9]{64}$/.test(tok)) {
    const s = db.prepare("SELECT * FROM sessions WHERE token=?").get(tokHash(tok));
    if (s && s.expires >= now()) u = db.prepare("SELECT * FROM users WHERE id=?").get(s.user_id) || null;
  }
  return (req._user = u);
}
const secureCookie = req => PROD || (TRUST_PROXY && req.headers["x-forwarded-proto"] === "https");
const cookieFlags = req => `HttpOnly; SameSite=Lax; Path=/${secureCookie(req) ? "; Secure" : ""}`;
const parseJSON = (s, d) => { try { return JSON.parse(s); } catch (e) { return d; } };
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
  planUntil: u.plan_until, trialUsed: !!u.trial_used, prefs: u.prefs ? parseJSON(u.prefs, null) : null,
  saved: db.prepare("SELECT COUNT(*) n FROM plans WHERE user_id=?").get(u.id).n,
  weekPlan: db.prepare("SELECT plan_key AS key, used_at AS at FROM plan_uses WHERE user_id=?").get(u.id) || null,
  limits: LIMITS[planOf(u)],
});
function startSession(req, res, userId) {
  const tok = crypto.randomBytes(32).toString("hex");
  const exp = new Date(Date.now() + 30 * 864e5).toISOString();
  db.prepare("DELETE FROM sessions WHERE expires < ?").run(now());
  db.prepare("INSERT INTO sessions VALUES (?,?,?)").run(tokHash(tok), userId, exp);
  res.setHeader("Set-Cookie", `mz_session=${tok}; ${cookieFlags(req)}; Max-Age=${30 * 86400}`);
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
  if (process.env.PRICES_EXPORT === "0") return;   // the tests change prices; they must never touch the real saved copy
  fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
  const d = allPrices(); d.source = "saved copy";
  fs.writeFileSync(path.join(ROOT, "data", "prices.json"), JSON.stringify(d, null, 1));
}
exportPrices();

/* ---------- small helpers ---------- */
// Only the public price endpoints may be read by other websites (no cookies are sent with those).
const PUBLIC_API = /^\/api(\/health|\/prices(\/[^/]+(\/history)?)?|\/stores)?$/;
function send(res, code, data) {
  const h = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (res._public) h["Access-Control-Allow-Origin"] = "*";
  res.writeHead(code, h);
  res.end(JSON.stringify(data));
}
const fail = (res, code, error) => send(res, code, { error });
class BadBody extends Error { constructor(m, code = 400) { super(m); this.code = code; } }
function body(req) {
  return new Promise((ok, no) => {
    let s = "", size = 0;
    // past 100 KB: answer at once, and let the rest of the upload drain without keeping it
    req.on("data", c => { size += c.length; if (size > 1e5) { if (s !== null) { s = null; no(new BadBody("Request too large", 413)); } } else if (s !== null) s += c; });
    req.on("end", () => { if (s === null) return; try { ok(JSON.parse(s || "{}")); } catch { no(new BadBody("Send JSON")); } });
    req.on("error", () => no(new BadBody("Request failed")));
  });
}
// a simple sliding-window limit kept in memory (one server). key -> list of times
const hits = new Map();
function limited(key, max, ms) {
  const t = Date.now(), list = (hits.get(key) || []).filter(x => t - x < ms);
  list.push(t); hits.set(key, list);
  return list.length > max;
}
setInterval(() => { const t = Date.now(); for (const [k, v] of hits) if (!v.length || t - v[v.length - 1] > 36e5) hits.delete(k); }, 6e5).unref();
const ipOf = req => (TRUST_PROXY && String(req.headers["x-forwarded-for"] || "").split(",")[0].trim()) || req.socket.remoteAddress || "?";
const clean = (v, n = 200) => String(v ?? "").trim().slice(0, n);
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const jsonText = (v, max) => { const s = JSON.stringify(v ?? {}); return s.length <= max ? s : null; };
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
    "POST /api/signup  /api/login  /api/logout   GET /api/me   PUT /api/me {name}",
    "POST /api/me/password {current, next}   GET /api/me/export   DELETE /api/me {password}",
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
  const src = ["p", "r", "s", "w", "o", "e"].includes(b.src) ? b.src : r.src;
  const day = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  db.prepare("UPDATE prices SET price=?, src=?, d=?, updated_at=? WHERE id=?").run(price, src, day, now(), p.id);
  db.prepare("INSERT INTO price_history (item_id,price,src,changed_at,changed_by) VALUES (?,?,?,?,?)").run(p.id, price, src, now(), u.email);
  exportPrices();
  send(res, 200, db.prepare("SELECT * FROM prices WHERE id=?").get(p.id));
});
route("GET", "/api/stores", (req, res) => send(res, 200, { stores: SEED.STORES, prices: SEED.STORE_PRICES }));

route("POST", "/api/signup", async (req, res) => {
  if (limited("signup:" + ipOf(req), Number(process.env.SIGNUPS_PER_HOUR) || 10, 36e5)) return fail(res, 429, "Too many new accounts from here. Try again later.");
  const b = await body(req), name = clean(b.name, 60), email = clean(b.email, 120).toLowerCase(), pw = String(b.password || "");
  if (pw.length > 200) return fail(res, 400, "Password is too long");
  if (!name) return fail(res, 400, "Please write your name");
  if (!emailOk(email)) return fail(res, 400, "Please write a real email");
  if (pw.length < 8) return fail(res, 400, "Password needs at least 8 characters");
  if (db.prepare("SELECT id FROM users WHERE email=?").get(email)) return fail(res, 409, "This email already has an account. Sign in instead.");
  const id = makeUser(name, email, pw);
  startSession(req, res, id);
  send(res, 201, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(id)));
});
route("POST", "/api/login", async (req, res) => {
  const b = await body(req), email = clean(b.email, 120).toLowerCase(), pw = String(b.password || "").slice(0, 200);
  // slow down password guessing: 10 tries per 15 minutes per email, 30 per address (a shared office or family Wi-Fi)
  if (limited("login:" + ipOf(req), Number(process.env.LOGINS_PER_IP) || 30, 9e5) || limited("login:" + email, 10, 9e5)) return fail(res, 429, "Too many tries. Wait 15 minutes and try again.");
  const u = db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!u || !checkPw(u, pw)) return fail(res, 401, "Wrong email or password");
  startSession(req, res, u.id);
  send(res, 200, publicUser(u));
});
route("POST", "/api/logout", (req, res) => {
  const tok = cookies(req).mz_session;
  if (tok) db.prepare("DELETE FROM sessions WHERE token=?").run(tokHash(tok));
  res.setHeader("Set-Cookie", `mz_session=; ${cookieFlags(req)}; Max-Age=0`);
  send(res, 200, { ok: true });
});
route("GET", "/api/me", (req, res) => send(res, 200, publicUser(currentUser(req))));
route("PUT", "/api/me/prefs", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const b = await body(req);
  const txt = jsonText(b, 4000); if (!txt) return fail(res, 413, "Too much to save");
  db.prepare("UPDATE users SET prefs=? WHERE id=?").run(txt, u.id);
  send(res, 200, { ok: true });
});

/* ---------- account settings: name, password, export, delete. Every one acts only on the signed-in account ---------- */
route("PUT", "/api/me", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const b = await body(req), name = clean(b.name, 60);
  if (!name) return fail(res, 400, "Please write your name");
  db.prepare("UPDATE users SET name=? WHERE id=?").run(name, u.id);
  send(res, 200, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(u.id)));
});
route("POST", "/api/me/password", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  if (limited("pw:" + u.id, 10, 9e5)) return fail(res, 429, "Too many tries. Wait 15 minutes and try again.");
  const b = await body(req), cur = String(b.current || "").slice(0, 200), next = String(b.next || "");
  if (!checkPw(u, cur)) return fail(res, 401, "Your current password isn't right");
  if (next.length < 8) return fail(res, 400, "Password needs at least 8 characters");
  if (next.length > 200) return fail(res, 400, "Password is too long");
  const salt = crypto.randomBytes(16).toString("hex");
  db.prepare("UPDATE users SET salt=?, hash=? WHERE id=?").run(salt, hashPw(next, salt), u.id);
  // sign out every other device; this one stays signed in
  const tok = cookies(req).mz_session;
  db.prepare("DELETE FROM sessions WHERE user_id=? AND token<>?").run(u.id, tokHash(tok));
  send(res, 200, { ok: true });
});
route("GET", "/api/me/export", (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const data = {
    exported: now(), service: "Mezanety",
    account: { name: u.name, email: u.email, plan: u.plan, billing: u.billing, planUntil: u.plan_until, trialUsed: !!u.trial_used, createdAt: u.created_at, prefs: u.prefs ? parseJSON(u.prefs, null) : null },
    plans: db.prepare("SELECT title, options, summary, created_at FROM plans WHERE user_id=? ORDER BY id").all(u.id)
      .map(r => ({ title: r.title, options: parseJSON(r.options, {}), summary: parseJSON(r.summary, {}), createdAt: r.created_at })),
    weeklyPlanUse: db.prepare("SELECT plan_key AS key, used_at AS at FROM plan_uses WHERE user_id=?").get(u.id) || null,
  };
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Content-Disposition": 'attachment; filename="mezanety-my-data.json"' });
  res.end(JSON.stringify(data, null, 2));
});
route("DELETE", "/api/me", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  if (u.role === "admin") return fail(res, 403, "The admin account can't be deleted here");
  if (limited("pw:" + u.id, 10, 9e5)) return fail(res, 429, "Too many tries. Wait 15 minutes and try again.");
  const b = await body(req);
  if (!checkPw(u, String(b.password || "").slice(0, 200))) return fail(res, 401, "Your password isn't right");
  db.exec("BEGIN");
  try {
    for (const t of ["plans", "plan_uses", "sessions"]) db.prepare(`DELETE FROM ${t} WHERE user_id=?`).run(u.id);
    db.prepare("DELETE FROM users WHERE id=?").run(u.id);
    db.exec("COMMIT");
  } catch (e) { db.exec("ROLLBACK"); throw e; }
  res.setHeader("Set-Cookie", `mz_session=; ${cookieFlags(req)}; Max-Age=0`);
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
    .map(r => ({ id: r.id, title: r.title, options: parseJSON(r.options, {}), summary: parseJSON(r.summary, {}), createdAt: r.created_at })));
});
route("POST", "/api/plans", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in to save plans");
  const lim = LIMITS[planOf(u)], b = await body(req), o = b.options && typeof b.options === "object" ? b.options : {};
  const opts = jsonText(o, 2000), sum = jsonText(b.summary, 4000);
  if (!opts || !sum) return fail(res, 413, "This plan is too big to save");
  if (!(Number(o.days) >= 1 && Number(o.days) <= 30)) return fail(res, 400, "A plan is 1 to 30 days");
  if (Number(o.days) > lim.days) return fail(res, 402, `Plans longer than ${lim.days} days are part of Plus`);
  const n = db.prepare("SELECT COUNT(*) n FROM plans WHERE user_id=?").get(u.id).n;
  if (n >= lim.saved) return fail(res, 402, "The free plan saves 1 plan. Plus saves as many as you like.");
  const id = db.prepare("INSERT INTO plans (user_id,title,options,summary,created_at) VALUES (?,?,?,?,?)")
    .run(u.id, clean(b.title, 80) || "My plan", opts, sum, now()).lastInsertRowid;
  send(res, 201, { id });
});
route("DELETE", "/api/plans/:id", (req, res, p) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in");
  const r = db.prepare("DELETE FROM plans WHERE id=? AND user_id=?").run(Number(p.id), u.id);
  if (!r.changes) return fail(res, 404, "No such plan");
  send(res, 200, { ok: true });
});

route("POST", "/api/demo", async (req, res) => {
  if (!DEMO_LINKS) return fail(res, 403, "Demo links are turned off on this server");
  const b = await body(req), plan = b.plan === "plus" ? "plus" : "family", email = plan + "-demo@mezanety.example";
  let u = db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!u) { makeUser(plan === "family" ? "Family demo" : "Plus demo", email, crypto.randomBytes(18).toString("hex")); u = db.prepare("SELECT * FROM users WHERE email=?").get(email); }
  db.prepare("UPDATE users SET plan=?, billing='month', plan_until=NULL WHERE id=?").run(plan, u.id);   // a demo plan never runs out
  startSession(req, res, u.id);
  send(res, 200, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(u.id)));
});

route("POST", "/api/subscribe", async (req, res) => {
  const u = currentUser(req); if (!u) return fail(res, 401, "Please sign in first");
  const b = await body(req);
  if (b.plan === "free") { db.prepare("UPDATE users SET plan='free', billing=NULL, plan_until=NULL WHERE id=?").run(u.id); }
  else {
    if (!["plus", "family"].includes(b.plan)) return fail(res, 400, "Choose Plus or Family");
    // payments are not open yet: a paid plan can only start as a free trial, once per account
    if (u.trial_used) return fail(res, 402, "You've already used your free trial. Paid plans open soon: join the waiting list.");
    const until = new Date(Date.now() + TRIAL_DAYS * 864e5).toISOString();
    db.prepare("UPDATE users SET plan=?, billing=?, plan_until=?, trial_used=1 WHERE id=?").run(b.plan, b.billing === "year" ? "year" : "month", until, u.id);
  }
  send(res, 200, publicUser(db.prepare("SELECT * FROM users WHERE id=?").get(u.id)));
});
route("POST", "/api/waitlist", async (req, res) => {
  if (limited("form:" + ipOf(req), 10, 36e5)) return fail(res, 429, "Too many messages from here. Try again later.");
  const b = await body(req), name = clean(b.name, 60), contact = clean(b.contact, 120);
  if (!name || !contactOk(contact)) return fail(res, 400, "Please write your name and a real email or Egyptian mobile number");
  db.prepare("INSERT INTO waitlist (name,contact,plan,billing,created_at) VALUES (?,?,?,?,?)").run(name, contact, clean(b.plan, 10), clean(b.billing, 10), now());
  send(res, 201, { ok: true });
});
route("POST", "/api/contact", async (req, res) => {
  if (limited("form:" + ipOf(req), 10, 36e5)) return fail(res, 429, "Too many messages from here. Try again later.");
  const b = await body(req), name = clean(b.name, 60), email = clean(b.email, 120), msg = clean(b.message, 3000);
  if (!name || !emailOk(email) || msg.length < 5) return fail(res, 400, "Please fill in your name, email and message");
  db.prepare("INSERT INTO messages (name,email,topic,body,created_at) VALUES (?,?,?,?,?)").run(name, email, clean(b.topic, 40), msg, now());
  send(res, 201, { ok: true });
});
/* ---------- the AI kitchen helper (Family) ---------- */
function helperBrief() {
  const price = Object.fromEntries(db.prepare("SELECT id, name, unit, price, src, d FROM prices").all().map(r => [r.id, r]));
  const SRCN = { p: "price portal", r: "shop average", s: "supermarket website", w: "wholesale + markup", o: "official price", e: "ESTIMATE, not verified" };
  const recipes = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") +
    ";RECIPES.map(r => ({id: r.id, name: r.name, meals: r.meals, time: r.time, ing: r.ing}))", {});
  const cost = r => Object.entries(r.ing).reduce((s, [id, q]) => s + (price[id] ? (price[id].unit === "pc" ? q : q / 1000) * price[id].price : 0), 0);
  return [
    "PRICES (EGP, source, date checked): " + Object.values(price).map(p => `${p.name} ${p.price}/${p.unit} (${SRCN[p.src] || p.src}, ${p.d})`).join("; "),
    "RECIPES (cost per person in EGP, link): " + recipes.map(r => `${r.name} [${r.meals.join("/")}, ${r.time} min, ${cost(r).toFixed(1)} EGP, recipes.html#${r.id}; uses ${Object.keys(r.ing).join(", ")}]`).join("; "),
  ].join("\n");
}
const AI_PER_HOUR = Number(process.env.AI_MAX_PER_HOUR) || 300;   // all visitors together, to protect the API bill
route("POST", "/api/helper", async (req, res) => {
  const u = currentUser(req);
  if (!u && !OPEN_ACCESS) return fail(res, 401, "Please sign in");
  if (!OPEN_ACCESS && planOf(u) !== "family" && u.role !== "admin") return fail(res, 402, "The AI kitchen helper is part of the Family plan");
  if (!AI_KEY) return fail(res, 503, "The AI isn't set up on this server");
  const who = u ? "u" + u.id : "ip:" + ipOf(req);   // visitors without an account are limited by address
  if (limited("ai:" + who, u ? 20 : 8, 6e4)) return fail(res, 429, "Too many questions. Wait a minute and try again.");
  if (limited("ai:all", AI_PER_HOUR, 36e5)) return fail(res, 503, "The AI helper is busy. The built-in helper will answer instead.");
  const b = await body(req), message = clean(b.message, 600);
  if (!message) return fail(res, 400, "Please write a question");
  const lang = { ar: "Egyptian Arabic (عامية مصرية)", fr: "French" }[b.lang] || "English";
  const history = (Array.isArray(b.history) ? b.history : []).slice(-8)
    .filter(m => m && ["user", "assistant"].includes(m.role) && m.content).map(m => ({ role: m.role, content: clean(m.content, 1500) }));
  while (history.length && history[0].role !== "user") history.shift();
  const system = `You are the Mezanety kitchen helper, for Egyptian families cooking on a budget.
Answer in ${lang}. Be warm, short and practical: at most about 120 words, with a short list when useful.
Prefer dishes from the Mezanety recipes below and link them like [Koshary](recipes.html#koshary).
Prices: use ONLY the prices listed below, in EGP. Never make up a price. If something isn't listed, say Mezanety doesn't have its price yet.
When a price is marked ESTIMATE, say it is an estimate. Totals you work out are estimates; shop prices vary by area and shop.
If someone mentions an allergy or illness, be careful and suggest asking a doctor for medical questions. Only talk about food, cooking, shopping and budgets.
${helperBrief()}`;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": AI_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: AI_MODEL, max_tokens: 600, system, messages: [...history, { role: "user", content: message }] }),
    });
    const j = await r.json();
    if (!r.ok) { console.error("AI error:", r.status, j.error && j.error.type); return fail(res, 502, "The AI didn't answer. Try again."); }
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
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json" };
// only the website's own files are served: an allow list of types, no dotfiles, no server code, database, docs or tests
const PRIVATE = /^(server\.js|package(-lock)?\.json|admin-password\.txt|README\.md|PROGRESS\.md|DEPLOY\.md|mezanety\.db.*)$|^(tests|node_modules)\//;
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; connect-src 'self'; font-src 'self' data: https://fonts.gstatic.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
};
function serveFile(req, res, pathname) {
  const notFound = () => { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS }); res.end("Not found"); };
  let rel;
  try { rel = decodeURIComponent(pathname).replace(/^\/+/, ""); } catch (e) { return notFound(); }
  if (rel === "" || rel.endsWith("/")) rel += "index.html";
  let file = path.normalize(path.join(ROOT, rel));
  rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (rel.startsWith("..") || path.isAbsolute(rel) || rel.split("/").some(x => x.startsWith(".")) || PRIVATE.test(rel) || !TYPES[path.extname(file)]) return notFound();
  fs.readFile(file, (err, data) => {
    if (err) return notFound();
    const ext = path.extname(file), cache = ext === ".html" || rel === "data/prices.json" ? "no-cache" : "public, max-age=604800";
    res.writeHead(200, { "Content-Type": TYPES[ext], "Cache-Control": cache, ...SECURITY_HEADERS });
    res.end(data);
  });
}

// a write must come from this site: JSON only (a plain HTML form can't send it), and, when the browser says
// where it comes from, the same address. Together with SameSite cookies this blocks cross-site request forgery.
function sameSite(req) {
  const origin = req.headers.origin;
  if (!origin) return true;   // not sent by browsers for same-origin GETs, nor by curl/tests
  const host = req.headers["x-forwarded-host"] && TRUST_PROXY ? req.headers["x-forwarded-host"] : req.headers.host;
  try { const o = new URL(origin); return o.host === host || (SITE_ORIGIN && origin === SITE_ORIGIN); } catch (e) { return false; }
}
const server = http.createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, "http://localhost"); } catch (e) { res.writeHead(400); return res.end(); }
  if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
    const pathname = url.pathname.replace(/\/$/, "") || "/api";
    res._public = req.method === "GET" && PUBLIC_API.test(pathname);
    if (req.method === "OPTIONS") {
      res.writeHead(204, PUBLIC_API.test(pathname) ? { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET", "Access-Control-Allow-Headers": "Content-Type" } : {});
      return res.end();
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      if (!sameSite(req)) return fail(res, 403, "Requests must come from this website");
      const ct = String(req.headers["content-type"] || "");
      if (req.headers["content-length"] !== "0" && req.headers["content-length"] !== undefined && !ct.startsWith("application/json")) return fail(res, 415, "Send JSON");
    }
    for (const r of routes) {
      const m = r.method === req.method && pathname.match(r.re);
      if (m) {
        try { return await r.fn(req, res, m.groups || {}, url.searchParams); }
        catch (e) {
          if (e instanceof BadBody) { if (e.code === 413) res.setHeader("Connection", "close"); return fail(res, e.code, e.message); }
          console.error(e); return fail(res, 500, "Something went wrong on the server");
        }
      }
    }
    return fail(res, 404, "No such API address. See /api for the list.");
  }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  serveFile(req, res, url.pathname);
});
if (require.main === module) server.listen(PORT, () => {
  console.log(`\nMezanety is running:  http://localhost:${PORT}`);
  console.log(`Prices API:           http://localhost:${PORT}/api/prices`);
  console.log(`AI kitchen helper:    ${AI_KEY ? "Claude (" + AI_MODEL + ")" : "built-in (set ANTHROPIC_API_KEY to use Claude)"}`);
  console.log(`Admin sign-in:        ${ADMIN_EMAIL}  (password: ADMIN_PASSWORD, or admin-password.txt on a development machine)`);
  console.log(`Mode:                 ${PROD ? "production" : "development"}${DEMO_LINKS ? " · demo links on" : ""}\n`);
});
module.exports = { server, db };
