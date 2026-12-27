/* Mezanety AI kitchen helper (a Family feature).
   - A chat button on every page opens the helper.
   - With the server running and an AI key set (ANTHROPIC_API_KEY), questions go to Claude through /api/helper.
   - Otherwise the built-in helper answers from Mezanety's own recipes and prices, right here in the browser. */
const Helper = (() => {
  /* ---------- understanding the question ---------- */
  const norm = s => String(s).toLowerCase()
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/œ/g, "oe")   // Arabic letters first, before accents are split off
    .normalize("NFD").replace(/[̀-ͯ]/g, "")              // é -> e
    .replace(/[ً-ٕـ]/g, "")                          // Arabic marks
    .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));               // Arabic digits

  // words people use for each item, in English, Egyptian Arabic and French
  const WORDS = {
    eggs: "eggs?|بيض|بيضه|بيضات|oeufs?", chicken: "chicken|فراخ|فرخه|دجاج|poulet", beef: "beef|meat|mince|minced|لحمه|لحم|مفروم|boeuf|viande|hache",
    tilapia: "fish|tilapia|سمك|بلطي|poisson", liver: "liver|كبده|foie", sardines: "sardines?|سردين", tuna: "tuna|تونه|thon",
    ful: "ful|foul|fava|فول|feves?", lentils: "lentils?|عدس|lentilles?", chickpeas: "chickpeas?|hummus|حمص|pois chiches?",
    rice: "rice|رز|ارز|riz", pasta: "pasta|macaroni|spaghetti|مكرونه|معكرونه|pates|macaronis?", flour: "flour|دقيق|farine",
    semolina: "semolina|سميد|semoule", bread: "bread|عيش|خبز|pain", milk: "milk|لبن|حليب|lait", cheese: "cheese|جبنه|جبن|fromage",
    yogurt: "yogh?urt|زبادي|yaourt", tomatoes: "tomato(es)?|طماطم|قوطه|tomates?", potatoes: "potato(es)?|بطاطس|pommes? de terre",
    onions: "onions?|بصل|oignons?", garlic: "garlic|ثوم|ail", zucchini: "zucchini|courgettes?|كوسه", cucumber: "cucumbers?|خيار|concombres?",
    peppers: "peppers?|فلفل|poivrons?", eggplant: "eggplants?|aubergines?|باذنجان|بتنجان", molokhia: "molokh[iy]a|molokheya|ملوخيه|corete",
    carrots: "carrots?|جزر|carottes?", peas: "peas|بسله|بازلاء|petits pois", okra: "okra|bamya|باميه|gombos?", greenbeans: "green beans|فاصوليا|haricots?",
    spinach: "spinach|سبانخ|epinards?", cabbage: "cabbage|كرنب|ملفوف|chou(?!-fleur| fleur)", cauliflower: "cauliflower|قرنبيط|chou-?fleur",
    taro: "taro|qolqas|قلقاس", sweetpot: "sweet potato(es)?|بطاطا|patates? douces?", lemons: "lemons?|ليمون|citrons?", bananas: "bananas?|موز|bananes?",
    oranges: "oranges?|برتقال", guava: "guavas?|جوافه|goyaves?", dates: "dates|بلح|تمر|dattes?", oil: "oil|زيت|huile", sugar: "sugar|سكر|sucre",
    tea: "tea|شاي", tahini: "tahini|طحينه", halawa: "halawa|halva|حلاوه", molasses: "molasses|عسل اسود|melasse", nuts: "nuts|مكسرات|noix|fruits secs",
  };
  // Arabic glues small words on the front: و (and), ب (with), ال (the), so "والفراخ" still means chicken
