/* Mezanety nutrition: calories and protein for every item, and the diet planner's maths.
   No page code here. Needs data.js (ITEM, RECIPES, ingFor, costPerServing, prefsAllow) and planner-core.js.

   NUTR: per 100 g as you buy it (kg items), per 100 ml (L items) or per piece (pc items).
   "As you buy it" matters: a whole chicken or a whole tilapia includes bones and skin that nobody eats,
   so their numbers are lower than the numbers for the meat alone.
   Values are rounded from standard food tables (USDA FoodData Central, and the Egyptian food
   composition tables for baladi bread, white cheese and molokhia). They are estimates, not lab results. */
const NUTR = {
  eggs:        {kcal: 78,  p: 6.3},   // one medium egg
  chicken:     {kcal: 146, p: 12.6},  // whole chicken with bone and skin
  beef:        {kcal: 190, p: 20},
  chickbreast: {kcal: 120, p: 22.5},
  tilapia:     {kcal: 43,  p: 9},     // whole fish, about 45% is fillet
  liver:       {kcal: 135, p: 20.4},
  sardines:    {kcal: 81,  p: 12},    // whole fish, about 60% eaten
  tuna:        {kcal: 250, p: 30},    // one 140 g can, drained
  tunasolid:   {kcal: 330, p: 42},    // one 185 g can, drained
  ful:         {kcal: 341, p: 26},    // dried
  lentils:     {kcal: 352, p: 24.6},  // dried
  chickpeas:   {kcal: 364, p: 19},    // dried
  rice:        {kcal: 360, p: 6.6},   // raw
  pasta:       {kcal: 371, p: 13},    // dry
  flour:       {kcal: 364, p: 10.3},
  semolina:    {kcal: 360, p: 12.7},
  bread:       {kcal: 210, p: 7.5},   // one baladi loaf
  milk:        {kcal: 61,  p: 3.2},   // full-fat, per 100 ml
  cheese:      {kcal: 250, p: 15},    // white cheese (domiati)
  yogurt:      {kcal: 65,  p: 3.7},   // one 105 g cup
  tomatoes:    {kcal: 18,  p: 0.9},
  potatoes:    {kcal: 77,  p: 2},
  onions:      {kcal: 40,  p: 1.1},
  garlic:      {kcal: 149, p: 6.4},
  zucchini:    {kcal: 17,  p: 1.2},
  cucumber:    {kcal: 15,  p: 0.7},
  peppers:     {kcal: 20,  p: 0.9},
  eggplant:    {kcal: 25,  p: 1},
  molokhia:    {kcal: 34,  p: 4.7},
  carrots:     {kcal: 41,  p: 0.9},
  peas:        {kcal: 81,  p: 5.4},
  okra:        {kcal: 33,  p: 1.9},
  greenbeans:  {kcal: 31,  p: 1.8},
  spinach:     {kcal: 23,  p: 2.9},
  cabbage:     {kcal: 25,  p: 1.3},
  cauliflower: {kcal: 25,  p: 1.9},
  taro:        {kcal: 112, p: 1.5},
  sweetpot:    {kcal: 86,  p: 1.6},
  lemons:      {kcal: 29,  p: 1.1},
  bananas:     {kcal: 58,  p: 0.7},   // with the peel
  oranges:     {kcal: 34,  p: 0.7},   // with the peel
  guava:       {kcal: 68,  p: 2.6},
  dates:       {kcal: 282, p: 2.5},
  oil:         {kcal: 820, p: 0},     // per 100 ml
  sugar:       {kcal: 387, p: 0},
  tea:         {kcal: 0,   p: 0},
  tahini:      {kcal: 595, p: 17},
  halawa:      {kcal: 469, p: 12},
  molasses:    {kcal: 290, p: 0},
  nuts:        {kcal: 607, p: 20},
};

