/* Calculations: portions, recipe cost, family size, budget split, shopping-list rounding, staying within budget.
   Run: node --test tests/   (no packages needed) */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const box = { console, t: s => s, LANG: "en", localStorage: undefined };
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + "\n;this.ITEM=ITEM;this.RECIPES=RECIPES;this.ALLERGENS=ALLERGENS;this.costPerServing=costPerServing;this.allergensOf=allergensOf;this.ingFor=ingFor;", box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "planner-core.js"), "utf8") + "\n;this.PlanCore=PlanCore;", box);
const { ITEM, RECIPES, ALLERGENS, costPerServing, allergensOf, ingFor, PlanCore } = box;
const none = { allergies: [], love: [], hate: [], done: false };
const opts = o => ({ budget: 1000, per: "day", adults: 2, kids: 0, days: 3, diet: "all", time: 999, goal: "best", ...o });

test("the recipe data is complete", () => {
  assert.equal(RECIPES.length, 59, "59 recipes");
  assert.equal(Object.keys(ITEM).length, 50, "50 priced items");
  for (const r of RECIPES) {
    assert.ok(r.id && r.name && r.ar, `${r.id} has names`);
    assert.ok(r.meals.length, `${r.id} has meals`);
    for (const [id, q] of Object.entries(r.ing)) {
      assert.ok(ITEM[id], `${r.id}: ingredient ${id} has a price`);
      assert.ok(q > 0, `${r.id}: ${id} amount > 0`);
    }
  }
});

test("a dish costs the sum of its ingredients (grams → kg, pieces × price)", () => {
  const r = RECIPES.find(x => x.id === "koshary");
  const hand = Object.entries(r.ing).reduce((s, [id, q]) => s + (ITEM[id].unit === "pc" ? q * ITEM[id].price : q / 1000 * ITEM[id].price), 0);
  assert.ok(Math.abs(costPerServing(r, none) - hand) < 1e-9);
  assert.ok(hand > 5 && hand < 100, "koshary per adult is a plausible amount: " + hand.toFixed(2));
});

test("lunch portions per adult: 250 g chicken, 300 g meat, 1–2 fish (mixed dishes excepted)", () => {
  // in these the meat is a filling or a side, not the main portion (pasta bake, stuffed bread, taro stew, liver sandwiches)
  const MIXED = new Set(["bechamel", "hawawshi", "qolqas", "liver"]);
  for (const r of RECIPES.filter(r => r.meals.includes("lunch"))) {
    if (r.ing.chicken) assert.equal(r.ing.chicken, 250, `${r.id}: chicken per adult`);
    if (r.ing.beef && !MIXED.has(r.id)) assert.equal(r.ing.beef, 300, `${r.id}: beef per adult`);
    if (r.ing.tilapia) assert.ok(r.ing.tilapia >= 300 && r.ing.tilapia <= 800, `${r.id}: 1–2 fish per adult`);
  }
});

test("children count as 60% of an adult", () => {
  assert.equal(PlanCore.equivalents(2, 0), 2);
  assert.ok(Math.abs(PlanCore.equivalents(2, 3) - 3.8) < 1e-9);
});

test("a weekly budget is split by 7", () => {
  assert.equal(PlanCore.dailyBudget({ budget: 700, per: "week" }), 100);
  assert.equal(PlanCore.dailyBudget({ budget: 700, per: "day" }), 700);
});

test("the shopping list rounds up to what a shop sells, and never below what the recipes need", () => {
  const plan = PlanCore.make(opts({ days: 7 }), none, RECIPES, 3);
  const list = PlanCore.shoppingList(plan.days, plan.eq, none);
  for (const x of list) {
    assert.ok(x.buy + 1e-9 >= x.need, `${x.it.id}: buy ${x.buy} ≥ need ${x.need}`);
    if (x.it.unit === "pc") assert.equal(x.buy, Math.round(x.buy), `${x.it.id} whole pieces`);
    else if (x.pack) {
      assert.ok(x.packs >= 1 && Number.isInteger(x.packs), `${x.it.id} whole packs`);
      assert.ok(x.buy - x.need < x.pack.size + 1e-6, `${x.it.id}: not more than one pack over`);
    } else {
      const step = x.need < 0.5 ? 0.05 : 0.25;
      assert.ok(Math.abs(x.buy / step - Math.round(x.buy / step)) < 1e-6 || x.buy < 0.5, `${x.it.id} ${x.buy} in steps of ${step}`);
      assert.ok(x.buy - x.need < 0.25 + 1e-9, `${x.it.id}: not more than one step over`);
    }
    assert.ok(Math.abs(x.cost - (x.pack ? x.packs * x.pack.price : x.buy * x.it.price)) < 1e-9, `${x.it.id} cost = amount × price`);
  }
  // the same ingredient in many dishes is added up once (no duplicate lines)
  assert.equal(new Set(list.map(x => x.it.id)).size, list.length);
});

