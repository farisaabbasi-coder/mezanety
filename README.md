# Mezanety (ميزانيتي)

Plan a week of Egyptian family meals and a shopping list that fits your budget, using real market prices.
English, Egyptian Arabic and French.

**Live site (no server, demo mode):** https://farisaabbasi-coder.github.io/mezanety/

## What's new in v5 (app-style design)
- Phones get a bottom tab bar: Home, Plan, + (new plan), List (shopping list) and Recipes. The page menu, language menu, sign-in and food survey open as sheets from the bottom.
- Home shows **Your plan** once you've made one: money left (ring), tonight's dinner, the staple whose price moved most this month, today's meals and shopping-list progress.
- Shopping list: tick items as you shop; the ticks are saved in the browser and show on the home page.
- Light / dark switch in the top bar (remembered in the browser).
- Rounder, card-based (bento) layout. New file: `app.js`.

- **Subscription switched off for now:** `FREE_FOR_ALL = true` at the top of `api.js` gives everyone every feature and hides the plans (the server does the same unless started with `OPEN_ACCESS=0`). Set it to `false` to bring Free / Plus / Family back.
- **Owner mode** (when the subscription is on): open the site once with `?me=faris` (e.g. `https://farisaabbasi-coder.github.io/mezanety/?me=faris`) and that browser gets every feature, with no subscription badges or locks. `?me=off` turns it off. Everyone else still sees Free / Plus / Family.

## What makes it dynamic

- **Node.js server + database** (`server.js`): accounts, saved meal plans, subscriptions, contact messages and the waiting list are stored in a SQLite database (`mezanety.db`).
- **Prices API**: every price on the site comes from `/api/prices`. An admin can change a price on the Prices page, and every open page updates within 20 seconds.
- **Pages build themselves from data**: the planner, recipes, prices, charts and shop comparison are all drawn by JavaScript from the API.
- **Interactive**: sign-in window, saved plans, free trial that unlocks Plus features straight away, live price checks, an API explorer, toasts and animated numbers.

## Run it in VS Code

1. Install **Node.js 22.13 or newer** (Node 24 LTS is best) from https://nodejs.org
2. Open this folder in VS Code.
3. Open the terminal (**Terminal → New Terminal**) and run:

   ```
   node server.js
   ```

   (or `npm start`). Nothing needs to be installed: the server uses only what comes with Node.
4. Open **http://localhost:3000**

**Admin account** (to edit prices and read messages):
`admin@mezanety.example` / `mezanety-admin`.
To use a different password, start the server with `ADMIN_PASSWORD=yourpassword node server.js`.

To start again with an empty database, stop the server and delete `mezanety.db`.

## AI kitchen helper (Family plan)

A chat button on every page. Family members can ask things like *"What can I cook with 3 eggs, rice and 100 EGP?"*,
*"How do I make koshary?"*, *"What's the price of chicken?"* or *"What can I use instead of beef?"*, in English, Arabic or French.

- **Built-in helper (default):** answers from Mezanety's own 43 recipes and live prices (`helper.js`). Works everywhere, even on GitHub Pages.
- **Real AI (optional):** start the server with an Anthropic API key and the same chat uses Claude, which is given Mezanety's recipes and prices:

  ```
  # Windows PowerShell (VS Code terminal)
  $env:ANTHROPIC_API_KEY="your-key-here"; node server.js
  # Mac / Linux
  ANTHROPIC_API_KEY=your-key-here node server.js
  ```

  The key stays on the server and is never sent to the browser. If the AI can't answer, the built-in helper answers instead.

## Prices API

| Request | What it gives |
|---|---|
| `GET /api/prices` | All 49 prices. Filter with `?cat=Vegetables` or `?q=tomato` |
| `GET /api/prices/:id` | One item with its price history, e.g. `/api/prices/rice` |
| `GET /api/prices/:id/history` | How one price changed over time |
| `PUT /api/prices/:id` | Change a price (admin only), body `{"price": 36.5}` |
| `GET /api/stores` | Talabat Mart and Carrefour prices |
| `GET /api` | The list of all endpoints |

Other endpoints: `POST /api/helper` (AI kitchen helper, Family), `POST /api/signup`, `/api/login`, `/api/logout`, `GET /api/me`,
`GET/POST /api/plans`, `DELETE /api/plans/:id`, `POST /api/subscribe`, `/api/waitlist`, `/api/contact`.

## Plans

| | Free | Plus (199 EGP/month) | Family (499 EGP/month) |
|---|---|---|---|
| New meal plans | 1 a week | Unlimited | Unlimited |
| Longest meal plan | 3 days | 30 days | 30 days |
| Recipes | 10 | All 43 | All 43 |
| Saved plans | 1 | Unlimited | Unlimited |
| Price history and shop comparison | – | ✓ | ✓ |
| Diet section | – | ✓ | ✓ |
| Talabat Mart one-tap order, AI kitchen helper | – | – | ✓ |

Payments are not open. Every paid plan starts as a 14-day free trial; the server enforces the limits.

## Demo links (to show each plan)

| Link | Opens the site as |
|---|---|
| `…/mezanety/` | Free (what everyone sees) |
| `…/mezanety/?demo=family` | **Family demo**: everything unlocked, including the AI kitchen helper |
| `…/mezanety/?demo=plus` | Plus demo |
| `…/mezanety/?demo=free` | Leaves the demo |

A gold bar shows while you're in a demo, with a "Leave demo" button. On the server, demo links sign in to ready-made demo accounts; turn them off with `DEMO_LINKS=0 node server.js`.

## Without the server

GitHub Pages can't run Node.js, so the live link runs in **demo mode**: prices come from `data/prices.json`
(the server writes this file whenever a price changes), and accounts are saved in the browser only.

## Files

| File | What it does |
|---|---|
| `index.html`, `planner.html`, `prices.html`, `recipes.html`, `about.html`, `contact.html`, `subscribe.html` | The 7 pages |
| `server.js` | The server, the API and the database |
| `api.js` | Talks to the server from the browser (or demo mode) |
| `helper.js` | The AI kitchen helper chat |
| `account.js` | Sign-in window and account button |
| `data.js` | Recipes, starting prices and shared helpers |
| `i18n.js`, `i18n-ar.js`, `i18n-fr.js` | English, Egyptian Arabic and French |
| `style.css`, `common.js` | Design and shared page code |
| `data/prices.json` | Saved copy of the prices for GitHub Pages |

Prices were collected from the Cabinet's IDSC price portal, the Obour wholesale market, the Ministry of Supply,
news reports and the Talabat Mart and Carrefour websites in November 2026. Every price on the site shows its source and date.

## API Studio (private)
The Prices page has an API Studio for testing the Prices API. Visitors never see it: it only appears in a browser
that opened the site once with `?me=faris` (owner mode), or for a signed-in admin when the server is running.
`?me=off` hides it again.
