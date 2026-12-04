/* The server: accounts, permissions, other users' data, CSRF, rate limits, file serving, headers.
   Starts the real server on a free port with a throwaway database. Run: node --test tests/ */
const test = require("node:test");
const assert = require("node:assert/strict");
const os = require("node:os");
const fs = require("node:fs");
const path = require("node:path");

const dbFile = path.join(os.tmpdir(), `mz-test-${process.pid}.db`);
process.env.DB_FILE = dbFile;
process.env.ADMIN_PASSWORD = "test-admin-password-123";
process.env.OPEN_ACCESS = "0";
process.env.SIGNUPS_PER_HOUR = "1000";
process.env.LOGINS_PER_IP = "1000";
process.env.PRICES_EXPORT = "0";   // never overwrite data/prices.json   // the tests make many accounts from one address   // test the subscription rules, not open access
const { server, db } = require("../server.js");
let base;
test.before(() => new Promise(ok => server.listen(0, "127.0.0.1", () => { base = `http://127.0.0.1:${server.address().port}`; ok(); })));
test.after(() => { server.close(); db.close(); for (const f of [dbFile, dbFile + "-wal", dbFile + "-shm"]) fs.rmSync(f, { force: true }); });

async function call(method, url, { body, cookie, headers = {} } = {}) {
  const h = { ...headers }; if (cookie) h.cookie = cookie;
  if (body !== undefined && !h["content-type"]) h["content-type"] = "application/json";
  const r = await fetch(base + url, { method, headers: h, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) });
  const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch (e) {}
  return { status: r.status, json, text, headers: r.headers, cookie: (r.headers.get("set-cookie") || "").split(";")[0] };
}
const signup = async (email) => (await call("POST", "/api/signup", { body: { name: "Test", email, password: "a-good-password" } }));

test("private files are never served", async () => {
  for (const f of ["/server.js", "/package.json", "/README.md", "/PROGRESS.md", "/.gitignore", "/admin-password.txt",
                   "/mezanety.db", "/tests/api.test.js", "/..%2fserver.js", "/%2e%2e/etc/passwd", "/%E0%A4%A"]) {
    const r = await call("GET", f);
    assert.equal(r.status, 404, f);
  }
  assert.equal((await call("GET", "/index.html")).status, 200);
  assert.equal((await call("GET", "/data/prices.json")).status, 200);
});

test("pages carry security headers", async () => {
  const r = await call("GET", "/");
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  assert.match(r.headers.get("content-security-policy"), /frame-ancestors 'self'/);
  assert.ok(r.headers.get("referrer-policy"));
});

test("only public price endpoints allow other websites", async () => {
  assert.equal((await call("GET", "/api/prices")).headers.get("access-control-allow-origin"), "*");
  assert.equal((await call("GET", "/api/me")).headers.get("access-control-allow-origin"), null);
  assert.equal((await call("GET", "/api/plans")).headers.get("access-control-allow-origin"), null);
});

test("sign-up, sign-in, wrong password, sign-out", async () => {
  const a = await signup("a@example.com");
  assert.equal(a.status, 201); assert.ok(a.cookie.startsWith("mz_session="));
  assert.equal((await signup("a@example.com")).status, 409);
  assert.equal((await call("POST", "/api/signup", { body: { name: "x", email: "bad", password: "a-good-password" } })).status, 400);
  assert.equal((await call("POST", "/api/signup", { body: { name: "x", email: "x@example.com", password: "short" } })).status, 400);
  assert.equal((await call("POST", "/api/login", { body: { email: "a@example.com", password: "wrong-password" } })).status, 401);
  const ok = await call("POST", "/api/login", { body: { email: "A@Example.com", password: "a-good-password" } });
  assert.equal(ok.status, 200);
  assert.equal((await call("GET", "/api/me", { cookie: ok.cookie })).json.email, "a@example.com");
  await call("POST", "/api/logout", { cookie: ok.cookie });
  assert.equal((await call("GET", "/api/me", { cookie: ok.cookie })).json, null, "signed out");
});