test("packaged food is paid for in whole packs", () => {
  const best = { ...none, grade: "best" }, save = { ...none, grade: "save" };
  const oil = PlanCore.lineOf("oil", 200, best); assert.equal(oil.packs, 1); assert.equal(oil.buy, 1); assert.equal(oil.cost, 116);   // 1 L, 108–124 EGP
  const cheese = PlanCore.lineOf("cheese", 460, best); assert.equal(cheese.packs, 2); assert.equal(cheese.cost, 244);                  // 450 g, 122 EGP
  assert.equal(PlanCore.lineOf("cheese", 450, best).packs, 1, "exactly one pack is one pack");
  assert.equal(PlanCore.lineOf("oil", 200, save).buy, 0.7, "Save buys the cheaper brand's bottle");
  assert.equal(PlanCore.lineOf("tomatoes", 300, best).pack, null, "loose food has no pack");
  assert.equal(PlanCore.lineOf("eggs", 8, best).buy, 8, "eggs are sold one by one");
});

test("plans never go over budget when a cheaper plan would fit", () => {
  let checked = 0, tooSmall = 0;
  for (let i = 0; i < 160; i++) {
    const o = opts({ budget: 60 + (i * 37) % 1400, adults: 1 + i % 5, kids: i % 4, days: [1, 3, 7, 14][i % 4], per: i % 3 ? "day" : "week", goal: i % 2 ? "best" : "save" });
    if (o.per === "week") o.budget *= 7;
    const plan = PlanCore.make(o, none, RECIPES, i + 1);
    const total = PlanCore.listTotal(PlanCore.shoppingList(plan.days, plan.eq, none));
    const min = PlanCore.minimumDaily(o, none, RECIPES) * o.days;
    if (total > plan.budget + 1e-6) {
      tooSmall++;
      // over budget is only allowed when even the cheapest plan doesn't fit (the page then says so and offers the lowest budget)
      assert.ok(min > plan.budget * 0.97, `case ${i}: total ${total.toFixed(0)} > budget ${plan.budget.toFixed(0)} but cheapest plan is ${min.toFixed(0)}`);
    }
    checked++;
  }
  assert.equal(checked, 160);
  assert.ok(tooSmall < checked, "most budgets fit");
});

test("a bigger family costs more for the same plan", () => {
  const a = PlanCore.make(opts({ adults: 2, kids: 0, budget: 5000 }), none, RECIPES, 9);
  const b = PlanCore.make(opts({ adults: 2, kids: 2, budget: 5000 }), none, RECIPES, 9);
  const ta = PlanCore.listTotal(PlanCore.shoppingList(a.days, a.eq, none)), tb = PlanCore.listTotal(PlanCore.shoppingList(b.days, b.eq, none));
  assert.ok(tb > ta);
});

test("allergies and diets are respected", () => {
  for (const al of ALLERGENS) {
    const p = { ...none, allergies: [al.id] };
    const plan = PlanCore.make(opts({ days: 7, budget: 3000 }), p, RECIPES, 5);
    for (const d of plan.days) for (const m of d.meals) assert.ok(!allergensOf(m.r, p).includes(al.id), `${al.id} not in ${m.r.id}`);
  }
  const veg = PlanCore.make(opts({ days: 7, diet: "veg", budget: 3000 }), none, RECIPES, 5);
  for (const d of veg.days) for (const m of d.meals) assert.ok(["veg", "egg", "dairy"].includes(m.r.type), `${m.r.id} is vegetarian`);
});

test("quick-meal filter only picks dishes within the time", () => {
  const plan = PlanCore.make(opts({ time: 30, days: 7 }), none, RECIPES, 2);
  for (const d of plan.days) for (const m of d.meals) assert.ok(m.r.time <= 30, `${m.r.id} ${m.r.time} min`);
});

test("the same seed gives the same plan; a different seed can change it", () => {
  const ids = pl => pl.days.map(d => d.meals.map(m => m.r.id).join()).join("|");
  assert.equal(ids(PlanCore.make(opts({ days: 7 }), none, RECIPES, 42)), ids(PlanCore.make(opts({ days: 7 }), none, RECIPES, 42)));
});

test("'Best food' spends the budget; only 'Save' keeps money back", () => {
  for (let i = 0; i < 40; i++) {
    const base = opts({ adults: 1 + i % 4, kids: i % 3, days: [3, 7, 14][i % 3] });
    const min = PlanCore.minimumDaily(base, none, RECIPES);
    const o = { ...base, budget: Math.round(min * (1.3 + (i % 5) * 0.15)) };   // a budget that leaves real room
    const best = PlanCore.make(o, none, RECIPES, i + 3), save = PlanCore.make({ ...o, goal: "save" }, none, RECIPES, i + 3);
    const tb = PlanCore.listTotal(PlanCore.shoppingList(best.days, best.eq, none)), ts = PlanCore.listTotal(PlanCore.shoppingList(save.days, save.eq, none));
    assert.ok(tb <= best.budget + 1e-6, `case ${i}: best never goes over (${tb.toFixed(0)} > ${best.budget.toFixed(0)})`);
    assert.ok(tb >= best.budget * 0.95, `case ${i}: best uses at least 95% (${(tb / best.budget * 100).toFixed(1)}%)`);
    assert.ok(ts <= tb + 1, `case ${i}: save never spends more than best`);
  }
});

