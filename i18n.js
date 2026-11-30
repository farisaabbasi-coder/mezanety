/* Mezanety languages: English and Egyptian Arabic.
   - LANG is remembered in the browser; the button in the menu bar switches it.
   - Text on the page is matched against AR (English text -> Egyptian Arabic) and swapped.
   - Elements marked data-tr are matched as a whole (text with links or bold inside).
   - t("English {x}", {x}) translates sentences that are built in code. */
const LANG = (() => { try { return localStorage.getItem("mezanety-lang") === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
document.documentElement.lang = LANG === "ar" ? "ar-EG" : "en";
document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";

const AR = {};      // filled in i18n-ar.js
const AR_HTML = {}; // whole-element translations, keyed by the English inner HTML

function t(s, v) {
  let out = LANG === "ar" && Object.prototype.hasOwnProperty.call(AR, s) ? AR[s] : s;
  if (v) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  return out;
}

/* ---------- swap the page's own text ---------- */
const norm = s => s.replace(/\s+/g, " ").trim();
function trNode(n) {
  if (n.nodeType === 3) {
    if (n.parentElement && n.parentElement.closest("script,style,[data-notr]")) return;
    const raw = n.textContent, key = norm(raw);
    if (key && Object.prototype.hasOwnProperty.call(AR, key)) {
      const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
      n.textContent = lead + AR[key] + tail;
    }
    return;
  }
  if (n.nodeType !== 1 || n.closest && n.closest("script,style,[data-notr]")) return;
  if (n.hasAttribute("data-tr")) {
    const key = norm(n.innerHTML);
    if (Object.prototype.hasOwnProperty.call(AR_HTML, key)) { n.innerHTML = AR_HTML[key]; return; }
  }
  for (const a of ["placeholder", "aria-label", "title", "alt"]) {
    const v = n.getAttribute(a); if (v && Object.prototype.hasOwnProperty.call(AR, norm(v))) n.setAttribute(a, AR[norm(v)]);
  }
  if (n.tagName === "OPTION" || n.childNodes.length) for (const c of [...n.childNodes]) trNode(c);
}

if (LANG === "ar") {
  new MutationObserver(ms => { for (const m of ms) {
    if (m.type === "characterData") trNode(m.target);
    else for (const a of m.addedNodes) trNode(a);
  } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener("DOMContentLoaded", () => {
    trNode(document.body);
    document.title = t(document.title);
    const d = document.querySelector('meta[name="description"]'); if (d) d.content = t(d.content);
  });
}

/* ---------- the language button in the menu bar ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector("nav.top .wrap"); if (!wrap) return;
  const b = document.createElement("button");
  b.type = "button"; b.className = "langBtn"; b.setAttribute("data-notr", "");
  b.lang = LANG === "ar" ? "en" : "ar";
  b.textContent = LANG === "ar" ? "English" : "عربي";
  b.setAttribute("aria-label", LANG === "ar" ? "Switch to English" : "التحويل للعربي");
  b.addEventListener("click", () => { try { localStorage.setItem("mezanety-lang", LANG === "ar" ? "en" : "ar"); } catch (e) {} location.reload(); });
  wrap.appendChild(b);
});

/* ---------- names, steps and labels in the data (called at the end of data.js) ---------- */
const MONTHS_AR = { Nov: "نوفمبر", November: "نوفمبر", Aug: "أغسطس", Sep: "سبتمبر", Oct: "أكتوبر" };
const arDate = s => s.replace(/\b(November|Nov|Aug|Sep|Oct)\b/g, m => MONTHS_AR[m]);
function localizeData() {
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
