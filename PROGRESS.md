# Mezanety V5 → V6: audit and progress

A backup of V5 is in `../mezanety-v5-backup`. This file lists what the audit found and what has been done.
Status: [x] done and tested · [ ] still to do · [~] partly done / limitation explained

## 1. Audit findings

### Security (server.js)
- [x] S1. Default admin password `mezanety-admin` is hardcoded, written in the README and printed on every start.
- [x] S2. `Access-Control-Allow-Origin: *` on every API answer, including signed-in ones.
- [x] S3. No rate limit on sign-in or sign-up (password guessing).
- [x] S4. Session tokens stored in plain text in the database; cookie has no `Secure` flag behind HTTPS; expired sessions never cleaned.
- [x] S5. No CSRF defence beyond SameSite=Lax: the body parser accepts any content type, and the Origin header isn't checked.
- [x] S6. A body over 100 KB destroys the request but the promise never settles (the request hangs).
- [x] S7. `decodeURIComponent` on a malformed URL throws outside a try: one bad request (`/%E0%A4%A`) can crash the server.
- [x] S8. Static files: anything in the folder is served except a short deny list (README, package.json, PROGRESS.md, dotfiles…); `startsWith(ROOT)` is a prefix check.
- [x] S9. No security headers (nosniff, frame-ancestors, referrer policy, CSP).
- [x] S10. Prefs, plan options and plan summary are stored as `JSON.stringify(x).slice(n)`: a long value is cut mid-JSON, and every later read of that user (`/api/me`, `/api/plans`) then fails with 500.
- [x] S11. `/api/subscribe` restarts the 14-day trial every time it is called (endless free trial).
- [x] S12. `/api/demo` is on by default, also in production: anyone can sign in as the shared demo accounts.
- [x] S13. Anonymous AI helper (open access) is limited per IP only; there is no global cap, so the API key can be run up. The rate-limit map never shrinks.
- [x] S14. Passwords: no upper length (scrypt on 100 KB), no check on sign-in of email format.
- [x] S15. Error answers are generic (good); stack traces stay in the server log. Keep.

### Business logic
- [x] B1. A plan can come out over budget when no dish fits a slot (the cheapest is taken silently). There is a warning, but the planner doesn't try to repair the plan first.
- [x] B2. No tests for the calculations (portions, recipe cost, family equivalents, shopping rounding, budget split).
- [~] B3. Subscription limits: plan length and saved plans are enforced by the server; plan *generation* and recipes are client-side static data and cannot be enforced on a static site (documented, not faked).

### Shopping list
- [x] L1. No custom items, no quantity editing, no "I already have this", no share (only copy), print is Plus-only.
- [x] L2. No remaining-budget line after the list; no big-tap "shopping mode" for use in a supermarket.

### Recipes
- [x] R1. No servings, difficulty, allergens, cost per serving on the card, favourites, or "add to shopping list".
- [~] R2. Food photography: this environment can't download images, and stock photos of the wrong dish would mislead. Not added; slots are ready if real photos are supplied.

### Design
- [x] D1. Palette is a brown/red mix; brief asks for orange #D93D22, deep green #14231B, green #1F6E45, white.
- [x] D2. Too many gradients, heavy shadows and big radii (24–28px) on cards.

### Static site vs server
- [x] P1. GitHub Pages doesn't say clearly which features need the Node server (accounts, saving, admin, AI).
- [x] P2. No sitemap.xml / robots.txt; per-page meta descriptions and social previews to check.
- [x] P3. README out of date (admin password, recipe count 43, "English + Arabic" only).

### Languages
- [x] I1. Automated sweep for English left inside Arabic and French pages.

## 2. Work log
(newest last)
- Backup of V5 made (`../mezanety-v5-backup`).
- server.js: no default admin password (random one in admin-password.txt in development, ADMIN_PASSWORD required in production); hashed session tokens; Secure cookies in production; CORS only on public price endpoints; JSON-only + same-origin check on every write (CSRF); sign-in/sign-up/form/AI rate limits with a global AI cap; body limit answers 413 instead of hanging; safe JSON storage (no more cut-off JSON); trial only once; demo links off in production; static files from an allow list with security headers and CSP; malformed URLs can't crash the server; plan deletes answer 404 for someone else's plan.
- planner-core.js: the planner maths moved out of the page. New `fitBudget` step: drops snacks, then swaps the meal that saves most for a cheaper one, until the shop total fits. If even the cheapest plan doesn't fit, the page says so and offers the lowest working budget ("Use 340 EGP"), "Plan fewer days" or "Undo my swaps".
- tests/: `npm test` runs 25 tests (11 calculations, 14 server/security). All pass.
- Shopping list rebuilt: category groups, big tick boxes, progress, still to buy, list total and budget left, +/− amounts, "I have it", own items (duplicates refused), share/copy/print, shopping mode, kept per plan in the browser. Recipes can add their ingredients; the same item merges into one line.
- Recipes: favourites (with a filter), difficulty, servings line, cost per serving, vegetarian label, "Add to shopping list".
- Brand palette and V6 design layer (flat buttons, lighter shadows, 14–18px corners, deep-green arches and boards); links darkened to pass contrast.
- AI helper (server): only listed prices, estimates labelled, never invents prices.
- SEO: canonical, og:url/type, absolute og:image, twitter card, sitemap.xml, robots.txt. Logo image 178 KB → small.
- Static demo note in the footer of every page on GitHub Pages.
- i18n-v6.js: every new string in Arabic and French; automated sweep finds no English left on the Arabic and French pages.
- QA run: 56 page views (7 pages × en/ar/fr × desktop/phone × light/dark): no console errors, no sideways scrolling, no unlabelled controls, contrast fixed. Server QA in a browser: sign-up, plan, save, free limit (402 from the server), HTML in a name shown as text, admin price editing visible only to the admin.

