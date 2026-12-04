/* Mezanety API Studio (prices.html#api)
   A small developer console for the Prices API:
   - every endpoint in a sidebar, with its method, path and what it does
   - a request builder (category, search, item, new price) that writes the URL as you type
   - ready-to-copy code in cURL, JavaScript and Python
   - the answer as highlighted JSON, as a table, or as a chart, with status, time and size
   - a log of the last requests
   With the server running (node server.js) every request is real. On a static copy (GitHub Pages)
   the same endpoints are answered in the browser from data/prices.json, with the same shapes. */

Object.assign(AR, {
  "Prices API": "واجهة الأسعار (API)", "API Studio": "استوديو الـ API",
  "Our own REST API serves every price on this site. Pick an endpoint, set the options and press Send: you see exactly what an app would get back.":
    "كل سعر في الموقع جاي من الـ REST API بتاعنا. اختار endpoint، حدد الاختيارات ودوس إرسال: هتشوف بالظبط اللي أي تطبيق هياخده.",
  "Live server": "سيرفر شغّال", "Saved copy": "نسخة محفوظة", "endpoints": "endpoints", "items": "صنف", "avg response": "متوسط الرد",
  "Prices": "الأسعار", "Shops": "المحلات", "Info": "معلومات", "Admin": "الأدمن",
  "All prices, with optional filters": "كل الأسعار، وتقدر تفلتر", "One item": "صنف واحد", "How one price changed": "إزاي سعر واحد اتغيّر",
  "Change a price (admin only)": "تغيير سعر (للأدمن بس)", "Talabat Mart and Carrefour prices": "أسعار طلبات مارت وكارفور",
  "List of endpoints": "قايمة الـ endpoints", "Is the API up?": "الـ API شغّال؟",
  "Category": "القسم", "Any": "أي حاجة", "Search": "دوّر", "Item": "الصنف", "New price (EGP)": "السعر الجديد (جنيه)", "Source": "المصدر",
  "Send": "إرسال", "Copy": "انسخ", "Copied": "اتنسخ", "Open in a new tab": "افتح في تاب جديد",
  "Request": "الطلب", "Response": "الرد", "Code": "الكود", "JSON": "JSON", "Table": "جدول", "Chart": "رسم",
  "Press Send to see the answer.": "دوس إرسال عشان تشوف الرد.",
  "No table for this answer.": "مفيش جدول للرد ده.", "No chart for this answer.": "مفيش رسم للرد ده.",
  "Recent requests": "آخر الطلبات", "Nothing sent yet.": "لسه مبعتش حاجة.",
  "Answered in your browser from the saved copy, with the same shapes as the server. Run “node server.js” for the live API.":
    "الرد جاي من النسخة المحفوظة جوه المتصفح، بنفس شكل رد السيرفر. شغّل “node server.js” عشان الـ API الحقيقي.",
  "Real requests to the Mezanety server.": "طلبات حقيقية لسيرفر ميزانيتي.",
  "Sign in as admin to change prices. Without it, the server answers 403, and you can see that too.":
    "سجّل دخول كأدمن عشان تغيّر الأسعار. من غيره السيرفر بيرد 403، وتقدر تشوف ده كمان.",
  "Ctrl + Enter sends": "Ctrl + Enter بيبعت", "Query": "الاستعلام", "Body": "المحتوى",
  "Yearly averages 2022–2026 (the saved copy has no change log).": "متوسطات سنوية 2022–2026 (النسخة المحفوظة مفيهاش سجل تغييرات).",
  "Explore the API": "جرّب الـ API",
  "Private": "خاص", "Only you can see this. Visitors never see the API.": "إنت بس اللي شايف ده. الزوار عمرهم ما هيشوفوا الـ API.",
  "Filter endpoints": "دوّر في الـ endpoints", "Fields": "الحقول", "Field": "الحقل", "Type": "النوع", "What it is": "معناه",
  "Sending…": "بيبعت…", "Send again": "ابعت تاني",
  "Everything worked.": "كله تمام.", "Not allowed: only an admin can do this.": "مش مسموح: الأدمن بس يقدر يعمل كده.",
  "Nothing with that id.": "مفيش حاجة بالـ id ده.", "Sign in first.": "سجّل دخول الأول.", "Something in the request is wrong.": "في حاجة غلط في الطلب.",
  "Couldn't reach the API.": "مقدرناش نوصل للـ API.", "No endpoint matches.": "مفيش endpoint بالاسم ده."
});
Object.assign(FR, {
  "Prices API": "API des prix", "API Studio": "Studio API",
  "Our own REST API serves every price on this site. Pick an endpoint, set the options and press Send: you see exactly what an app would get back.":
    "Notre propre API REST fournit chaque prix du site. Choisissez un endpoint, réglez les options et appuyez sur Envoyer : vous voyez exactement ce qu'une application recevrait.",
  "Live server": "Serveur en ligne", "Saved copy": "Copie enregistrée", "endpoints": "endpoints", "items": "articles", "avg response": "réponse moyenne",
  "Prices": "Prix", "Shops": "Magasins", "Info": "Infos", "Admin": "Admin",
  "All prices, with optional filters": "Tous les prix, avec filtres", "One item": "Un article", "How one price changed": "L'évolution d'un prix",
  "Change a price (admin only)": "Modifier un prix (admin)", "Talabat Mart and Carrefour prices": "Prix Talabat Mart et Carrefour",
  "List of endpoints": "Liste des endpoints", "Is the API up?": "L'API répond-elle ?",
  "Category": "Catégorie", "Any": "Toutes", "Search": "Recherche", "Item": "Article", "New price (EGP)": "Nouveau prix (EGP)", "Source": "Source",
  "Send": "Envoyer", "Copy": "Copier", "Copied": "Copié", "Open in a new tab": "Ouvrir dans un nouvel onglet",
  "Request": "Requête", "Response": "Réponse", "Code": "Code", "JSON": "JSON", "Table": "Tableau", "Chart": "Graphique",
  "Press Send to see the answer.": "Appuyez sur Envoyer pour voir la réponse.",
  "No table for this answer.": "Pas de tableau pour cette réponse.", "No chart for this answer.": "Pas de graphique pour cette réponse.",
  "Recent requests": "Requêtes récentes", "Nothing sent yet.": "Rien d'envoyé pour l'instant.",
  "Answered in your browser from the saved copy, with the same shapes as the server. Run “node server.js” for the live API.":
    "Réponse calculée dans votre navigateur à partir de la copie enregistrée, au même format que le serveur. Lancez « node server.js » pour l'API en direct.",
  "Real requests to the Mezanety server.": "De vraies requêtes au serveur Mezanety.",
  "Sign in as admin to change prices. Without it, the server answers 403, and you can see that too.":
    "Connectez-vous en admin pour modifier les prix. Sinon le serveur répond 403, et vous pouvez le voir aussi.",
  "Ctrl + Enter sends": "Ctrl + Entrée envoie", "Query": "Paramètres", "Body": "Corps",
  "Yearly averages 2022–2026 (the saved copy has no change log).": "Moyennes annuelles 2022–2026 (la copie enregistrée n'a pas d'historique).",
  "Explore the API": "Explorer l'API",
  "Private": "Privé", "Only you can see this. Visitors never see the API.": "Vous seul voyez ceci. Les visiteurs ne voient jamais l'API.",
  "Filter endpoints": "Filtrer les endpoints", "Fields": "Champs", "Field": "Champ", "Type": "Type", "What it is": "Description",
  "Sending…": "Envoi…", "Send again": "Renvoyer",
  "Everything worked.": "Tout a fonctionné.", "Not allowed: only an admin can do this.": "Interdit : réservé à l'admin.",
  "Nothing with that id.": "Rien avec cet id.", "Sign in first.": "Connectez-vous d'abord.", "Something in the request is wrong.": "Il y a une erreur dans la requête.",
  "Couldn't reach the API.": "Impossible de joindre l'API.", "No endpoint matches.": "Aucun endpoint ne correspond."
});


