/* Mezanety v5: the app layer, shared by every page.
   - phones: a bottom tab bar (Home, Plan, +, List, Recipes); the page menu and the language menu open as bottom sheets
   - a light / dark switch in the top bar (remembered in the browser; applied early in splash.js so nothing flashes)
   - words for the new parts in Arabic and French */

Object.assign(AR, {
  "Plan": "الخطة", "List": "القايمة", "New plan": "خطة جديدة", "More": "المزيد", "Quick links": "روابط سريعة",
  "Dark mode": "الوضع الليلي", "Light mode": "الوضع النهاري", "Switch to dark mode": "حوّل للوضع الليلي", "Switch to light mode": "حوّل للوضع النهاري",
  "Good morning": "صباح الخير", "Good afternoon": "مساء الخير", "Good evening": "مساء الخير",
  "Your plan, {n}": "خطتك يا {n}", "Your plan": "خطتك",
  "Left over": "الباقي", "of {b} · {d} days": "من {b} · {d} أيام", "of {b} · 1 day": "من {b} · يوم واحد",
  "Your plan uses {p}% of your budget": "خطتك بتستخدم {p}% من ميزانيتك", "Your plan is {x} over budget": "خطتك زيادة {x} عن الميزانية",
  "Tonight": "عشا النهارده", "Today": "النهارده", "Today's meals": "أكل النهارده",
  "{n} down this month": "{n} نزل الشهر ده", "{n} up this month": "{n} غلي الشهر ده",
  "Shopping list": "قايمة المشتريات", "{d} of {n} bought": "اشتريت {d} من {n}", "{n} items": "{n} حاجة",
  "Open my plan": "افتح خطتي", "Make a new plan": "اعمل خطة جديدة", "See prices": "شوف الأسعار",
  "Still to buy": "لسه هتشتري", "All bought. Enjoy!": "اشتريت كل حاجة. بالهنا!", "Clear ticks": "امسح العلامات",
  "Tick items as you shop. Your ticks stay on this phone.": "علّم على الحاجات وانت بتشتري. العلامات بتفضل على الموبايل ده.",
  "Bought": "اشتريتها", "Welcome back": "أهلاً بيك تاني", "Breakfast": "فطار", "Lunch": "غدا", "Dinner": "عشا", "Snack": "سناك",
  "Close": "اقفل", "Menu": "القايمة", "Print the receipt again": "اطبع الفاتورة تاني", "Fewer": "أقل", "More": "أكتر", "Mezanety in numbers": "ميزانيتي بالأرقام", "Egyptian dishes": "أكلة مصرية", "market prices": "سعر من السوق", "languages": "لغات", "days per plan": "يوم في الخطة", "Made for real kitchens": "معمول لمطابخ حقيقية", "Everything a family budget needs": "كل اللي ميزانية البيت محتاجاه", "Swap any meal": "بدّل أي وجبة", "Don't fancy it? Tap ⇄ and pick another dish at a similar price. The list and totals update.": "مش عاجباك؟ دوس ⇄ واختار أكلة تانية بسعر قريب. القايمة والإجمالي بيتحدّثوا.", "Koshary": "كشري", "Molokhia": "ملوخية", "Tick off your list": "علّم على قايمتك", "One shopping list for the week. Tick items at the market and see what's left to spend.": "قايمة مشتريات واحدة للأسبوع. علّم على الحاجات في السوق وشوف فاضل تصرف قد إيه.", "Ask the kitchen helper": "اسأل المساعد الذكي", "\"What can I cook with eggs, rice and 100 EGP?\" Get real Egyptian answers.": "\"أطبخ إيه ببيض ورز و100 جنيه؟\" وخد إجابات مصرية بجد.", "Prices you can check": "أسعار تقدر تتأكد منها", "Every price says where it comes from: the government portal, the market or the shops.": "كل سعر مكتوب جاي منين: بوابة الحكومة، أو السوق، أو المحلات.", "The whole site in three languages, on your phone, in light or dark.": "الموقع كله بتلات لغات، على موبايلك، فاتح أو غامق.", "Prices last checked {d}": "آخر مراجعة للأسعار {d}", "for your family:": "لعيلتك:", "Your family: {a} adults, {k} kids": "عيلتك: {a} كبار و{k} أطفال", "Your family: {a} adults": "عيلتك: {a} كبار", "Meal prices are for your whole family.": "أسعار الوجبات لعيلتك كلها.", "Restaurant: {lo}–{hi} a sandwich": "في المطعم: {lo}–{hi} للساندوتش", "Restaurant: {lo}–{hi} a plate": "في المطعم: {lo}–{hi} للطبق", "At home: about {x} a sandwich": "في البيت: حوالي {x} للساندوتش", "At home: about {x} a plate": "في البيت: حوالي {x} للطبق", "save {p}%": "وفّر {p}%", "Gad restaurant menu on elmenus, 2026": "منيو مطعم جاد على elmenus، 2026", "Egypt street-food price guide (Travel with Hello), 2026": "دليل أسعار أكل الشارع في مصر (Travel with Hello)، 2026", "Owner mode on: every feature is unlocked in this browser": "وضع المالك شغّال: كل المزايا مفتوحة على المتصفح ده", "Owner mode off": "وضع المالك اتقفل", "Every meal plan, all 59 recipes, today's prices and the AI kitchen helper are free for everyone.": "كل خطط الأكل، والـ 59 وصفة، وأسعار النهارده، والمساعد الذكي في المطبخ ببلاش لكل الناس.", "of budget": "من الميزانية", "Swap": "بدّل", "Swap {meal}": "بدّل {meal}", "Swap this meal": "بدّل الوجبة دي", "Now": "دلوقتي", "Same price": "نفس السعر", "{x} more": "أغلى بـ {x}", "{x} less": "أرخص بـ {x}", "Swapped to {x}": "اتبدّلت لـ {x}", "Cooking your plan…": "بنطبخ خطتك…", "No other dishes fit here. Try changing your tastes or cooking time.": "مفيش أكلات تانية تنفع هنا. جرّب تغيّر الأذواق أو وقت الطبخ.", "Your meal plan": "خطة أكلك", "(about {n} fish)": "(حوالي {n} سمكة)", "A weekly budget is split by 7. An adult's lunch has about 250 g chicken, 300 g meat or 1–2 fish; children under 12 count as about 60% of an adult portion.": "ميزانية الأسبوع بتتقسم على 7. غدا الشخص الكبير فيه حوالي ربع كيلو فراخ، أو ٣٠٠ جرام لحمة، أو سمكة لسمكتين؛ والعيال تحت 12 سنة بيتحسبوا حوالي 60% من نصيب الكبير.", "Portions per adult: about 250 g chicken, 300 g meat or 1–2 fish at lunch. Children under 12 get about 60%.": "الكمية لكل شخص كبير في الغدا: حوالي ربع كيلو فراخ، أو ٣٠٠ جرام لحمة، أو سمكة لسمكتين. الأطفال تحت ١٢ سنة بياخدوا حوالي ٦٠٪."
});
Object.assign(FR, {
  "Plan": "Plan", "List": "Liste", "New plan": "Nouveau plan", "More": "Plus d'options", "Quick links": "Accès rapide",
  "Dark mode": "Mode sombre", "Light mode": "Mode clair", "Switch to dark mode": "Passer en mode sombre", "Switch to light mode": "Passer en mode clair",
  "Good morning": "Bonjour", "Good afternoon": "Bon après-midi", "Good evening": "Bonsoir",
  "Your plan, {n}": "Votre plan, {n}", "Your plan": "Votre plan",
  "Left over": "Reste", "of {b} · {d} days": "sur {b} · {d} jours", "of {b} · 1 day": "sur {b} · 1 jour",
  "Your plan uses {p}% of your budget": "Votre plan utilise {p} % de votre budget", "Your plan is {x} over budget": "Votre plan dépasse le budget de {x}",
  "Tonight": "Ce soir", "Today": "Aujourd'hui", "Today's meals": "Les repas du jour",
  "{n} down this month": "{n} en baisse ce mois-ci", "{n} up this month": "{n} en hausse ce mois-ci",
  "Shopping list": "Liste de courses", "{d} of {n} bought": "{d} sur {n} achetés", "{n} items": "{n} articles",
  "Open my plan": "Ouvrir mon plan", "Make a new plan": "Faire un nouveau plan", "See prices": "Voir les prix",
  "Still to buy": "Reste à acheter", "All bought. Enjoy!": "Tout est acheté. Bon appétit !", "Clear ticks": "Tout décocher",
  "Tick items as you shop. Your ticks stay on this phone.": "Cochez les articles en faisant vos courses. Vos coches restent sur ce téléphone.",
  "Bought": "Acheté", "Welcome back": "Bon retour", "Breakfast": "Petit-déjeuner", "Lunch": "Déjeuner", "Dinner": "Dîner", "Snack": "Goûter",
  "Close": "Fermer", "Menu": "Menu", "Print the receipt again": "Réimprimer le ticket", "Fewer": "Moins", "More": "Plus", "Mezanety in numbers": "Mezanety en chiffres", "Egyptian dishes": "plats égyptiens", "market prices": "prix du marché", "languages": "langues", "days per plan": "jours par plan", "Made for real kitchens": "Pensé pour de vraies cuisines", "Everything a family budget needs": "Tout ce qu'il faut pour le budget familial", "Swap any meal": "Changez n'importe quel repas", "Don't fancy it? Tap ⇄ and pick another dish at a similar price. The list and totals update.": "Pas envie ? Touchez ⇄ et choisissez un autre plat à prix proche. La liste et les totaux se mettent à jour.", "Koshary": "Koshary", "Molokhia": "Mloukhia", "Tick off your list": "Cochez votre liste", "One shopping list for the week. Tick items at the market and see what's left to spend.": "Une seule liste de courses pour la semaine. Cochez au marché et voyez ce qu'il reste à dépenser.", "Ask the kitchen helper": "Demandez à l'assistant", "\"What can I cook with eggs, rice and 100 EGP?\" Get real Egyptian answers.": "« Que cuisiner avec des œufs, du riz et 100 EGP ? » Des réponses vraiment égyptiennes.", "Prices you can check": "Des prix vérifiables", "Every price says where it comes from: the government portal, the market or the shops.": "Chaque prix indique sa source : le portail officiel, le marché ou les magasins.", "The whole site in three languages, on your phone, in light or dark.": "Tout le site en trois langues, sur votre téléphone, en clair ou en sombre.", "Prices last checked {d}": "Dernière vérification des prix : {d}", "for your family:": "pour votre famille :", "Your family: {a} adults, {k} kids": "Votre famille : {a} adultes, {k} enfants", "Your family: {a} adults": "Votre famille : {a} adultes", "Meal prices are for your whole family.": "Les prix des repas sont pour toute la famille.", "Restaurant: {lo}–{hi} a sandwich": "Au restaurant : {lo}–{hi} le sandwich", "Restaurant: {lo}–{hi} a plate": "Au restaurant : {lo}–{hi} l'assiette", "At home: about {x} a sandwich": "À la maison : environ {x} le sandwich", "At home: about {x} a plate": "À la maison : environ {x} l'assiette", "save {p}%": "économie de {p} %", "Gad restaurant menu on elmenus, 2026": "Menu du restaurant Gad sur elmenus, 2026", "Egypt street-food price guide (Travel with Hello), 2026": "Guide des prix de la street food égyptienne (Travel with Hello), 2026", "Owner mode on: every feature is unlocked in this browser": "Mode propriétaire activé : tout est débloqué dans ce navigateur", "Owner mode off": "Mode propriétaire désactivé", "Every meal plan, all 59 recipes, today's prices and the AI kitchen helper are free for everyone.": "Tous les plans de repas, les 59 recettes, les prix du jour et l'assistant de cuisine IA sont gratuits pour tous.", "of budget": "du budget", "Swap": "Changer", "Swap {meal}": "Changer {meal}", "Swap this meal": "Changer ce repas", "Now": "Actuellement", "Same price": "Même prix", "{x} more": "{x} de plus", "{x} less": "{x} de moins", "Swapped to {x}": "Remplacé par {x}", "Cooking your plan…": "On prépare votre plan…", "No other dishes fit here. Try changing your tastes or cooking time.": "Aucun autre plat ne convient ici. Modifiez vos goûts ou le temps de cuisson.", "Your meal plan": "Votre plan de repas", "(about {n} fish)": "(environ {n} poissons)", "A weekly budget is split by 7. An adult's lunch has about 250 g chicken, 300 g meat or 1–2 fish; children under 12 count as about 60% of an adult portion.": "Un budget hebdomadaire est divisé par 7. Le déjeuner d'un adulte compte environ 250 g de poulet, 300 g de viande ou 1 à 2 poissons ; les enfants de moins de 12 ans comptent pour environ 60 % d'une portion adulte.", "Portions per adult: about 250 g chicken, 300 g meat or 1–2 fish at lunch. Children under 12 get about 60%.": "Portions par adulte au déjeuner : environ 250 g de poulet, 300 g de viande ou 1 à 2 poissons. Les enfants de moins de 12 ans en reçoivent environ 60 %."
});

