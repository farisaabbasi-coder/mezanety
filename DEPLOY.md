# Putting Mezanety online

There are two ways, and they are different products:

## 1. Static demo on GitHub Pages (what's online today)

GitHub Pages only serves files. It does **not** run `server.js`. On Pages:

- the planner, shopping list, recipes, prices and quick search work fully in the browser;
- accounts and saved plans are kept in that browser only (the site says so in the footer and the sign-in window);
- prices come from `data/prices.json` (the server rewrites this file whenever an admin changes a price; commit it to update Pages);
- the AI helper is the built-in one.

To update: upload the changed files to the repository (Add file → Upload files → Commit). Pages republishes in 1–2 minutes.
Don't upload `mezanety.db`, `admin-password.txt` or `node_modules` (they're in `.gitignore`).

## 2. Full version on a Node.js host

Any host that runs Node 22.13+ and keeps a disk works: Render, Railway, Fly.io, a VPS.

1. Start command: `node server.js`
2. Environment:
   ```
   NODE_ENV=production
   ADMIN_PASSWORD=<12+ characters>
   SITE_ORIGIN=https://your-domain
   TRUST_PROXY=1            # when the host puts a proxy in front (Render, Railway, Fly)
   DB_FILE=/data/mezanety.db   # a persistent disk, or the database is lost on each deploy
   ANTHROPIC_API_KEY=...    # optional, for the Claude helper
   ```
3. Serve it over HTTPS (all these hosts do). In production the session cookie is `Secure`.
4. Check: `GET /api/health` answers `{"ok":true}`; `/server.js` and `/mezanety.db` answer 404.
5. Run `npm test` before every deploy.

Backups: copy the database file (and its `-wal` file) while the server is stopped, or use `sqlite3 mezanety.db ".backup backup.db"`.

One server only: rate limits are kept in memory. If you run several copies behind a load balancer, put the limits in a
shared store first.