Object.assign(AR, {"When the prices were last changed": "آخر مرة الأسعار اتغيّرت", "Where this copy came from": "النسخة دي جاية منين", "How many items": "عدد الأصناف", "The items, each:": "الأصناف، وكل صنف فيه:", "Item id, e.g. rice": "رقم الصنف، زي rice", "Item name": "اسم الصنف", "kg, l, pc…": "كيلو، لتر، حتة…", "Price in EGP": "السعر بالجنيه", "Where the price came from: p, r, s, w, o, e": "السعر جاي منين: p, r, s, w, o, e", "Date the price was checked": "تاريخ آخر مراجعة للسعر", "Every change: price, src, at": "كل تغيير: السعر، المصدر، التاريخ", "One row per change": "سطر لكل تغيير", "Source code": "رمز المصدر", "Date": "التاريخ", "Who changed it": "مين غيّره", "Each shop: name and link": "كل محل: الاسم واللينك", "Each item: its price in each shop": "كل صنف: سعره في كل محل", "Mezanety API": "Mezanety API", "Method and path of each endpoint": "الطريقة والمسار لكل endpoint", "true when the API answers": "true لما الـ API يرد", "API version": "نسخة الـ API", "Server time": "وقت السيرفر", "The new price in EGP (sent)": "السعر الجديد بالجنيه (بيتبعت)", "The source code (sent)": "رمز المصدر (بيتبعت)"});
Object.assign(FR, {"When the prices were last changed": "Dernière modification des prix", "Where this copy came from": "Origine de cette copie", "How many items": "Nombre d'articles", "The items, each:": "Les articles, chacun :", "Item id, e.g. rice": "Id de l'article, ex. rice", "Item name": "Nom de l'article", "kg, l, pc…": "kg, l, pièce…", "Price in EGP": "Prix en EGP", "Where the price came from: p, r, s, w, o, e": "Origine du prix : p, r, s, w, o, e", "Date the price was checked": "Date de vérification du prix", "Every change: price, src, at": "Chaque changement : prix, source, date", "One row per change": "Une ligne par changement", "Source code": "Code de la source", "Date": "Date", "Who changed it": "Auteur du changement", "Each shop: name and link": "Chaque magasin : nom et lien", "Each item: its price in each shop": "Chaque article : son prix dans chaque magasin", "Mezanety API": "Mezanety API", "Method and path of each endpoint": "Méthode et chemin de chaque endpoint", "true when the API answers": "true quand l'API répond", "API version": "Version de l'API", "Server time": "Heure du serveur", "The new price in EGP (sent)": "Le nouveau prix en EGP (envoyé)", "The source code (sent)": "Le code de la source (envoyé)"});
const ApiStudio = (() => {
  const $ = id => document.getElementById(id);
  const cloud = () => MZ.state.mode === "cloud";
  const live = () => MZ.state.mode === "server" || cloud();
  const BASE = () => cloud() ? MZ.cloudInfo().url : live() ? location.origin : "http://localhost:3000";
  /* cloud mode: the same requests, sent to the public Supabase API (the anon key is public; the database rules decide) */
  function rest(r){
    const u = new URL(r.path, "http://x"), p = u.pathname, q = u.searchParams, parts = p.split("/").filter(Boolean);
    if (p === "/api/prices") { const o = new URLSearchParams({select: "id,name,ar,cat,unit,price,src,d,note,updated_at", order: "id"});
      if (q.get("cat")) o.set("cat", "eq." + q.get("cat")); if (q.get("q")) o.set("name", "ilike.*" + q.get("q") + "*"); return {path: "/rest/v1/prices?" + o}; }
    if (parts[1] === "prices" && parts[3] === "history") return {path: `/rest/v1/price_history?item_id=eq.${encodeURIComponent(parts[2])}&select=price,src,changed_at&order=changed_at`};
    if (parts[1] === "prices" && parts.length === 3) return {path: `/rest/v1/prices?id=eq.${encodeURIComponent(parts[2])}&select=*`, one: true};
    return null;
  }
  const CATS = ["Protein", "Grains & legumes", "Dairy", "Vegetables", "Fruit", "Pantry"];
  const SRCS = [["p", "Price portal"], ["r", "Shop average"], ["s", "Shop website"], ["w", "Market + markup"], ["o", "Official price"], ["e", "Estimate"]];
  const EP = [
    {g: "Prices", m: "GET", path: "/api/prices", doc: "All prices, with optional filters", params: ["cat", "q"]},
    {g: "Prices", m: "GET", path: "/api/prices/:id", doc: "One item", params: ["id"]},
    {g: "Prices", m: "GET", path: "/api/prices/:id/history", doc: "How one price changed", params: ["id"]},
    {g: "Shops", m: "GET", path: "/api/stores", doc: "Talabat Mart and Carrefour prices", params: []},
    {g: "Info", m: "GET", path: "/api", doc: "List of endpoints", params: []},
    {g: "Info", m: "GET", path: "/api/health", doc: "Is the API up?", params: []},
    {g: "Admin", m: "PUT", path: "/api/prices/:id", doc: "Change a price (admin only)", params: ["id", "price", "src"]}
  ];
  const ITEMF = [["id","string","Item id, e.g. rice"],["name","string","Item name"],["cat","string","Category"],["unit","string","kg, l, pc…"],["price","number","Price in EGP"],["src","string","Where the price came from: p, r, s, w, o, e"],["d","string","Date the price was checked"]];
  const SCHEMA = [
    [["updated","string","When the prices were last changed"],["source","string","Where this copy came from"],["count","number","How many items"],["items[]","array","The items, each:"],...ITEMF.map(f => ["  " + f[0], f[1], f[2]])],
    [...ITEMF, ["history[]","array","Every change: price, src, at"]],
    [["[ ]","array","One row per change"],["  price","number","Price in EGP"],["  src","string","Source code"],["  at","string","Date"],["  by","string","Who changed it"]],
    [["stores","object","Each shop: name and link"],["prices","object","Each item: its price in each shop"]],
    [["name","string","Mezanety API"],["endpoints[]","array","Method and path of each endpoint"]],
    [["ok","boolean","true when the API answers"],["version","number","API version"],["time","string","Server time"]],
    [["body.price","number","The new price in EGP (sent)"],["body.src","string","The source code (sent)"],...ITEMF.map(f => ["→ " + f[0], f[1], f[2]])]
  ];
  const WHY = {200: "Everything worked.", 400: "Something in the request is wrong.", 401: "Sign in first.", 403: "Not allowed: only an admin can do this.", 404: "Nothing with that id.", 0: "Couldn't reach the API."};
  const st = {ep: 0, cat: "Vegetables", q: "", id: "rice", price: "", src: "r", view: "json", lang: "curl", last: null, log: [], times: [], filter: ""};
  let built = false, busy = false;

  /* ---------- the request, from the current choices ---------- */
  function request(){
    const e = EP[st.ep]; let path = e.path.replace(":id", encodeURIComponent(st.id));
    const qs = new URLSearchParams();
    if (e.params.includes("cat") && st.cat) qs.set("cat", st.cat);
    if (e.params.includes("q") && st.q.trim()) qs.set("q", st.q.trim());
    const body = e.m === "PUT" ? {price: +st.price || +(ITEM[st.id] || {}).price || 0, src: st.src} : null;
    return {m: e.m, path: path + (qs.toString() ? "?" + qs : ""), body};
  }

  /* ---------- offline: answer like the server would, from data/prices.json ---------- */
  let copy;
  const loadCopy = async () => copy || (copy = await fetch("data/prices.json", {cache: "no-store"}).then(r => r.json()));
  async function local(r){
    const d = await loadCopy(), url = new URL(r.path, "http://x"), p = url.pathname, q = url.searchParams;
    const item = id => d.items.find(i => i.id === id);
    let m;
    if (r.m === "GET" && p === "/api/health") return [200, {ok: true, name: "Mezanety API", version: 1, time: new Date().toISOString(), source: "saved copy"}];
    if (r.m === "GET" && p === "/api") return [200, {name: "Mezanety API", docs: "Every price answer is JSON. Prices are in Egyptian pounds (EGP).",
      endpoints: EP.map(e => `${e.m.padEnd(4)} ${e.path}`)}];
    if (r.m === "GET" && p === "/api/prices") {
      let items = d.items; const cat = (q.get("cat") || "").toLowerCase(), s = (q.get("q") || "").toLowerCase();
      if (cat) items = items.filter(i => i.cat.toLowerCase() === cat);
      if (s) items = items.filter(i => i.name.toLowerCase().includes(s) || i.id.includes(s));
      return [200, {updated: d.updated, source: d.source, count: items.length, items}];
    }
    if (r.m === "GET" && (m = p.match(/^\/api\/prices\/([^/]+)\/history$/))) {
      const it = item(m[1]); if (!it) return [404, {error: "No item with that id"}];
      const h = (ITEM[it.id] || {}).hist;
      return [200, h ? h.map((v, i) => ({price: v, src: "avg", at: (YEARS[i] || 2022 + i) + "-06-30", by: "yearly average"})) : [{price: it.price, src: it.src, at: d.updated, by: "first data"}]];
    }
    if (r.m === "GET" && (m = p.match(/^\/api\/prices\/([^/]+)$/))) {
      const it = item(m[1]); if (!it) return [404, {error: "No item with that id"}];
      return [200, {...it, history: [{price: it.price, src: it.src, at: d.updated}]}];
    }
    if (r.m === "GET" && p === "/api/stores") return [200, {stores: d.stores, prices: d.storePrices}];
    if (r.m === "PUT" && p.startsWith("/api/prices/")) return [403, {error: "Only an admin can change prices", hint: "Run node server.js and sign in as admin"}];
    return [404, {error: "Not found"}];
  }

  async function send(){
    if (busy) return; busy = true;
    const r = request(), btn = $("asSend"), out = $("asOut"); btn.classList.add("busy"); btn.lastChild.textContent = t("Sending…"); out.classList.add("loading");
    const t0 = performance.now(); let status, body, text;
    try {
      const rr = cloud() && r.m === "GET" ? rest(r) : null;
      if (cloud() && r.m === "PUT") {
        try { body = await MZ.updatePrice(decodeURIComponent(r.path.split("/")[3]), r.body.price); status = 200; } catch (e) { status = 403; body = {error: e.message}; }
        text = JSON.stringify(body);
      } else if (rr) {
        const c = MZ.cloudInfo(), res = await fetch(c.url + rr.path, {headers: {apikey: c.key, Authorization: "Bearer " + c.key, ...(rr.one ? {Accept: "application/vnd.pgrst.object+json"} : {})}, cache: "no-store"});
        status = res.status; text = await res.text(); try { body = JSON.parse(text); } catch (e) { body = text; }
      } else if (cloud()) {
        [status, body] = await local(r); text = JSON.stringify(body);
      } else if (live()) {
        const res = await fetch(r.path, {method: r.m, credentials: "same-origin", headers: r.body ? {"Content-Type": "application/json"} : {}, body: r.body ? JSON.stringify(r.body) : undefined, cache: "no-store"});
        status = res.status; text = await res.text(); try { body = JSON.parse(text); } catch (e) { body = text; }
      } else {
        [status, body] = await local(r); text = JSON.stringify(body);
        await new Promise(k => setTimeout(k, 120 + Math.random() * 140));   // a realistic little wait, so you see it work
      }
    } catch (e) { status = 0; body = {error: "Couldn't reach the API"}; text = JSON.stringify(body); }
    const ms = Math.round(performance.now() - t0), size = new Blob([text || ""]).size;
    st.last = {r, status, body, ms, size}; st.times.push(ms);
    st.log.unshift({m: r.m, path: r.path, status, ms, snap: {ep: st.ep, cat: st.cat, q: st.q, id: st.id, price: st.price, src: st.src}}); st.log = st.log.slice(0, 6);
    btn.classList.remove("busy"); btn.lastChild.textContent = t("Send"); out.classList.remove("loading"); busy = false;
    if (st.view === "fields") { st.view = "json"; document.querySelectorAll("#api [data-view]").forEach(x => x.setAttribute("aria-selected", x.dataset.view === "json")); }
    paintResponse(true); paintLog(); paintStats();
  }

  /* ---------- code snippets ---------- */
  function code(){
    const r0 = request(), rr = cloud() && r0.m === "GET" ? rest(r0) : null, r = rr ? {...r0, path: rr.path} : r0, url = BASE() + r.path, b = r.body ? JSON.stringify(r.body) : "";
    if (rr) { const k = MZ.cloudInfo().key;
      if (st.lang === "curl") return `curl -s "${url}" \\\n  -H "apikey: ${k}"`;
      if (st.lang === "js") return `const res = await fetch("${url}", {\n  headers: { apikey: "${k}" }\n});\nconsole.log(await res.json());`;
      return `import requests\n\nr = requests.get("${url}",\n    headers={"apikey": "${k}"})\nprint(r.status_code)\nprint(r.json())`; }
    if (st.lang === "curl") return r.m === "GET" ? `curl -s "${url}"` :
      `curl -X ${r.m} "${url}" \\\n  -H "Content-Type: application/json" \\\n  -b "mz_session=YOUR_SESSION" \\\n  -d '${b}'`;
    if (st.lang === "js") return r.m === "GET" ? `const res = await fetch("${url}");\nconst data = await res.json();\nconsole.log(data);` :
      `const res = await fetch("${url}", {\n  method: "${r.m}",\n  credentials: "include",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(${b})\n});\nconsole.log(res.status, await res.json());`;
    return r.m === "GET" ? `import requests\n\nr = requests.get("${url}")\nprint(r.status_code)\nprint(r.json())` :
      `import requests\n\nr = requests.put("${url}",\n    json=${b.replace(/"(\w+)":/g, '"$1": ')},\n    cookies={"mz_session": "YOUR_SESSION"})\nprint(r.status_code, r.json())`;
  }
  const hl = (s, lang) => esc(s)
    .replace(/(&quot;[^&\n]*?&quot;|'[^'\n]*')/g, '<span class="c-s">$1</span>')
    .replace(/\b(curl|import|const|await|print|requests|fetch|method|headers|body|json|cookies|credentials)\b/g, '<span class="c-k">$1</span>')
    .replace(/(\s)(-[a-zA-Z]+)/g, '$1<span class="c-f">$2</span>');
  const json = o => {
    const s = JSON.stringify(o, null, 2) || "";
    return s.split("\n").map(l => `<span class="ln">${esc(l)
      .replace(/^(\s*)(&quot;[^&]*?&quot;)(:)/, '$1<span class="j-k">$2</span>$3')
      .replace(/: (&quot;.*?&quot;)(,?)$/, ': <span class="j-s">$1</span>$2')
      .replace(/^(\s*)(&quot;.*?&quot;)(,?)$/, '$1<span class="j-s">$2</span>$3')
      .replace(/: (-?\d+\.?\d*)(,?)$/, ': <span class="j-n">$1</span>$2')
      .replace(/^(\s*)(-?\d+\.?\d*)(,?)$/, '$1<span class="j-n">$2</span>$3')
      .replace(/: (true|false|null)(,?)$/, ': <span class="j-b">$1</span>$2')}</span>`).join("");
  };

  /* ---------- table and chart views of the answer ---------- */
  function table(b){
    const rows = Array.isArray(b) ? b : b && Array.isArray(b.items) ? b.items : b && Array.isArray(b.prices) ? b.prices : b && b.id ? [b] : null;
    if (!rows || !rows.length) return `<p class="as-empty">${t("No table for this answer.")}</p>`;
    const cols = Object.keys(rows[0]).filter(k => typeof rows[0][k] !== "object" || rows[0][k] === null).slice(0, 7);
    return `<div class="as-tw"><table class="as-t"><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${
      rows.slice(0, 60).map(r => `<tr>${cols.map(c => `<td class="${typeof r[c] === "number" ? "n" : ""}">${esc(r[c] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function chart(b){
    const W = 640, H = 240;
    if (Array.isArray(b) && b.length && "price" in b[0]) {          // history: a line
      const v = b.map(x => +x.price), lo = Math.min(...v) * .9, hi = Math.max(...v) * 1.05, n = v.length;
      const X = i => 50 + (n === 1 ? (W - 100) / 2 : i * (W - 100) / (n - 1)), Y = x => H - 30 - (x - lo) / (hi - lo || 1) * (H - 60);
      const pts = v.map((x, i) => `${X(i).toFixed(1)},${Y(x).toFixed(1)}`).join(" ");
      return `<svg class="as-c" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("Chart"))}">
        <polyline points="${pts}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="as-line"/>
        ${v.map((x, i) => `<circle cx="${X(i)}" cy="${Y(x)}" r="5" fill="var(--card)" stroke="var(--red)" stroke-width="2.5"/><text x="${X(i)}" y="${Y(x) - 12}" text-anchor="middle">${x}</text><text x="${X(i)}" y="${H - 8}" text-anchor="middle" class="ax">${esc(String(b[i].at || "").slice(0, 10))}</text>`).join("")}
      </svg>`;
    }
    const items = b && Array.isArray(b.items) ? b.items : null;
    if (items && items.length) {                                    // a list: bars, most expensive first
      const top = items.slice().sort((a, c) => c.price - a.price).slice(0, 12), max = top[0].price, bh = 18, gap = 8, h = top.length * (bh + gap) + 10;
      return `<svg class="as-c" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(t("Chart"))}">${top.map((it, i) => {
        const y = 5 + i * (bh + gap), w = Math.max(4, (it.price / max) * (W - 260));
        return `<text x="0" y="${y + 13}" class="nm">${esc(it.name.slice(0, 22))}</text><rect x="170" y="${y}" width="${w.toFixed(1)}" height="${bh}" rx="6" fill="var(--red)" opacity="${(1 - i * .05).toFixed(2)}" class="as-bar" style="--i:${i}"/><text x="${(178 + w).toFixed(1)}" y="${y + 13}">${it.price} / ${esc(it.unit)}</text>`;
      }).join("")}</svg>`;
    }
    return `<p class="as-empty">${t("No chart for this answer.")}</p>`;
  }

  /* ---------- painting ---------- */
  const METHOD = m => `<span class="as-m m-${m.toLowerCase()}">${m}</span>`;
  function paintSide(){
    const groups = [...new Set(EP.map(e => e.g))];
    const f = st.filter.trim().toLowerCase(), hit = e => !f || (e.path + " " + e.m + " " + t(e.doc) + " " + t(e.g)).toLowerCase().includes(f);
    const html = groups.filter(g => EP.some(e => e.g === g && hit(e))).map(g => `<div class="as-g"><span class="as-gh">${esc(t(g))}</span>${
      EP.map((e, i) => e.g !== g || !hit(e) ? "" : `<button type="button" class="as-ep${i === st.ep ? " on" : ""}" data-i="${i}" aria-pressed="${i === st.ep}">${METHOD(e.m)}<span class="as-p" dir="ltr">${esc(e.path)}</span><small>${esc(t(e.doc))}</small></button>`).join("")}</div>`).join("");
    $("asSideList").innerHTML = html || `<p class="as-none">${t("No endpoint matches.")}</p>`;
  }
  function paintParams(){
    const e = EP[st.ep], f = [];
    const opt = (v, l, sel) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(l)}</option>`;
    if (e.params.includes("cat")) f.push(`<label class="as-f"><span>${t("Category")} <code>cat</code></span><select data-k="cat">${opt("", t("Any"), !st.cat)}${CATS.map(c => opt(c, t(c), st.cat === c)).join("")}</select></label>`);
    if (e.params.includes("q")) f.push(`<label class="as-f"><span>${t("Search")} <code>q</code></span><input data-k="q" value="${esc(st.q)}" placeholder="tomato" dir="ltr"></label>`);
    if (e.params.includes("id")) f.push(`<label class="as-f"><span>${t("Item")} <code>:id</code></span><select data-k="id">${ITEMS.map(i => opt(i.id, `${i.id} · ${i.name}`, st.id === i.id)).join("")}</select></label>`);
    if (e.params.includes("price")) f.push(`<label class="as-f"><span>${t("New price (EGP)")} <code>price</code></span><input data-k="price" type="number" min="0" step="0.01" value="${esc(st.price || (ITEM[st.id] || {}).price || "")}" dir="ltr"></label>`,
      `<label class="as-f"><span>${t("Source")} <code>src</code></span><select data-k="src">${SRCS.map(([v, l]) => opt(v, `${v} · ${t(l)}`, st.src === v)).join("")}</select></label>`);
    $("asParams").innerHTML = f.length ? f.join("") : "";
    $("asParams").hidden = !f.length;
    $("asAdmin").hidden = e.m !== "PUT";
  }
  function paintRequest(){
    const r = request(), e = EP[st.ep];
    $("asTitle").innerHTML = `${METHOD(e.m)}<span dir="ltr">${esc(e.path)}</span>`;
    $("asDoc").textContent = t(e.doc);
    $("asUrl").innerHTML = `${METHOD(r.m)}<code dir="ltr"><span class="as-base">${esc(BASE())}</span>${esc(r.path)}</code>`;
    $("asOpen").hidden = !(live() && r.m === "GET");
    $("asOpen").href = r.path;
    $("asCode").innerHTML = hl(code());
    $("asBody").hidden = !r.body;
    if (r.body) $("asBodyPre").innerHTML = json(r.body);
  }
  function fields(){
    return `<div class="as-tw"><table class="as-t as-fields"><thead><tr><th>${t("Field")}</th><th>${t("Type")}</th><th>${t("What it is")}</th></tr></thead><tbody>${
      SCHEMA[st.ep].map(([k, ty, d]) => `<tr><td class="k">${esc(k)}</td><td><span class="as-ty ty-${ty}">${ty}</span></td><td class="d">${esc(t(d))}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function paintResponse(fresh){
    const L = st.last, out = $("asOut");
    if (st.view === "fields") { out.innerHTML = fields(); if (fresh) { out.classList.remove("in"); void out.offsetWidth; out.classList.add("in"); } return; }
    if (!L) { $("asMeta").innerHTML = ""; $("asWhy").textContent = ""; out.innerHTML = `<p class="as-empty">${t("Press Send to see the answer.")}</p>`; return; }
    const ok = L.status >= 200 && L.status < 300, text = {200: "OK", 201: "Created", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found"}[L.status] || "";
    $("asMeta").innerHTML = `<span class="as-st ${ok ? "ok" : "bad"}">${L.status || "ERR"} ${text}</span><span class="as-pill">${L.ms} ms</span><span class="as-pill">${L.size < 1024 ? L.size + " B" : (L.size / 1024).toFixed(1) + " KB"}</span>`;
    $("asWhy").textContent = WHY[L.status] ? t(WHY[L.status]) : ""; $("asWhy").className = "as-why " + (ok ? "ok" : "bad");
    out.innerHTML = st.view === "json" ? `<pre class="as-json" dir="ltr" tabindex="0">${json(L.body)}</pre>` : st.view === "table" ? table(L.body) : chart(L.body);
    if (L.r.path.includes("/history") && !live() && st.view !== "json") out.insertAdjacentHTML("beforeend", `<p class="as-note">${t("Yearly averages 2022–2026 (the saved copy has no change log).")}</p>`);
    if (fresh) { out.classList.remove("in"); void out.offsetWidth; out.classList.add("in"); }
  }
  function paintLog(){
    $("asLog").innerHTML = st.log.length ? st.log.map((l, i) => `<li><button type="button" class="as-replay" data-r="${i}" title="${esc(t("Send again"))}">${METHOD(l.m)}<span dir="ltr">${esc(l.path)}</span><b class="${l.status >= 200 && l.status < 300 ? "ok" : "bad"}">${l.status}</b><small>${l.ms} ms</small><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button></li>`).join("")
      : `<li class="as-none">${t("Nothing sent yet.")}</li>`;
  }
  function paintStats(){
    const avg = st.times.length ? Math.round(st.times.reduce((a, b) => a + b, 0) / st.times.length) : null;
    $("asStats").innerHTML = `<span class="as-live ${live() ? "on" : ""}"><i></i>${t(live() ? "Live server" : "Saved copy")}</span>
      <span><b>${EP.length}</b> ${t("endpoints")}</span><span><b>${ITEMS.length}</b> ${t("items")}</span><span><b>${avg == null ? "–" : avg + " ms"}</b> ${t("avg response")}${spark()}</span>`;
  }
  function spark(){
    const v = st.times.slice(-14); if (v.length < 2) return "";
    const mx = Math.max(...v), W = 56, H = 18, pts = v.map((x, i) => `${(i * W / (v.length - 1)).toFixed(1)},${(H - 2 - x / mx * (H - 4)).toFixed(1)}`).join(" ");
    return `<svg class="as-spark" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  }
  const paintAll = () => { paintSide(); paintParams(); paintRequest(); paintResponse(); paintLog(); paintStats(); };

  /* ---------- build ---------- */
  function show(allowed){
    const box = $("api"); if (!box) return;
    box.hidden = !allowed;
    if (allowed && !built) build();
    if (!allowed && built) { box.innerHTML = ""; built = false; }
  }
  function build(){
    const box = $("api"); if (!box) return;
    built = true;
    box.innerHTML = `
      <div class="as-head">
        <div><span class="eyebrow">REST · JSON · v1</span><span class="as-private"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>${t("Private")}</span><h2 id="apiT">${t("Prices API")}</h2>
          <p class="muted">${t("Our own REST API serves every price on this site. Pick an endpoint, set the options and press Send: you see exactly what an app would get back.")}</p>
          <p class="as-only">${t("Only you can see this. Visitors never see the API.")}</p></div>
        <div class="as-stats" id="asStats"></div>
      </div>
      <div class="as-window"><div class="as-chrome"><span class="as-dots"><i></i><i></i><i></i></span><b>Mezanety · ${t("API Studio")}</b><span class="as-chrome-url" dir="ltr">${esc(BASE())}/api</span></div>
      <div class="as-app">
        <nav class="as-side" id="asSide" aria-label="${esc(t("API Studio"))}"><label class="as-filter"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="asFilter" type="search" placeholder="${esc(t("Filter endpoints"))}" aria-label="${esc(t("Filter endpoints"))}"></label><div id="asSideList" class="as-list"></div></nav>
        <div class="as-main">
          <div class="as-card">
            <div class="as-top"><h3 id="asTitle"></h3><p id="asDoc" class="muted"></p></div>
            <div class="as-params" id="asParams"></div>
            <p class="as-adminnote" id="asAdmin" hidden>${t("Sign in as admin to change prices. Without it, the server answers 403, and you can see that too.")}</p>
            <div class="as-urlrow"><div class="as-url" id="asUrl"></div>
              <button class="btn ghost small" type="button" id="asCopyUrl">${t("Copy")}</button>
              <a class="btn ghost small" id="asOpen" target="_blank" rel="noopener" hidden>${t("Open in a new tab")}</a>
              <button class="btn small" type="button" id="asSend"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>${t("Send")}</button></div>
            <p class="as-hint">${t(live() ? "Real requests to the Mezanety server." : "Answered in your browser from the saved copy, with the same shapes as the server. Run “node server.js” for the live API.")} <kbd>${t("Ctrl + Enter sends")}</kbd></p>
            <div class="as-body" id="asBody" hidden><span class="as-lbl">${t("Body")}</span><pre class="as-json small" id="asBodyPre" dir="ltr"></pre></div>
          </div>
          <div class="as-grid">
            <div class="as-card dark">
              <div class="as-bar"><span class="as-lbl">${t("Code")}</span><div class="as-tabs" role="tablist">
                <button type="button" role="tab" data-lang="curl" aria-selected="true">cURL</button><button type="button" role="tab" data-lang="js" aria-selected="false">JavaScript</button><button type="button" role="tab" data-lang="py" aria-selected="false">Python</button></div>
                <button class="as-copy" type="button" id="asCopyCode">${t("Copy")}</button></div>
              <pre class="as-code" id="asCode" dir="ltr" tabindex="0"></pre>
            </div>
            <div class="as-card dark as-resp">
              <div class="as-bar"><span class="as-lbl">${t("Response")}</span><div class="as-meta" id="asMeta"></div><div class="as-tabs" role="tablist">
                <button type="button" role="tab" data-view="json" aria-selected="true">${t("JSON")}</button><button type="button" role="tab" data-view="table" aria-selected="false">${t("Table")}</button><button type="button" role="tab" data-view="chart" aria-selected="false">${t("Chart")}</button><button type="button" role="tab" data-view="fields" aria-selected="false">${t("Fields")}</button></div>
                <button class="as-copy" type="button" id="asCopyJson">${t("Copy")}</button></div>
              <p class="as-why" id="asWhy"></p>
              <div class="as-out" id="asOut" aria-live="polite"></div>
            </div>
          </div>
          <div class="as-card"><span class="as-lbl">${t("Recent requests")}</span><ul class="as-log" id="asLog"></ul></div>
        </div>
      </div></div>`;
    paintAll();
    // events
    $("asFilter").addEventListener("input", e => { st.filter = e.target.value; paintSide(); });
    $("asLog").addEventListener("click", e => { const b = e.target.closest(".as-replay"); if (!b) return; const l = st.log[+b.dataset.r]; if (!l) return;
      Object.assign(st, l.snap); paintSide(); paintParams(); paintRequest(); send(); });
    $("asSide").addEventListener("click", e => { const b = e.target.closest(".as-ep"); if (!b) return; st.ep = +b.dataset.i; paintSide(); paintParams(); paintRequest(); const on = $("asSide").querySelector(".on"); if (on && innerWidth <= 860) on.scrollIntoView({block: "nearest", inline: "center", behavior: "smooth"}); });
    $("asParams").addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = e.target.value; if (k === "id") { st.price = ""; paintParams(); } paintRequest(); });
    $("asSend").addEventListener("click", send);
    box.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); send(); } });
    box.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { st.lang = b.dataset.lang; box.querySelectorAll("[data-lang]").forEach(x => x.setAttribute("aria-selected", x === b)); paintRequest(); }));
    box.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => { st.view = b.dataset.view; box.querySelectorAll("[data-view]").forEach(x => x.setAttribute("aria-selected", x === b)); paintResponse(true); }));
    const copyBtn = (id, get) => $(id).addEventListener("click", async e => {
      const b = e.currentTarget, was = b.textContent;
      try { await navigator.clipboard.writeText(get()); b.textContent = t("Copied"); b.classList.add("done"); } catch (x) {}
      setTimeout(() => { b.textContent = was; b.classList.remove("done"); }, 1400);
    });
    copyBtn("asCopyUrl", () => BASE() + request().path);
    copyBtn("asCopyCode", code);
    copyBtn("asCopyJson", () => st.last ? JSON.stringify(st.last.body, null, 2) : "");
    send();   // show a first answer straight away
  }
  return {show};
})();
