/* Quick search (Ctrl + K, "/" or the search button in the top bar):
   one box that finds any page, any of the 59 recipes, any of the 49 prices, and does common actions
   (dark mode, language, open the kitchen helper). Works the same in English, Arabic and French. */

Object.assign(AR, {
  "Search": "دوّر", "Search Mezanety": "دوّر في ميزانيتي", "Search recipes, prices, pages…": "دوّر على وصفة، سعر، صفحة…",
  "Pages": "الصفحات", "Recipes": "الوصفات", "Prices": "الأسعار", "Actions": "حاجات تعملها",
  "Nothing found. Try another word.": "مفيش نتيجة. جرّب كلمة تانية.",
  "to move": "للتنقّل", "to open": "للفتح", "to close": "للقفل",
  "Plan my meals": "اعمل خطة الأكل", "Ask the kitchen helper": "اسأل مساعد المطبخ",
  "Switch to dark mode": "الوضع الغامق", "Switch to light mode": "الوضع الفاتح",
  "Arabic": "عربي", "English": "English", "French": "Français", "Change language": "غيّر اللغة",
  "Subscription": "الاشتراك", "min": "دقيقة",
  "Ful & taameya": "فول وطعمية", "Cheese & eggs": "جبنة وبيض", "Day total": "إجمالي اليوم"
});
Object.assign(FR, {
  "Search": "Rechercher", "Search Mezanety": "Rechercher dans Mezanety", "Search recipes, prices, pages…": "Recettes, prix, pages…",
  "Pages": "Pages", "Recipes": "Recettes", "Prices": "Prix", "Actions": "Actions",
  "Nothing found. Try another word.": "Aucun résultat. Essayez un autre mot.",
  "to move": "pour naviguer", "to open": "pour ouvrir", "to close": "pour fermer",
  "Plan my meals": "Planifier mes repas", "Ask the kitchen helper": "Demander à l'assistant cuisine",
  "Switch to dark mode": "Passer en mode sombre", "Switch to light mode": "Passer en mode clair",
  "Arabic": "عربي", "English": "English", "French": "Français", "Change language": "Changer de langue",
  "Subscription": "Abonnement", "min": "min",
  "Ful & taameya": "Foul et taamiya", "Cheese & eggs": "Fromage et œufs", "Day total": "Total du jour"
});

