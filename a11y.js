/* Mezanety accessibility menu, kept simple on purpose: one short list, no tabs.
   - Themes for colour blindness, by name: Protanopia, Deuteranopia, Tritanopia, Achromatopsia.
   - Text size, and four switches: high contrast, easy-to-read font, stop animations, read aloud.
   - The round button in the bottom corner opens it; Alt+A works from anywhere.
   - Settings are remembered in this browser and applied on every page.
   - Loaded in <head> right after the language files, so settings apply before the page paints. */
const MZA11Y = (() => {
  const KEY = "mz-a11y", doc = document.documentElement;
  const DEF = { cb: 0, fontSize: 0, contrast: 0, font: 0, stopAnim: 0, read: 0 };
  let S = { ...DEF };
  try {   // only the settings that are in the menu now; anything saved by the older, longer menu is dropped
    const old = JSON.parse(localStorage.getItem(KEY) || "{}");
    for (const k in DEF) S[k] = k === "cb" || k === "fontSize" ? Math.min(4, Math.max(0, +old[k] || 0)) : old[k] ? 1 : 0;
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const L = typeof LANG === "string" ? LANG : "en";

  /* ---------- the words, in Arabic and French (English is the key) ---------- */
  const W = {
    "Accessibility": ["إمكانية الوصول", "Accessibilité"],
    "Open the accessibility menu (Alt+A)": ["افتح قائمة إمكانية الوصول (Alt+A)", "Ouvrir le menu d'accessibilité (Alt+A)"],
    "Close": ["قفل", "Fermer"], "Reset": ["رجّع الأصلي", "Réinitialiser"], "Settings are back to normal": ["كل حاجة رجعت زي الأول", "Réglages réinitialisés"],
    "Themes": ["الثيمات", "Thèmes"],
    "Normal colours": ["الألوان العادية", "Couleurs normales"], "The usual Mezanety look": ["شكل ميزانيتي العادي", "L'apparence habituelle de Mezanety"],
    "Protanopia": ["بروتانوبيا", "Protanopie"], "Hard to see red": ["صعوبة في رؤية الأحمر", "Difficulté à voir le rouge"],
    "Deuteranopia": ["ديوترانوبيا", "Deutéranopie"], "Hard to see green": ["صعوبة في رؤية الأخضر", "Difficulté à voir le vert"],
    "Tritanopia": ["تريتانوبيا", "Tritanopie"], "Hard to see blue": ["صعوبة في رؤية الأزرق", "Difficulté à voir le bleu"],
    "Achromatopsia": ["أكروماتوبسيا", "Achromatopsie"], "No colours, only light and dark": ["من غير ألوان، فاتح وغامق بس", "Sans couleurs, seulement clair et foncé"],
    "Text size": ["حجم الخط", "Taille du texte"], "Smaller text": ["خط أصغر", "Texte plus petit"], "Bigger text": ["خط أكبر", "Texte plus grand"],
    "High contrast": ["تباين عالي", "Contraste élevé"], "Easy-to-read font": ["خط سهل القراية", "Police facile à lire"],
    "Stop animations": ["وقّف الحركة", "Arrêter les animations"], "Read aloud": ["قراية بصوت عالي", "Lecture à voix haute"], "Click any text to hear it": ["دوس على أي كلام عشان تسمعه", "Cliquez sur un texte pour l'entendre"],
    "On": ["شغّال", "Activé"], "Off": ["مقفول", "Désactivé"],
  };
  const w = s => (W[s] && L === "ar" ? W[s][0] : W[s] && L === "fr" ? W[s][1] : s);

  /* ---------- the looks: one style sheet, switched by classes on <html> ---------- */
  const X = ":not(.mzA):not(.mzA *)";   // never restyle the menu itself
  const CSS = `
html.a-font body *${X}{font-family:Lexend,"IBM Plex Sans Arabic",Verdana,sans-serif!important;line-height:1.6;word-spacing:.08em}
html.a-hc{--muted:var(--ink)!important}
html.a-hc body a${X}:not(.btn){text-decoration:underline;text-underline-offset:3px}
html.a-still *,html.a-still *::before,html.a-still *::after{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}
html.a-read body :is(p,li,h1,h2,h3,h4,h5,h6,td,th,a,button,label,span,figcaption,dd,dt)${X}{cursor:help}
.a-speaking{background:#fff3c4!important;color:#1a1300!important;outline:3px solid #ffbf00!important}
.mzA[hidden]{display:none!important}
.mzA-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mzA-fab{position:fixed;z-index:9989;bottom:18px;inset-inline-start:18px;width:58px;height:58px;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer;
  background:#1554c0;color:#fff;box-shadow:0 14px 30px -12px rgba(10,40,110,.75),inset 0 0 0 2px rgba(255,255,255,.55);transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
.mzA-fab:hover{transform:translateY(-2px) scale(1.04)}.mzA-fab:active{transform:scale(.96)}
.mzA-fab:focus-visible{outline:4px solid #ffbf00;outline-offset:3px}
.mzA-fab.on{background:#0d3a8a}
@media(max-width:760px){.mzA-fab{width:52px;height:52px;bottom:calc(86px + env(safe-area-inset-bottom,0px));inset-inline-start:12px}}
body:has(.links.open) .mzA-fab,body:has(.langMenu.show) .mzA-fab,body:has(dialog[open]) .mzA-fab,body:has(.aiPanel:not([hidden])) .mzA-fab:not(.on){opacity:0;pointer-events:none}
@media print{.mzA{display:none!important}}
.mzA-panel{position:fixed;z-index:9990;bottom:88px;inset-inline-start:18px;width:min(350px,calc(100vw - 24px));max-height:calc(100dvh - 110px);display:flex;flex-direction:column;
  background:var(--bg,#fff);color:var(--ink,#111);border:1px solid var(--line,#ddd);border-radius:20px;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);
  font:15px/1.4 "IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:normal;word-spacing:normal;text-align:start;overflow:hidden;animation:mzAin .22s cubic-bezier(.2,.8,.2,1) both}
@keyframes mzAin{from{opacity:0;transform:translateY(12px) scale(.98)}}
@media(max-width:760px){.mzA-panel{inset-inline:8px;width:auto;bottom:calc(8px + env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 16px)}}
.mzA-panel header{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 18px;padding-inline:18px 8px;border-bottom:1px solid var(--line,#ddd)}
.mzA-panel h2{flex:1;margin:0;font:700 17px/1.2 "IBM Plex Sans Arabic",system-ui,sans-serif;color:inherit}
.mzA-ib{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;border:0;background:transparent;color:inherit;cursor:pointer}
.mzA-ib:hover{background:var(--surface,#eee)}
.mzA-body{overflow:auto;padding:12px 10px 10px;overscroll-behavior:contain}
.mzA-panel h3{margin:0 8px 6px;font:700 14px/1.3 "IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:0;text-transform:none;color:inherit}
.mzA-row{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:4px 8px;border:0;border-radius:12px;background:transparent;color:inherit;font:inherit;text-align:start}
button.mzA-row{cursor:pointer}button.mzA-row:hover{background:var(--surface,#eee)}
.mzA-row>span{flex:1;display:grid;min-width:0}.mzA-row b{font-weight:600;font-size:15px}.mzA-row small{font-size:13px;color:var(--muted,#555)}
.mzA-row .c{flex:none;display:flex;width:36px;height:24px;border-radius:7px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}.mzA-row .c i{flex:1}
.mzA-row .r{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid var(--muted,#777)}
.mzA-row[aria-checked=true] .r{border:7px solid #1554c0;background:#fff}
.mzA-row[role=radio][aria-checked=true]{background:rgba(21,84,192,.13)}
.mzA-row .sw{flex:none;width:44px;height:26px;border-radius:999px;background:#7d8590;position:relative;transition:background .15s}
.mzA-row .sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:inset-inline-start .15s}
.mzA-row[aria-checked=true] .sw{background:#1554c0}.mzA-row[aria-checked=true] .sw::after{inset-inline-start:21px}
.mzA-body hr{margin:10px 8px;border:0;border-top:1px solid var(--line,#ddd)}
.mzA-size{display:flex;align-items:center;gap:4px}.mzA-size output{min-width:52px;text-align:center;font-weight:600;font-variant-numeric:tabular-nums}
.mzA-size button{width:44px;height:40px;border-radius:10px;border:1.5px solid var(--line,#ccc);background:var(--card,#fff);color:inherit;font:700 15px/1 "IBM Plex Sans Arabic",system-ui,sans-serif;cursor:pointer}
.mzA-size button:last-child{font-size:20px}.mzA-size button:hover:not(:disabled){border-color:#1554c0}.mzA-size button:disabled{opacity:.4;cursor:default}
.mzA-reset{display:block;width:calc(100% - 16px);min-height:44px;margin:10px 8px 4px;border-radius:12px;border:1.5px solid var(--line,#ccc);background:var(--card,#fff);color:inherit;font:600 15px/1 "IBM Plex Sans Arabic",system-ui,sans-serif;cursor:pointer}
.mzA-reset:hover{border-color:#1554c0}
.mzA-panel button:focus-visible{outline:3px solid #ffbf00;outline-offset:1px}
.mzA-tip{position:fixed;z-index:9996;top:16px;left:50%;transform:translateX(-50%);max-width:90vw;padding:10px 18px;border-radius:999px;background:#111;color:#fff;font:600 14.5px/1.3 "IBM Plex Sans Arabic",system-ui,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);pointer-events:none}
`;
  /* colour-blind correction: colours are moved so the lost difference shows up in channels the eye still sees */
  const CB = ["", "1 0 0 0 0 .479 .477 .044 0 0 .597 -.689 1.091 0 0 0 0 0 1 0", "1 0 0 0 0 .163 .725 .112 0 0 .455 -.645 1.191 0 0 0 0 0 1 0", ".741 -.407 .666 0 0 .075 .585 .340 0 0 0 0 1 0 0 0 0 0 1 0"];
  const THEMES = [   // name, what it helps with, the two colours that get mixed up
    ["Normal colours", "The usual Mezanety look", "#d62728", "#2ca02c", "#1f77b4"],
    ["Protanopia", "Hard to see red", "#d62728", "#5a3b00"],
    ["Deuteranopia", "Hard to see green", "#2ca02c", "#b5651d"],
    ["Tritanopia", "Hard to see blue", "#1f77b4", "#2ca08c"],
    ["Achromatopsia", "No colours, only light and dark", "#222", "#999", "#eee"],
  ];
  const SWITCHES = [["contrast", "High contrast"], ["font", "Easy-to-read font"], ["stopAnim", "Stop animations"], ["read", "Read aloud", "Click any text to hear it"]];

  const style = document.createElement("style"); style.id = "mzA11yCss"; style.textContent = CSS;
  (document.head || doc).appendChild(style);

  /* ---------- turning the settings into classes and filters ---------- */
  const fontLink = () => {
    if (document.getElementById("mzA11yFont")) return;
    const l = document.createElement("link"); l.id = "mzA11yFont"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap";
    document.head.appendChild(l);
  };
  function apply() {
    const c = doc.classList;
    c.toggle("a-font", !!S.font); if (S.font) fontLink();
    c.toggle("a-hc", !!S.contrast); c.toggle("a-still", !!S.stopAnim); c.toggle("a-read", !!S.read);
    const f = [];
    if (S.contrast) f.push("contrast(1.35)");
    if (S.cb === 4) f.push("grayscale(1)", "contrast(1.15)"); else if (S.cb) f.push(`url(#mzCb${S.cb})`);
    doc.style.filter = f.join(" ");
    scaleText();
    if (S.stopAnim) document.querySelectorAll("video").forEach(v => { try { v.pause(); } catch (e) {} });
  }

  /* text size: each element that sets its own size is scaled; children that only inherit follow along */
  const ORIG = new WeakMap(), SCALE = [1, 1.15, 1.3, 1.5, 1.75];
  const skipEl = el => !el || el.closest(".mzA,svg,script,style,head,noscript,nav.top,.tabbar");
  let curScale = 0;
  function scaleText() {
    const k = SCALE[S.fontSize] || 1;
    if (!document.body || (curScale === S.fontSize && !scaleText.force)) return;
    scaleText.force = false;
    const els = [document.body, ...document.body.querySelectorAll("*")].filter(e => !skipEl(e));
    if (curScale === 0) { for (const e of els) if (!ORIG.has(e)) { const own = parseFloat(getComputedStyle(e).fontSize), p = e.parentElement; ORIG.set(e, { px: own, inherit: e !== document.body && p && Math.abs(own - parseFloat(getComputedStyle(p).fontSize)) < .1, inline: e.style.fontSize }); } }
    for (const e of els) { const o = ORIG.get(e); if (!o || o.inherit) continue; e.style.fontSize = k === 1 ? o.inline : o.px * k + "px"; }
    curScale = S.fontSize;
  }
  // new parts of the page (plans, recipes, prices) get the same size
  const newNodes = ms => {
    if (!S.fontSize) return; const k = SCALE[S.fontSize];
    for (const m of ms) for (const n of m.addedNodes) {
      if (n.nodeType !== 1 || skipEl(n)) continue;
      for (const e of [n, ...n.querySelectorAll("*")]) {
        if (ORIG.has(e) || skipEl(e)) continue;
        const own = parseFloat(getComputedStyle(e).fontSize), p = e.parentElement, pp = p ? parseFloat(getComputedStyle(p).fontSize) : own;
        const inherit = Math.abs(own - pp) < .1;
        ORIG.set(e, { px: inherit ? own / k : own, inherit, inline: e.style.fontSize });
        if (!inherit) e.style.fontSize = own * k + "px";
      }
    }
  };

  /* ---------- stop animations: also for animations started from code ---------- */
  const realAnimate = Element.prototype.animate;
  if (realAnimate) Element.prototype.animate = function (k, o) {
    if (S.stopAnim && !(this.closest && this.closest(".mzA"))) o = typeof o === "number" ? 1 : { ...(o || {}), duration: 1, delay: 0, iterations: 1 };
    return realAnimate.call(this, k, o);
  };
  const realMM = window.matchMedia && window.matchMedia.bind(window);
  if (realMM) window.matchMedia = q => (S.stopAnim && /prefers-reduced-motion:\s*reduce/.test(q)) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : realMM(q);

  /* ---------- speaking ---------- */
  const synth = window.speechSynthesis, VL = L === "ar" ? "ar-EG" : L === "fr" ? "fr-FR" : "en-US";
  let speakingEl = null;
  const voice = () => { const vs = synth ? synth.getVoices() : []; return vs.find(v => v.lang === VL) || vs.find(v => v.lang.startsWith(VL.slice(0, 2))); };
  function say(text, el, then) {
    if (!synth || !text) return;
    synth.cancel(); if (speakingEl) speakingEl.classList.remove("a-speaking");
    const parts = String(text).replace(/\s+/g, " ").match(/[^.!?؟…\n]{1,220}[.!?؟…]?/g) || [text];
    speakingEl = el || null; if (el) el.classList.add("a-speaking");
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.trim()); u.lang = VL; const v = voice(); if (v) u.voice = v; u.rate = 1;
      if (i === parts.length - 1) u.onend = () => { if (el) el.classList.remove("a-speaking"); if (then) then(); };
      synth.speak(u);
    });
  }
  const stopSay = () => { if (synth) synth.cancel(); if (speakingEl) speakingEl.classList.remove("a-speaking"); };
  const nameOf = el => (el.getAttribute("aria-label") || el.alt || el.title || el.innerText || el.value || el.placeholder || "").trim();
  document.addEventListener("click", e => {
    if (!S.read || e.target.closest(".mzA")) return;
    const el = e.target.closest("p,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th,figcaption,dd,dt,img,span,div");
    if (el) say(nameOf(el), el);
  }, true);
  document.addEventListener("focusin", e => { if (S.read && !e.target.closest(".mzA")) { const el = e.target; say(nameOf(el) || (el.labels && el.labels[0] ? el.labels[0].innerText : ""), null); } });

  /* ---------- announcements for screen readers ---------- */
  let live;
  const announce = msg => { if (!live) return; live.textContent = ""; setTimeout(() => { live.textContent = msg; }, 30); showTip(msg); };
  let tip, tipT;
  const showTip = msg => { if (!tip) return; tip.textContent = msg; tip.hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 2600); };

  /* ---------- the menu ---------- */
  const ico = (d, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PERSON = '<circle cx="12" cy="4.5" r="2"/><path d="M4 8.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.7v4.8M12 14.5l-3.2 6.5M12 14.5l3.2 6.5"/>';
  let fab, panel;
  const $ = s => panel.querySelector(s), $$ = s => [...panel.querySelectorAll(s)];
  function build() {
    if (fab) return;
    const add = (tag, cls) => { const e = document.createElement(tag); e.className = "mzA " + cls; document.body.appendChild(e); return e; };
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");   // the colour blind filters live in a hidden SVG
    svg.setAttribute("aria-hidden", "true"); svg.setAttribute("class", "mzA"); svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    svg.innerHTML = CB.slice(1).map((m, i) => `<filter id="mzCb${i + 1}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${m}"/></filter>`).join("");
    document.body.appendChild(svg);
    live = add("div", "mzA-sr"); live.setAttribute("aria-live", "polite");
    tip = add("div", "mzA-tip"); tip.hidden = true; tip.setAttribute("aria-hidden", "true");
    fab = add("button", "mzA-fab"); fab.type = "button"; fab.innerHTML = ico(PERSON, 30); fab.title = w("Accessibility") + " (Alt+A)";
    for (const [k, v] of [["aria-haspopup", "dialog"], ["aria-expanded", "false"], ["aria-controls", "mzA11yPanel"], ["aria-label", w("Open the accessibility menu (Alt+A)")]]) fab.setAttribute(k, v);
    panel = add("div", "mzA-panel"); panel.id = "mzA11yPanel"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "mzA11yT"); panel.setAttribute("data-notr", "");
    panel.innerHTML = `
      <header><h2 id="mzA11yT">${w("Accessibility")}</h2><button type="button" class="mzA-ib" data-act="close" aria-label="${w("Close")}">${ico('<path d="M6 6l12 12M18 6L6 18"/>', 22)}</button></header>
      <div class="mzA-body">
        <h3 id="mzAcb">${w("Themes")}</h3>
        <div role="radiogroup" aria-labelledby="mzAcb">${THEMES.map(([n, d, ...c], i) => `<button type="button" role="radio" class="mzA-row" data-cb="${i}">
          <span class="c" aria-hidden="true" style="flex:none;display:flex">${c.map(x => `<i style="background:${x}"></i>`).join("")}</span><span><b>${w(n)}</b><small>${w(d)}</small></span><i class="r" aria-hidden="true"></i></button>`).join("")}</div>
        <hr>
        <div class="mzA-row" role="group" aria-label="${w("Text size")}"><span><b>${w("Text size")}</b></span>
          <div class="mzA-size"><button type="button" data-size="-1" aria-label="${w("Smaller text")}">A</button><output></output><button type="button" data-size="1" aria-label="${w("Bigger text")}">A</button></div></div>
        ${SWITCHES.map(([k, n, d]) => `<button type="button" role="switch" class="mzA-row" data-k="${k}"><span><b>${w(n)}</b>${d ? `<small>${w(d)}</small>` : ""}</span><i class="sw" aria-hidden="true"></i></button>`).join("")}
        <button type="button" class="mzA-reset" data-act="reset">${w("Reset")}</button>
      </div>`;
    fab.addEventListener("click", () => toggle());
    panel.addEventListener("click", onPanel);
    panel.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.stopPropagation(); toggle(false); return; }
      const r = e.target.closest("[role=radio]"), step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (r && step) { e.preventDefault(); const n = (+r.dataset.cb + step + THEMES.length) % THEMES.length, b = $(`[data-cb="${n}"]`); b.click(); b.focus(); }
    });
    sync(); apply();
  }
  function toggle(open = panel.hidden) {
    panel.hidden = !open; fab.setAttribute("aria-expanded", open); fab.classList.toggle("on", open);
    if (open) { $('[data-act="close"]').focus(); document.dispatchEvent(new CustomEvent("mz-menu", { detail: "a11y" })); } else fab.focus();
  }
  document.addEventListener("mz-menu", e => { if (e.detail !== "a11y" && panel && !panel.hidden) toggle(false); });
  function sync() {
    for (const b of $$("[data-cb]")) { const on = +b.dataset.cb === S.cb; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; }
    for (const b of $$("[data-k]")) b.setAttribute("aria-checked", !!S[b.dataset.k]);
    $("output").textContent = Math.round(SCALE[S.fontSize] * 100) + "%";
    $('[data-size="-1"]').disabled = !S.fontSize; $('[data-size="1"]').disabled = S.fontSize === SCALE.length - 1;
  }
  function done(msg) { scaleText.force = true; save(); apply(); sync(); announce(msg); }
  function onPanel(e) {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.cb) { S.cb = +d.cb; done(w(THEMES[S.cb][0])); }
    else if (d.size) { S.fontSize = Math.min(SCALE.length - 1, Math.max(0, S.fontSize + +d.size)); done(`${w("Text size")}: ${Math.round(SCALE[S.fontSize] * 100)}%`); if (b.disabled) $(`[data-size="${-d.size}"]`).focus(); }
    else if (d.k) { S[d.k] = S[d.k] ? 0 : 1; if (!S.read) stopSay(); done(`${b.querySelector("b").textContent}: ${w(S[d.k] ? "On" : "Off")}`); }
    else if (d.act === "reset") { stopSay(); S = { ...DEF }; done(w("Settings are back to normal")); }
    else if (d.act === "close") toggle(false);
  }
  document.addEventListener("keydown", e => { if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyA") { e.preventDefault(); build(); toggle(); } });

  /* ---------- start ---------- */
  apply();   // classes and filters right away, before the page shows
  const start = () => { build(); new MutationObserver(newNodes).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  addEventListener("load", () => { if (S.fontSize && curScale !== S.fontSize) { scaleText.force = true; scaleText(); } });
  return { open: () => { build(); toggle(true); }, settings: () => ({ ...S }) };
})();