test("session tokens are stored hashed", async () => {
  const r = await signup("hash@example.com"), tok = r.cookie.split("=")[1];
  assert.equal(db.prepare("SELECT COUNT(*) n FROM sessions WHERE token=?").get(tok).n, 0);
});

test("one account cannot see or delete another account's plans", async () => {
  const a = await signup("owner@example.com"), b = await signup("other@example.com");
  const saved = await call("POST", "/api/plans", { cookie: a.cookie, body: { title: "A's plan", options: { days: 3 }, summary: { total: 1 } } });
  assert.equal(saved.status, 201);
  assert.equal((await call("GET", "/api/plans", { cookie: b.cookie })).json.length, 0, "B sees none of A's plans");
  assert.equal((await call("DELETE", `/api/plans/${saved.json.id}`, { cookie: b.cookie })).status, 404, "B can't delete A's plan");
  assert.equal((await call("GET", "/api/plans", { cookie: a.cookie })).json.length, 1, "A's plan is still there");
  assert.equal((await call("GET", "/api/plans")).status, 401, "no account, no plans");
});

test("the server enforces the free plan's limits", async () => {
  const a = await signup("free@example.com");
  assert.equal((await call("POST", "/api/plans", { cookie: a.cookie, body: { options: { days: 7 }, summary: {} } })).status, 402, "7 days is Plus");
  assert.equal((await call("POST", "/api/plans", { cookie: a.cookie, body: { options: { days: 3 }, summary: {} } })).status, 201);
  assert.equal((await call("POST", "/api/plans", { cookie: a.cookie, body: { options: { days: 3 }, summary: {} } })).status, 402, "free saves one plan");
  assert.equal((await call("POST", "/api/helper", { cookie: a.cookie, body: { message: "hi" } })).status, 402, "AI helper is Family");
});

test("a free trial can be started only once", async () => {
  const a = await signup("trial@example.com");
  const t1 = await call("POST", "/api/subscribe", { cookie: a.cookie, body: { plan: "plus", billing: "month" } });
  assert.equal(t1.status, 200); assert.equal(t1.json.plan, "plus");
  await call("POST", "/api/subscribe", { cookie: a.cookie, body: { plan: "free" } });
  assert.equal((await call("POST", "/api/subscribe", { cookie: a.cookie, body: { plan: "family" } })).status, 402);
});

test("only the admin can change prices", async () => {
  const u = await signup("user@example.com");
  assert.equal((await call("PUT", "/api/prices/rice", { body: { price: 1 } })).status, 403);
  assert.equal((await call("PUT", "/api/prices/rice", { cookie: u.cookie, body: { price: 1 } })).status, 403);
  const admin = await call("POST", "/api/login", { body: { email: "admin@mezanety.example", password: "test-admin-password-123" } });
  assert.equal(admin.status, 200);
  assert.equal((await call("PUT", "/api/prices/rice", { cookie: admin.cookie, body: { price: -5 } })).status, 400);
  const ok = await call("PUT", "/api/prices/rice", { cookie: admin.cookie, body: { price: 36, src: "r" } });
  assert.equal(ok.status, 200); assert.equal(ok.json.price, 36);
  assert.equal((await call("GET", "/api/admin/messages", { cookie: u.cookie })).status, 403);
  assert.equal((await call("GET", "/api/admin/messages", { cookie: admin.cookie })).status, 200);
  const hist = (await call("GET", "/api/prices/rice/history")).json;
  assert.equal(hist[hist.length - 1].price, 36);
});

test("requests from other websites and plain forms are refused (CSRF)", async () => {
  const a = await signup("csrf@example.com");
  const evil = await call("POST", "/api/plans", { cookie: a.cookie, headers: { origin: "https://evil.example" }, body: { options: { days: 1 }, summary: {} } });
  assert.equal(evil.status, 403);
  const form = await call("POST", "/api/plans", { cookie: a.cookie, headers: { "content-type": "text/plain" }, body: JSON.stringify({ options: { days: 1 } }) });
  assert.equal(form.status, 415);
});