const App = (() => {
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const I = {
    home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5h-5V21H5a1 1 0 0 1-1-1z"/>',
    plan: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    list: '<path d="M5 7h1M5 12h1M5 17h1M10 7h9M10 12h9M10 17h9"/>',
    book: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5z"/><path d="M5 20.5A2.5 2.5 0 0 0 7.5 23H19v-5"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1 1-1.5 1-2.5M12 7.5c0-1 1-1.5 1-2.5M16 7.5c0-1 1-1.5 1-2.5"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    minus: '<path d="M6 12h12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'
  };
  const svg = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

  /* ---------- light / dark ---------- */
  const root = document.documentElement;
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  function themeButton(){
    const wrap = document.querySelector("nav.top .wrap"); if (!wrap || wrap.querySelector(".themeBtn")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "themeBtn";
    const paint = () => { const d = isDark(); b.innerHTML = svg(d ? "sun" : "moon", 20); b.setAttribute("aria-label", t(d ? "Switch to light mode" : "Switch to dark mode")); b.title = t(d ? "Light mode" : "Dark mode"); };
    paint();
    b.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      const swap = () => { root.dataset.theme = next; paint(); };
      if (window.MZTheme) MZTheme.set(next); else try { localStorage.setItem("mezanety-theme", next); } catch (e) {}
      // instant on every page: no page snapshot (slow on long pages) and no per-element colour fades
      root.classList.add("theme-swap"); swap();
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-swap")));
      b.classList.remove("spin"); void b.offsetWidth; b.classList.add("spin");
    });
    const dd = wrap.querySelector(".langDD"); wrap.insertBefore(b, dd || wrap.querySelector("#menuBtn"));
  }

  /* ---------- the tab bar on phones: frosted glass, with a glass bubble you can tap or slide ---------- */
  function tabBar(){
    if (document.querySelector(".tabbar")) return;
    const onFor = (k, h) => (k === "home" && page === "index") || (k === "plan" && page === "planner" && h !== "#list" && h !== "#new") ||
                            (k === "list" && page === "planner" && h === "#list") || (k === "recipes" && page === "recipes");
    const tabs = [["home", "index.html", "Home", "home"], ["plan", "planner.html", "Plan", "plan"], ["new", "planner.html#new", "New plan", "plus"],
                  ["list", "planner.html#list", "List", "list"], ["recipes", "recipes.html", "Recipes", "book"]];
    const nav = document.createElement("nav"); nav.className = "tabbar"; nav.setAttribute("aria-label", t("Quick links"));
    nav.innerHTML = `<span class="tb-bubble" aria-hidden="true"></span>` + tabs.map(([k, href, label, ic]) => k === "new"
      ? `<a class="tb-new" href="${href}" aria-label="${esc(t(label))}" data-k="${k}" draggable="false"><span>${svg(ic, 26)}</span></a>`
      : `<a href="${href}" data-k="${k}" draggable="false">${svg(ic)}<b>${esc(t(label))}</b></a>`).join("");
    document.body.appendChild(nav);
    const bub = nav.querySelector(".tb-bubble"), links = [...nav.querySelectorAll("a[data-k]")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = null;   // the tab the bubble sits on

    // the bubble's place: x is its centre inside the bar
    const centre = a => a.offsetLeft + a.offsetWidth / 2;
    const plusA = nav.querySelector(".tb-new");
    function place(x, sx = 1, sy = 1, instant){
      const w = bub.offsetWidth, min = w / 2 + 4, max = nav.clientWidth - w / 2 - 4;
      x = Math.max(min, Math.min(max, x));
      bub.style.transition = instant ? "none" : "";
      bub.style.transform = `translateX(${x - w / 2}px) scale(${sx},${sy})`;
      // over the round + button the bubble fades away, so the two never pile up
      const d = Math.abs(x - centre(plusA)); bub.style.opacity = d < plusA.offsetWidth * .55 ? "0" : "";
    }
    function mark(k){
      cur = k;
      links.forEach(a => { const y = a.dataset.k === k; a.classList.toggle("on", y); y ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
      const a = links.find(l => l.dataset.k === k && k !== "new");
      nav.classList.toggle("has-bubble", !!a);
      if (a) place(centre(a));
    }
    const first = links.find(a => onFor(a.dataset.k, location.hash));
    requestAnimationFrame(() => { if (first) { mark(first.dataset.k); place(centre(first), 1, 1, true); } });
    addEventListener("resize", () => { const a = links.find(l => l.dataset.k === cur); if (a) place(centre(a), 1, 1, true); });

    // go to a tab: the bubble springs there first, then the page changes
    function go(a){
      const k = a.dataset.k, href = a.getAttribute("href");
      if (k !== "new") mark(k); else nav.classList.add("pressing");
      const same = page === "planner" && href.startsWith("planner.html");
      if (same) {
        const hash = href.split("#")[1] || "";
        history.replaceState(null, "", hash ? "#" + hash : location.pathname + location.search);
        dispatchEvent(new HashChangeEvent("hashchange"));
        setTimeout(() => nav.classList.remove("pressing"), 250);
      } else if (k === cur && onFor(k, location.hash)) { scrollTo({top: 0, behavior: calm ? "auto" : "smooth"}); }
      else setTimeout(() => { window.MZGo ? MZGo.leave(href, a, {soft: true}) : (location.href = href); }, calm ? 0 : 90);
    }

    // slide your thumb along the bar: the bubble follows, stretching with speed, and lands on the tab you let go over
    let drag = null;
    nav.addEventListener("pointerdown", e => {
      if (e.button) return;
      drag = {x0: e.clientX, x: e.clientX, t: performance.now(), v: 0, moved: false, id: e.pointerId, over: null};
    });
    nav.addEventListener("pointermove", e => {
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now(), dx = e.clientX - drag.x, dt = Math.max(now - drag.t, 1);
      drag.v = drag.v * .6 + (dx / dt) * .4; drag.x = e.clientX; drag.t = now;
      if (!drag.moved && Math.abs(e.clientX - drag.x0) > 8) {
        drag.moved = true; nav.classList.add("dragging", "has-bubble");
        try { nav.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (!drag.moved) return;
      const box = nav.getBoundingClientRect(), x = e.clientX - box.left;
      const s = calm ? 0 : Math.min(Math.abs(drag.v) * .22, .35);
      place(x, 1.12 + s, 1.12 - s * .45, true);
      // a tiny tick on phones that support it, each time the bubble crosses onto a new tab
      const over = links.find(a => x >= a.offsetLeft && x <= a.offsetLeft + a.offsetWidth);
      if (over && over !== drag.over) { drag.over = over; links.forEach(a => a.classList.toggle("near", a === over)); if (navigator.vibrate) try { navigator.vibrate(6); } catch (err) {} }
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      nav.classList.remove("dragging"); links.forEach(a => a.classList.remove("near"));
      if (!d.moved) return;   // a plain tap: the click below handles it
      const target = d.over || links.find(a => a.dataset.k === cur) || links[0];
      nav.dataset.justDragged = "1"; setTimeout(() => delete nav.dataset.justDragged, 50);
      go(target);
    };
    nav.addEventListener("pointerup", end);
    nav.addEventListener("pointercancel", e => { if (drag && e.pointerId === drag.id) { drag = null; nav.classList.remove("dragging"); mark(cur); } });
    nav.addEventListener("click", e => {
      const a = e.target.closest("a[data-k]"); if (!a) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // open in a new tab as usual
      e.preventDefault();
      if (nav.dataset.justDragged) return;
      go(a);
    });
    addEventListener("hashchange", () => { if (page === "planner") { const a = links.find(l => onFor(l.dataset.k, location.hash)); if (a && a.dataset.k !== cur) mark(a.dataset.k); } });
    addEventListener("pageshow", e => { if (e.persisted && first) mark(first.dataset.k); });   // coming back with the Back button
  }

  /* ---------- the language menu becomes a bottom sheet on phones: add a dimmed backdrop ---------- */
  function langSheet(){
    const menu = document.querySelector(".langMenu"); if (!menu) return;
    const dim = document.createElement("div"); dim.className = "sheetDim"; dim.hidden = true; document.body.appendChild(dim);
    new MutationObserver(() => {
      const open = menu.classList.contains("show");
      if (open) { dim.hidden = false; requestAnimationFrame(() => dim.classList.add("show")); }
      else { dim.classList.remove("show"); setTimeout(() => { if (!menu.classList.contains("show")) dim.hidden = true; }, 200); }
    }).observe(menu, {attributes: true, attributeFilter: ["class"]});
    dim.addEventListener("click", () => document.dispatchEvent(new CustomEvent("mz-menu", {detail: "sheet"})));
  }

  /* open access: drop the "· Plus" from the plan-length choices */
  function openAccess(){
    if (typeof MZ === "undefined" || !MZ.open) return;
    document.querySelectorAll("#days option, select option").forEach(o => { if (/·/.test(o.textContent) && /^(7|14|30)$/.test(o.value)) o.textContent = o.textContent.replace(/\s*·.*$/, ""); });
  }
  /* ---------- nicer form controls: − / + steppers, segmented choices and quick budget amounts ----------
     The original inputs stay in the page (and keep working); these just drive them. */
  const fire = el => { el.dispatchEvent(new Event("input", {bubbles: true})); el.dispatchEvent(new Event("change", {bubbles: true})); };
  const segs = [];
  function enhanceForms(){
    for (const id of ["adults", "kids", "qp"]) {
      const inp = document.getElementById(id); if (!inp || inp.closest(".stepper")) continue;
      const w = document.createElement("div"); w.className = "stepper"; inp.parentNode.insertBefore(w, inp);
      const mk = (d, label) => { const b = document.createElement("button"); b.type = "button"; b.className = "stp"; b.setAttribute("aria-label", label); b.innerHTML = svg(d < 0 ? "minus" : "plus", 18);
        b.addEventListener("click", () => { const min = +(inp.min || 0), max = +(inp.max || 99); const v = Math.max(min, Math.min(max, (+inp.value || 0) + d)); if (v !== +inp.value) { inp.value = v; fire(inp); w.classList.remove("bump"); void w.offsetWidth; w.classList.add("bump"); } }); return b; };
      w.append(mk(-1, t("Fewer")), inp, mk(1, t("More")));
    }
    for (const id of ["per", "qper"]) {
      const sel = document.getElementById(id); if (!sel || sel.dataset.seg) continue;
      sel.dataset.seg = "1"; sel.classList.add("seg-src");
      const g = document.createElement("div"); g.className = "seg"; g.setAttribute("role", "radiogroup");
      const lab = document.querySelector(`label[for="${id}"]`); if (lab) g.setAttribute("aria-label", lab.textContent);
      g.innerHTML = [...sel.options].map(o => `<button type="button" role="radio" data-v="${o.value}">${esc(o.textContent)}</button>`).join("") + `<i class="seg-pill" aria-hidden="true"></i>`;
      sel.after(g);
      const paint = () => {
        const bs = [...g.querySelectorAll("button")], k = Math.max(0, bs.findIndex(b => b.dataset.v === sel.value));
        bs.forEach((b, i) => { b.setAttribute("aria-checked", i === k); b.tabIndex = i === k ? 0 : -1; });
        g.style.setProperty("--n", bs.length); g.style.setProperty("--k", k);
      };
      g.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; sel.value = b.dataset.v; fire(sel); paint(); });
      g.addEventListener("keydown", e => { if (!/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault();
        const bs = [...g.querySelectorAll("button")], k = bs.findIndex(b => b.dataset.v === sel.value), rtl = document.dir === "rtl";
        const step = (e.key === "ArrowRight") !== rtl ? 1 : -1, n = bs[(k + step + bs.length) % bs.length]; sel.value = n.dataset.v; fire(sel); paint(); n.focus(); });
      sel.addEventListener("change", paint); paint(); segs.push(paint);
    }
    for (const id of ["budget"]) {
      const inp = document.getElementById(id); if (!inp || inp.dataset.presets) continue;
      inp.dataset.presets = "1";
      const box = document.createElement("div"); box.className = "presets";
      box.innerHTML = [500, 1000, 2000].map(v => `<button type="button" data-v="${v}">${nf(LANG === "fr" ? "fr-FR" : "en-US", 0).format(v)}</button>`).join("");
      box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; inp.value = b.dataset.v; fire(inp); paint(); });
      const paint = () => box.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === String(+inp.value)));
      inp.addEventListener("input", paint); paint(); segs.push(paint);
      (inp.closest("div") || inp.parentNode).appendChild(box);
    }
  }
  /* ---------- the family as little figures: tap one to remove that person, tap a faded one to add ---------- */
  const fig = kid => `<svg viewBox="0 0 20 ${kid ? 34 : 44}" aria-hidden="true"><circle cx="10" cy="6" r="5.5"/><path d="M1.5 ${kid ? 34 : 44}V${kid ? 22 : 26}c0-5 3.8-9 8.5-9s8.5 4 8.5 9V${kid ? 34 : 44}z"/></svg>`;
  function family(){
    const a = document.getElementById("adults"), k = document.getElementById("kids"), q = document.getElementById("qp");
    const make = (anchor, paintFn) => { const box = document.createElement("div"); box.className = "family"; box.setAttribute("role", "group"); box.setAttribute("aria-label", t("Your family")); anchor.before(box); return box; };
    const MAX = 8;
    if (a && k && !document.querySelector(".family")) {
      const box = make(a.closest(".row2") || a.parentNode);
      const paint = () => {
        const na = +a.value || 0, nk = +k.value || 0;
        let h = "";
        for (let i = 0; i < Math.min(na, MAX); i++) h += `<button type="button" class="fg ad" data-d="a-" aria-label="${esc(t("Remove an adult"))}">${fig(false)}</button>`;
        for (let i = 0; i < Math.min(nk, MAX); i++) h += `<button type="button" class="fg kid" data-d="k-" aria-label="${esc(t("Remove a child"))}">${fig(true)}</button>`;
        if (na + nk > 2 * MAX) h += `<span class="fg-more">+${na + nk - Math.min(na, MAX) - Math.min(nk, MAX)}</span>`;
        h += `<button type="button" class="fg ad add" data-d="a+" aria-label="${esc(t("Add an adult"))}">${fig(false)}</button><button type="button" class="fg kid add" data-d="k+" aria-label="${esc(t("Add a child"))}">${fig(true)}</button>`;
        h += `<span class="fg-say">${esc(t(nk ? "{a} adults and {k} kids" : "{a} adults", {a: na, k: nk}))}</span>`;
        box.innerHTML = h;
      };
      box.addEventListener("click", e => {
        const b = e.target.closest("[data-d]"); if (!b) return;
        const inp = b.dataset.d[0] === "a" ? a : k, up = b.dataset.d[1] === "+", min = inp === a ? 1 : 0;
        const v = Math.max(min, Math.min(20, (+inp.value || 0) + (up ? 1 : -1))); if (v === +inp.value) return;
        inp.value = v; fire(inp); paint();
        const again = box.querySelector(`[data-d="${b.dataset.d}"]`) || box.querySelector(`[data-d="${b.dataset.d[0]}+"]`); if (again) again.focus();
      });
      for (const x of [a, k]) { x.addEventListener("input", paint); x.addEventListener("change", paint); }
      paint(); segs.push(paint);
    }
    if (q && !document.querySelector(".family")) {
      const box = make(q.closest("form") || q.parentNode); box.classList.add("small");
      const paint = () => {
        const n = +q.value || 0; let h = "";
        for (let i = 0; i < Math.min(n, 12); i++) h += `<button type="button" class="fg ad" data-d="-" aria-label="${esc(t("Remove a person"))}">${fig(false)}</button>`;
        h += `<button type="button" class="fg ad add" data-d="+" aria-label="${esc(t("Add a person"))}">${fig(false)}</button><span class="fg-say">${esc(t("Feeding {n}", {n}))}</span>`;
        box.innerHTML = h;
      };
      box.addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return;
        const v = Math.max(1, Math.min(20, (+q.value || 0) + (b.dataset.d === "+" ? 1 : -1))); if (v === +q.value) return; q.value = v; fire(q); paint();
        (box.querySelector(`[data-d="${b.dataset.d}"]`) || box.querySelector('[data-d="+"]'))?.focus(); });
      q.addEventListener("input", paint); q.addEventListener("change", paint); paint(); segs.push(paint);
    }
  }
  const sync = () => segs.forEach(f => f());

  document.addEventListener("DOMContentLoaded", () => {
    themeButton(); tabBar(); langSheet(); openAccess(); enhanceForms(); family();
    // on a static copy (GitHub Pages) say plainly what needs the Node.js server
    const say = () => {
      const old = document.querySelector(".staticnote"); if (MZ.online()) return old && old.remove();
      const bar = document.querySelector(".foot-bar"); if (!bar || old) return;
      const n = document.createElement("p"); n.className = "staticnote";
      n.textContent = t("Not connected to our server right now: your plans and lists are saved on this device only. Prices were last checked on 17/12/2026.");
      bar.after(n);
    };
    if (typeof MZ !== "undefined") { MZ.ready(say); document.addEventListener("mz-online", say); }
    // the fonts come from the fonts folder; if an upload left that folder out, Google's copy of the same fonts is used
    const googleFonts = () => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Reem+Kufi:wght@600&display=swap"; document.head.appendChild(l); };
    if (document.fonts && document.fonts.load) document.fonts.load("700 20px Cairo", "A").then(f => { if (!f.length) googleFonts(); }, googleFonts);
    try { const m = sessionStorage.getItem("mz-owner-msg"); if (m) { sessionStorage.removeItem("mz-owner-msg"); setTimeout(() => toast(t(m === "on" ? "Owner mode on: the API Studio is on the Prices page" : "Owner mode off"), m === "on" ? "ok" : undefined), 600); } } catch (e) {}
  });
  return { page, svg, sync, themeButton };
})();
