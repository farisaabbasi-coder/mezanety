/* Mezanety languages: English, Egyptian Arabic and French.
   - LANG is remembered in the browser; the language menu in the menu bar switches it.
   - Text on the page is matched against AR or FR (English text -> that language) and swapped.
   - Elements marked data-tr are matched as a whole (text with links or bold inside).
   - t("English {x}", {x}) translates sentences that are built in code. */
// the language: from the address (?mzl=ar, carried between pages for previews that keep nothing), else what was saved
const LANG = (() => { let l = null;
  try { l = new URLSearchParams(location.search).get("mzl"); } catch (e) {}
  if (!l) try { l = localStorage.getItem("mezanety-lang"); } catch (e) {}
  if (!l) try { l = sessionStorage.getItem("mezanety-lang"); } catch (e) {}
  if (!l) { const m = /(?:^|;)mz-lang=(en|ar|fr)/.exec(window.name || ""); if (m) l = m[1]; }
  if (!l) { l = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase(); if (l === "ar" || l === "fr") try { localStorage.setItem("mezanety-lang", l); } catch (e) {} }   // first visit: the language of the phone
  return l === "ar" || l === "fr" ? l : "en"; })();
document.documentElement.lang = LANG === "ar" ? "ar-EG" : LANG;
document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";

const AR = {}, AR_HTML = {};  // filled in i18n-ar.js (HTML: whole-element translations, keyed by the English inner HTML)
const FR = {}, FR_HTML = {};  // filled in i18n-fr.js
const DICT = LANG === "ar" ? AR : LANG === "fr" ? FR : null;
const DICT_HTML = LANG === "ar" ? AR_HTML : LANG === "fr" ? FR_HTML : null;
const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

function t(s, v) {
  let out = has(DICT, s) ? DICT[s] : s;
  if (v) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  return out;
}

/* ---------- swap the page's own text ---------- */
const norm = s => s.replace(/\s+/g, " ").trim();
function trNode(n) {
  if (n.nodeType === 3) {
    if (n.parentElement && n.parentElement.closest("script,style,[data-notr]")) return;
    const raw = n.textContent, key = norm(raw);
    if (key && has(DICT, key) && DICT[key] !== key) {   // same word in both languages (Plus, Total): leave it, or the page would loop
      const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
      n.textContent = lead + DICT[key] + tail;
    }
    return;
  }
  if (n.nodeType !== 1 || n.closest && n.closest("script,style,[data-notr]")) return;
  if (n.hasAttribute("data-tr")) {
    const key = norm(n.innerHTML);
    if (has(DICT_HTML, key)) { n.innerHTML = DICT_HTML[key]; return; }
  }
  for (const a of ["placeholder", "aria-label", "title", "alt"]) {
    const v = n.getAttribute(a); if (v && has(DICT, norm(v)) && DICT[norm(v)] !== norm(v)) n.setAttribute(a, DICT[norm(v)]);
  }
  if (n.tagName === "OPTION" || n.childNodes.length) for (const c of [...n.childNodes]) trNode(c);
}

if (DICT) {
  new MutationObserver(ms => { for (const m of ms) {
    if (m.type === "characterData") trNode(m.target);
    else for (const a of m.addedNodes) trNode(a);
  } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener("DOMContentLoaded", () => {
    trNode(document.body);
    document.title = t(document.title);
    const d = document.querySelector('meta[name="description"]'); if (d) d.content = t(d.content);
    for (const p of ["og:title", "og:description"]) { const m = document.querySelector(`meta[property="${p}"]`); if (m) m.content = t(m.content); }
    const c = document.querySelector('link[rel="canonical"]'); if (c && window.__mzl) c.href = c.href.split("?")[0] + "?mzl=" + LANG;   // this language's own address, for search engines
  });
}

/* ---------- the language menu in the menu bar: a button that drops down a small list ---------- */
function mzLangMenu() {
  const wrap = document.querySelector("nav.top .wrap"); if (!wrap || wrap.querySelector(".langDD")) return;
  const LANGS = [["en", "English", "EN"], ["ar", "عربي", "ع"], ["fr", "Français", "FR"]];
  const cur = LANGS.find(l => l[0] === LANG);
  const dd = document.createElement("div");
  dd.className = "langDD"; dd.setAttribute("data-notr", "");
  dd.innerHTML = `<button type="button" class="langBtn2" aria-haspopup="menu" aria-expanded="false" aria-label="${cur[1]} ${cur[2]}: Language / اللغة / Langue">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>
      <span class="full">${cur[1]}</span><span class="code">${cur[2]}</span>
      <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
    <div class="langMenu" role="menu" hidden>${LANGS.map(([v, name, code], i) =>
      `<button type="button" role="menuitemradio" aria-checked="${v === LANG}" data-lang="${v}" lang="${v}" style="--i:${i}"><span class="lc">${code}</span><span>${name}</span>${v === LANG ? '<svg class="tick" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ""}</button>`).join("")}</div>`;
  wrap.appendChild(dd);
  const btn = dd.querySelector(".langBtn2"), menu = dd.querySelector(".langMenu"), items = [...menu.querySelectorAll("button")];
  let closer;
  const open = () => {
    clearTimeout(closer); menu.hidden = false; btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => menu.classList.add("show"));
    (items.find(i => i.dataset.lang === LANG) || items[0]).focus({preventScroll: true});
    document.dispatchEvent(new CustomEvent("mz-menu", {detail: "lang"}));
  };
  const close = (focus) => {
    if (menu.hidden) return;
    menu.classList.remove("show"); btn.setAttribute("aria-expanded", "false");
    closer = setTimeout(() => { menu.hidden = true; }, 160);
    if (focus) btn.focus();
  };
  btn.addEventListener("click", () => menu.hidden ? open() : close());
  items.forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === LANG) return close(true);
    if (window.MZLang) MZLang.set(b.dataset.lang); else try { localStorage.setItem("mezanety-lang", b.dataset.lang); } catch (e) {}
    close();
    // the logo covers the page, then the page comes back in the new language (the address carries it too, see splash.js)
    const u = new URL(location.href); u.searchParams.set("mzl", b.dataset.lang);
    const th = document.documentElement.dataset.theme; if (th) u.searchParams.set("mzt", th);
    (typeof Splash !== "undefined" ? Splash.cover() : Promise.resolve()).then(() => location.replace(u.href));
  }));
  menu.addEventListener("keydown", e => {
    const k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[(k + items.length - 1) % items.length].focus(); }
    if (e.key === "Escape" || e.key === "Tab") close(e.key === "Escape");
  });
  document.addEventListener("click", e => { if (!dd.contains(e.target)) close(); });
  document.addEventListener("mz-menu", e => { if (e.detail !== "lang") close(); });   // only one menu open at a time
}
window.MZLangMenu = mzLangMenu;   // also run early by the end of each page, so the menu bar is complete before it first shows
document.addEventListener("DOMContentLoaded", mzLangMenu);

