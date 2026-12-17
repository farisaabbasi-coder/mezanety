/* Mezanety accessibility menu.
   - A round button in the bottom-left corner (bottom-right in Arabic, where the AI helper sits on the left) opens the menu.
   - Alt+A opens and closes it from anywhere, even when the button is hidden.
   - Every setting is remembered in this browser and applied on every page.
   - Loaded in <head> right after the language files, so settings apply before the page paints. */
const MZA11Y = (() => {
  const KEY = "mz-a11y", doc = document.documentElement;
  const DEF = {
    fontSize: 0, font: 0, lineH: 0, letterS: 0, wordS: 0, align: 0, bold: 0, magnifier: 0, titles: 0, links: 0,
    contrast: 0, sat: 0, cb: 0, txtC: "", headC: "", bgC: "",
    hideImg: 0, stopAnim: 0, guide: 0, mask: 0, cursor: 0, focus: 0, hover: 0,
    kbd: 0, scan: 0, vkb: 0, read: 0, big: 0, profiles: []
  };
  let S = { ...DEF };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const L = typeof LANG === "string" ? LANG : "en";
  const tr = s => (typeof t === "function" ? t(s) : s);

  /* ---------- the words, in Arabic and French (English is the key) ---------- */
  const W = {
    "Accessibility": ["إمكانية الوصول", "Accessibilité"],
    "Accessibility menu": ["قائمة إمكانية الوصول", "Menu d'accessibilité"],
    "Open the accessibility menu (Alt+A)": ["افتح قائمة إمكانية الوصول (Alt+A)", "Ouvrir le menu d'accessibilité (Alt+A)"],
    "Close": ["قفل", "Fermer"],
    "Reset all": ["رجّع كل حاجة", "Tout réinitialiser"],
    "Bigger menu": ["قائمة أكبر", "Menu plus grand"],
    "Settings are saved in this browser and work on every page.": ["الإعدادات بتتحفظ في المتصفح ده وبتشتغل في كل الصفحات.", "Les réglages sont enregistrés dans ce navigateur et s'appliquent à toutes les pages."],
    "Quick profiles": ["إعدادات جاهزة", "Profils rapides"],
    "Seizure safe": ["آمن لنوبات الصرع", "Sans risque d'épilepsie"], "Stops motion and tones down colours": ["بيوقف الحركة ويهدّي الألوان", "Arrête les animations et adoucit les couleurs"],
    "Low vision": ["ضعف النظر", "Basse vision"], "Bigger text, clearer font, big cursor": ["خط أكبر وأوضح ومؤشر كبير", "Texte plus grand, police claire, grand curseur"],
    "ADHD friendly": ["مناسب لتشتت الانتباه", "Adapté au TDAH"], "Reading mask, no motion": ["قناع قراءة وبدون حركة", "Masque de lecture, sans animation"],
    "Cognitive": ["صعوبات الفهم", "Cognitif"], "Clear font, highlighted titles and links": ["خط واضح وعناوين ولينكات متعلّمة", "Police claire, titres et liens surlignés"],
    "Dyslexia": ["عسر القراءة", "Dyslexie"], "Dyslexia font and wider spacing": ["خط لعسر القراءة ومسافات أوسع", "Police dyslexie et espacement plus large"],
    "Keyboard only": ["الكيبورد بس", "Clavier seulement"], "Strong focus and shortcut keys": ["تحديد واضح واختصارات", "Focus visible et raccourcis"],
    "Blind / screen reader": ["كفيف / قارئ شاشة", "Aveugle / lecteur d'écran"], "Reads aloud what you focus or click": ["بيقرا بصوت عالي اللي بتختاره", "Lit à voix haute ce que vous sélectionnez"],
    "Text": ["النص", "Texte"],
    "Text size": ["حجم الخط", "Taille du texte"], "Readable font": ["خط سهل القراية", "Police lisible"], "Dyslexia font": ["خط عسر القراءة", "Police dyslexie"],
    "Line height": ["المسافة بين السطور", "Interligne"], "Letter spacing": ["المسافة بين الحروف", "Espacement des lettres"], "Word spacing": ["المسافة بين الكلمات", "Espacement des mots"],
    "Align text": ["محاذاة النص", "Aligner le texte"], "Start": ["البداية", "Début"], "Centre": ["الوسط", "Centre"], "End": ["النهاية", "Fin"], "Justify": ["ضبط", "Justifier"],
    "Bold text": ["خط عريض", "Texte en gras"], "Text magnifier": ["مكبّر النص", "Loupe de texte"], "Highlight titles": ["علّم العناوين", "Surligner les titres"], "Highlight links": ["علّم اللينكات", "Surligner les liens"],
    "Colour": ["الألوان", "Couleurs"],
    "Contrast": ["التباين", "Contraste"], "Dark": ["غامق", "Sombre"], "Light": ["فاتح", "Clair"], "High": ["عالي", "Élevé"], "Invert": ["عكس الألوان", "Inverser"],
    "Saturation": ["تشبّع الألوان", "Saturation"], "Low": ["قليل", "Faible"], "Monochrome": ["أبيض وأسود", "Monochrome"],
    "Colour blindness": ["عمى الألوان", "Daltonisme"], "Red-blind (protanopia)": ["ضعف الأحمر (بروتانوبيا)", "Rouge (protanopie)"], "Green-blind (deuteranopia)": ["ضعف الأخضر (ديوترانوبيا)", "Vert (deutéranopie)"], "Blue-blind (tritanopia)": ["ضعف الأزرق (تريتانوبيا)", "Bleu (tritanopie)"],
    "Red-blind": ["ضعف الأحمر", "Rouge"], "Green-blind": ["ضعف الأخضر", "Vert"], "Blue-blind": ["ضعف الأزرق", "Bleu"],
    "Colours are shifted so red, green and blue are easier to tell apart.": ["الألوان بتتغير شوية عشان الأحمر والأخضر والأزرق يبانوا مختلفين أكتر.", "Les couleurs sont ajustées pour mieux distinguer le rouge, le vert et le bleu."],
    "Text colour": ["لون النص", "Couleur du texte"], "Title colour": ["لون العناوين", "Couleur des titres"], "Background colour": ["لون الخلفية", "Couleur de fond"], "Default": ["الأصلي", "Par défaut"],
    "Reading & navigation": ["القراية والتنقّل", "Lecture et navigation"],
    "Stop animations": ["وقّف الحركة", "Arrêter les animations"], "Hide images": ["اخفي الصور", "Masquer les images"], "Reading guide": ["مسطرة القراية", "Guide de lecture"], "Reading mask": ["قناع القراية", "Masque de lecture"],
    "Big cursor": ["مؤشر كبير", "Grand curseur"], "Black": ["أسود", "Noir"], "White": ["أبيض", "Blanc"], "Highlight focus": ["علّم العنصر المختار", "Surligner le focus"], "Highlight on hover": ["علّم تحت الماوس", "Surligner au survol"],
    "Page structure": ["هيكل الصفحة", "Structure de la page"], "Headings": ["العناوين", "Titres"], "Landmarks": ["أقسام الصفحة", "Repères"], "Links": ["اللينكات", "Liens"],
    "Keyboard & voice": ["الكيبورد والصوت", "Clavier et voix"],
    "Keyboard navigation": ["التنقّل بالكيبورد", "Navigation au clavier"], "One-key mode": ["وضع زرار واحد", "Mode une touche"], "Slow": ["بطيء", "Lent"], "Normal": ["عادي", "Normal"], "Fast": ["سريع", "Rapide"],
    "On-screen keyboard": ["كيبورد على الشاشة", "Clavier à l'écran"], "Read aloud": ["قراية بصوت عالي", "Lecture à voix haute"], "Read the page": ["اقرا الصفحة", "Lire la page"], "Stop reading": ["وقّف القراية", "Arrêter la lecture"],
    "Keyboard shortcuts": ["اختصارات الكيبورد", "Raccourcis clavier"],
    "Alt+A: open or close this menu": ["Alt+A: افتح أو اقفل القائمة دي", "Alt+A : ouvrir ou fermer ce menu"],
    "H / Shift+H: next / previous heading": ["H / Shift+H: العنوان الجاي / اللي فات", "H / Maj+H : titre suivant / précédent"],
    "L: next link · B: next button · F: next form field": ["L: اللينك الجاي · B: الزرار الجاي · F: الخانة الجاية", "L : lien suivant · B : bouton suivant · F : champ suivant"],
    "M: main content · N: menu · S: page structure": ["M: المحتوى · N: القائمة · S: هيكل الصفحة", "M : contenu · N : menu · S : structure de la page"],
    "Shortcut letters work when Keyboard navigation is on.": ["حروف الاختصار بتشتغل لما التنقّل بالكيبورد يكون شغّال.", "Les lettres fonctionnent quand la navigation au clavier est activée."],
    "One-key mode: the highlight moves by itself; press Space or Enter to choose. Esc pauses it.": ["وضع زرار واحد: التحديد بيتحرك لوحده، دوس Space أو Enter عشان تختار. Esc بيوقفه.", "Mode une touche : la sélection avance seule ; appuyez sur Espace ou Entrée pour choisir. Échap met en pause."],
    "Accessibility statement": ["بيان إمكانية الوصول", "Déclaration d'accessibilité"],
    "We want everyone to be able to plan meals on Mezanety, including people who use a keyboard, a screen reader, or need bigger text or different colours. The site works in English, Arabic and French, follows the WCAG 2.2 guidelines where we can, and respects your device's reduced-motion setting. If something is hard to use, please tell us on the Contact page.": ["عايزين أي حد يقدر يخطط أكله على ميزانيتي، ومنهم اللي بيستخدموا الكيبورد أو قارئ الشاشة أو محتاجين خط أكبر أو ألوان مختلفة. الموقع شغّال بالعربي والإنجليزي والفرنساوي، وبنمشي على إرشادات WCAG 2.2 على قد ما نقدر، وبنحترم إعداد تقليل الحركة في جهازك. لو فيه حاجة صعبة، قولنا في صفحة تواصل معانا.", "Nous voulons que chacun puisse planifier ses repas sur Mezanety, y compris les personnes qui utilisent un clavier, un lecteur d'écran, ou qui ont besoin d'un texte plus grand ou d'autres couleurs. Le site fonctionne en anglais, en arabe et en français, suit les règles WCAG 2.2 autant que possible et respecte le réglage « réduire les animations » de votre appareil. Si quelque chose est difficile à utiliser, dites-le-nous sur la page Contact."],
    "Hide this button": ["اخفي الزرار ده", "Masquer ce bouton"], "Button hidden. Press Alt+A to open the menu.": ["الزرار اتخفى. دوس Alt+A عشان تفتح القائمة.", "Bouton masqué. Appuyez sur Alt+A pour ouvrir le menu."],
    "On": ["شغّال", "Activé"], "Off": ["مقفول", "Désactivé"], "All settings reset": ["كل الإعدادات رجعت زي الأول", "Tous les réglages sont réinitialisés"],
    "No headings on this page": ["مفيش عناوين في الصفحة دي", "Aucun titre sur cette page"], "Main content": ["المحتوى الأساسي", "Contenu principal"], "Menu": ["القائمة", "Menu"], "Footer": ["آخر الصفحة", "Pied de page"],
    "No more": ["مفيش تاني", "Plus rien"], "heading": ["عنوان", "titre"], "link": ["لينك", "lien"], "button": ["زرار", "bouton"], "field": ["خانة", "champ"],
    "Space": ["مسافة", "Espace"], "Hide keyboard": ["اخفي الكيبورد", "Masquer le clavier"], "Level": ["مستوى", "Niveau"],
  };
  const w = s => (W[s] ? (L === "ar" ? W[s][0] : L === "fr" ? W[s][1] : s) : tr(s));

  /* ---------- the looks: one style sheet, switched by classes on <html> ---------- */
  const X = ":not(.mzA):not(.mzA *):not(.mzVK):not(.mzVK *)";   // never restyle the menu itself
  const CSS = `
html.a-lh1 body *${X}{line-height:1.8!important}html.a-lh2 body *${X}{line-height:2.1!important}html.a-lh3 body *${X}{line-height:2.5!important}
html.a-ls1 body *${X}{letter-spacing:.06em!important}html.a-ls2 body *${X}{letter-spacing:.12em!important}html.a-ls3 body *${X}{letter-spacing:.2em!important}
html[lang^=ar].a-ls1 body *${X},html[lang^=ar].a-ls2 body *${X},html[lang^=ar].a-ls3 body *${X}{letter-spacing:normal!important}
html.a-ws1 body *${X}{word-spacing:.16em!important}html.a-ws2 body *${X}{word-spacing:.32em!important}html.a-ws3 body *${X}{word-spacing:.6em!important}
html.a-al1 body *${X}{text-align:start!important}html.a-al2 body *${X}{text-align:center!important}html.a-al3 body *${X}{text-align:end!important}html.a-al4 body :is(p,li,dd,blockquote,td)${X}{text-align:justify!important}
html.a-f1 body *${X}{font-family:"Atkinson Hyperlegible","IBM Plex Sans Arabic",Verdana,sans-serif!important}
html.a-f2 body *${X}{font-family:Lexend,"IBM Plex Sans Arabic",Verdana,sans-serif!important;word-spacing:.12em}
html.a-bold body *${X}{font-weight:700!important}
html.a-titles body :is(h1,h2,h3,h4,h5,h6,[role=heading])${X}{outline:3px solid #0a58ca!important;outline-offset:4px;background:rgba(10,88,202,.08)!important;border-radius:6px}
html.a-links body a${X}{text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:3px;outline:2px solid #ffbf00!important;outline-offset:2px;background:#fff3c4!important;color:#1a1300!important;border-radius:4px}
html.a-c1 body,html.a-c1 body *${X}{background-color:#000!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important;background-image:none!important}
html.a-c1 body a${X},html.a-c1 body a *${X}{color:#ffeb3b!important}html.a-c1 body :is(button,input,select,textarea,.btn)${X}{border:2px solid #fff!important}
html.a-c2 body,html.a-c2 body *${X}{background-color:#fff!important;color:#000!important;border-color:#000!important;text-shadow:none!important;box-shadow:none!important;background-image:none!important}
html.a-c2 body a${X},html.a-c2 body a *${X}{color:#0000c8!important}html.a-c2 body :is(button,input,select,textarea,.btn)${X}{border:2px solid #000!important}
html.a-c1 body::before,html.a-c1 body::after,html.a-c2 body::before,html.a-c2 body::after{display:none!important}
html.a-c4 body :is(img,video,picture,canvas,iframe)${X}{filter:invert(1) hue-rotate(180deg)}
html.a-txtc body :is(p,li,span,td,th,label,dd,dt,small,b,strong,em,figcaption,blockquote,div)${X}{color:var(--a-txt)!important}
html.a-headc body :is(h1,h2,h3,h4,h5,h6)${X},html.a-headc body :is(h1,h2,h3,h4,h5,h6) *${X}{color:var(--a-head)!important}
html.a-bgc body,html.a-bgc body :is(main,section,header,footer,nav,article,aside,div,.card)${X}{background-color:var(--a-bg)!important;background-image:none!important}
html.a-noimg body :is(img,picture,video,canvas,iframe)${X}{visibility:hidden!important}html.a-noimg body *${X}{background-image:none!important}
html.a-still *,html.a-still *::before,html.a-still *::after{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}
html.a-cur1,html.a-cur1 *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11.5-6.6.9 3.9 7.4-2.9 1.4-3.8-7.5L4 20z' fill='%23000' stroke='%23fff' stroke-width='1.4'/%3E%3C/svg%3E") 6 3,auto!important}
html.a-cur2,html.a-cur2 *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11.5-6.6.9 3.9 7.4-2.9 1.4-3.8-7.5L4 20z' fill='%23fff' stroke='%23000' stroke-width='1.4'/%3E%3C/svg%3E") 6 3,auto!important}
html.a-focus :focus,html.a-focus :focus-visible,html.a-kbd :focus-visible,html.a-scan .a-scanning{outline:4px solid #ffbf00!important;outline-offset:3px!important;box-shadow:0 0 0 8px #000!important;border-radius:6px}
html.a-hover body :is(a,button,input,select,textarea,label,[role=button],p,li,h1,h2,h3,h4,td,th)${X}:hover{outline:3px dashed #0a58ca!important;outline-offset:2px}
html.a-read body :is(p,li,h1,h2,h3,h4,h5,h6,td,th,a,button,label,span,figcaption,dd,dt)${X}{cursor:help}
.a-speaking{background:#fff3c4!important;color:#1a1300!important;outline:3px solid #ffbf00!important}

.mzA[hidden],.mzVK[hidden]{display:none!important}
.mzA-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mzA-fab{position:fixed;z-index:9989;bottom:18px;inset-inline-start:18px;width:58px;height:58px;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer;
  background:#1554c0;color:#fff;box-shadow:0 14px 30px -12px rgba(10,40,110,.75),inset 0 0 0 2px rgba(255,255,255,.55);transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
.mzA-fab:hover{transform:translateY(-2px) scale(1.04)}.mzA-fab:active{transform:scale(.96)}
.mzA-fab:focus-visible{outline:4px solid #ffbf00;outline-offset:3px}
.mzA-fab.on{background:#0d3a8a}
@media(max-width:760px){.mzA-fab{width:52px;height:52px;bottom:calc(86px + env(safe-area-inset-bottom,0px));inset-inline-start:12px}}
body:has(.links.open) .mzA-fab,body:has(.langMenu.show) .mzA-fab,body:has(dialog[open]) .mzA-fab,body:has(.aiPanel:not([hidden])) .mzA-fab:not(.on){opacity:0;pointer-events:none}
@media print{.mzA,.mzVK{display:none!important}}
.mzA-panel{position:fixed;z-index:9990;bottom:88px;inset-inline-start:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 110px);display:flex;flex-direction:column;
  background:var(--bg,#fff);color:var(--ink,#111);border:1px solid var(--line,#ddd);border-radius:22px;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);
  font:15px/1.45 "IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:normal;word-spacing:normal;text-align:start;overflow:hidden;animation:mzAin .22s cubic-bezier(.2,.8,.2,1) both}
@keyframes mzAin{from{opacity:0;transform:translateY(12px) scale(.98)}}
@media(max-width:760px){.mzA-panel{inset-inline:8px;width:auto;bottom:calc(8px + env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 16px)}}
.mzA-panel header{display:flex;align-items:center;gap:10px;padding:14px 14px 14px 18px;background:#1554c0;color:#fff}
.mzA-panel header h2{flex:1;margin:0;font:700 18px/1.2 "IBM Plex Sans Arabic",system-ui,sans-serif;color:#fff}
.mzA-logo{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.16)}
.mzA-ib{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;border:0;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}
.mzA-ib:hover{background:rgba(255,255,255,.26)}.mzA-ib[aria-pressed=true]{background:#fff;color:#1554c0}
.mzA-body{overflow:auto;padding:12px 14px 16px;overscroll-behavior:contain}
.mzA-top{display:flex;align-items:center;gap:12px;margin-bottom:6px}.mzA-top p{margin:0;font-size:12.5px;color:var(--muted,#555)}
.mzA-reset{display:inline-flex;align-items:center;gap:6px;flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line,#ccc);background:var(--card,#fff);color:var(--ink,#111);font:600 14px inherit;font-family:inherit;cursor:pointer}
.mzA-reset:hover{border-color:#1554c0;color:#1554c0}
.mzA-panel section{margin-top:14px}
.mzA-panel h3{margin:0 0 8px;font:700 13px/1.2 "IBM Plex Sans Arabic",system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#555)}
html[lang^=ar] .mzA-panel h3{letter-spacing:0}
.mzA-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mzA-tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:104px;padding:12px 6px 16px;border-radius:14px;border:1.5px solid var(--line,#ddd);
  background:var(--card,#fff);color:var(--ink,#111);font:600 13px/1.25 inherit;font-family:inherit;text-align:center;cursor:pointer;transition:border-color .15s,background .15s}
.mzA-tile:hover{border-color:#1554c0}
.mzA-tile.on{background:#1554c0;border-color:#1554c0;color:#fff}
.mzA-tile .v{font-weight:500;font-size:11.5px;opacity:.75}
.mzA-tile .dots{position:absolute;bottom:7px;display:flex;gap:4px}.mzA-tile .dots i{width:14px;height:4px;border-radius:2px;background:currentColor;opacity:.22}.mzA-tile .dots i.on{opacity:1}
.mzA-tile.act[aria-pressed=true]{background:#7a1d0e;border-color:#7a1d0e;color:#fff}
.mzA-prof{display:grid;gap:6px}
.mzA-prof button{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 12px;border-radius:14px;border:1.5px solid var(--line,#ddd);background:var(--card,#fff);color:var(--ink,#111);font:inherit;text-align:start;cursor:pointer}
.mzA-prof button:hover{border-color:#1554c0}
.mzA-prof button>span{flex:1;display:grid}.mzA-prof b{font-size:14.5px}.mzA-prof small{font-size:12.5px;color:var(--muted,#555)}
.mzA-prof .sw{flex:none;width:42px;height:24px;border-radius:999px;background:var(--line,#ccc);position:relative;transition:background .15s}
.mzA-prof .sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:inset-inline-start .15s}
.mzA-prof [aria-checked=true]{border-color:#1554c0}.mzA-prof [aria-checked=true] .sw{background:#1554c0}.mzA-prof [aria-checked=true] .sw::after{inset-inline-start:21px}
.mzA-cb{margin-top:10px;padding:12px;border-radius:14px;border:1.5px solid var(--line,#ddd);background:var(--card,#fff)}
.mzA-cb>span{display:flex;align-items:center;gap:8px;font-weight:700;margin-bottom:8px}
.mzA-cb>div{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.mzA-cb button{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:58px;padding:6px 4px;border-radius:10px;border:1.5px solid var(--line,#ddd);background:var(--bg,#fff);color:var(--ink,#111);font:600 12px/1.2 inherit;font-family:inherit;cursor:pointer}
.mzA-cb button[aria-checked=true]{border-color:#1554c0;background:#1554c0;color:#fff}
.mzA-cb i{width:30px;height:14px;border-radius:7px}.mzA-cb .cb1{background:linear-gradient(90deg,#d62728 50%,#2ca02c 50%)}.mzA-cb .cb2{background:linear-gradient(90deg,#2ca02c 50%,#d62728 50%)}.mzA-cb .cb3{background:linear-gradient(90deg,#1f77b4 50%,#e6c000 50%)}
.mzA-cb small{display:block;margin-top:8px;font-size:12px;color:var(--muted,#555)}
.mzA-sw{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;flex-wrap:wrap}.mzA-sw>span{font-weight:600;font-size:13.5px}
.mzA-sw>div{display:flex;gap:6px;flex-wrap:wrap}
.mzA-sw button{width:28px;height:28px;border-radius:50%;border:2px solid var(--line,#ccc);background:var(--c);cursor:pointer;padding:0}
.mzA-sw button.none{background:linear-gradient(135deg,#fff 45%,#d62728 45% 55%,#fff 55%)}
.mzA-sw button[aria-checked=true]{outline:3px solid #1554c0;outline-offset:2px}
.mzA-det{margin-top:10px;border-radius:14px;border:1.5px solid var(--line,#ddd);background:var(--card,#fff)}
.mzA-det summary{display:flex;align-items:center;gap:8px;min-height:46px;padding:0 14px;cursor:pointer;font-weight:600}
.mzA-det ul,.mzA-det p{margin:0;padding:0 16px 14px;font-size:13.5px}.mzA-det ul{list-style:none;display:grid;gap:6px}.mzA-det .muted{color:var(--muted,#555);font-size:12.5px}
.mzA-panel footer{margin-top:14px;display:grid;gap:8px}
.mzA-hide{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:12px;border:0;background:transparent;color:var(--muted,#555);font:600 13.5px inherit;font-family:inherit;cursor:pointer;text-decoration:underline}
.mzA-panel button:focus-visible,.mzA-panel summary:focus-visible,.mzA-struct button:focus-visible{outline:3px solid #ffbf00;outline-offset:2px}
.mzA-panel.big{width:min(580px,calc(100vw - 24px));font-size:18px}
.mzA-panel.big .mzA-tile{min-height:130px;font-size:16px}.mzA-panel.big .mzA-tile svg{width:34px;height:34px}.mzA-panel.big .mzA-tile .v{font-size:14px}
.mzA-panel.big .mzA-prof b{font-size:17px}.mzA-panel.big .mzA-prof small,.mzA-panel.big .mzA-top p,.mzA-panel.big .mzA-cb small{font-size:15px}.mzA-panel.big h3{font-size:15px}
.mzA-panel.big .mzA-cb button{font-size:14.5px;min-height:70px}.mzA-panel.big .mzA-sw button{width:36px;height:36px}.mzA-panel.big .mzA-det ul,.mzA-panel.big .mzA-det p{font-size:16px}
@media(max-width:420px){.mzA-grid{grid-template-columns:repeat(2,1fr)}}
.mzA-guide{position:fixed;left:0;right:0;height:14px;z-index:9980;pointer-events:none;background:rgba(255,191,0,.3);border-top:3px solid #111;border-bottom:3px solid #111}
.mzA-mask{position:fixed;left:0;right:0;z-index:9979;pointer-events:none;background:rgba(0,0,0,.62)}
.mzA-mag{position:fixed;z-index:9995;pointer-events:none;max-width:min(520px,90vw);padding:12px 18px;border-radius:14px;background:#111;color:#fff;font:600 28px/1.35 "IBM Plex Sans Arabic",system-ui,sans-serif;box-shadow:0 18px 40px -12px rgba(0,0,0,.6);border:2px solid #ffbf00}
.mzA-tip{position:fixed;z-index:9996;top:16px;left:50%;transform:translateX(-50%);max-width:90vw;padding:10px 18px;border-radius:999px;background:#111;color:#fff;font:600 14.5px/1.3 "IBM Plex Sans Arabic",system-ui,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);pointer-events:none}
.mzA-struct{position:fixed;inset:0;z-index:9993;display:grid;place-items:center;padding:16px;background:rgba(10,14,20,.5)}
.mzA-struct .box{width:min(580px,100%);max-height:82dvh;display:flex;flex-direction:column;background:var(--bg,#fff);color:var(--ink,#111);border-radius:20px;overflow:hidden;font:15px/1.4 "IBM Plex Sans Arabic",system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(0,0,0,.5)}
.mzA-struct header{display:flex;align-items:center;padding:12px 12px 12px 18px;background:#1554c0;color:#fff}.mzA-struct h2{flex:1;margin:0;display:flex;gap:8px;align-items:center;font-size:18px;color:#fff}
.mzA-struct [role=tablist]{display:flex;gap:6px;padding:10px 12px;border-bottom:1px solid var(--line,#ddd)}
.mzA-struct [role=tab]{flex:1;min-height:42px;border-radius:999px;border:1.5px solid var(--line,#ddd);background:var(--card,#fff);color:var(--ink,#111);font:600 14px inherit;font-family:inherit;cursor:pointer}
.mzA-struct [role=tab][aria-selected=true]{background:#1554c0;border-color:#1554c0;color:#fff}
.mzA-struct ul{list-style:none;margin:0;padding:8px 12px 14px;overflow:auto}
.mzA-struct li button{display:flex;gap:10px;align-items:baseline;width:100%;min-height:42px;padding:8px 10px;padding-inline-start:calc(10px + var(--lvl,0) * 18px);border:0;border-radius:10px;background:transparent;color:var(--ink,#111);font:inherit;text-align:start;cursor:pointer}
.mzA-struct li button:hover{background:var(--surface,#eee)}.mzA-struct em{font-style:normal;font-size:11.5px;font-weight:700;padding:1px 6px;border-radius:6px;background:#1554c0;color:#fff}
.mzVK{position:fixed;z-index:9992;left:0;right:0;bottom:0;padding:8px 6px calc(8px + env(safe-area-inset-bottom,0px));background:#1d2125;display:grid;gap:6px;box-shadow:0 -10px 30px rgba(0,0,0,.35);font:600 18px system-ui,sans-serif}
.mzVK>div{display:flex;justify-content:center;gap:5px}
.mzVK button{flex:1;max-width:58px;min-height:46px;border-radius:9px;border:0;background:#3a4047;color:#fff;font:inherit;cursor:pointer}
.mzVK button:hover{background:#4c545c}.mzVK button:active{background:#1554c0}.mzVK .w{max-width:76px;background:#2b3035;font-size:16px}.mzVK .sp{flex:6;max-width:none}.mzVK [aria-pressed=true]{background:#1554c0}
.mzVK button:focus-visible{outline:3px solid #ffbf00}
`;
  /* colour-blind correction: colours are moved so the lost difference shows up in channels the eye still sees */
  const CB = ["", "1 0 0 0 0 .479 .477 .044 0 0 .597 -.689 1.091 0 0 0 0 0 1 0", "1 0 0 0 0 .163 .725 .112 0 0 .455 -.645 1.191 0 0 0 0 0 1 0", ".741 -.407 .666 0 0 .075 .585 .340 0 0 0 0 1 0 0 0 0 0 1 0"];

  const style = document.createElement("style"); style.id = "mzA11yCss"; style.textContent = CSS;
  (document.head || doc).appendChild(style);

  /* ---------- turning the settings into classes, filters and helpers ---------- */
  const fontLink = () => {
    if (document.getElementById("mzA11yFont")) return;
    const l = document.createElement("link"); l.id = "mzA11yFont"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Lexend:wght@400;600;700&display=swap";
    document.head.appendChild(l);
  };
  function apply() {
    const c = doc.classList, set = (k, on) => c.toggle(k, !!on);
    for (let i = 1; i <= 3; i++) { set("a-lh" + i, S.lineH === i); set("a-ls" + i, S.letterS === i); set("a-ws" + i, S.wordS === i); }
    for (let i = 1; i <= 4; i++) { set("a-al" + i, S.align === i); set("a-c" + i, S.contrast === i); }
    set("a-f1", S.font === 1); set("a-f2", S.font === 2); if (S.font) fontLink();
    set("a-bold", S.bold); set("a-titles", S.titles); set("a-links", S.links);
    set("a-noimg", S.hideImg); set("a-still", S.stopAnim); set("a-cur1", S.cursor === 1); set("a-cur2", S.cursor === 2);
    set("a-focus", S.focus); set("a-hover", S.hover); set("a-kbd", S.kbd); set("a-scan", S.scan); set("a-read", S.read);
    set("a-txtc", S.txtC); set("a-headc", S.headC); set("a-bgc", S.bgC);
    doc.style.setProperty("--a-txt", S.txtC || "inherit"); doc.style.setProperty("--a-head", S.headC || "inherit"); doc.style.setProperty("--a-bg", S.bgC || "transparent");
    // filters on the whole page: high contrast, invert, saturation and colour blindness together
    const f = [];
    if (S.contrast === 3) f.push("contrast(1.45)");
    if (S.contrast === 4) f.push("invert(1) hue-rotate(180deg)");
    if (S.sat === 1) f.push("saturate(.45)"); if (S.sat === 2) f.push("saturate(2)"); if (S.sat === 3) f.push("grayscale(1)");
    if (S.cb) f.push(`url(#mzCb${S.cb})`);
    doc.style.filter = f.join(" ");
    scaleText(); tools();
  }

  /* text size: each element that sets its own size is scaled; children that only inherit follow along */
  const ORIG = new WeakMap(), SCALE = [1, 1.15, 1.3, 1.5, 1.75];
  const skipEl = el => !el || el.closest(".mzA,.mzVK,svg,script,style,head,noscript,nav.top,.tabbar");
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

  /* ---------- reading guide, mask, magnifier ---------- */
  let guide, maskT, maskB, mag, lastY = innerHeight / 2;
  function tools() {
    if (!document.body) return;
    const mk = (cls) => { const d = document.createElement("div"); d.className = "mzA mzA-" + cls; d.setAttribute("aria-hidden", "true"); document.body.appendChild(d); return d; };
    if (S.guide && !guide) guide = mk("guide"); if (!S.guide && guide) { guide.remove(); guide = null; }
    if (S.mask && !maskT) { maskT = mk("mask"); maskB = mk("mask"); } if (!S.mask && maskT) { maskT.remove(); maskB.remove(); maskT = maskB = null; }
    if (S.magnifier && !mag) mag = mk("mag"); if (!S.magnifier && mag) { mag.remove(); mag = null; }
    place(lastY);
    if (S.stopAnim) document.querySelectorAll("video").forEach(v => { try { v.pause(); } catch (e) {} });
  }
  function place(y) {
    lastY = y;
    if (guide) guide.style.top = y - 7 + "px";
    if (maskT) { const h = 64; maskT.style.cssText = `top:0;height:${Math.max(0, y - h)}px`; maskB.style.cssText = `top:${y + h}px;bottom:0`; }
  }
  addEventListener("pointermove", e => {
    place(e.clientY);
    if (mag) {
      const el = e.target.closest && e.target.closest("p,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th,span,figcaption,dd,dt,b,strong");
      const txt = el && !el.closest(".mzA") ? (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 220) : "";
      if (!txt) { mag.hidden = true; return; }
      mag.hidden = false; mag.textContent = txt;
      const r = mag.getBoundingClientRect();
      mag.style.left = Math.min(innerWidth - r.width - 10, Math.max(10, e.clientX - r.width / 2)) + "px";
      mag.style.top = (e.clientY - r.height - 24 < 8 ? e.clientY + 28 : e.clientY - r.height - 24) + "px";
    }
  }, { passive: true });
  addEventListener("focusin", e => { if (S.guide || S.mask) { const r = e.target.getBoundingClientRect(); place(r.top + r.height / 2); } });

  /* ---------- speaking ---------- */
  const synth = window.speechSynthesis, VL = L === "ar" ? "ar-EG" : L === "fr" ? "fr-FR" : "en-US";
  let speakingEl = null, reading = false;
  const voice = () => { const vs = synth ? synth.getVoices() : []; return vs.find(v => v.lang === VL) || vs.find(v => v.lang.startsWith(VL.slice(0, 2))); };
  function say(text, el, then) {
    if (!synth || !text) return;
    synth.cancel(); if (speakingEl) speakingEl.classList.remove("a-speaking");
    const parts = String(text).replace(/\s+/g, " ").match(/[^.!?؟…\n]{1,220}[.!?؟…]?/g) || [text];
    speakingEl = el || null; if (el) el.classList.add("a-speaking");
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.trim()); u.lang = VL; const v = voice(); if (v) u.voice = v; u.rate = S.read === 2 ? .75 : 1;
      if (i === parts.length - 1) u.onend = () => { if (el) el.classList.remove("a-speaking"); if (then) then(); };
      synth.speak(u);
    });
  }
  const stopSay = () => { if (synth) synth.cancel(); if (speakingEl) speakingEl.classList.remove("a-speaking"); reading = false; syncRead(); };
  const nameOf = el => (el.getAttribute("aria-label") || el.alt || el.title || el.innerText || el.value || el.placeholder || "").trim();
  document.addEventListener("click", e => {
    if (!S.read || e.target.closest(".mzA,.mzVK")) return;
    const el = e.target.closest("p,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th,figcaption,dd,dt,img,span,div");
    if (el) say(nameOf(el), el);
  }, true);
  document.addEventListener("focusin", e => { if (S.read && !e.target.closest(".mzA")) { const el = e.target; say(nameOf(el) || (el.labels && el.labels[0] ? el.labels[0].innerText : ""), null); } });
  function readPage() {
    if (reading) { stopSay(); return; }
    const main = document.querySelector("main") || document.body;
    const blocks = [...main.querySelectorAll("h1,h2,h3,h4,p,li,td")].filter(b => b.offsetParent && !b.closest(".mzA") && !b.querySelector("p,li"));
    let i = 0; reading = true; syncRead();
    const next = () => { if (!reading || i >= blocks.length) { stopSay(); return; } const b = blocks[i++]; b.scrollIntoView({ block: "center", behavior: S.stopAnim ? "auto" : "smooth" }); say(b.innerText, b, next); };
    next();
  }
  let syncRead = () => {};

  /* ---------- announcements for screen readers ---------- */
  let live;
  const announce = msg => { if (!live) return; live.textContent = ""; setTimeout(() => { live.textContent = msg; }, 30); showTip(msg); };
  let tip, tipT;
  const showTip = msg => { if (!tip) return; tip.textContent = msg; tip.hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 2600); };

  /* ---------- keyboard navigation: single letters jump around the page ---------- */
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"]),summary';
  const visible = el => { const r = el.getBoundingClientRect(); return (r.width || r.height) && getComputedStyle(el).visibility !== "hidden" && !el.closest("[hidden],[inert]"); };
  const editable = el => el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  function jump(sel, back, what) {
    const list = [...document.querySelectorAll(sel)].filter(el => visible(el) && !el.closest(".mzA,.mzVK"));
    if (!list.length) { announce(w("No more")); return; }
    const cur = document.activeElement, pos = list.findIndex(el => el === cur || el.contains(cur));
    let i;
    if (pos >= 0) i = back ? pos - 1 : pos + 1;
    else { const after = list.findIndex(el => cur && cur !== document.body && (cur.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)); i = after < 0 ? (back ? list.length - 1 : 0) : back ? after - 1 : after; }
    i = (i + list.length) % list.length;
    const el = list[i];
    if (!el.matches(FOCUSABLE)) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true }); el.scrollIntoView({ block: "center", behavior: S.stopAnim ? "auto" : "smooth" });
    announce(`${w(what)} ${i + 1}/${list.length}: ${nameOf(el).slice(0, 80)}`);
  }

  /* ---------- one-key mode: the highlight walks through every control; Space or Enter picks it ---------- */
  let scanT, scanI = -1, scanPaused = false;
  const scanList = () => [...document.querySelectorAll(FOCUSABLE)].filter(el => visible(el) && !el.closest(".mzVK") && (!el.closest(".mzA-panel") || panelOpen()));
  function scanStep() {
    const list = scanList(); if (!list.length) return;
    document.querySelectorAll(".a-scanning").forEach(e => e.classList.remove("a-scanning"));
    scanI = (scanI + 1) % list.length; const el = list[scanI];
    el.classList.add("a-scanning"); el.focus({ preventScroll: true }); el.scrollIntoView({ block: "nearest", behavior: "auto" });
    if (S.read) say(nameOf(el));
  }
  function scan() {
    clearInterval(scanT); document.querySelectorAll(".a-scanning").forEach(e => e.classList.remove("a-scanning"));
    if (S.scan && !scanPaused) scanT = setInterval(scanStep, [0, 2600, 1700, 1000][S.scan]);
  }

  /* ---------- on-screen keyboard ---------- */
  const KB = {
    en: ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm,.-"],
    ar: ["١٢٣٤٥٦٧٨٩٠", "ضصثقفغعهخحج", "شسيبلاتنمكط", "ئءؤرىةوزظد"],
    fr: ["1234567890", "azertyuiop", "qsdfghjklm", "wxcvbnéèà,."],
  };
  let vk, vkTarget = null, vkShift = false, vkLang = L;
  function buildVK() {
    if (vk) return;
    vk = document.createElement("div"); vk.className = "mzVK"; vk.hidden = true; vk.setAttribute("role", "group"); vk.setAttribute("aria-label", w("On-screen keyboard")); vk.dir = "ltr";
    document.body.appendChild(vk); drawVK();
    vk.addEventListener("pointerdown", e => e.preventDefault());   // keep the cursor in the text box
    vk.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || !vkTarget) return;
      const k = b.dataset.k;
      if (k === "shift") { vkShift = !vkShift; drawVK(); return; }
      if (k === "lang") { vkLang = vkLang === "en" ? "ar" : vkLang === "ar" ? "fr" : "en"; drawVK(); return; }
      if (k === "hide") { vk.hidden = true; return; }
      if (k === "enter") { if (vkTarget.tagName === "TEXTAREA") type("\n"); else { vkTarget.form ? (vkTarget.form.requestSubmit ? vkTarget.form.requestSubmit() : vkTarget.form.submit()) : vkTarget.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); } return; }
      if (k === "back") { type(null); return; }
      type(k === "space" ? " " : b.textContent);
      if (vkShift) { vkShift = false; drawVK(); }
    });
  }
  function drawVK() {
    const rows = KB[vkLang].map(r => [...r].map(ch => `<button type="button">${vkShift ? ch.toUpperCase() : ch}</button>`).join(""));
    vk.innerHTML = rows.map(r => `<div>${r}</div>`).join("") +
      `<div><button type="button" data-k="shift" class="w" aria-pressed="${vkShift}">⇧</button><button type="button" data-k="lang" class="w">${vkLang.toUpperCase()}</button><button type="button" data-k="space" class="sp">${w("Space")}</button><button type="button" data-k="back" class="w" aria-label="Backspace">⌫</button><button type="button" data-k="enter" class="w" aria-label="Enter">⏎</button><button type="button" data-k="hide" class="w" aria-label="${w("Hide keyboard")}">⌄</button></div>`;
  }
  function type(ch) {
    const el = vkTarget; if (!el) return;
    try {
      const s = el.selectionStart, e = el.selectionEnd;
      if (ch === null) { if (s === e && s > 0) el.setRangeText("", s - 1, e, "end"); else el.setRangeText("", s, e, "end"); }
      else el.setRangeText(ch, s, e, "end");
    } catch (x) { el.value = ch === null ? String(el.value).slice(0, -1) : el.value + ch; }   // number boxes don't have a cursor position
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  document.addEventListener("focusin", e => {
    if (!S.vkb) return; const el = e.target;
    if (el.matches && el.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=button]):not([type=color]):not([type=date]),textarea') && !el.closest(".mzA")) {
      buildVK(); vkTarget = el; vk.hidden = false;
    }
  });
  document.addEventListener("focusout", () => setTimeout(() => {   // hide the keyboard once you leave the text box
    const a = document.activeElement;
    if (vk && !vk.hidden && !(a && (editable(a) || a.closest(".mzVK")))) vk.hidden = true;
  }, 120));

  /* ---------- the menu ---------- */
  const I = {   // small line icons, 24x24
    a11y: '<circle cx="12" cy="4.5" r="2"/><path d="M4 8.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.7v4.8M12 14.5l-3.2 6.5M12 14.5l3.2 6.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>', expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    seizure: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', brain: '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3 3 3 0 0 1-3-3"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', kbd: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    ear: '<path d="M6 9a6 6 0 1 1 12 0c0 4-4 4.5-4 8a3 3 0 0 1-6 0M10 9a2 2 0 1 1 4 0"/>',
    size: '<path d="M4 18L9 6l5 12M5.6 14h6.8M15 18l3-7 3 7M15.8 16h4.4"/>', font: '<path d="M5 20L12 4l7 16M8 14h8"/>', lh: '<path d="M10 6h10M10 12h10M10 18h10M5 4v16M3 6l2-2 2 2M3 18l2 2 2-2"/>',
    ls: '<path d="M5 15l3-8 3 8M6 13h4M14 7h5M16.5 7v8M3 19h18M3 19l2-2M21 19l-2-2"/>', ws: '<path d="M3 10h5M14 10h7M3 19h18M3 19l2-2M21 19l-2-2"/>', align: '<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',
    bold: '<path d="M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z"/>', mag: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>', title: '<path d="M5 4v16M15 4v16M5 12h10M19 10l2-1v11"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>', drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    cb: '<circle cx="8" cy="9" r="5"/><circle cx="16" cy="9" r="5"/><circle cx="12" cy="15" r="5"/>', img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9M3 3l18 18"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>', guide: '<path d="M3 12h18M3 8h18M3 16h18" opacity=".35"/><rect x="2" y="10.5" width="20" height="3" rx="1.5"/>',
    mask: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M3 14h18"/>', cursor: '<path d="M5 3l14 10.5-6.2.9 3.7 7-2.7 1.3-3.6-7.1L5 19z"/>', focus: '<path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
    hover: '<path d="M8 13V5a2 2 0 0 1 4 0v6l5 1a2 2 0 0 1 1.6 2.3L17.5 21H10l-4-5"/>', tree: '<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="10" width="7" height="5" rx="1"/><rect x="14" y="17" width="7" height="4" rx="1"/><path d="M6.5 8v12h7.5M6.5 12.5h7.5"/>',
    scan: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', vkb: '<rect x="2" y="9" width="20" height="11" rx="2"/><path d="M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 17h8M12 3v4M10 5l2 2 2-2"/>',
    speak: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>', play: '<path d="M7 4l13 8-13 8z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>', hide: '<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.1 7.4A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.2-.9"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-2 2-2h2a4 4 0 0 0 4-4c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7" r="1.2"/>',
  };
  const ico = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  // each tile: [key, label, icon, levels (names after "off")]
  const TEXT = [
    ["fontSize", "Text size", "size", ["+15%", "+30%", "+50%", "+75%"]], ["font", "Readable font", "font", ["Readable font", "Dyslexia font"]],
    ["lineH", "Line height", "lh", ["1.8", "2.1", "2.5"]], ["letterS", "Letter spacing", "ls", ["+6%", "+12%", "+20%"]], ["wordS", "Word spacing", "ws", ["+", "++", "+++"]],
    ["align", "Align text", "align", ["Start", "Centre", "End", "Justify"]], ["bold", "Bold text", "bold"], ["magnifier", "Text magnifier", "mag"],
    ["titles", "Highlight titles", "title"], ["links", "Highlight links", "link"],
  ];
  const COLOUR = [["contrast", "Contrast", "contrast", ["Dark", "Light", "High", "Invert"]], ["sat", "Saturation", "drop", ["Low", "High", "Monochrome"]]];
  const NAV = [
    ["stopAnim", "Stop animations", "pause"], ["hideImg", "Hide images", "img"], ["guide", "Reading guide", "guide"], ["mask", "Reading mask", "mask"],
    ["cursor", "Big cursor", "cursor", ["Black", "White"]], ["focus", "Highlight focus", "focus"], ["hover", "Highlight on hover", "hover"],
  ];
  const KEYS = [["kbd", "Keyboard navigation", "kbd"], ["scan", "One-key mode", "scan", ["Slow", "Normal", "Fast"]], ["vkb", "On-screen keyboard", "vkb"], ["read", "Read aloud", "speak", ["Normal", "Slow"]]];
  const PROFILES = [
    ["seizure", "Seizure safe", "Stops motion and tones down colours", "seizure", { stopAnim: 1, sat: 1 }],
    ["vision", "Low vision", "Bigger text, clearer font, big cursor", "eye", { fontSize: 2, font: 1, cursor: 1, focus: 1, contrast: 3 }],
    ["adhd", "ADHD friendly", "Reading mask, no motion", "target", { mask: 1, stopAnim: 1, sat: 1 }],
    ["cognitive", "Cognitive", "Clear font, highlighted titles and links", "brain", { font: 1, titles: 1, links: 1, guide: 1, stopAnim: 1 }],
    ["dyslexia", "Dyslexia", "Dyslexia font and wider spacing", "book", { font: 2, letterS: 1, wordS: 1, lineH: 1 }],
    ["keyboard", "Keyboard only", "Strong focus and shortcut keys", "kbd", { kbd: 1, focus: 1 }],
    ["blind", "Blind / screen reader", "Reads aloud what you focus or click", "ear", { read: 1, focus: 1, kbd: 1, stopAnim: 1 }],
  ];
  const SWATCH = ["#000000", "#ffffff", "#0b3d91", "#7a0019", "#1f6e45", "#5b2a86", "#ffeb3b", "#ff8c00"];

  let fab, panel, struct;
  const panelOpen = () => panel && !panel.hidden;
  const tile = ([k, label, icon, levels]) => {
    const n = levels ? levels.length : 1;
    return `<button type="button" class="mzA-tile" data-k="${k}" data-n="${n}" aria-pressed="false">${ico(icon, 26)}<span class="l">${w(label)}</span><span class="v"></span>${n > 1 ? `<span class="dots" aria-hidden="true">${"<i></i>".repeat(n)}</span>` : ""}</button>`;
  };
  const swatches = (k, label) => `<div class="mzA-sw" data-k="${k}"><span>${w(label)}</span><div role="radiogroup" aria-label="${w(label)}"><button type="button" role="radio" data-c="" aria-label="${w("Default")}" class="none"></button>${SWATCH.map(c => `<button type="button" role="radio" data-c="${c}" style="--c:${c}" aria-label="${c}"></button>`).join("")}</div></div>`;

  function build() {
    if (fab) return;
    // colour-blind filters live in a hidden SVG
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true"); svg.setAttribute("class", "mzA"); svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    svg.innerHTML = CB.slice(1).map((m, i) => `<filter id="mzCb${i + 1}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${m}"/></filter>`).join("");
    document.body.appendChild(svg);

    live = document.createElement("div"); live.className = "mzA mzA-sr"; live.setAttribute("aria-live", "polite"); document.body.appendChild(live);
    tip = document.createElement("div"); tip.className = "mzA mzA-tip"; tip.hidden = true; tip.setAttribute("aria-hidden", "true"); document.body.appendChild(tip);

    fab = document.createElement("button");
    fab.type = "button"; fab.className = "mzA mzA-fab"; fab.setAttribute("aria-haspopup", "dialog"); fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "mzA11yPanel");
    fab.setAttribute("aria-label", w("Open the accessibility menu (Alt+A)")); fab.title = w("Accessibility") + " (Alt+A)"; fab.innerHTML = ico("a11y", 30);
    let hidden = false; try { hidden = sessionStorage.getItem("mz-a11y-hide") === "1"; } catch (e) {}
    fab.hidden = hidden;
    document.body.appendChild(fab);

    panel = document.createElement("div");
    panel.id = "mzA11yPanel"; panel.className = "mzA mzA-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "mzA11yT"); panel.setAttribute("data-notr", "");
    panel.innerHTML = `
      <header><span class="mzA-logo">${ico("a11y", 26)}</span><h2 id="mzA11yT">${w("Accessibility menu")}</h2>
        <button type="button" class="mzA-ib" data-act="big" aria-pressed="false" title="${w("Bigger menu")}" aria-label="${w("Bigger menu")}">${ico("expand", 20)}</button>
        <button type="button" class="mzA-ib" data-act="close" title="${w("Close")} (Esc)" aria-label="${w("Close")}">${ico("x", 22)}</button></header>
      <div class="mzA-body">
        <div class="mzA-top"><button type="button" class="mzA-reset" data-act="reset">${ico("reset", 18)}<span>${w("Reset all")}</span></button><p>${w("Settings are saved in this browser and work on every page.")}</p></div>
        <section aria-labelledby="mzAp"><h3 id="mzAp">${w("Quick profiles")}</h3><div class="mzA-prof">${PROFILES.map(([id, n, d, i]) =>
          `<button type="button" role="switch" aria-checked="false" data-p="${id}">${ico(i, 22)}<span><b>${w(n)}</b><small>${w(d)}</small></span><i class="sw" aria-hidden="true"></i></button>`).join("")}</div></section>
        <section aria-labelledby="mzAt"><h3 id="mzAt">${w("Text")}</h3><div class="mzA-grid">${TEXT.map(tile).join("")}</div></section>
        <section aria-labelledby="mzAc"><h3 id="mzAc">${w("Colour")}</h3><div class="mzA-grid">${COLOUR.map(tile).join("")}</div>
          <div class="mzA-cb" role="radiogroup" aria-labelledby="mzAcbT"><span id="mzAcbT">${ico("cb", 20)} ${w("Colour blindness")}</span>
            <div>${["Off", "Red-blind", "Green-blind", "Blue-blind"].map((n, i) => `<button type="button" role="radio" data-cb="${i}" aria-checked="false" ${i ? `title="${w(["", "Red-blind (protanopia)", "Green-blind (deuteranopia)", "Blue-blind (tritanopia)"][i])}"` : ""}>${i ? `<i class="cb${i}" aria-hidden="true"></i>` : ""}${w(n)}</button>`).join("")}</div>
            <small>${w("Colours are shifted so red, green and blue are easier to tell apart.")}</small></div>
          ${swatches("txtC", "Text colour")}${swatches("headC", "Title colour")}${swatches("bgC", "Background colour")}</section>
        <section aria-labelledby="mzAn"><h3 id="mzAn">${w("Reading & navigation")}</h3><div class="mzA-grid">${NAV.map(tile).join("")}
          <button type="button" class="mzA-tile act" data-act="struct">${ico("tree", 26)}<span class="l">${w("Page structure")}</span><span class="v"></span></button></div></section>
        <section aria-labelledby="mzAk"><h3 id="mzAk">${w("Keyboard & voice")}</h3><div class="mzA-grid">${KEYS.map(tile).join("")}
          <button type="button" class="mzA-tile act" data-act="readpage">${ico("play", 26)}<span class="l">${w("Read the page")}</span><span class="v"></span></button></div>
          <details class="mzA-det"><summary>${ico("kbd", 18)} ${w("Keyboard shortcuts")}</summary><ul>
            <li>${w("Alt+A: open or close this menu")}</li><li>${w("H / Shift+H: next / previous heading")}</li><li>${w("L: next link · B: next button · F: next form field")}</li><li>${w("M: main content · N: menu · S: page structure")}</li>
            <li class="muted">${w("Shortcut letters work when Keyboard navigation is on.")}</li><li class="muted">${w("One-key mode: the highlight moves by itself; press Space or Enter to choose. Esc pauses it.")}</li></ul></details></section>
        <footer><details class="mzA-det"><summary>${ico("info", 18)} ${w("Accessibility statement")}</summary><p>${w("We want everyone to be able to plan meals on Mezanety, including people who use a keyboard, a screen reader, or need bigger text or different colours. The site works in English, Arabic and French, follows the WCAG 2.2 guidelines where we can, and respects your device's reduced-motion setting. If something is hard to use, please tell us on the Contact page.")}</p></details>
          <button type="button" class="mzA-hide" data-act="hide">${ico("hide", 18)} ${w("Hide this button")}</button></footer>
      </div>`;
    document.body.appendChild(panel);

    struct = document.createElement("div");
    struct.className = "mzA mzA-struct"; struct.hidden = true; struct.setAttribute("role", "dialog"); struct.setAttribute("aria-labelledby", "mzAsT"); struct.setAttribute("data-notr", "");
    document.body.appendChild(struct);

    fab.addEventListener("click", () => toggle());
    panel.addEventListener("click", onPanel);
    panel.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); toggle(false); } });
    syncRead = () => { const b = panel.querySelector('[data-act="readpage"]'); if (!b) return; b.setAttribute("aria-pressed", reading); b.querySelector("svg").outerHTML = ico(reading ? "stop" : "play", 26); b.querySelector(".l").textContent = w(reading ? "Stop reading" : "Read the page"); };
    sync(); apply(); scan();
  }

  function toggle(open = panel.hidden) {
    panel.hidden = !open; fab.setAttribute("aria-expanded", open); fab.classList.toggle("on", open);
    if (open) { fab.hidden = false; panel.querySelector("h2").setAttribute("tabindex", "-1"); panel.querySelector('[data-act="close"]').focus(); document.dispatchEvent(new CustomEvent("mz-menu", { detail: "a11y" })); }
    else { let h = false; try { h = sessionStorage.getItem("mz-a11y-hide") === "1"; } catch (e) {} fab.hidden = h; if (!h) fab.focus(); }
  }
  document.addEventListener("mz-menu", e => { if (e.detail !== "a11y" && panelOpen()) toggle(false); });

  const label = (k, v) => {
    const all = [...TEXT, ...COLOUR, ...NAV, ...KEYS].find(x => x[0] === k);
    return !v ? w("Off") : all && all[3] ? w(all[3][v - 1]) : w("On");
  };
  function sync() {
    if (!panel) return;
    panel.classList.toggle("big", !!S.big); panel.querySelector('[data-act="big"]').setAttribute("aria-pressed", !!S.big);
    for (const b of panel.querySelectorAll(".mzA-tile[data-k]")) {
      const v = S[b.dataset.k] || 0; b.setAttribute("aria-pressed", v > 0); b.classList.toggle("on", v > 0);
      b.querySelector(".v").textContent = label(b.dataset.k, v);
      b.querySelectorAll(".dots i").forEach((d, i) => d.classList.toggle("on", i < v));
      b.setAttribute("aria-label", `${b.querySelector(".l").textContent}: ${label(b.dataset.k, v)}`);
    }
    for (const b of panel.querySelectorAll("[data-p]")) b.setAttribute("aria-checked", S.profiles.includes(b.dataset.p));
    for (const b of panel.querySelectorAll("[data-cb]")) b.setAttribute("aria-checked", +b.dataset.cb === S.cb);
    for (const g of panel.querySelectorAll(".mzA-sw")) for (const b of g.querySelectorAll("button")) b.setAttribute("aria-checked", b.dataset.c === (S[g.dataset.k] || ""));
  }
  function setVal(k, v) {
    const before = S[k]; S[k] = v;
    if (k === "scan" || (k === "read" && !v)) { if (k === "read") stopSay(); scanPaused = false; scan(); }
    if (k === "vkb" && !v && vk) vk.hidden = true;
    if (k === "fontSize" && before !== v) scaleText.force = true;
    save(); apply(); sync();
  }
  function onPanel(e) {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k && b.classList.contains("mzA-tile")) {
      const n = +b.dataset.n, v = ((S[b.dataset.k] || 0) + 1) % (n + 1);
      setVal(b.dataset.k, v); announce(`${b.querySelector(".l").textContent}: ${label(b.dataset.k, v)}`); return;
    }
    if (b.dataset.cb) { setVal("cb", +b.dataset.cb); announce(`${w("Colour blindness")}: ${b.textContent.trim()}`); return; }
    if (b.dataset.c !== undefined) { const k = b.closest(".mzA-sw").dataset.k; setVal(k, b.dataset.c); return; }
    if (b.dataset.p) {
      const p = PROFILES.find(x => x[0] === b.dataset.p), on = !S.profiles.includes(p[0]);
      S.profiles = on ? [...S.profiles, p[0]] : S.profiles.filter(x => x !== p[0]);
      for (const [k, v] of Object.entries(p[4])) {
        if (on) S[k] = Math.max(S[k] || 0, v);
        else if (!S.profiles.some(o => (PROFILES.find(x => x[0] === o)[4][k] || 0) > 0)) S[k] = 0;
      }
      if ("fontSize" in p[4]) scaleText.force = true;
      if (!S.read) stopSay(); scanPaused = false; scan();
      save(); apply(); sync(); announce(`${w(p[1])}: ${w(on ? "On" : "Off")}`); return;
    }
    const act = b.dataset.act;
    if (act === "close") toggle(false);
    if (act === "big") { S.big = S.big ? 0 : 1; save(); sync(); }
    if (act === "reset") { const big = S.big; stopSay(); S = { ...DEF, big }; scaleText.force = true; if (vk) vk.hidden = true; save(); apply(); sync(); scan(); announce(w("All settings reset")); }
    if (act === "struct") openStruct();
    if (act === "readpage") readPage();
    if (act === "hide") { try { sessionStorage.setItem("mz-a11y-hide", "1"); } catch (x) {} toggle(false); fab.hidden = true; announce(w("Button hidden. Press Alt+A to open the menu.")); }
  }

  /* the page structure: headings, landmarks and links, each one a jump */
  function openStruct() {
    const items = (sel, f) => [...document.querySelectorAll(sel)].filter(el => !el.closest(".mzA,.mzVK") && visible(el)).map(f);
    const hs = items("h1,h2,h3,h4", el => ({ el, txt: el.innerText.trim(), lvl: +el.tagName[1] })).filter(x => x.txt);
    const lm = items("main,nav,footer,header,aside,section[aria-labelledby],form", el => ({ el, txt: (el.getAttribute("aria-label") || (el.getAttribute("aria-labelledby") && document.getElementById(el.getAttribute("aria-labelledby")) ? document.getElementById(el.getAttribute("aria-labelledby")).innerText : "") || { MAIN: w("Main content"), NAV: w("Menu"), FOOTER: w("Footer") }[el.tagName] || el.tagName.toLowerCase()).trim(), lvl: 1 }));
    const ls = items("main a[href], footer a[href], nav a[href]", el => ({ el, txt: nameOf(el), lvl: 1 })).filter(x => x.txt);
    const tab = (id, name, list) => `<button type="button" role="tab" id="mzAs-${id}" aria-controls="mzAsp-${id}" aria-selected="${id === "h"}">${w(name)} <small>${list.length}</small></button>`;
    const pane = (id, list) => `<ul role="tabpanel" id="mzAsp-${id}" aria-labelledby="mzAs-${id}" ${id === "h" ? "" : "hidden"}>${list.length ? list.map((x, i) => `<li style="--lvl:${x.lvl - 1}"><button type="button" data-i="${id}${i}">${x.lvl > 1 || id === "h" ? `<em>H${x.lvl}</em>` : ""}${x.txt.replace(/</g, "&lt;").slice(0, 90)}</button></li>`).join("") : `<li class="muted">${w("No headings on this page")}</li>`}</ul>`;
    struct.innerHTML = `<div class="box"><header><h2 id="mzAsT">${ico("tree", 22)} ${w("Page structure")}</h2><button type="button" class="mzA-ib" data-x aria-label="${w("Close")}">${ico("x", 22)}</button></header>
      <div role="tablist">${tab("h", "Headings", hs)}${tab("l", "Landmarks", lm)}${tab("a", "Links", ls)}</div>${pane("h", hs)}${pane("l", lm)}${pane("a", ls)}</div>`;
    const map = { h: hs, l: lm, a: ls };
    struct.hidden = false; struct.querySelector("[data-x]").focus();
    const close = () => { struct.hidden = true; if (panelOpen()) panel.querySelector('[data-act="struct"]').focus(); };
    struct.onclick = e => {
      if (e.target === struct || e.target.closest("[data-x]")) return close();
      const t2 = e.target.closest("[role=tab]");
      if (t2) { struct.querySelectorAll("[role=tab]").forEach(x => x.setAttribute("aria-selected", x === t2)); struct.querySelectorAll("[role=tabpanel]").forEach(p => p.hidden = p.id !== t2.getAttribute("aria-controls")); return; }
      const it = e.target.closest("[data-i]"); if (!it) return;
      const x = map[it.dataset.i[0]][+it.dataset.i.slice(1)]; close(); toggle(false);
      if (!x.el.matches(FOCUSABLE)) x.el.setAttribute("tabindex", "-1");
      x.el.scrollIntoView({ block: "start", behavior: S.stopAnim ? "auto" : "smooth" }); x.el.focus({ preventScroll: true });
    };
    struct.onkeydown = e => {
      if (e.key === "Escape") { e.stopPropagation(); close(); }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const tabs = [...struct.querySelectorAll("[role=tab]")], i = tabs.indexOf(document.activeElement); if (i >= 0) { const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) * (document.dir === "rtl" ? -1 : 1) + 3) % 3]; n.focus(); n.click(); } }
      if (e.key === "Tab") { const f = [...struct.querySelectorAll("button")].filter(b => b.offsetParent); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    };
  }

  /* ---------- keys ---------- */
  document.addEventListener("keydown", e => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyA") { e.preventDefault(); build(); toggle(); return; }
    if (S.scan) {
      if (e.key === "Escape") { scanPaused = !scanPaused; scan(); return; }
      const cur = document.querySelector(".a-scanning");
      if (cur && !scanPaused && (e.key === " " || e.key === "Enter") && !editable(document.activeElement)) {
        e.preventDefault(); cur.click(); return;
      }
      if (cur && !scanPaused && (e.key === " " || e.key === "Enter") && editable(document.activeElement) && document.activeElement === cur) {
        if (e.key === "Enter" || cur.tagName === "SELECT") { e.preventDefault(); scanPaused = true; scan(); cur.classList.add("a-scanning"); } return;
      }
    }
    if (!S.kbd || e.ctrlKey || e.metaKey || e.altKey || editable(e.target) || e.target.closest(".mzVK")) return;
    const k = e.key.toLowerCase(), back = e.shiftKey;
    const go = { h: ["h1,h2,h3,h4,h5,h6", "heading"], l: ["a[href]", "link"], b: ["button,[role=button],input[type=submit]", "button"], f: ["input:not([type=hidden]),select,textarea", "field"] }[k];
    if (go) { e.preventDefault(); jump(go[0], back, go[1]); return; }
    if (k === "m") { const m = document.querySelector("main"); if (m) { e.preventDefault(); m.setAttribute("tabindex", "-1"); m.focus(); m.scrollIntoView({ block: "start" }); announce(w("Main content")); } }
    if (k === "n") { const a = document.querySelector("nav.top a, nav a"); if (a) { e.preventDefault(); a.focus(); announce(w("Menu")); } }
    if (k === "s") { e.preventDefault(); build(); openStruct(); }
  });

  /* ---------- start ---------- */
  apply();   // classes and filters right away, before the page shows
  const start = () => { build(); new MutationObserver(newNodes).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  addEventListener("load", () => { if (S.fontSize && curScale !== S.fontSize) { scaleText.force = true; scaleText(); } });
  return { open: () => { build(); toggle(true); }, settings: () => ({ ...S }) };
})();
