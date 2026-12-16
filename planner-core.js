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
     Pieces round up to whole pieces; weights to 50 g under half a kilo and to 250 g above. */
  function shoppingList(days, eq, p, extra = {}) {
    const need = {};
    for (const day of days) for (const m of day.meals) for (const [id, q] of Object.entries(ingFor(m.r, p))) need[id] = (need[id] || 0) + q * eq;
    // ingredients added from the recipes page: the same item is merged into one line, never listed twice
    for (const [id, q] of Object.entries(extra || {})) if (ITEM[id] && q > 0) need[id] = (need[id] || 0) + q;
    return Object.entries(need).map(([id, q]) => {
      const it = ITEM[id];
      let buy;
      if (it.unit === "pc") buy = Math.ceil(q - 1e-9);
      else { const kg = q / 1000, step = kg < 0.5 ? 0.05 : 0.25; buy = +(Math.ceil(kg / step - 1e-9) * step).toFixed(2); }
      return { it, need: it.unit === "pc" ? q : q / 1000, buy, cost: buy * it.price };
    }).sort((a, b) => a.it.cat.localeCompare(b.it.cat) || b.cost - a.cost);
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
     1. drop snacks (most expensive first), 2. swap the meal that saves the most for a cheaper dish of the
     same meal, until the shopping list fits or nothing cheaper is left. What's paid at the shop (rounded-up
     list) is what is checked, not the per-portion estimate. */
  function fitBudget(days, budget, o, eq, p, recipes) {
    const total = () => listTotal(shoppingList(days, eq, p, o.extra));   // o.extra: ingredients you added from recipes count too
    let cost = total(), changed = 0;
    for (let guard = 0; cost > budget + 1e-6 && guard < 400; guard++) {
      // 1. snacks first
      let best = null;
      days.forEach((day, d) => day.meals.forEach((m, j) => { if (m.slot === "snack" && (!best || m.c > best.c)) best = { d, j, c: m.c }; }));
      if (best) { days[best.d].meals.splice(best.j, 1); cost = total(); changed++; continue; }
      // 2. the swap that saves the most per-portion money, keeping variety when it can
      //    (a dish at most once every 3 days, not on two days running); repeats only when nothing else fits
      const maxUse = Math.max(1, Math.ceil(days.length / 3));
      const uses = id => days.reduce((k, x) => k + x.meals.filter(m => m.r.id === id).length, 0);
      const find = varied => {
        let swap = null;
        days.forEach((day, d) => day.meals.forEach((m, j) => {
          const ok = recipes.filter(r => auto(r) && r.meals.includes(m.slot) && allowed(r, o, p) && r.id !== m.r.id && !day.meals.some(x => x.r.id === r.id)
            && (!varied || (uses(r.id) < maxUse && ![days[d - 1], days[d + 1]].some(x => x && x.meals.some(y => y.r.id === r.id)))))
            .map(r => ({ r, c: costPerServing(r, p) * eq })).filter(x => x.c < m.c - 0.01).sort((a, b) => a.c - b.c)[0];
          if (ok && (!swap || m.c - ok.c > swap.save)) swap = { d, j, x: ok, save: m.c - ok.c };
        }));
        return swap;
      };
      const swap = find(true) || find(false);
      if (!swap) break;
      days[swap.d].meals[swap.j] = { ...days[swap.d].meals[swap.j], r: swap.x.r, c: swap.x.c, cut: true };
      cost = total(); changed++;
    }
    for (const day of days) day.cost = day.meals.reduce((s, m) => s + m.c, 0);
    return { cost, changed };
  }

  /* "Best food for my money" spends the budget: while there's room, the meal that can be upgraded the most
     (to a pricier dish of the same meal that still fits) is upgraded, and empty snack places are filled.
     Variety stays: a dish appears at most once every 3 days in a plan, and never on two days running.
     Only "Save as much as possible" keeps money back. The shop total (rounded list) is what's checked. */
  function useBudget(days, budget, o, eq, p, recipes) {
    if (o.goal === "save") return 0;
    const total = () => listTotal(shoppingList(days, eq, p, o.extra));   // o.extra: ingredients you added from recipes count too
    let cost = total(), n = 0;
    const banned = new Set(), maxUse = Math.max(1, Math.ceil(days.length / 3));
    const count = new Map(); for (const d of days) for (const m of d.meals) count.set(m.r.id, (count.get(m.r.id) || 0) + 1);
    const uses = id => count.get(id) || 0;
    const pool = recipes.filter(r => auto(r) && allowed(r, o, p)).map(r => ({ r, c: costPerServing(r, p) * eq }));
    // world dishes (an option) stay a minority: spending the leftover budget never takes them past WORLD_MAX of the meals
    const worldFull = add => { let w = add, all = 0; for (const d of days) for (const m of d.meals) { all++; if (m.r.world) w++; } return w > WORLD_MAX * all; };
    for (let guard = 0; guard < 600; guard++) {
      const room = budget - cost;
      if (room < Math.max(5, budget * 0.005)) break;   // within half a percent: done
      let best = null;
      days.forEach((day, d) => {
        // an empty snack place can take a snack
        if (day.meals.filter(m => m.slot === "snack").length < 2) {
          for (const { r, c } of pool) {
            if (!r.meals.includes("snack") || day.meals.some(m => m.r.id === r.id) || uses(r.id) >= maxUse || (r.world && worldFull(1))) continue;
            const key = d + "+" + r.id;
            if (c <= room && !banned.has(key) && (!best || c > best.gain)) best = { d, j: -1, r, c, gain: c, key };
          }
        }
        day.meals.forEach((m, j) => {
          for (const { r, c } of pool) {
            const gain = c - m.c;
            if (gain <= 0.5 || gain > room || r.id === m.r.id || !r.meals.includes(m.slot) || uses(r.id) >= maxUse || day.meals.some(x => x.r.id === r.id)) continue;
            if (r.world && !m.r.world && worldFull(1)) continue;
            if ([days[d - 1], days[d + 1]].some(x => x && x.meals.some(y => y.r.id === r.id))) continue;
            const key = d + ":" + j + ":" + r.id;
            if (gain > 0.5 && gain <= room && !banned.has(key) && (!best || gain > best.gain)) best = { d, j, r, c, gain, key };
          }
        });
      });
      if (!best) break;
      const day = days[best.d], before = best.j < 0 ? null : day.meals[best.j];
      if (best.j < 0) day.meals.push({ slot: "snack", r: best.r, c: best.c });
      else day.meals[best.j] = { ...before, r: best.r, c: best.c, cut: false };
      const next = total();
      if (next > budget + 1e-6) { if (best.j < 0) day.meals.pop(); else day.meals[best.j] = before; banned.add(best.key); continue; }   // rounding pushed it over: undo
      cost = next; n++;
      count.set(best.r.id, uses(best.r.id) + 1); if (before) count.set(before.r.id, uses(before.r.id) - 1);
    }
    for (const day of days) day.cost = day.meals.reduce((s, m) => s + m.c, 0);
    return n;
  }

  /* The whole plan. o = {budget, per, adults, kids, days, diet, time, goal}. Returns days, the list,
     the total, the budget, whether the plan had to be made cheaper, and, when it still doesn't fit,
     the lowest budget that would. */
  function make(o, p, recipes, seed = 1) {
    const eq = equivalents(o.adults, o.kids), daily = dailyBudget(o), budget = daily * o.days;
    const res = pickDays(daily, o, eq, p, seed, recipes);
    const fit = fitBudget(res.days, budget, o, eq, p, recipes);
    const upgraded = useBudget(res.days, budget, o, eq, p, recipes);   // after a fit too: it never goes over
    return { ...res, eq, daily, budget, adjusted: fit.changed > 0, upgraded };
  }
  // the cheapest plan these choices allow, as a daily amount: what to tell someone whose budget is too small
  function minimumDaily(o, p, recipes) {
    const cheap = { ...o, days: Math.min(o.days, 7), goal: "save" };
    const eq = equivalents(o.adults, o.kids);
    const res = pickDays(1e9, cheap, eq, p, 7, recipes);
    for (const day of res.days) day.meals = day.meals.filter(m => m.slot !== "snack");
    fitBudget(res.days, 0, cheap, eq, p, recipes);
    return listTotal(shoppingList(res.days, eq, p)) / cheap.days;
  }

  return { auto, useBudget, KID, RESERVE, SLOTS, equivalents, dailyBudget, allowed, loves, dietOk, shoppingList, listTotal, pickDays, fitBudget, make, minimumDaily };
})();
if (typeof module !== "undefined") module.exports = PlanCore;