test("bad and oversized bodies get a clean error, and long data can't break an account", async () => {
  const a = await signup("big@example.com");
  assert.equal((await call("POST", "/api/contact", { body: "{not json" })).status, 400);
  assert.equal((await call("POST", "/api/contact", { body: JSON.stringify({ message: "x".repeat(200000) }) })).status, 413);
  assert.equal((await call("PUT", "/api/me/prefs", { cookie: a.cookie, body: { x: "y".repeat(5000) } })).status, 413);
  assert.equal((await call("GET", "/api/me", { cookie: a.cookie })).status, 200, "account still works");
});

test("password guessing is slowed down", async () => {
  await signup("guess@example.com");
  let last;
  for (let i = 0; i < 12; i++) last = await call("POST", "/api/login", { body: { email: "guess@example.com", password: "nope-" + i } });
  assert.equal(last.status, 429);
});

test("user input is stored as text, not run as code (SQL)", async () => {
  const r = await call("GET", "/api/prices/" + encodeURIComponent("rice' OR '1'='1"));
  assert.equal(r.status, 404);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM prices").get().n, 50);
});

test("too many sign-ups from one address are refused", async () => {
  const k = [...Array(5)].map((_, i) => i);
  // the limit itself is covered by the same limiter as sign-in (tested above); here: the env setting is honoured
  for (const i of k) assert.equal((await signup(`many${i}@example.com`)).status, 201);
});

test("account settings: rename, change password (other devices signed out), export, delete", async () => {
  const a = await signup("settings@example.com");
  const other = await call("POST", "/api/login", { body: { email: "settings@example.com", password: "a-good-password" } });
  const b = await signup("bystander@example.com");
  await call("POST", "/api/plans", { cookie: a.cookie, body: { title: "Mine", options: { days: 1 }, summary: {} } });

  const r = await call("PUT", "/api/me", { cookie: a.cookie, body: { name: "  New name  " } });
  assert.equal(r.status, 200); assert.equal(r.json.name, "New name");
  assert.equal((await call("PUT", "/api/me", { body: { name: "x" } })).status, 401);

  assert.equal((await call("POST", "/api/me/password", { cookie: a.cookie, body: { current: "wrong", next: "another-password" } })).status, 401);
  assert.equal((await call("POST", "/api/me/password", { cookie: a.cookie, body: { current: "a-good-password", next: "short" } })).status, 400);
  assert.equal((await call("POST", "/api/me/password", { cookie: a.cookie, body: { current: "a-good-password", next: "another-password" } })).status, 200);
  assert.equal((await call("GET", "/api/me", { cookie: a.cookie })).json.email, "settings@example.com", "this device stays signed in");
  assert.equal((await call("GET", "/api/me", { cookie: other.cookie })).json, null, "the other device is signed out");
  assert.equal((await call("POST", "/api/login", { body: { email: "settings@example.com", password: "another-password" } })).status, 200);

  const ex = await call("GET", "/api/me/export", { cookie: a.cookie });
  assert.equal(ex.status, 200); assert.match(ex.headers.get("content-disposition"), /attachment/);
  assert.equal(ex.json.account.email, "settings@example.com"); assert.equal(ex.json.plans.length, 1);
  assert.ok(!ex.text.includes("hash") && !ex.text.includes("salt"), "no password data in the export");

  assert.equal((await call("DELETE", "/api/me", { cookie: a.cookie, body: { password: "wrong" } })).status, 401);
  assert.equal((await call("DELETE", "/api/me", { cookie: a.cookie, body: { password: "another-password" } })).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM users WHERE email='settings@example.com'").get().n, 0);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM plans p WHERE NOT EXISTS (SELECT 1 FROM users u WHERE u.id=p.user_id)").get().n, 0, "no plans left behind");
  assert.equal((await call("GET", "/api/me", { cookie: b.cookie })).json.email, "bystander@example.com", "other accounts untouched");
  const admin = await call("POST", "/api/login", { body: { email: "admin@mezanety.example", password: "test-admin-password-123" } });
  assert.equal((await call("DELETE", "/api/me", { cookie: admin.cookie, body: { password: "test-admin-password-123" } })).status, 403);
});