/* ---------- names, steps and labels in the data (called at the end of data.js) ---------- */
const MONTHS_AR = { Nov: "نوفمبر", November: "نوفمبر", Aug: "أغسطس", Sep: "سبتمبر", Oct: "أكتوبر" };
const MONTHS_FR = { Nov: "nov.", November: "novembre", Aug: "août", Sep: "sept.", Oct: "oct.", Dec: "déc.", December: "décembre" };
MONTHS_AR.Dec = "ديسمبر"; MONTHS_AR.December = "ديسمبر";
const arDate = s => s.replace(/\b(November|Nov|Aug|Sep|Oct|December|Dec)\b/g, m => MONTHS_AR[m]);
const frDate = s => s.replace(/\b(November|Nov|Aug|Sep|Oct|December|Dec)\b/g, m => MONTHS_FR[m]);
const locDate = s => LANG === "ar" ? arDate(s) : LANG === "fr" ? frDate(s) : s;
function localizeData() {
  if (LANG === "fr") return localizeFr();
  if (LANG !== "ar") return;
  const swap = o => { const en = o.name; o.name = t(en) !== en ? t(en) : (o.ar || en); o.ar = en; };
  ITEMS.forEach(i => { swap(i); i.cat = t(i.cat); if (i.note) i.note = t(i.note); if (i.d) i.d = arDate(i.d); if (i.histUnit) i.histUnit = t(i.histUnit); });
  RECIPES.forEach(r => { swap(r); if (STEPS_AR[r.id]) r.steps = STEPS_AR[r.id]; });
  ALLERGENS.forEach(a => { swap(a); a.short = t(a.short); });
  TASTES.forEach(swap);
  STORES.forEach(s => { s.name = t(s.name); });
  STORE_PRICES.forEach(p => { const en = p.name; p.name = t(en); p.ar = en; p.short = t(p.short); });
  DAILY.series.forEach(s => { s.name = t(s.name); });
  WHOLESALE.series.forEach(s => { s.name = t(s.name); });
  for (const k in SRC) SRC[k] = t(SRC[k]);
  for (const k in SRC_LONG) SRC_LONG[k] = t(SRC_LONG[k]);
}

/* French: names become French, the small second name stays Arabic (it.ar) */
function localizeFr() {
  const fr = o => { o.name = t(o.name); };
  ITEMS.forEach(i => { fr(i); i.cat = t(i.cat); if (i.note) i.note = t(i.note); if (i.d) i.d = frDate(i.d); if (i.histUnit) i.histUnit = t(i.histUnit); });
  RECIPES.forEach(r => { fr(r); if (typeof STEPS_FR !== "undefined" && STEPS_FR[r.id]) r.steps = STEPS_FR[r.id]; });
  ALLERGENS.forEach(a => { fr(a); a.short = t(a.short); });
  TASTES.forEach(fr);
  STORES.forEach(s => { s.name = t(s.name); });
  STORE_PRICES.forEach(p => { p.name = t(p.name); p.short = t(p.short); });
  DAILY.series.forEach(s => { s.name = t(s.name); });
  WHOLESALE.series.forEach(s => { s.name = t(s.name); });
  for (const k in SRC) SRC[k] = t(SRC[k]);
  for (const k in SRC_LONG) SRC_LONG[k] = t(SRC_LONG[k]);
}

/* the big arch word at the top of each page: one word per language, set straight from the page */
function setHeadWords() {
  for (const el of document.querySelectorAll(".head-word span[data-en]")) {
    el.textContent = el.getAttribute("data-" + LANG) || el.getAttribute("data-en");
    el.lang = LANG === "ar" ? "ar-EG" : LANG;
    el.classList.toggle("latin", LANG !== "ar");
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setHeadWords); else setHeadWords();
