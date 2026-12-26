/* The recipe window. It opens from a recipe card, or from a meal in your plan (so you never leave the plan).
   First the whole recipe: ingredients with the amounts for your family, and the steps. Then "Start cooking": one step at a time in
   big letters, the screen stays on, and a step that says "5 minutes" gets its own timer. */
const RecipeView = (() => {
  const TYPEICON = {"veg": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M8 32C8 16 18 7 33 7c0 15-9 25-25 25z\" fill=\"#1f6e45\" opacity=\".25\"/><path d=\"M8 32C8 16 18 7 33 7c0 15-9 25-25 25zM8 32L24 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "egg": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M20 5c7 0 12 11 12 18a12 12 0 0 1-24 0C8 16 13 5 20 5z\" fill=\"#f3d7b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"16\" cy=\"16\" rx=\"2\" ry=\"4\" fill=\"#fff\"/></svg>", "dairy": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M14 5h12v6l4 6v18H10V17l4-6z\" fill=\"#fff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 22h20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"#1f6e45\"/></svg>", "chicken": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M24 6c6 0 10 4 10 10s-6 10-12 9l-7 7a3 3 0 1 1-4-1 3 3 0 1 1-1-4l7-7c-1-8 2-14 7-14z\" fill=\"#f3d7b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "beef": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M10 9c10-4 22 2 22 12s-8 12-16 12S5 27 6 19c1-5 2-8 4-10z\" fill=\"#d93d22\" opacity=\".85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"24\" cy=\"19\" rx=\"4\" ry=\"3\" fill=\"#fff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "fish": "<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M5 20c6-9 18-9 24 0c-6 9-18 9-24 0zM29 20l7-6v12z\" fill=\"#1f6e45\" opacity=\".18\"/><path d=\"M5 20c6-9 18-9 24 0c-6 9-18 9-24 0zM29 20l7-6v12z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"18\" r=\"1.8\" fill=\"currentColor\"/></svg>"};
  const AR_ = LANG === "ar", FRA = LANG === "fr", num = n => nf(FRA ? "fr-FR" : "en-US", 1).format(n);
  const ic = (d, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2.5h6"/>', play: '<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
  const heart = on => `<svg width="20" height="20" viewBox="0 0 24 24" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
  // "1.2 kg", "300 g", "5 loaves"
  const amount = (id, q) => { const it = ITEM[id];
    if (it.unit === "pc") return num(q >= 3 ? Math.round(q) : Math.max(.5, Math.round(q * 2) / 2)) + (id === "eggs" ? "" : id === "bread" ? t(" loaves") : t(" pcs"));
    return q >= 1000 ? num(Math.round(q / 100) / 10) + t(it.unit === "L" ? " L" : " kg") : Math.round(q) + t(it.unit === "L" ? " ml" : " g"); };
  // how hard a dish is, from its cooking time and number of steps (a guide, not a promise)
  const level = r => r.time <= 30 && r.steps.length <= 4 ? "Easy" : r.time <= 75 ? "Medium" : "Takes time";
  const costOf = (r, id, q) => (ITEM[id].unit === "pc" ? q : q / 1000) * ITEM[id].price;

  /* the ingredients go into the planner's shopping list; the same item joins its line there */
  function addToList(r, n){
    const p = getPrefs(), ing = ingFor(r, p), ex = store("extras") || {items: {}, recipes: []};
    for (const [id, q] of Object.entries(ing)) ex.items[id] = (ex.items[id] || 0) + q * n;
    const had = ex.recipes.find(x => x.id === r.id); had ? had.n = Math.round((had.n + n) * 10) / 10 : ex.recipes.push({id: r.id, n: Math.round(n * 10) / 10});
    store("extras", ex);
    try { const prev = JSON.parse(sessionStorage.getItem("mz-added") || "[]"); sessionStorage.setItem("mz-added", JSON.stringify([...new Set([...prev, ...Object.keys(ing)])])); } catch (e) {}   // the planner highlights these
    return Object.keys(ing).length;
  }
  const favs = () => new Set(store("favs") || []);

  let dlg, cur, n = 5, o = {}, step = -1, opener = null, pushed = false, wake = null;
  const ready = new Set();   // ingredients ticked while cooking

  /* ---------- a kitchen timer that keeps running while you change steps ---------- */
  let tm = null;
  const minutesIn = s => { let m = /(\d+)\s*(?:[–-]\s*\d+\s*)?(?:minutes?|mins?\b|دقيقة|دقايق|دقائق)/i.exec(s); if (m) return +m[1]; m = /(\d+)\s*(?:hours?|heures?|ساعات|ساعة)/i.exec(s); return m ? +m[1] * 60 : 0; };
  const mmss = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  function beep(){ try { const A = new (window.AudioContext || window.webkitAudioContext)(); [0, .28, .56].forEach(d => { const os = A.createOscillator(), g = A.createGain(); os.frequency.value = 880; os.connect(g); g.connect(A.destination); g.gain.setValueAtTime(.0001, A.currentTime + d); g.gain.exponentialRampToValueAtTime(.3, A.currentTime + d + .02); g.gain.exponentialRampToValueAtTime(.0001, A.currentTime + d + .2); os.start(A.currentTime + d); os.stop(A.currentTime + d + .22); }); setTimeout(() => A.close(), 1500); } catch (e) {} }
  function startTimer(min){ stopTimer(); tm = {end: Date.now() + min * 6e4, done: false}; tm.id = setInterval(tick, 250); paint(); }
  function stopTimer(){ if (tm) clearInterval(tm.id); tm = null; }
  function tick(){ if (!tm) return; const left = Math.max(0, Math.ceil((tm.end - Date.now()) / 1000));
    if (!left && !tm.done) { tm.done = true; clearInterval(tm.id); beep(); if (navigator.vibrate) try { navigator.vibrate([200, 100, 200]); } catch (e) {} return dlg.open ? paint() : toast(t("Time's up"), "ok"); }
    const el = dlg.querySelector(".rcp-time b"); if (el) el.textContent = mmss(left); }
  const timerPill = () => tm ? `<span class="rcp-time${tm.done ? " done" : ""}" role="timer">${ic(I.clock, 16)}<b class="num">${tm.done ? esc(t("Time's up")) : mmss(Math.max(0, Math.ceil((tm.end - Date.now()) / 1000)))}</b><button type="button" data-do="tstop" aria-label="${esc(t("Stop the timer"))}">×</button></span>` : "";

  /* ---------- keep the screen on while cooking ---------- */
  async function awake(on){ try { if (on && "wakeLock" in navigator && !wake) wake = await navigator.wakeLock.request("screen"); else if (!on && wake) { await wake.release(); wake = null; } } catch (e) { wake = null; } }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && dlg && dlg.open && step >= 0) { wake = null; awake(true); } });

  function build(){
    dlg = document.createElement("dialog"); dlg.className = "acct rcp"; dlg.setAttribute("aria-labelledby", "rcpT"); dlg.setAttribute("data-notr", "");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) return dlg.close(); const b = e.target.closest("[data-do]"); if (b) act(b.dataset.do, b); });
    dlg.addEventListener("change", e => { const i = e.target.dataset.ing; if (i) e.target.checked ? ready.add(i) : ready.delete(i); });
    dlg.addEventListener("close", () => { awake(false); step = -1;
      if (pushed) { pushed = false; history.back(); } else if (location.hash === "#" + (cur && cur.id)) history.replaceState(history.state, "", location.pathname + location.search);
      if (opener && opener.isConnected) opener.focus({preventScroll: true}); });
    dlg.addEventListener("keydown", e => { if (step < 0 || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); move((e.key === "ArrowRight") === (document.documentElement.dir !== "rtl") ? 1 : -1); });
    // swipe between the steps
    let x0 = null, y0 = 0;
    dlg.addEventListener("touchstart", e => { x0 = step >= 0 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, {passive: true});
    dlg.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dy) < 60) move((dx < 0) === (document.documentElement.dir !== "rtl") ? 1 : -1); }, {passive: true});
    addEventListener("popstate", () => { if (pushed && dlg.open) { pushed = false; dlg.close(); } });   // the phone's Back button closes the window
  }

  function act(k, b){
    if (k === "close") return dlg.close();
    if (k === "less" || k === "more") { n = Math.max(1, Math.min(20, Math.round(n) + (k === "more" ? 1 : -1))); o.fam = false; paint(); dlg.querySelector(`[data-do=${k}]`)?.focus(); return; }
    if (k === "cook") { step = 0; ready.clear(); awake(true); return paint(true); }
    if (k === "next") return move(1);
    if (k === "back") return move(-1);
    if (k === "timer") return startTimer(+b.dataset.min);
    if (k === "tstop") { stopTimer(); return paint(); }
    if (k === "fav") { const f = favs(); f.has(cur.id) ? f.delete(cur.id) : f.add(cur.id); store("favs", [...f]); document.dispatchEvent(new CustomEvent("mz-fav", {detail: cur.id})); return paint(); }
    if (k === "add") { addToList(cur, n); b.classList.add("added"); b.disabled = true; b.innerHTML = ic(I.tick) + esc(t("Added"));
      const a = document.createElement("a"); a.href = "planner.html#list"; a.className = "rcp-open"; a.textContent = t("Open the list"); b.after(a); }
  }
  function move(d){
    const last = cur.steps.length + 1, next = step + d;
    if (next < 0) { step = -1; awake(false); return paint(true); }
    if (next > last) return dlg.close();
    step = next; paint(true, d);
  }

  const people = () => o.fam ? t("Your family") : t(n === 1 ? "1 serving" : "{n} servings", {n: num(n)});
  const row = ([id, q], tickable) => { const it = ITEM[id], buy = BUY[id] ? `<small>${esc(buyLine(id))}</small>` : "";
    return tickable ? `<li><label><input type="checkbox" data-ing="${id}"${ready.has(id) ? " checked" : ""}><span>${esc(it.name.replace(/ \(.*\)/, ""))}</span><b class="num">${esc(amount(id, q * n))}</b></label></li>`
      : `<li><span class="rcp-in">${esc(it.name.replace(/ \(.*\)/, ""))}${buy}</span><b class="num">${esc(amount(id, q * n))}</b><span class="num rcp-c">${esc(egp(costOf(cur, id, q) * n))}</span></li>`; };

  function paint(fresh, dir){
    const r = cur, ing = Object.entries(ingFor(r, getPrefs())), c = costPerServing(r), f = favs().has(r.id);
    const xBtn = `<button type="button" class="rcp-x" data-do="close" aria-label="${esc(t("Close"))}">×</button>`;
    dlg.classList.toggle("cooking", step >= 0);
    if (step < 0) {
      dlg.innerHTML = `<header class="rcp-head" data-type="${r.type}"><span class="ico">${TYPEICON[r.type]}</span>
          <div><h2 id="rcpT" tabindex="-1">${esc(r.name)}</h2><p class="ar" lang="${AR_ ? "en" : "ar"}">${esc(r.ar)}</p></div>${xBtn}</header>
        <div class="rcp-body">
          <div class="rcp-facts"><span><b class="num">${r.time}</b> ${esc(t("min"))}</span><span><b>${esc(t(level(r)))}</b></span><span><b class="num">${esc(egp(c))}</b> ${esc(t("a serving"))}</span></div>
          <div class="rcp-cols"><section><div class="rcp-h"><h3>${esc(t("Ingredients"))}</h3>
              <div class="rcp-n"><button type="button" data-do="less" aria-label="${esc(t("Fewer"))}"${n <= 1 ? " disabled" : ""}>−</button><span aria-live="polite">${esc(people())}</span><button type="button" data-do="more" aria-label="${esc(t("More"))}">+</button></div></div>
            <ul class="rcp-ing">${ing.map(x => row(x)).join("")}<li class="rcp-tot"><span class="rcp-in">${esc(t("Total"))}</span><b class="num">${esc(egp(c * n))}</b></li></ul>
            ${r.ing.tuna ? `<p class="small muted">${esc(t("For the better version, use solid tuna:"))} ${esc(buyLine("tunasolid"))}</p>` : ""}</section>
          <section><div class="rcp-h"><h3>${esc(t("How to cook"))}</h3></div><ol class="rcp-steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></section></div>
        </div>
        <footer class="rcp-foot"><button type="button" class="fav${f ? " on" : ""}" data-do="fav" aria-pressed="${f}" aria-label="${esc(t(f ? "Remove {x} from favourites" : "Add {x} to favourites", {x: r.name}))}">${heart(f)}</button>
          ${o.add === false ? "" : `<button type="button" class="btn ghost" data-do="add">${ic(I.list)}<span class="rcp-l">${esc(t("Add to shopping list"))}</span><span class="rcp-s" aria-hidden="true">${esc(t("Add to list"))}</span></button>`}
          <button type="button" class="btn" data-do="cook">${ic(I.play, 16)}${esc(t("Start cooking"))}</button></footer>`;
    } else {
      const total = r.steps.length, min = step > 0 && step <= total ? minutesIn(r.steps[step - 1]) : 0, end = step > total;
      dlg.innerHTML = `<header class="rcp-head slim"><h2 id="rcpT">${esc(r.name)}</h2>${timerPill()}${xBtn}</header>
        <div class="rcp-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${Math.min(step, total)}" aria-label="${esc(t("Step {a} of {b}", {a: Math.min(step, total), b: total}))}">${Array.from({length: total + 1}, (_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
        <div class="rcp-body"><div class="rcp-one${fresh ? " in" : ""}" style="--from:${(dir || 1) * (AR_ ? -1 : 1)}">${
          step === 0 ? `<p class="rcp-k">${esc(t("Before you start"))}</p><h3>${esc(t("Get these ready"))}</h3><ul class="rcp-ready">${ing.map(x => row(x, true)).join("")}</ul>`
          : end ? `<div class="rcp-end"><span class="rcp-ok">${ic(I.tick, 40)}</span><h3>${esc(t("Enjoy your meal!"))}</h3><p>${esc(t("{x} for {n}, about {c}.", {x: r.name, n: people().toLowerCase(), c: egp(c * n)}))}</p><button type="button" class="btn ghost" data-do="fav">${heart(f)}${esc(t(f ? "In your favourites" : "Add to favourites"))}</button></div>`
          : `<p class="rcp-k" aria-live="polite">${esc(t("Step {a} of {b}", {a: step, b: total}))}</p><p class="rcp-big">${esc(r.steps[step - 1])}</p>${min && !tm ? `<button type="button" class="btn ghost" data-do="timer" data-min="${min}">${ic(I.clock)}${esc(t("Start a {n} min timer", {n: min}))}</button>` : ""}`}</div></div>
        <footer class="rcp-foot"><button type="button" class="btn ghost" data-do="back">${esc(t("Back"))}</button><button type="button" class="btn" data-do="${end ? "close" : "next"}">${esc(t(end ? "Close" : step === 0 ? "First step" : step === total ? "Finish" : "Next step"))}</button></footer>`;
      if (fresh) dlg.querySelector(".rcp-foot .btn:last-child").focus({preventScroll: true});
    }
    if (fresh) { const b = dlg.querySelector(".rcp-body"); if (b) b.scrollTop = 0; }
  }

  function open(id, opt = {}){
    const r = recipeById(id); if (!r) return false;
    if (typeof MZ !== "undefined" && MZ.recipeOpen && !MZ.recipeOpen(r)) { Account.trial("plus"); return false; }
    if (!dlg) build(); if (dlg.open) return true;
    cur = r; o = opt; n = Math.max(1, +opt.n || 1); step = -1; opener = document.activeElement;
    paint(); dlg.showModal(); dlg.querySelector("#rcpT").focus({preventScroll: true}); dlg.querySelector(".rcp-body").scrollTop = 0;
    if (!opt.fromLink) { pushed = true; history.pushState({rcp: id}, "", opt.hash === false ? location.href : "#" + id); } else pushed = false;
    return true;
  }
  return {open, addToList, amount, level, heart, icon: k => TYPEICON[k]};
})();

/* ---------- the "Dishes from around the world" switch (recipes page and meal planner) ---------- */
const WORLD_HAS = {n: 417, c: 31};   // what world.js holds, so the switch can say it before the file is downloaded (checked by npm test)
let worldFile = null;
function loadWorld(){
  if (typeof WORLD !== "undefined") return Promise.resolve();
  return worldFile = worldFile || new Promise((ok, no) => { const s = document.createElement("script"); s.src = "world.js?v=220"; s.onload = ok; s.onerror = () => { worldFile = null; s.remove(); no(new Error("world.js")); }; document.head.appendChild(s); });
}
const cuisineName = r => r.world ? t(CUISINES[r.cuisine][0]) : t("Egyptian");
function worldToggle(box, onChange){
  if (!box) return;
  const paint = () => {
    const fam = MZ.isFamily(), on = MZ.worldOn();
    box.innerHTML = `<label class="worldsw${on ? " on" : ""}"><input type="checkbox" ${on ? "checked" : ""}>
      <span class="ws-track" aria-hidden="true"><span></span></span>
      <span class="ws-text"><b>${esc(t("Dishes from around the world"))}</b><small>${esc(t(fam ? "{n} more recipes from {c} cuisines. Egyptian dishes stay first." : "{n} recipes from {c} cuisines, part of Family", WORLD_HAS))}</small></span>
      ${fam ? "" : `<span class="plusbadge fam">${esc(t("Family"))}</span>`}</label>`;
    box.querySelector("input").addEventListener("change", async e => {
      const on = e.target.checked;
      if (!MZ.isFamily()) { e.target.checked = false; toast(t("Dishes from around the world are part of Family")); return Account.trial("family"); }
      if (on) {
        box.firstElementChild.classList.add("on", "busy");
        try { await loadWorld(); } catch (x) { paint(); return void toast(t("The world dishes couldn't be downloaded. Check your internet and try again."), "bad"); }
      }
      store("world", on); paint(); box.querySelector("input").focus({preventScroll: true}); onChange && onChange(on);
    });
  };
  paint(); MZ.onUser(() => { paint(); onChange && onChange(MZ.worldOn()); });
}
