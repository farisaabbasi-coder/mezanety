/* Mezanety planner maths: picking meals for a budget, and turning a plan into a shopping list.
   No page code here, so the same file runs in the browser and in the tests (tests/calc.test.js).
   Needs data.js first (ITEM, costPerServing, ingFor, tastesOf, prefsAllow). */
const PlanCore = (() => {
  const KID = 0.6;               // a child under 12 eats about 60% of an adult portion
  const RESERVE = 0.95;          // aim at 95% of the budget, keep 5% for salt, spices and rounding
  const SLOTS = [["breakfast", .22], ["lunch", .5], ["dinner", .28]];
  const MAIN = ["chicken", "beef", "fish"];
  const WORLD_K = 0.6;
  const WORLD_MAX = 0.35;       // at most about a third of a plan's meals come from around the world          // how often a world dish wins a meal slot against an Egyptian one (when the option is on)

  const equivalents = (adults, kids) => adults + kids * KID;
  const dailyBudget = o => o.per === "week" ? o.budget / 7 : o.budget;
  const dietOk = (r, diet) => diet === "veg" ? ["veg", "egg", "dairy"].includes(r.type) : diet === "nobeef" ? r.type !== "beef" : true;
  const allowed = (r, o, p) => dietOk(r, o.diet) && prefsAllow(r, p) && r.time <= (o.time || 999);
  const loves = (r, p) => tastesOf(r).some(t => p.love.includes(t));
  // some dishes are only there to choose by hand (swap or recipes page), never picked by the planner itself
  const auto = r => r.auto !== false;
  // small seeded random numbers, so "Shuffle" gives a new plan but reloading keeps the same one
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };

  /* What to buy for a plan: quantities added up across all meals, then rounded up to what a shop sells.
     Packaged food (packOf in data.js) is bought and paid for in whole packs: 0.2 L of oil means one bottle.
     Pieces round up to whole pieces; loose food to 50 g under half a kilo and to 250 g above. */
  function lineOf(id, q, p) {
    const it = ITEM[id], piece = it.unit === "pc", need = piece ? q : q / 1000;
    const pack = packOf(id, p && p.grade);
    if (pack) { const packs = Math.max(1, Math.ceil(need / pack.size - 1e-6)); return { it, need, pack, packs, buy: +(packs * pack.size).toFixed(3), cost: packs * pack.price }; }
    let buy;
    if (piece) buy = Math.ceil(q - 1e-9);
    else { const step = need < 0.5 ? 0.05 : 0.25; buy = +(Math.ceil(need / step - 1e-9) * step).toFixed(2); }
    return { it, need, pack: null, packs: 0, buy, cost: buy * it.price };
  }
  function needsOf(days, eq, p, extra) {
    const need = {};
    for (const day of days) for (const m of day.meals) for (const [id, q] of Object.entries(ingFor(m.r, p))) need[id] = (need[id] || 0) + q * eq;
    // ingredients added from the recipes page: the same item is merged into one line, never listed twice
    for (const [id, q] of Object.entries(extra || {})) if (ITEM[id] && q > 0) need[id] = (need[id] || 0) + q;
    return need;
  }
  function shoppingList(days, eq, p, extra = {}) {
    return Object.entries(needsOf(days, eq, p, extra)).map(([id, q]) => lineOf(id, q, p))
      .sort((a, b) => a.it.cat.localeCompare(b.it.cat) || b.cost - a.cost);
  }
  // the part of the total that stays in the packs for next time
  const leftInPacks = list => list.reduce((s, x) => s + (x.pack ? x.cost * Math.max(0, 1 - x.need / x.buy) : 0), 0);
  /* The shop total, kept up to date while the planner tries swaps. change(out, in) says how much the total
     would move if one dish left the plan and another joined, without adding up the whole list again. */
  function tally(days, eq, p, extra) {
    const idx = {}, need = [], costs = [], rule = [], delta = [], ings = new Map(), touched = [];
    const at = id => { let i = idx[id]; if (i === undefined) { i = idx[id] = need.length; need.push(0); costs.push(0); delta.push(0);
      const it = ITEM[id], k = packOf(id, p && p.grade); rule.push({ piece: it.unit === "pc", size: k ? k.size : 0, price: k ? k.price : it.price }); } return i; };
    // the same rounding as lineOf, without building a line (it runs thousands of times)
    const costOf = (i, q) => {
      if (q <= 1e-6) return 0; const r = rule[i], n = r.piece ? q : q / 1000;
      if (r.size) return Math.max(1, Math.ceil(n / r.size - 1e-6)) * r.price;
      if (r.piece) return Math.ceil(q - 1e-9) * r.price;
      const step = n < 0.5 ? 0.05 : 0.25; return Math.ceil(n / step - 1e-9) * step * r.price;
    };
    const ing = r => { let x = ings.get(r); if (!x) ings.set(r, x = Object.entries(ingFor(r, p)).map(([id, q]) => [at(id), q * eq])); return x; };
    let cost = 0;
    for (const [id, q] of Object.entries(needsOf(days, eq, p, extra))) { const i = at(id); need[i] = q; cost += costs[i] = costOf(i, q); }
    const move = (out, inn, keep) => {
      let s = 0; touched.length = 0;
      if (out) for (const [i, q] of ing(out)) { delta[i] = -q; touched.push(i); }
      if (inn) for (const [i, q] of ing(inn)) { if (!touched.includes(i)) { touched.push(i); delta[i] = 0; } delta[i] += q; }
      for (const i of touched) { const c = costOf(i, need[i] + delta[i]); s += c - costs[i]; if (keep) { need[i] += delta[i]; costs[i] = c; } }
      return s;
    };
    return { get cost() { return cost; }, change: (out, inn) => move(out, inn, false), apply(out, inn) { cost += move(out, inn, true); } };
  }
  const listTotal = list => list.reduce((s, x) => s + x.cost, 0);

  function pickDays(daily, o, eq, p, seed, recipes) {
    const rand = rng(seed), last = {}, out = [], missing = new Set();
    let prevLunch = null, prev2Lunch = null; const lunchCount = {};
    for (let d = 0; d < o.days; d++) {
      let left = daily * RESERVE, frac = 1;
      const day = { meals: [], cost: 0 };
      for (const [slot, f] of SLOTS) {
        const target = left * f / frac; frac -= f;
        const all = recipes.filter(r => auto(r) && r.meals.includes(slot) && allowed(r, o, p)).map(r => ({ r, c: costPerServing(r, p) * eq }));
        if (!all.length) { missing.add(slot); continue; }
        const gap = Math.min(slot === "lunch" ? 4 : 3, all.length - 1);
        const usedToday = x => day.meals.some(m => m.r.id === x.r.id);
        let pool = all.filter(x => !usedToday(x) && !(last[x.r.id] !== undefined && d - last[x.r.id] <= gap));
        if (!pool.length) pool = all.filter(x => !usedToday(x));
        if (!pool.length) pool = all;
        // lunch is the main meal: real protein when the money allows, and not the same kind two days running
        const like = x => {
          let k = loves(x.r, p) ? 1.45 : 1;
          if (x.r.world) k *= WORLD_K;   // world dishes are an option: they join the mix, Egyptian dishes stay the heart of it
          if (slot === "lunch") {
            if (x.r.type === prevLunch) k *= x.r.type === "veg" ? .75 : .45;
            if (x.r.type === prev2Lunch && MAIN.includes(x.r.type)) k *= .8;
            if (MAIN.includes(x.r.type) && o.goal !== "save") k *= 1.2;
            k *= Math.pow(.72, lunchCount[x.r.type] || 0);
          } else if (slot === "dinner" && day.meals.some(m => m.r.type === x.r.type && MAIN.includes(x.r.type))) k *= .6;
          return k;
        };
        let pick;
        if (o.goal === "save") pick = pool.map(x => ({ x, s: x.c * (1 + rand() * 0.5) / like(x) })).sort((a, b) => a.s - b.s)[0].x;
        else {
          const fit = pool.filter(x => x.c <= target);
          pick = fit.length ? fit.map(x => ({ x, s: (0.35 + 0.65 * x.c / target) * like(x) * (0.55 + rand() * 0.45) })).sort((a, b) => b.s - a.s)[0].x
                            : pool.slice().sort((a, b) => a.c - b.c)[0];
        }
        day.meals.push({ slot, r: pick.r, c: pick.c }); left -= pick.c; last[pick.r.id] = d;
        if (slot === "lunch") { prev2Lunch = prevLunch; prevLunch = pick.r.type; lunchCount[pick.r.type] = (lunchCount[pick.r.type] || 0) + 1; if (d % 7 === 6) for (const q in lunchCount) delete lunchCount[q]; }
      }
      const snacks = recipes.filter(r => auto(r) && r.meals.includes("snack") && allowed(r, o, p))
        .map(r => ({ r, c: costPerServing(r, p) * eq, s: (loves(r, p) ? 1.5 : 1) * (r.world ? .35 : 1) * rand() })).sort((a, b) => b.s - a.s);
      const maxSnacks = o.goal === "save" ? (left > daily * 0.25 ? 1 : 0) : 2;
      for (const x of snacks) {
        if (day.meals.filter(m => m.slot === "snack").length >= maxSnacks) break;
        if (x.c <= left) { day.meals.push({ slot: "snack", r: x.r, c: x.c }); left -= x.c; }
      }
      out.push(day);
    }
    return { days: out, missing: [...missing] };
  }

  /* Never hand over a plan that costs more than the budget without trying first:
     1. drop snacks (most expensive first), 2. swap the meal that saves the most at the shop for a cheaper dish
     of the same meal, until the shopping list fits. What's paid at the shop (whole packs, rounded-up amounts) is
     what is checked. Sometimes no single swap makes the bill smaller but two do (they empty a pack together), so
     when it gets stuck it moves on to dishes with cheaper portions, and keeps the cheapest plan it saw. */
  function fitBudget(days, budget, o, eq, p, recipes, tiers = [2, 1, 0]) {
    const tl = tally(days, eq, p, o.extra);   // o.extra: ingredients you added from recipes count too
    const pool = recipes.filter(r => auto(r) && allowed(r, o, p)).map(r => ({ r, c: costPerServing(r, p) * eq }));
    const maxUse = Math.max(1, Math.ceil(days.length / 3));
    const uses = id => days.reduce((k, x) => k + x.meals.filter(m => m.r.id === id).length, 0);
    const fits = () => tl.cost <= budget + 1e-6;
    let changed = 0;
    // 1. snacks first
    while (!fits()) {
      let best = null;
      days.forEach((day, d) => day.meals.forEach((m, j) => { if (m.slot === "snack" && (!best || m.c > best.c)) best = { d, j, c: m.c }; }));
      if (!best) break;
      const [m] = days[best.d].meals.splice(best.j, 1); tl.apply(m.r, null); changed++;
    }
    // 2. swaps, keeping variety when it can. Tier 2: a dish at most once every 3 days, not on two days running.
    //    Tier 1: at most 3 times a week. Tier 0: anything, only when nothing else fits.
    const weekUse = Math.max(1, Math.floor(days.length * 3 / 7));
    const find = (tier, atShop) => {
      let swap = null;
      const count = {}; for (const { r } of pool) count[r.id] = uses(r.id);
      days.forEach((day, d) => day.meals.forEach((m, j) => {
        for (const x of pool) {
          if (x.r.id === m.r.id || !x.r.meals.includes(m.slot) || day.meals.some(y => y.r.id === x.r.id)) continue;
          if (tier && count[x.r.id] >= (tier === 2 ? maxUse : weekUse)) continue;
          if (tier === 2 && ( [days[d - 1], days[d + 1]].some(z => z && z.meals.some(y => y.r.id === x.r.id)))) continue;
          const save = atShop ? -tl.change(m.r, x.r) : m.c - x.c;
          if (save > 0.01 && (!swap || save > swap.save)) swap = { d, j, x, save };
        }
      }));
      return swap;
    };
    let low = null;
    const remember = () => { if (!low || tl.cost < low.cost - 0.01) low = { cost: tl.cost, meals: days.map(d => d.meals.slice()), changed }; };
    const run = (tier, atShop) => {
      for (let guard = 0; !fits() && guard < 400; guard++) {
        const s = find(tier, atShop); if (!s) return;
        const m = days[s.d].meals[s.j]; tl.apply(m.r, s.x.r);
        days[s.d].meals[s.j] = { ...m, r: s.x.r, c: s.x.c, cut: true }; changed++; remember();
      }
    };
    if (!fits()) {
      remember();
      for (const tier of tiers) { run(tier, true); if (!fits()) { run(tier, false); run(tier, true); } if (fits()) break; }
      if (!fits() && low) { days.forEach((d, i) => { d.meals = low.meals[i]; }); changed = low.changed; }
    }
    // 3. if a dish now comes up more than 3 times a week, trade the extra ones for other dishes while the money allows
    for (let guard = 0; changed && fits() && guard < 200; guard++) {
      let swap = null; const n = {};
      for (const d of days) for (const m of d.meals) n[m.r.id] = (n[m.r.id] || 0) + 1;
      if (Object.values(n).every(k => k <= weekUse)) break;
      days.forEach((day, d) => day.meals.forEach((m, j) => {
        if (n[m.r.id] <= weekUse) return;
        for (const x of pool) {
          if (!x.r.meals.includes(m.slot) || day.meals.some(y => y.r.id === x.r.id) || (n[x.r.id] || 0) >= weekUse) continue;
          const add = tl.change(m.r, x.r);
          if (tl.cost + add <= budget + 1e-6 && (!swap || add < swap.add)) swap = { d, j, x, add };
        }
      }));
      if (!swap) break;
      const m = days[swap.d].meals[swap.j]; tl.apply(m.r, swap.x.r); days[swap.d].meals[swap.j] = { ...m, r: swap.x.r, c: swap.x.c, cut: true };
    }
    for (const day of days) day.cost = day.meals.reduce((s, m) => s + m.c, 0);
    return { cost: listTotal(shoppingList(days, eq, p, o.extra)), changed };
  }

  /* "Best food for my money" spends the budget: while there's room, the meal that can be upgraded the most
     (to a pricier dish of the same meal that still fits) is upgraded, and empty snack places are filled.
     Variety stays: a dish appears at most once every 3 days in a plan, and never on two days running.
     Only "Save as much as possible" keeps money back. The shop total (rounded list) is what's checked. */
  function useBudget(days, budget, o, eq, p, recipes) {
    if (o.goal === "save") return 0;
    const tl = tally(days, eq, p, o.extra); let n = 0;   // o.extra: ingredients you added from recipes count too
    const maxUse = Math.max(1, Math.ceil(days.length / 3));
    const count = new Map(); for (const d of days) for (const m of d.meals) count.set(m.r.id, (count.get(m.r.id) || 0) + 1);
    const uses = id => count.get(id) || 0;
    const pool = recipes.filter(r => auto(r) && allowed(r, o, p)).map(r => ({ r, c: costPerServing(r, p) * eq }));
    // world dishes (an option) stay a minority: spending the leftover budget never takes them past WORLD_MAX of the meals
    const worldFull = add => { let w = add, all = 0; for (const d of days) for (const m of d.meals) { all++; if (m.r.world) w++; } return w > WORLD_MAX * all; };
    for (let guard = 0; guard < 600; guard++) {
      const room = budget - tl.cost;
      if (room < Math.max(5, budget * 0.005)) break;   // within half a percent: done
      let best = null;
      days.forEach((day, d) => {
        // an empty snack place can take a snack
        if (day.meals.filter(m => m.slot === "snack").length < 2) {
          for (const { r, c } of pool) {
            if (!r.meals.includes("snack") || day.meals.some(m => m.r.id === r.id) || uses(r.id) >= maxUse || (r.world && worldFull(1))) continue;
            if ((!best || c > best.gain) && tl.change(null, r) <= room) best = { d, j: -1, r, c, gain: c };
          }
        }
        day.meals.forEach((m, j) => {
          for (const { r, c } of pool) {
            const gain = c - m.c;
            if (gain <= 0.5 || (best && gain <= best.gain) || r.id === m.r.id || !r.meals.includes(m.slot) || uses(r.id) >= maxUse || day.meals.some(x => x.r.id === r.id)) continue;
            if (r.world && !m.r.world && worldFull(1)) continue;
            if ([days[d - 1], days[d + 1]].some(x => x && x.meals.some(y => y.r.id === r.id))) continue;
            if (tl.change(m.r, r) <= room) best = { d, j, r, c, gain };   // what it really adds at the shop, whole packs included
          }
        });
      });
      if (!best) break;
      const day = days[best.d], before = best.j < 0 ? null : day.meals[best.j];
      if (best.j < 0) day.meals.push({ slot: "snack", r: best.r, c: best.c });
      else day.meals[best.j] = { ...before, r: best.r, c: best.c, cut: false };
      tl.apply(before && before.r, best.r); n++;
      count.set(best.r.id, uses(best.r.id) + 1); if (before) count.set(before.r.id, uses(before.r.id) - 1);
    }
    for (const day of days) day.cost = day.meals.reduce((s, m) => s + m.c, 0);
    return n;
  }

  /* The whole plan. o = {budget, per, adults, kids, days, diet, time, goal}. Returns days, the list,
     the total, the budget, whether the plan had to be made cheaper, and, when it still doesn't fit,
     the lowest budget that would. */
  // true when a dish comes up more than 3 times a week
  const repeats = days => { const n = {}, top = Math.max(1, Math.floor(days.length * 3 / 7)); let bad = false; for (const d of days) for (const m of d.meals) if ((n[m.r.id] = (n[m.r.id] || 0) + 1) > top) bad = true; return bad; };
  const SAVE_AIM = 0.9;          // "Save as much as possible" tries to keep at least a tenth of the budget
  function make(o, p, recipes, seed = 1) {
    const eq = equivalents(o.adults, o.kids), daily = dailyBudget(o), budget = daily * o.days;
    let res = pickDays(daily, o, eq, p, seed, recipes);
    let fit = fitBudget(res.days, budget, o, eq, p, recipes);
    if (o.goal === "save" && fit.cost > budget * SAVE_AIM) { const more = fitBudget(res.days, budget * SAVE_AIM, o, eq, p, recipes, [2, 1]); fit = { cost: more.cost, changed: fit.changed + more.changed }; }
    if (fit.cost > budget + 1e-6) {   // still over: start again from the cheapest plan there is
      const low = cheapest(o, p, recipes, o.extra);
      if (low.cost < fit.cost) { res = { days: low.days, missing: res.missing }; fit = { cost: low.cost, changed: 1 }; for (const day of res.days) for (const m of day.meals) m.cut = true; }
    }
    // the same dish most days, or "Save" kept too little back? Try a few other cheap plans and take the best one that fits
    const aim = o.goal === "save" ? budget * SAVE_AIM : budget, dull = repeats(res.days);
    if (fit.cost <= budget + 1e-6 && (dull || fit.cost > aim + 1e-6)) {
      let best = null;
      for (let k = 0; k < (o.days > 14 ? 3 : o.days > 7 ? 8 : 40); k++) {
        const alt = pickDays(1e9, { ...o, goal: "save" }, eq, p, seed + 101 * (k + 1), recipes);
        const f = fitBudget(alt.days, aim, o, eq, p, recipes, [2, 1]);
        if (f.cost > budget + 1e-6 || repeats(alt.days) || (best && f.cost >= best.cost)) continue;
        best = { days: alt.days, cost: f.cost }; if (f.cost <= aim + 1e-6 || k > 9) break;
      }
      if (best && (dull || best.cost < fit.cost)) { res = { days: best.days, missing: res.missing }; fit = { cost: best.cost, changed: 1 }; }
    }
    const upgraded = useBudget(res.days, budget, o, eq, p, recipes);   // after a fit too: it never goes over
    return { ...res, eq, daily, budget, adjusted: fit.changed > 0, upgraded };
  }
  // the cheapest plan these choices allow
  function cheapest(o, p, recipes, extra) {
    const cheap = { ...o, goal: "save", extra }, eq = equivalents(o.adults, o.kids);
    const res = pickDays(1e9, cheap, eq, p, 7, recipes);
    for (const day of res.days) day.meals = day.meals.filter(m => m.slot !== "snack");
    const { cost } = fitBudget(res.days, 0, cheap, eq, p, recipes);
    return { days: res.days, cost };
  }
  // ...as a daily amount: what to tell someone whose budget is too small
  const minimumDaily = (o, p, recipes) => cheapest(o, p, recipes).cost / o.days;

  return { auto, useBudget, KID, RESERVE, SLOTS, equivalents, dailyBudget, allowed, loves, dietOk, shoppingList, lineOf, leftInPacks, listTotal, pickDays, fitBudget, make, minimumDaily };
})();
if (typeof module !== "undefined") module.exports = PlanCore;