- Account settings (server + static demo): rename, change password (signs out other devices), download my data (JSON), delete account (password + tick box; admin can't delete itself). 1 new test; 26 pass.
- Dark mode rebuilt without `light-dark()` so it works in older browsers too, follows the phone's setting when you haven't chosen, and the active menu item and green panels stay visible.
- Planner keeps what you typed when you switch language before planning.

- V7 dark mode: the "drag your budget" look (deep green-black, warm white, coral, grain, glow, serif headings). Light mode checked pixel by pixel: unchanged on every page without new features.
- Family figures on the planner and home form: tap a figure to remove a person, a faded one to add an adult or a child; synced both ways with the number fields.
- Recipes: "What's in my kitchen?" — tap what you have; dishes needing the least shopping come first, each with "3/5", what's missing and its cost. Remembered in the browser.
- Prices: "The story of prices" — the same week of 8 staples, 2022→2026, with a year slider and play (468 → 1,221 EGP, ×2.6), from the yearly averages in data.js.
- Saved prototypes (separate artifacts, not on the site): "drag your budget" and the playground (kitchen, time machine, swipe tonight).

## 3. Not done yet (honest list)
- Changing the email address (needs email confirmation to be safe; there is no email sending yet).
- Food photography: needs real photos of these dishes (none can be downloaded here; stock photos of other dishes would mislead).
- Testimonials: none added, because there are no real ones yet.
- Shared shopping lists between family phones (needs the server to store lists; today a list is shared by text).
- Rate limits are in memory (fine for one server; see DEPLOY.md).

## 4 Dec 2026: real prices, shawarma by choice, "best" uses the whole budget
- Prices that were estimates now come from sources (new source label "Shop website", code `s`):
  canned tuna 45→35 (140 g can, Carrefour), chickpeas 70→60 (Kafr El Sheikh directorate), semolina 35→37 (Carrefour),
  yogurt 12→8.5 (Juhayna 105 g, Carrefour), cabbage 15→7 (Obour + markup), tahini 150→250, halawa 120→185 (Osman Market),
  black molasses 60→73.5. Mixed nuts stay an estimate (no published price found). Sources listed on the prices page.
- Older databases: estimate prices are replaced by the sourced ones on start; admin edits are kept.
- Chicken shawarma is `auto:false`: never picked by the planner, still in recipes and the swap sheet.
- "Best food for my money" now upgrades meals and fills snack places until the shop total is within ~0.5% of the
  budget (never over). Only "Save as much as possible" keeps money back. The fit step now keeps variety
  (a dish at most once every 3 days, not two days running) unless nothing else fits.
- Recipe audit: all 59 recipes checked against portions and current prices; tuna sandwiches cost 23 EGP per adult
  (2 adults + 1 child ≈ 60 EGP, was 73).
- Tests: 31 passing (5 new). Cache version v=114.

## 4 Dec 2026 (later): brands, tuna grades, dark mode
- Tuna is two items: shredded 140 g (Dolphin/Mario, 32–37 EGP) for "Save", solid 185 g (Sunshine, 72–78) for "Best";
  same grams of fish. ingFor() swaps an item for its `best` version when prefs.grade is "best".
- BUY table in data.js: a cheaper and a better brand for every packaged item (pack + Carrefour Egypt price, 4 Dec);
  fresh food says where to buy it. Shown in the planner's shopping list (by goal) and under each recipe ingredient.
- Dark mode now survives page changes where localStorage is blocked (previews, private windows): MZTheme keeps the
  choice in localStorage, sessionStorage and window.name. Unguarded sessionStorage read in motion.js fixed.
- Tests: 32 passing. Cache version v=115.

## 4 Dec 2026: "Open the list" works, add-to-list animation
- Toasts ignored clicks (.toasts had pointer-events:none, toasts never turned it back on): .toast is clickable now,
  the action is a real pill button, and a toast with a button stays while hovered or focused.
- Add to shopping list: the button draws a tick, one dot per ingredient flies in an arc into the toast, the toast pulses.
  On the planner the items just added pop in one by one with a fading highlight. Reduced motion: none of it.
- Opening the list with no plan yet makes one and scrolls to the list (the scroll target is now looked up late).
- Added recipes count in the plan: "Best" fills what's left after them, so the list no longer goes over budget.
- Tests: 33 passing. Cache version v=116.
- "Open the list" transition: the toast grows (clip-path) into a full green cover with a list card that ticks itself,
  the planner opens under the same cover (html.golist, set early in splash.js), jumps to the list, then the cover
  slides up and the list rises in; new items pop in after it lifts. Ctrl/Cmd-click still opens a new tab. v=117.
- Page covers for every trip between pages (splash.js MZGo): each page has its colour, icon and name; the cover grows
  out of what you pressed, the icon draws itself, the next page opens under the same cover and it lifts away.
  Used by all links, the phone tab bar, quick search and the home quick-plan form. Same-page links, new tabs and
  reduced motion skip it; the browser's own crossfade is skipped while a cover runs; back/forward clears it.
  Next pages are prefetched on hover/touch. v=119.
- Dark mode and language now survive page changes even where the viewer keeps no storage at all (the preview):
  every trip carries ?mzt (theme), ?mzl (language), ?mzg / ?mzgl (which cover) in the address; splash.js and
  i18n.js read them, save them, and take them out of the address again. Language switches carry them too. v=120.

## 4 Dec 2026: online accounts on Supabase
- Project ogtmztwoxequcncpfcxm (eu-west-1). supabase/schema.sql run: prices + history (public read, admin write, logged),
  profiles (made on sign-up), plans (own only), messages/waitlist (insert only), delete_me(), ai_calls; explicit grants.
- api.js CLOUD mode (supabase-js 2.49.4 from jsDelivr, publishable key): accounts, Google sign-in, password reset,
  plans, prefs, export, delete, contact, waitlist, admin price edits + history, inbox. Server mode still wins on localhost.
- Auth: Site URL + redirect https://farisaabbasi-coder.github.io/mezanety/**. Email confirmation left ON (owner's choice).
- Still to do by the owner: Google provider (Google Cloud OAuth client), optional AI helper function + ANTHROPIC_API_KEY.

## 26 Dec 2026: whole packs, free until payments open
- Shopping list and planner count packaged food in whole packs (packOf in data.js, middle of the brand's price range in BUY;
  update those ranges when prices change). Loose food and eggs as before. The list says how much stays in the packs for next time.
- planner-core.js: swaps are judged by what they save at the shop; a more varied plan is tried before a dish repeats more
  than 3 times a week; "Save" aims to keep a tenth of the budget.
- FREE_FOR_ALL = true: nothing locks. Set it to false only when people can pay. Subscribe page: features not built yet say "Coming soon".
- Owner mode only shows the API Studio, it no longer unlocks paid features.
- To run once in Supabase: supabase/lock-plans.sql (people can't change their own plan).
- Home and Prices show the same chicken change; People box visible at every width; phone buttons no longer cover the form.
- Tests: 34 passing. Changed files are v=220.

## 26 Dec 2026: clean-up and shop logos (tidy.css)
- Same look, with flat colours instead of glows and heavy shadows. tidy.css loads last; remove its line to undo it.
- Talabat and Carrefour logos on Home, Prices and the Talabat button. Floating price bubbles removed. Footer links readable.
- About: "Our competitors" (checked 26 Dec 2026: Eltaybat, Fattuta, Cookpad, Mealime, Samsung Food). Re-check before presenting later.
- Accessibility button: back to the original size and place.

## 31 Dec 2026: real photos
- All 59 Egyptian dishes have a real photograph from Pexels or Unsplash (photos/, small ones in photos/small/), on the recipe
  cards, the home page and the planner (not in the recipe window, which opens out of the card instead). The cartoon food icons are gone. Free licences, no credit needed.
- photos.js links to each photo's own page. Closest matches rather than the exact dish: liver (roast beef), ful-eggs (shakshuka),
  feteer (paratha), roz-meammar, qolqas, guava-dates (dates only), om-ali (rice pudding with nuts), spinach.
- To change a photo: put your own 800x600 .webp in photos/ (240x180 in photos/small/) with the dish's name, and raise ?v= in photos.js.
- Recipe window: "Watch how to cook" opens a YouTube video in the site's language (videos.js, 3 per dish). "Start cooking" goes
  straight to step 1; the ingredients are only on the first page.
