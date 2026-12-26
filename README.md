# Mezanety (ميزانيتي)

Plan a week of Egyptian family meals and a shopping list that fits your budget, using real, sourced market prices.
English, Egyptian Arabic and French. Works on phones first.

- **Static demo (GitHub Pages):** https://farisaabbasi-coder.github.io/mezanety/
  The planner, recipes, prices and shopping list all work. Accounts and saved plans are kept **in that browser only**,
  prices come from the saved copy (`data/prices.json`), and the AI helper is the built-in one. GitHub Pages cannot run the
  Node.js server.
- **Full version (Node.js server):** accounts in a SQLite database, saved plans on every device, the Prices API with
  admin price editing, server-side plan limits, and (optionally) the Claude-powered AI helper.

## What's in V6

- **Budget you can trust.** The planner never hands over an over-budget plan without trying first: it drops snacks, then
  swaps the meal that saves the most for a cheaper dish, until the *shop total* fits. If even the cheapest plan can't fit,
  it says so and offers the lowest working budget, fewer days, or undoing your own swaps.
- **Shopping list for the shop:** grouped by category, tick boxes, progress, still-to-buy, list total and budget left;
  change amounts (+/−), mark "I have it", add your own items, share (phone share sheet or WhatsApp), copy, print, and a
  big-text **shopping mode**. Recipes can add their ingredients to the list; the same ingredient is merged, never listed twice.
- **Recipes:** favourites, difficulty (from cooking time and steps), servings, cost per serving, allergens, vegetarian label,
  "Add to shopping list".
- **Security:** no default admin password, hashed sessions, CSRF checks, rate limits, safe file serving, security headers
  (see "Security" below).
- **Tests:** `npm test` (25 tests: calculations and server security).
- **Design:** brand palette (orange `#D93D22`, deep green `#14231B`, green `#1F6E45`, white), flat buttons, lighter
  shadows, one set of tokens. Quick search (Ctrl+K), dark mode, page transitions.
- **SEO:** canonical links, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`.

## Run it (VS Code or any terminal)

1. Install **Node.js 22.13 or newer** (Node 24 LTS recommended) from https://nodejs.org
2. In this folder run:

   ```
   node server.js
   ```

   Nothing to install: the server only uses what comes with Node (built-in SQLite).
3. Open http://localhost:3000

**Admin account.** There is no built-in password. On the first run the server creates `admin@mezanety.example` with a
random password and writes it to `admin-password.txt` (never served to the browser, ignored by git). Note it, then delete
the file. To choose your own, or to reset a lost one, start with `ADMIN_PASSWORD`:

```
# Windows PowerShell
$env:ADMIN_PASSWORD="a-long-password-here"; node server.js
# Mac / Linux
ADMIN_PASSWORD=a-long-password-here node server.js
```

To start with an empty database, stop the server and delete `mezanety.db`.

## Settings (environment variables)

| Variable | What it does | Default |
|---|---|---|
| `PORT` | Port to listen on | `3000` |
| `NODE_ENV` | `production` turns on Secure cookies, turns off demo links, and requires `ADMIN_PASSWORD` | development |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | The admin account. Password 12+ characters in production | random in development |
| `SITE_ORIGIN` | Public address, e.g. `https://mezanety.com` (accepted as the origin of form posts) | none |
| `TRUST_PROXY` | `1` behind a proxy that sets `X-Forwarded-For/-Proto` (Render, Railway, nginx) | off |
| `DB_FILE` | Where the database lives | `mezanety.db` |
| `OPEN_ACCESS` | `0` brings back the Free / Plus / Family limits (enforced on the server) | open (everything free) |
| `DEMO_LINKS` | `1` allows `?demo=plus` / `?demo=family` sign-ins | on in development, off in production |
| `ANTHROPIC_API_KEY` | Turns on the Claude-powered helper. The key stays on the server | built-in helper |
| `ANTHROPIC_MODEL` | Model for the helper | `claude-haiku-5-5` |
| `AI_MAX_PER_HOUR` | Cap on AI questions per hour for everyone together | `300` |