const RX = Object.fromEntries(Object.entries(WORDS).map(([id, w]) => [id, new RegExp(`(^|[^\\p{L}])(?:[وفبل]?(?:ال|لل)?)(${w})(?=$|[^\\p{L}])`, "u")]));
  const ALIASES = { koshary: "koshari|koshary|kochari|كشري", taameya: "falafel|taameya|ta'?meya|طعميه", fattah: "فته|fatta", "rice-pudding": "رز باللبن|roz bel laban|riz au lait|rice pudding",
    "om-ali": "ام علي|om ali", basbousa: "بسبوسه|basbousa", bechamel: "بشاميل|bechamel", hawawshi: "حواوشي|hawawshi", shakshuka: "شكشوكه|shakshuka|chakchouka",
    "lentil-soup": "شوربه عدس|lentil soup|soupe de lentilles", mahshi: "محشي|mahshi|stuffed (zucchini|peppers)", molokhia: "ملوخيه|molokh[iy]a|molokheya",
    "ful-medames": "ful medames|فول مدمس", "baba-ghanoush": "baba gh?anou?sh|بابا غنوج", bamya: "بامية باللحمه|okra stew", moussaka: "مسقعه|moussaka|mesa'?a'?a" };
  const BASICS = new Set(["oil", "onions", "garlic", "sugar", "tea", "lemons"]);   // most kitchens already have these

  function readQuestion(q) {
    const n = " " + norm(q) + " ";
    const items = Object.keys(RX).filter(id => RX[id].test(n) && !(id === "potatoes" && RX.sweetpot.test(n) && !/بطاطس|potatoes?(?! douce)/.test(n)));
    let budget = null, people = null, m;
    if ((m = n.match(/(\d+(?:[.,]\d+)?)\s*(egp|le|l\.e|pounds?|جنيه|ج\b|livres?|ج\.م)/))) budget = parseFloat(m[1].replace(",", "."));
    else if ((m = n.match(/(budget|ميزانيه|معايا|معي|بـ?|avec)\s*(\d{2,5})/))) budget = +m[2];
    if ((m = n.match(/(for|family of|pour|لـ?|ل|علي)\s*(\d{1,2})\s*(people|persons?|personnes?|افراد|نفر|اشخاص)?/))) people = +m[2];
    else if ((m = n.match(/(\d{1,2})\s*(people|persons?|personnes?|افراد|نفر|اشخاص)/))) people = +m[1];
    const meal = /breakfast|فطار|فطور|petit[- ]dejeuner/.test(n) ? "breakfast" : /lunch|غدا|dejeuner/.test(n) ? "lunch"
      : /dinner|supper|عشا|diner/.test(n) ? "dinner" : /snack|dessert|sweet|تصبيره|حلو|gouter|en-cas|dessert/.test(n) ? "snack" : "";
    const recipe = RECIPES.find(r => [r.name, r.ar, r.id.replace(/-/g, " ")].some(x => x && norm(x).length > 3 && n.includes(norm(x))) ||
      (ALIASES[r.id] && new RegExp(ALIASES[r.id]).test(n)));
    return {
      n, items, budget, people, meal, recipe,
      howto: /how (do|to|can)|recipe|steps|make|ازاي|طريقه|اعمل|وصفه|comment|recette|preparer|faire/.test(n),
      price: /price|cost|how much|سعر|بكام|كام|prix|combien|coute/.test(n),
      cheap: /cheap|cheapest|budget|save|ارخص|رخيص|اوفر|moins cher|pas cher|economique/.test(n),
      noMeat: /no meat|without meat|vegetarian|veggie|من غير لحم|بدون لحم|نباتي|sans viande|vegetarien/.test(n),
      swap: /instead of|replace|substitut|swap|بدل|مكان|عوض|a la place|remplacer/.test(n),
      hello: /^\s*(hi|hello|hey|salam|السلام|اهلا|ازيك|مرحبا|bonjour|salut)\b/.test(n),
    };
  }

  /* ---------- building answers from Mezanety's recipes and prices ---------- */
  const prefs = () => getPrefs();
  const perServing = (r, id, qq) => (ITEM[id].unit === "pc" ? qq : qq / 1000) * ITEM[id].price;
  const link = r => `<a href="recipes.html#${r.id}">${esc(r.name)}</a>`;
  const list = ids => ids.map(id => esc(ITEM[id].name.toLowerCase())).join(t(", "));
  const peopleDefault = () => { const p = store("plan"); return p ? Math.max(1, (+p.adults || 0) + (+p.kids || 0)) : 4; };

  function suggest(q) {
    const p = prefs(), people = q.people || peopleDefault();
    let pool = MZ.recipes().filter(r => prefsAllow(r, p) && (!q.meal || r.meals.includes(q.meal)) && (!q.noMeat || !["beef", "chicken", "fish"].includes(r.type)));
    const scored = pool.map(r => {
      const ing = ingFor(r, p), ids = Object.keys(ing), main = ids.filter(id => !BASICS.has(id));
      const have = main.filter(id => q.items.includes(id)), missing = main.filter(id => !q.items.includes(id));
      const buy = missing.reduce((s, id) => s + perServing(r, id, ing[id]) * people, 0)
        + ids.filter(id => BASICS.has(id) && !q.items.includes(id)).reduce((s, id) => s + perServing(r, id, ing[id]) * people, 0);
      return { r, have, missing, buy, total: costPerServing(r, p) * people, score: have.length * 10 - missing.length * 4 };
    }).filter(x => (!q.items.length || x.have.length) && (!q.budget || x.buy <= q.budget));
    scored.sort((a, b) => q.items.length ? (b.score - a.score) || (a.buy - b.buy) : a.total - b.total);
    const top = scored.slice(0, 3);
    if (!top.length) {
      return `<p>${esc(q.budget ? t("I couldn't find a dish for {b} with what you have. Try a bigger budget, fewer people, or tell me more ingredients.", { b: egp(q.budget) })
        : t("I couldn't find a dish that uses those. Try telling me what's in your kitchen, like “eggs, tomatoes and bread”."))}</p>`;
    }
    const head = q.items.length ? t("With {x}, you could cook:", { x: list(q.items) }) : q.cheap ? t("The cheapest dishes for {n} people:", { n: people }) : t("Here are some ideas for {n} people:", { n: people });
    return `<p>${head}</p>` + top.map(x => `<div class="aiDish">
        <div class="aiDishTop">${link(x.r)}<b class="num">${egp(q.items.length ? x.buy : x.total)}</b></div>
        <p class="small">${q.items.length
          ? (x.missing.length ? esc(t("You have {h}. Buy {m} for about {c}.", { h: list(x.have), m: list(x.missing), c: egp(x.buy) })) : esc(t("You have everything you need. Extra basics cost about {c}.", { c: egp(x.buy) })))
          : esc(t("About {c} per person · {m} min", { c: egp(x.total / people), m: x.r.time }))}</p></div>`).join("") +
      (q.budget ? `<p class="small muted">${esc(t("All of these fit your {b} budget for {n} people.", { b: egp(q.budget), n: people }))}</p>` : "");
  }

  function howTo(r, q) {
    const p = prefs(), people = q.people || peopleDefault(), ing = ingFor(r, p);
    return `<p><b>${link(r)}</b> · ${esc(t("{m} min · about {c} for {n} people", { m: r.time, c: egp(costPerServing(r, p) * people), n: people }))}</p>
      <p class="small"><b>${esc(t("You need:"))}</b> ${list(Object.keys(ing))}</p>
      <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
  }

  function prices(ids) {
    return `<ul class="aiList">${ids.map(id => { const it = ITEM[id];
      return `<li><b>${esc(it.name)}</b>: ${egp(it.price)} / ${esc(unitLabel(it))} <span class="muted small">· ${esc(SRC[it.src] || "")}${t(", ")}${esc(it.d || "")}</span></li>`; }).join("")}</ul>
      <p class="small muted">${esc(t("Prices from the Mezanety Prices API. Your shop may be a little different."))}</p>`;
  }

  const SWAPS = {
    beef: ["lentils", "chickpeas", "eggs"], chicken: ["eggs", "lentils", "tuna"], tilapia: ["sardines", "tuna", "eggs"], eggs: ["ful", "cheese", "tuna"],
    rice: ["pasta", "bread", "potatoes"], milk: ["yogurt"], cheese: ["yogurt", "eggs"], potatoes: ["sweetpot", "rice"], bread: ["rice", "potatoes"],
  };
  function swap(q) {
    const id = q.items.find(i => SWAPS[i]);
    if (!id) return null;
    return `<p>${esc(t("Instead of {x}, these cost less and still fill you up:", { x: ITEM[id].name.toLowerCase() }))}</p>
      <ul class="aiList">${SWAPS[id].map(s => `<li><b>${esc(ITEM[s].name)}</b>: ${egp(ITEM[s].price)} / ${esc(unitLabel(ITEM[s]))}</li>`).join("")}</ul>`;
  }

  function builtin(text) {
    const q = readQuestion(text);
    if (q.recipe && (q.howto || !q.items.length || q.items.every(i => q.recipe.ing[i]))) return howTo(q.recipe, q);
    if (q.swap) { const s = swap(q); if (s) return s; }
    if (q.price && q.items.length && !q.budget && !q.howto) return prices(q.items);
    if (q.items.length || q.budget || q.meal || q.cheap || q.noMeat) return suggest(q);
    if (q.hello) return `<p>${esc(t("Hi! Tell me what's in your kitchen and your budget, and I'll suggest Egyptian dishes."))}</p>`;
    return `<p>${esc(t("I can suggest dishes from what you have, explain a recipe, give today's prices, or find cheaper swaps. Try one of these:"))}</p>`;
  }

  /* ---------- the real AI, through the server ---------- */
  const md = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\[([^\]]+)\]\(((?:recipes|prices|planner)\.html(?:#[\w-]+)?)\)/g, '<a href="$2">$1</a>')
    .replace(/^\s*[-•]\s+(.*)$/gm, "<li>$1</li>").replace(/(<li>.*<\/li>\n?)+/g, m => `<ul class="aiList">${m}</ul>`)
    .replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br>");

  async function answer(text, history) {
    if (MZ.online() && MZ.state.ai) {
      try {
        const r = await MZ.raw2("api/helper", { message: text, history, lang: LANG });
        if (r && r.reply) return { html: `<p>${md(r.reply)}</p>`, source: "ai" };
      } catch (e) { /* fall back to the built-in helper */ }
    }
    await new Promise(r => setTimeout(r, 450 + Math.random() * 400));   // a short "thinking" pause
    return { html: builtin(text), source: "builtin" };
  }

  /* ---------- the chat window ---------- */
  const EXAMPLES = ["What can I cook with 3 eggs, rice and 100 EGP?", "Cheapest dinner for 5 people", "How do I make koshary?", "What's the price of chicken?", "What can I use instead of beef?"];
  let fab, panel, log, input, busy = false;
  const KEY = "mezanety-helper";
  const saved = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const keep = msgs => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch (e) {} };
  const isFamily = () => MZ.isFamily();
  // Plus gets 10 questions a day, Family has no limit, Free has the sample only
  const PLUS_DAILY = 10;
  const isPlus = () => !isFamily() && MZ.plan() === "plus";
  const canAsk = () => isFamily() || isPlus();
  const dayKey = () => "mezanety-ai-" + ((MZ.state.user && MZ.state.user.email) || "") + "-" + new Date().toDateString();
  const usedToday = () => { try { return +localStorage.getItem(dayKey()) || 0; } catch (e) { return 0; } };
  const useOne = () => { try { localStorage.setItem(dayKey(), usedToday() + 1); } catch (e) {} };
  const leftToday = () => Math.max(0, PLUS_DAILY - usedToday());
  const AI_LOOK = "classic";   // "classic" = the green button; "glow" = the colourful "Ask AI" one, saved in ai-glow.css
  const GLOW = AI_LOOK === "glow", ring = c => GLOW ? `<i class="aiRing${c}" aria-hidden="true"><i></i></i>` : "";
  if (GLOW) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "ai-glow.css?v=1"; document.head.appendChild(l); }
  const sparkle = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/></svg>`;

  function build() {
    fab = document.createElement("button");
    fab.type = "button"; fab.className = GLOW ? "aiFab glow" : "aiFab"; fab.setAttribute("aria-haspopup", "dialog"); fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-label", t(GLOW ? "Ask AI" : "AI helper"));
    fab.innerHTML = `${ring("")}${sparkle}<span aria-hidden="true">${esc(t(GLOW ? "Ask AI" : "AI helper"))}</span>`;
    fab.addEventListener("click", () => panel.hidden ? open() : close());
    document.body.appendChild(fab);

    panel = document.createElement("section");
    panel.className = "aiPanel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "aiTitle");
    document.body.appendChild(panel);
    panel.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    paint(); MZ.onUser(paint);
    // phones: the button is always there. At the top of a page it says "Ask AI"; once you scroll, or when it would sit on a button,
    // a field or a price, it folds into a small round one (on laptops tidy.css does the same)
    const wide = fab.offsetWidth; let rest = 0, ticking = false;
    const covers = () => { const r = fab.getBoundingClientRect(), rtl = document.documentElement.dir === "rtl", x0 = rtl ? r.left : r.right - wide, y = r.top;
      return [.08, .5, .92].some(k => [8, r.height - 8].some(d => document.elementsFromPoint(x0 + wide * k, y + d).some(el => !el.closest(".aiFab,.tabbar,.mzA") && el.closest("main") && (el.matches("input,select,textarea,.num") || el.closest("button,label,a.btn"))))); };
    const settle = () => fab.classList.toggle("mini", innerWidth <= 760 && (scrollY > 60 || covers()));
    const later = ms => { clearTimeout(rest); rest = setTimeout(settle, ms); };
    addEventListener("scroll", () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { settle(); ticking = false; }); }, {passive: true});
    addEventListener("resize", () => later(150)); later(400);
    if (window.ResizeObserver && document.querySelector("main")) new ResizeObserver(() => later(200)).observe(document.querySelector("main"));   // the page grows while it loads
    // a dish in an answer opens right here, on the pages that have the recipe window
    panel.addEventListener("click", e => { const a = e.target.closest('a[href^="recipes.html#"]'), id = a && a.getAttribute("href").split("#")[1];
      if (!a || typeof RecipeView === "undefined" || !recipeById(id)) return; e.preventDefault(); e.stopPropagation(); close(); RecipeView.open(id, {n: peopleDefault(), hash: false}); });
  }

  function paint() {
    const fam = canAsk(), plus = isPlus();
    panel.innerHTML = `${ring(" aiEdge")}<header class="aiHead"><span class="aiIcon">${ring("")}${sparkle}</span>
        <div><h2 id="aiTitle">${esc(t(GLOW ? "Ask AI" : "AI kitchen helper"))}</h2><span class="aiMode">${esc(fam ? (MZ.state.ai ? t("Powered by AI · knows Mezanety's recipes and prices") : t("Built-in helper · uses Mezanety's recipes and prices")) : t("Part of the Family plan"))}</span></div>
        <button type="button" class="sv-x" data-x aria-label="${esc(t("Close"))}">×</button></header>
      <div class="aiLog" role="log" aria-live="polite"></div>
      ${plus ? `<div class="aiQuota"><span>${esc(t("{n} of {m} questions left today", {n: leftToday(), m: PLUS_DAILY}))}</span><button type="button" class="linkish" data-fam>${esc(t("No limit with Family"))}</button></div>` : ""}
      ${fam ? `<div class="aiChips"></div>
      <form class="aiForm"><label class="sr" for="aiIn">${esc(t("Ask the kitchen helper"))}</label>
        <input id="aiIn" autocomplete="off" maxlength="400" placeholder="${esc(t("Ask about meals, recipes or prices…"))}">
        <button class="btn" type="submit" aria-label="${esc(t("Send"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>`
      : `<div class="aiLocked"><span class="plusbadge">Plus</span> <span class="plusbadge fam">${esc(t("Family"))}</span><p>${esc(t("Ask the AI kitchen helper what to cook with what you have, how to make a dish, or what things cost. Plus gets 10 questions a day, and Family has no limit."))}</p>
        <div class="resbtns" style="justify-content:center"><button class="btn" type="button" data-plusq>${esc(t("Try Plus free for 14 days"))}</button><button class="btn ghost" type="button" data-fam>${esc(t("Try Family free for 14 days"))}</button></div></div>`}`;
    log = panel.querySelector(".aiLog");
    panel.querySelector("[data-x]").addEventListener("click", close);
    if (!fam) {
      // a sample conversation, so people can see what they would get
      add("user", esc(t("What can I cook with 3 eggs, rice and 100 EGP?")), false);
      add("bot", builtin("What can I cook with 3 eggs, rice and 100 EGP?"), false);
      log.classList.add("sample");
      panel.querySelector("[data-fam]").addEventListener("click", () => { close(); Account.trial("family"); });
      panel.querySelector("[data-plusq]").addEventListener("click", () => { close(); Account.trial("plus"); });
      return;
    }
    const msgs = saved();
    if (!msgs.length) add("bot", `<p>${esc(t("Hi! I'm your kitchen helper. Tell me what's in your kitchen and your budget, and I'll suggest Egyptian dishes, explain recipes and check prices."))}</p>`, false);
    msgs.forEach(m => add(m.role, m.html, false));
    const chips = panel.querySelector(".aiChips");
    chips.innerHTML = EXAMPLES.map(e => `<button type="button">${esc(t(e))}</button>`).join("");
    chips.addEventListener("click", e => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
    input = panel.querySelector("#aiIn");
    panel.querySelector(".aiQuota [data-fam]")?.addEventListener("click", () => { close(); Account.trial("family"); });
    panel.querySelector(".aiForm").addEventListener("submit", e => { e.preventDefault(); const v = input.value.trim(); if (v) { input.value = ""; ask(v); } });
  }

  function add(role, html, save = true) {
    const el = document.createElement("div");
    el.className = "aiMsg " + role; el.innerHTML = html;
    log.appendChild(el); log.scrollTop = log.scrollHeight;
    if (save) { const m = saved(); m.push({ role, html }); keep(m); }
    return el;
  }

  async function ask(text) {
    if (busy) return;
    if (isPlus() && leftToday() <= 0) {
      add("bot", `<p>${esc(t("You've used today's {m} questions. They come back tomorrow, or Family gives you as many as you like.", {m: PLUS_DAILY}))}</p><p><button type="button" class="btn small" data-famq>${esc(t("Try Family free for 14 days"))}</button></p>`, false);
      log.querySelector("[data-famq]:last-of-type")?.addEventListener("click", () => { close(); Account.trial("family"); });
      return;
    }
    busy = true;
    if (isPlus()) { useOne(); const q = panel.querySelector(".aiQuota span"); if (q) q.textContent = t("{n} of {m} questions left today", {n: leftToday(), m: PLUS_DAILY}); }
    add("user", esc(text));
    const history = saved().slice(-9, -1).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() }));
    const typing = add("bot typing", "<span></span><span></span><span></span>", false);
    const r = await answer(text, history);
    typing.remove(); add("bot", r.html);
    busy = false; input && input.focus();
  }

  function open() {
    panel.hidden = false; fab.setAttribute("aria-expanded", "true"); fab.classList.add("on");
    // on a phone the keyboard waits until you tap the box, so the examples can be seen first
    const touch = matchMedia("(pointer:coarse)").matches; (!touch && panel.querySelector("#aiIn") || panel.querySelector("[data-fam]") || panel.querySelector("[data-x]")).focus({preventScroll: true});
  }
  function close() {
    // closing is quicker and quieter than opening
    const done = () => { panel.classList.remove("closing"); panel.hidden = true; fab.setAttribute("aria-expanded", "false"); fab.classList.remove("on"); fab.focus(); };
    if (typeof Motion !== "undefined" && Motion.calm) return done();
    panel.classList.add("closing"); setTimeout(done, 170);
  }

  MZ.ready(build);
  return { open, ask, builtin, readQuestion };
})();