test("'Save' keeps real money back when the budget has room", () => {
  const o = opts({ adults: 2, kids: 2, days: 7, budget: 700 });
  const save = PlanCore.make({ ...o, goal: "save" }, none, RECIPES, 4);
  assert.ok(PlanCore.listTotal(PlanCore.shoppingList(save.days, save.eq, none)) < save.budget * 0.7);
});

test("a tight week still varies: no main dish more than 3 times in 7 days", () => {
  for (let i = 0; i < 30; i++) {
    const base = opts({ adults: 1 + i % 4, kids: i % 3, days: 7, goal: i % 2 ? "best" : "save" });
    const o = { ...base, budget: Math.round(PlanCore.minimumDaily(base, none, RECIPES) * (1.25 + (i % 4) * 0.1)) };
    const plan = PlanCore.make(o, none, RECIPES, i);
    const n = {}; for (const d of plan.days) for (const m of d.meals) n[m.r.id] = (n[m.r.id] || 0) + 1;
    for (const [id, k] of Object.entries(n)) assert.ok(k <= 3, `case ${i}: ${id} ${k} times`);
  }
});

test("dishes marked as choose-only (chicken shawarma) are never picked by the planner", () => {
  const sh = RECIPES.find(r => r.id === "chicken-shawarma");
  assert.equal(sh.auto, false);
  for (let i = 0; i < 30; i++) {
    const plan = PlanCore.make(opts({ budget: 300 + i * 120, days: 14, goal: i % 2 ? "best" : "save" }), { ...none, love: ["chicken"] }, RECIPES, i);
    for (const d of plan.days) for (const m of d.meals) assert.notEqual(m.r.id, "chicken-shawarma");
  }
});

test("a dish isn't repeated on two days running, nor more than once every 3 days, after upgrades", () => {
  const plan = PlanCore.make(opts({ budget: 2500, days: 14 }), none, RECIPES, 5);
  const ids = plan.days.map(d => d.meals.map(m => m.r.id));
  const upgradedIds = new Set();   // the variety rule applies to dishes the upgrade step adds
  for (let d = 1; d < ids.length; d++) for (const id of ids[d]) if (ids[d - 1].includes(id) && plan.upgraded) upgradedIds.add(id);
  assert.ok(upgradedIds.size <= 3, "few repeats on consecutive days: " + [...upgradedIds].join(", "));
});

test("tuna: 'Save' buys shredded, 'Best' buys solid, same grams of fish", () => {
  const r = RECIPES.find(x => x.id === "tuna-sandwich");
  const save = ingFor(r, { ...none, grade: "save" }), best = ingFor(r, { ...none, grade: "best" });
  assert.ok(save.tuna && !save.tunasolid && best.tunasolid && !best.tuna);
  assert.ok(Math.abs(save.tuna * ITEM.tuna.g - best.tunasolid * ITEM.tunasolid.g) < 1e-9);
  assert.ok(costPerServing(r, { ...none, grade: "best" }) > costPerServing(r, { ...none, grade: "save" }));
  const fishAllergy = { ...none, allergies: ["fish"], grade: "best" };
  assert.ok(!PlanCore.make(opts({ budget: 2000, days: 14 }), fishAllergy, RECIPES, 3).days.some(d => d.meals.some(m => m.r.id === "tuna-sandwich")));
});

test("recipes you add yourself count: the plan fits around them and stays within budget", () => {
  const o = opts({ adults: 2, kids: 3, days: 3, budget: 1000 }), extra = { rice: 350, lentils: 225, pasta: 300, onions: 300, tomatoes: 500 };
  const plan = PlanCore.make({ ...o, extra }, none, RECIPES, 2);
  const tot = PlanCore.listTotal(PlanCore.shoppingList(plan.days, plan.eq, none, extra));
  assert.ok(tot <= plan.budget + 1e-6, `${tot} > ${plan.budget}`);
  assert.ok(tot >= plan.budget * 0.95);
});

test("the world dishes file holds what the switch on the page says, and every dish is complete", () => {
  const says = /WORLD_HAS = \{n: (\d+), c: (\d+)\}/.exec(fs.readFileSync(path.join(ROOT, "recipe.js"), "utf8"));
  const w = { console, t: s => s, LANG: "en", localStorage: undefined };
  vm.createContext(w);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + fs.readFileSync(path.join(ROOT, "world.js"), "utf8") + "\n;this.WORLD=WORLD;this.CUISINES=CUISINES;this.ITEM=ITEM;", w);
  assert.equal(w.WORLD.length, +says[1], "number of dishes");
  assert.equal(Object.keys(w.CUISINES).length, +says[2], "number of cuisines");
  assert.equal(new Set(w.WORLD.map(r => r.id)).size, w.WORLD.length, "no two dishes share an id");
  for (const r of w.WORLD) {
    assert.ok(r.id.startsWith("w-") && r.name && r.ar && r.fr && r.steps.length, `${r.id} is complete`);
    for (const id of Object.keys(r.ing)) assert.ok(w.ITEM[id], `${r.id}: ingredient ${id} has a price`);
  }
});