See **DEPLOY.md** for putting it online.

## Security

- Passwords: scrypt with a random salt per user; 8–200 characters.
- Sessions: random 256-bit token in an HttpOnly, SameSite=Lax cookie (Secure in production); only a SHA-256 hash is stored.
- CSRF: every write must be JSON and, when the browser sends an Origin, from this site.
- Permissions are checked on the server for every request: plans belong to their owner (others get 404), only the admin can
  change prices or read messages, plan limits and the AI helper are enforced on the server.
- Rate limits: sign-in (10 per 15 min per email, 30 per address), sign-up, contact/waitlist forms, AI helper (per person
  and a global hourly cap).
- SQL: every query uses bound parameters.
- Output: everything user-written is escaped before it is shown; the AI's answer is escaped and only recipe/planner links
  are turned back into links.
- Files: only the website's own files are served (allow list of file types; no dotfiles, server code, database, docs or tests).
  Security headers on every page: CSP, nosniff, frame-ancestors, referrer policy.
- CORS: only the public price endpoints can be read by other websites, and never with cookies.
- Errors: answers are generic; details stay in the server log.

Limits that come from being a static site: the recipes and the planner's maths run in the browser, so on GitHub Pages the
Free/Plus differences can't be enforced (everything is free there for now anyway). With the server, saving, plan length,
the AI helper and price editing are enforced on the server.

## Prices: where they come from

Every price says where it came from: the Cabinet's IDSC price portal, shop averages reported in the news, prices on a supermarket's own website (Carrefour Egypt, Osman Market), the Obour
wholesale market plus a typical markup, official prices, or our **estimate** (clearly labelled). Shop comparisons only use
prices seen on Talabat Mart and Carrefour's own websites. Nothing is made up; when we don't have a price, it isn't shown.
The Prices page lists every source with its date.

## Prices API

```
GET  /api/prices                 all prices (?cat=Vegetables, ?q=tomato)
GET  /api/prices/:id             one item with its change history
GET  /api/prices/:id/history     how one price changed
PUT  /api/prices/:id             change a price (admin) {price, src}
GET  /api/stores                 Talabat Mart and Carrefour prices
```

The private **API Studio** on the Prices page (a request builder with code samples, JSON/table/chart views) only appears
for a signed-in admin or the owner's own browser. The prices themselves are
public on purpose: the site needs them.

## Tests

```
npm test
```

- `tests/calc.test.js`: recipe data, recipe cost, portions (250 g chicken / 300 g meat / 1–2 fish per adult at lunch),
  children = 60%, weekly ÷ 7, shopping-list rounding and merging, staying within budget over 160 random families and
  budgets, allergies, diets, cooking time.
- `tests/api.test.js`: private files, headers, CORS, sign-up/in/out, hashed sessions, other users' plans, server-side plan
  limits, one free trial, admin-only price changes, CSRF, oversized bodies, password-guessing limit, SQL.

## Files

| File | What it is |
|---|---|
| `index.html` … `subscribe.html` | The 7 pages |
| `style.css` | All styles (V6 design layer at the end) |
| `data.js` | 49 priced items, 59 recipes, sources, allergens |
| `planner-core.js` | Planner maths (shared by the page and the tests) |
| `api.js`, `account.js` | Talking to the server, accounts, plan limits |
| `app.js`, `search.js`, `motion.js`, `common.js`, `splash.js` | App shell, quick search, motion |
| `helper.js` | AI kitchen helper (built-in, or Claude through the server) |
| `api-studio.js` | Private API Studio on the Prices page |
| `i18n*.js` | Arabic and French |
| `server.js` | Node.js server, database and API |
| `data/prices.json` | Saved copy of the prices for the static site |
| `tests/` | Automated tests |
| `PROGRESS.md` | V6 audit checklist and work log |

Everything is free until payments open (`FREE_FOR_ALL = true` in `api.js`; the server's `OPEN_ACCESS`). Set it to `false`
only when people can really pay: with `false`, the planner locks 14 days after someone's first visit. Payments are not
taken anywhere: paid plans can only start as a 14-day trial, once per account.
