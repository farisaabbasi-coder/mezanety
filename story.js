/* The story of prices (prices.html): the same week of 8 staples for a family of five, from 2022 to 2026.
   Uses the yearly averages in data.js (ITEM[id].hist, one value per year in YEARS). Between two years the
   bars move smoothly; the numbers shown at a whole year are the real averages. */
(() => {
  const box = document.getElementById("stBars"); if (!box || typeof ITEM === "undefined") return;
  const BASKET = [["eggs", 1, "tray of 30"], ["chicken", 2, "kg"], ["beef", 1, "kg"], ["ful", 1, "kg"], ["lentils", 1, "kg"], ["rice", 3, "kg"], ["milk", 5, "L"], ["sugar", 1, "kg"]]
    .filter(([id]) => ITEM[id] && Array.isArray(ITEM[id].hist) && ITEM[id].hist.length === 5);
  const at = (id, y) => { const h = ITEM[id].hist, i = Math.min(3, Math.floor(y - 2022)), f = Math.max(0, y - 2022 - i); return h[i] + (h[i + 1] - h[i]) * f; };
  const top = Math.max(...BASKET.map(([id, q]) => at(id, 2026) * q));
  const base = BASKET.reduce((s, [id, q]) => s + at(id, 2022) * q, 0);
  const fmt = n => nf(LANG === "fr" ? "fr-FR" : "en-US", 0).format(Math.round(n));
  box.innerHTML = BASKET.map(([id, q, u]) => `<div class="st-row"><div class="st-nm">${esc(ITEM[id].name.replace(/ \(.*\)/, ""))}<small>${q} ${esc(t(u))}</small></div><div class="st-tr"><i id="stb-${id}"></i></div><div class="st-v num" id="stv-${id}"></div></div>`).join("");
  const range = document.getElementById("stYear");
  function show(y) {
    range.style.setProperty("--f", (y - 2022) / 4 * 100 + "%");
    let tot = 0;
    for (const [id, q] of BASKET) { const v = at(id, y) * q; tot += v; document.getElementById("stb-" + id).style.width = v / top * 100 + "%"; document.getElementById("stv-" + id).textContent = fmt(v); }
    document.getElementById("stYr").textContent = Math.floor(y + 1e-6);
    document.getElementById("stTot").textContent = fmt(tot);
    document.getElementById("stX").textContent = y < 2022.05 ? t("The starting point.") : t("×{x} what the same week cost in 2022", {x: (tot / base).toFixed(1)});
  }
  range.addEventListener("input", () => show(+range.value));
  let playing = 0;
  document.getElementById("stPlay").addEventListener("click", () => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now(), id = ++playing;
    if (calm) { range.value = 2026; return show(2026); }
    const f = now => { if (id !== playing) return; const k = Math.min(1, (now - t0) / 4200), y = 2022 + 4 * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); range.value = y; show(y); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  range.addEventListener("pointerdown", () => playing++);
  show(2026);
  // play once, the first time the section comes into view
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); range.value = 2022; show(2022); setTimeout(() => document.getElementById("stPlay").click(), 300); } }, {threshold: .5}); io.observe(box); }
})();
