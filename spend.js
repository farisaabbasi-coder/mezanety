/* "What you really spent": the spending tracker on the meal planner page.
   You write down what you pay at the market or the shop, and it stands next to your budget for the week (Saturday to Friday).
   It is kept on this device only. */
const Spend = (() => {
  const box = document.getElementById("spendBox"); if (!box) return {};
  const loc = LANG === "ar" ? "ar-EG" : LANG === "fr" ? "fr-FR" : "en-GB", sum = l => l.reduce((s, x) => s + x.a, 0);
  const all = () => (store("spend") || []).filter(x => x && x.a > 0);
  const week = (back = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 1) % 7 - back * 7); return +d; };   // Saturday, 00:00
  let list = null, used = "";   // the shopping list's amount, and the one that was already added

  function add(a, n){ a = Math.round(a * 100) / 100; if (!(a > 0)) return; store("spend", [...all(), {id: Date.now(), at: Date.now(), a, n: String(n || "").trim().slice(0, 40)}].slice(-500)); paint(); }
  const offer = () => { const b = box.querySelector(".spd-q"); if (!b) return; b.hidden = !list || !(list.a > 0) || used === list.key + list.a; if (!b.hidden) b.textContent = t(list.got ? "Add what I ticked · {x}" : "Add my shopping list · {x}", {x: egp(list.a)}); };

  function paint(){
    const from = week(), mine = all(), now = mine.filter(x => x.at >= from), tot = sum(now), last = sum(mine.filter(x => x.at >= week(1) && x.at < from));
    const pl = store("plan"), goal = pl && +pl.budget ? (pl.per === "week" ? +pl.budget : pl.budget * 7) : 0, left = goal - Math.round(tot);
    const days = Array.from({length: 7}, (_, i) => { const a = new Date(from), b = new Date(from); a.setDate(a.getDate() + i); b.setDate(b.getDate() + i + 1);
      return {n: a.toLocaleDateString(loc, {weekday: "short"}), v: sum(now.filter(x => x.at >= +a && x.at < +b)), on: a.toDateString() === new Date().toDateString()}; }), top = Math.max(...days.map(d => d.v), 1);
    box.innerHTML = `<div class="spd-l"><span class="spd-k">${t("Spent this week")}</span><b class="spd-v num${goal && left < 0 ? " over" : ""}">${egp(tot)}</b>
        <span class="spd-s">${goal ? t(left < 0 ? "of {b} · {x} over" : "of {b} · {x} left", {b: egp(goal), x: egp(Math.abs(left))}) : ""}${last ? ` <span>${t("Last week: {x}", {x: egp(last)})}</span>` : ""}</span>
        ${goal ? `<div class="bar"><i style="width:${Math.min(100, tot / goal * 100).toFixed(1)}%"></i></div>` : ""}
        <div class="spd-d" aria-hidden="true">${days.map(d => `<div${d.on ? ' class="on"' : ""}><i style="height:${Math.round(d.v / top * 100)}%"></i><span>${esc(d.n)}</span></div>`).join("")}</div></div>
      <div class="spd-r"><form class="spd-f" autocomplete="off"><div><label for="spA">${t("How much did you pay?")}</label><input id="spA" type="number" inputmode="decimal" min="1" max="100000" step="0.05" required placeholder="${esc(t("EGP"))}"></div>
          <div><label for="spN">${t("Where? (optional)")}</label><input id="spN" maxlength="40" placeholder="${esc(t("e.g. market"))}"></div><button class="btn" type="submit">${t("Add")}</button></form>
        <button class="btn ghost small spd-q" type="button" hidden></button>
        ${now.length ? `<ul class="spd-i">${now.slice(-5).reverse().map(x => `<li><span><b>${esc(x.n || t("Food shopping"))}</b><small>${esc(new Date(x.at).toLocaleDateString(loc, {weekday: "long"}))}</small></span><b class="num">${egp(x.a)}</b><button type="button" data-rm="${x.id}" aria-label="${esc(t("Remove"))}: ${esc(x.n || t("Food shopping"))}, ${esc(egp(x.a))}">×</button></li>`).join("")}</ul>` : `<p class="muted small spd-e">${t("Nothing yet this week.")}</p>`}</div>`;
    offer();
  }
  box.addEventListener("submit", e => { e.preventDefault(); add(+box.querySelector("#spA").value, box.querySelector("#spN").value); box.querySelector("#spA").focus({preventScroll: true}); });
  box.addEventListener("click", e => { const r = e.target.closest("[data-rm]");
    if (r) { store("spend", all().filter(x => String(x.id) !== r.dataset.rm)); return paint(); }
    if (e.target.closest(".spd-q")) { used = list.key + list.a; add(list.a, t("Shopping list")); } });
  document.addEventListener("mz-list", e => { list = e.detail; offer(); });
  paint(); MZ.onUser(paint);
  return {add, paint};
})();