const Diet = (() => {
  const ACT = { low: 1.2, light: 1.375, mid: 1.55, high: 1.725, max: 1.9 };
  const PROTEIN = { lose: 1.6, keep: 1.0, gain: 1.4, muscle: 1.8 };   // grams per kg of body weight a day
  const SLOTS = ["breakfast", "lunch", "dinner", "snack"];

  /* calories and protein in one adult serving of a recipe (the same serving the planner uses) */
  const NUT_MEMO = new Map();
  function nutOf(r, p) {
    const key = r.id + "|" + (p ? (p.grade || "") + (p.allergies || []).join(",") : "");
    if (NUT_MEMO.has(key)) return NUT_MEMO.get(key);
    let kcal = 0, prot = 0;
    for (const [id, q] of Object.entries(ingFor(r, p))) {
      const n = NUTR[id], it = ITEM[id]; if (!n || !it) continue;
      const f = it.unit === "pc" ? q : q / 100;
      kcal += n.kcal * f; prot += n.p * f;
    }
    const out = { kcal: Math.round(kcal), p: Math.round(prot * 10) / 10 };
    NUT_MEMO.set(key, out); return out;
  }

  /* BMI, with the World Health Organization's groups */
  function bmi(w, h) {
    const v = w / Math.pow(h / 100, 2);
    const cls = v < 18.5 ? "under" : v < 25 ? "healthy" : v < 30 ? "over" : "obese";
    return { v: Math.round(v * 10) / 10, cls, low: Math.round(18.5 * Math.pow(h / 100, 2)), high: Math.round(24.9 * Math.pow(h / 100, 2)) };
  }

  /* Daily targets from the Mifflin-St Jeor equation, the one dietitians use most for adults. */
  function targets(o) {
    const b = bmi(o.weight, o.height), notes = [];
    const bmr = 10 * o.weight + 6.25 * o.height - 5 * o.age + (o.sex === "m" ? 5 : -161);
    const tdee = bmr * (ACT[o.activity] || 1.2);
    let goal = o.goal;
    // losing weight when you're already underweight isn't safe: plan to keep your weight instead
    if (goal === "lose" && b.cls === "under") { goal = "keep"; notes.push("under"); }
    let kcal = goal === "lose" ? tdee - 500 : goal === "gain" ? tdee + 300 : goal === "muscle" ? tdee + 200 : tdee;
    const floor = o.sex === "m" ? 1500 : 1200;     // below this, it's hard to get enough food without a doctor
    if (kcal < floor) { kcal = floor; if (goal === "lose") notes.push("floor"); }
    kcal = Math.round(kcal / 10) * 10;
    // for a very heavy body, protein is worked out from a healthy weight (BMI 25), not the full weight
    const pw = b.v > 30 ? 25 * Math.pow(o.height / 100, 2) : o.weight;
    if (b.v > 30) notes.push("adjusted");
    const protein = Math.round(PROTEIN[goal] * pw);
    const water = Math.round(o.weight * 0.035 * 10) / 10;   // litres a day
    const perWeek = Math.round((kcal - tdee) * 7 / 7700 * 100) / 100;   // about 7,700 kcal per kg of body fat
    let weeks = null;
    if (o.target && o.target > 0 && Math.abs(o.target - o.weight) >= 0.5 && perWeek !== 0 && Math.sign(o.target - o.weight) === Math.sign(perWeek))
      weeks = Math.ceil(Math.abs(o.target - o.weight) / Math.abs(perWeek));
    const fat = Math.round(kcal * 0.28 / 9), carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    return { bmi: b, bmr: Math.round(bmr), tdee: Math.round(tdee), kcal, protein, fat, carbs, water, perWeek, weeks, goal, notes };
  }

  // small seeded random numbers, so "Shuffle" gives new meals but reloading keeps the same ones
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const dietOk = (r, diet) => diet === "veg" ? ["veg", "egg", "dairy"].includes(r.type) : diet === "nobeef" ? r.type !== "beef" : true;

  /* Meals for ONE person that hit the calorie and protein targets inside a daily budget.
     Every day tries each breakfast + lunch + dinner + snack, sizes the portions to the calorie target
     (between half and double a normal serving), and keeps the mix that is closest to the targets,
     cheapest enough, and not the same dishes as the last two days. */
  function plan(o, tg, p, recipes, seed) {
    const rand = rng(seed || 1), pools = {};
    // with world dishes on there are hundreds of choices: each day tries a fresh shortlist per meal (about a third from around the world)
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const full = {};
    for (const s of SLOTS) full[s] = recipes.filter(r => r.auto !== false && r.meals.includes(s) && dietOk(r, o.diet) && prefsAllow(r, p)).map(r => ({ r, n: nutOf(r, p), c: costPerServing(r, p) }));
    const shortlist = s => {
      const pool = full[s], cap = s === "snack" ? 10 : 22, world = pool.filter(x => x.r.world);
      if (!world.length || pool.length <= cap) return pool;
      const eg = shuffle(pool.filter(x => !x.r.world)), nw = Math.min(world.length, Math.round(cap * .3));
      return eg.slice(0, cap - nw).concat(shuffle(world).slice(0, nw));
    };
    for (const s of SLOTS) pools[s] = full[s];
    const missing = SLOTS.filter(s => !pools[s].length && s !== "snack");
    if (missing.length) return { days: [], missing };
    const T = tg.kcal, P = tg.protein, B = o.budget, used = [];
    const days = [];
    for (let d = 0; d < o.days; d++) {
      const recent = new Set(used.slice(-2).flat()), seen = new Map();
      for (const id of used.flat()) seen.set(id, (seen.get(id) || 0) + 1);
      pools.breakfast = shortlist("breakfast"); pools.lunch = shortlist("lunch"); pools.dinner = shortlist("dinner");
      const snacks = full.snack.length ? shortlist("snack") : [null];
      let best = null;
      for (const b of pools.breakfast) for (const l of pools.lunch) for (const dn of pools.dinner) {
        if (b.r.id === dn.r.id) continue;
        for (const sn of snacks) {
          const k = b.n.kcal + l.n.kcal + dn.n.kcal + (sn ? sn.n.kcal : 0);
          const pr = b.n.p + l.n.p + dn.n.p + (sn ? sn.n.p : 0);
          const c = b.c + l.c + dn.c + (sn ? sn.c : 0);
          // portions come in quarters (¾, 1, 1¼ …), so try the quarter just under and just over the exact size
          const picks4 = [b, l, dn, sn], exact = Math.min(2, Math.max(.5, T / k)), rep = picks4.filter(x => x && recent.has(x.r.id)).length + picks4.reduce((a, x) => a + (x ? (seen.get(x.r.id) || 0) * .6 : 0), 0) + picks4.filter(x => x && x.r.world).length * .22, jit = rand() * .12;
          for (const s of new Set([Math.floor(exact * 4) / 4, Math.ceil(exact * 4) / 4].map(x => Math.min(2, Math.max(.5, x))))) {
            const kErr = Math.abs(s * k - T) / T;
            const pShort = Math.max(0, P - s * pr) / P;
            const over = Math.max(0, s * c - B) / B;
            const score = kErr * 3 + pShort * (o.goal === "muscle" ? 4 : 2.5) + over * 6 + rep * .35 + Math.abs(s - 1) * .25 + jit;
            if (!best || score < best.score) best = { score, s, picks: [b, l, dn, sn] };
          }
        }
      }
      const s = best.s;
      const meals = best.picks.map((x, i) => x && { slot: SLOTS[i], r: x.r, portion: s, kcal: Math.round(x.n.kcal * s), p: Math.round(x.n.p * s), cost: x.c * s }).filter(Boolean);
      const tot = meals.reduce((a, m) => ({ kcal: a.kcal + m.kcal, p: a.p + m.p, cost: a.cost + m.cost }), { kcal: 0, p: 0, cost: 0 });
      days.push({ meals, ...tot });
      used.push(meals.map(m => m.r.id));
    }
    return { days, missing: [] };
  }

  /* what to buy for the diet plan: everything added up, then rounded to what a shop sells */
  function shopping(days, p) {
    const need = {};
    for (const day of days) for (const m of day.meals) for (const [id, q] of Object.entries(ingFor(m.r, p))) need[id] = (need[id] || 0) + q * m.portion;
    return PlanCore.shoppingList([], 1, p, need);
  }

  return { nutOf, bmi, targets, plan, shopping, ACT };
})();
if (typeof module !== "undefined") module.exports = { NUTR, Diet };