const QuickSearch = (() => {
  const ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    page: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1 1-1.5 1-2.5M12 7.5c0-1 1-1.5 1-2.5M16 7.5c0-1 1-1.5 1-2.5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    spark: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>'
  };
  const svg = (k, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  // fold case, Arabic letter forms and accents, so "molokheya", "ملوخيه" and "Molokhia" all match
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

  let all = null;
  function index(){
    if (all) return all;
    const pages = [
      ["index.html", "Home"], ["planner.html", "Meal Planner"], ["diet.html", "Diet planner"], ["prices.html", "Prices"], ["recipes.html", "Recipes"],
      ["about.html", "About"], ["contact.html", "Contact"]
    ].map(([href, n]) => ({g: "Pages", icon: "page", title: t(n), href, keys: n + " " + t(n)}));
    const recipes = (typeof RECIPES !== "undefined" ? RECIPES.concat(typeof MZ !== "undefined" && MZ.worldOn && MZ.worldOn() ? WORLD : []) : []).map(r => ({g: "Recipes", icon: "bowl", title: r.name, ar: LANG !== "ar" ? r.ar : "", sub: r.time ? r.time + " " + t("min") : "",
      href: "recipes.html#" + r.id, keys: [r.name, r.ar, r.id, r.type].join(" ")}));
    const prices = (typeof ITEMS !== "undefined" ? ITEMS : []).map(i => ({g: "Prices", icon: "tag", title: i.name, ar: LANG !== "ar" ? i.ar : "", sub: t(i.cat),
      right: egp(i.price) + " / " + t(i.unit), href: "prices.html#item=" + i.id, keys: [i.name, i.ar, i.id, i.cat, t(i.cat)].join(" ")}));
    const dark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    const lang = l => () => { if (window.MZLang) MZLang.set(l); else try { localStorage.setItem("mezanety-lang", l); } catch (e) {} const u = new URL(location.href); u.searchParams.set("mzl", l); if (document.documentElement.dataset.theme) u.searchParams.set("mzt", document.documentElement.dataset.theme); (typeof Splash !== "undefined" ? Splash.cover() : Promise.resolve()).then(() => location.replace(u.href)); };
    const actions = [
      {g: "Actions", icon: "bolt", title: t("Plan my meals"), href: "planner.html", keys: "plan make meals week خطة"},
      {g: "Actions", icon: "bolt", title: t("Work out my calories"), href: "diet.html", keys: "diet calories protein bmi weight دايت سعرات بروتين وزن régime calories poids"},
      {g: "Actions", icon: "spark", title: t("Ask the kitchen helper"), run: () => document.querySelector(".aiFab")?.click(), keys: "ai helper ask chat مساعد"},
      {g: "Actions", icon: "moon", title: () => t(dark() ? "Switch to light mode" : "Switch to dark mode"), run: () => document.querySelector(".themeBtn")?.click(), keys: "dark light theme mode غامق فاتح sombre clair"},
      ...[["ar", "Arabic"], ["en", "English"], ["fr", "French"]].filter(([l]) => l !== LANG)
        .map(([l, n]) => ({g: "Actions", icon: "globe", title: t(n), sub: t("Change language"), run: lang(l), keys: "language lang " + n + " " + t(n) + " لغة langue"}))
    ];
    all = [...actions, ...pages, ...recipes, ...prices];
    all.forEach(x => x.k = norm(x.keys + " " + (typeof x.title === "function" ? "" : x.title)));
    return all;
  }

  function find(q){
    const items = index(), n = norm(q).trim();
    if (!n) return [...items.filter(x => x.g === "Actions"), ...items.filter(x => x.g === "Pages"), ...items.filter(x => x.g === "Recipes").slice(0, 4)];
    const words = n.split(/\s+/);
    const hits = items.map(x => {
      if (!words.every(w => x.k.includes(w))) return null;
      const title = norm(typeof x.title === "function" ? x.title() : x.title);
      const score = (title.startsWith(n) ? 0 : title.includes(n) ? 1 : 2) + {Actions: 0, Pages: .1, Recipes: .2, Prices: .3}[x.g];
      return [score, x];
    }).filter(Boolean).sort((a, b) => a[0] - b[0]).slice(0, 14).map(a => a[1]);
    // keep each kind together, the kinds ordered by their best match
    const by = new Map(); hits.forEach(x => { if (!by.has(x.g)) by.set(x.g, []); by.get(x.g).push(x); });
    return [...by.values()].flat();
  }

  let dlg, input, list, res = [], sel = 0, opener = null;
  function build(){
    dlg = document.createElement("div");
    dlg.className = "qs"; dlg.hidden = true;
    dlg.innerHTML = `<div class="qs-dim" data-close></div>
      <div class="qs-box" role="dialog" aria-modal="true" aria-label="${esc(t("Search Mezanety"))}">
        <label class="qs-field">${svg("search", 20)}<input type="text" role="combobox" aria-expanded="true" aria-controls="qsList" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${esc(t("Search recipes, prices, pages…"))}"><kbd data-close>Esc</kbd></label>
        <ul class="qs-list" id="qsList" role="listbox"></ul>
        <div class="qs-foot"><span><kbd>↑</kbd><kbd>↓</kbd> ${t("to move")}</span><span><kbd>↵</kbd> ${t("to open")}</span><span><kbd>Esc</kbd> ${t("to close")}</span></div>
      </div>`;
    document.body.appendChild(dlg);
    input = dlg.querySelector("input"); list = dlg.querySelector(".qs-list");
    input.addEventListener("input", () => { sel = 0; paint(); });
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { e.preventDefault(); go(res[sel]); }
      else if (e.key === "Escape") { e.preventDefault(); close(); }
    });
    dlg.addEventListener("click", e => { if (e.target.closest("[data-close]")) close(); const li = e.target.closest("[data-i]"); if (li) go(res[+li.dataset.i]); });
    list.addEventListener("pointermove", e => { const li = e.target.closest("[data-i]"); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; mark(); } });
  }
  function paint(){
    res = find(input.value);
    if (!res.length) { list.innerHTML = `<li class="qs-none">${t("Nothing found. Try another word.")}</li>`; input.removeAttribute("aria-activedescendant"); return; }
    let g = "", html = "";
    res.forEach((x, i) => {
      if (x.g !== g) { g = x.g; html += `<li class="qs-g" role="presentation">${t(g)}</li>`; }
      const title = typeof x.title === "function" ? x.title() : x.title;
      html += `<li id="qs${i}" role="option" data-i="${i}" class="qs-i"><span class="qs-ic qs-${x.icon}">${svg(x.icon)}</span><span class="qs-t"><b>${esc(title)}</b>${x.sub || x.ar ? `<small>${x.ar ? `<bdi lang="ar">${esc(x.ar)}</bdi>${x.sub ? " · " : ""}` : ""}${esc(x.sub || "")}</small>` : ""}</span>${x.right ? `<span class="qs-r num">${esc(x.right)}</span>` : `<span class="qs-go" aria-hidden="true">↵</span>`}</li>`;
    });
    list.innerHTML = html; mark();
  }
  function mark(){
    list.querySelectorAll(".qs-i").forEach(li => li.setAttribute("aria-selected", +li.dataset.i === sel));
    const on = list.querySelector(`[data-i="${sel}"]`); if (on) { on.scrollIntoView({block: "nearest"}); input.setAttribute("aria-activedescendant", on.id); }
  }
  const move = d => { if (!res.length) return; sel = (sel + d + res.length) % res.length; mark(); };
  function go(x){
    if (!x) return;
    close(false);
    if (x.run) return setTimeout(x.run, 60);
    const [path, hash] = x.href.split("#"), here = (location.pathname.split("/").pop() || "index.html");
    if (path === here && hash) { location.hash = hash; dispatchEvent(new HashChangeEvent("hashchange")); }
    else window.MZGo ? MZGo.leave(x.href) : (location.href = x.href);
  }
  function open(){
    if (!dlg) build();
    if (!dlg.hidden) return;
    opener = document.activeElement;
    all = null; input.value = ""; sel = 0; paint();
    dlg.hidden = false; document.documentElement.classList.add("qs-on");
    requestAnimationFrame(() => { dlg.classList.add("show"); input.focus(); });
  }
  function close(refocus = true){
    if (!dlg || dlg.hidden) return;
    dlg.classList.remove("show"); document.documentElement.classList.remove("qs-on");
    setTimeout(() => { dlg.hidden = true; }, 180);
    if (refocus && opener && opener.focus) opener.focus();
  }

  function button(){
    const wrap = document.querySelector("nav.top .wrap"); if (!wrap || wrap.querySelector(".qsBtn")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "qsBtn";
    b.setAttribute("aria-label", t("Search Mezanety")); b.title = t("Search") + " (Ctrl K)";
    b.innerHTML = `${svg("search", 19)}<span>${t("Search")}</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd>`;
    b.addEventListener("click", open);
    wrap.insertBefore(b, wrap.querySelector(".themeBtn") || wrap.querySelector(".langDD"));
  }
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg && !dlg.hidden ? close() : open(); return; }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); open(); }
  });
  document.addEventListener("DOMContentLoaded", () => setTimeout(button, 0));
  return {open, close, button};
})();
