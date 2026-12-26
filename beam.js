/* "How Mezanety gets its prices": the real sources on one side, light running along the lines into the logo, then out to your plan
   and your shopping list. Put <div data-beam></div> on a page that loads data.js.
   The counts and the prices that pass through are read from the price list itself, so they always match the Prices page. */
(() => {
  const spots = document.querySelectorAll("[data-beam]");
  if (!spots.length || typeof ITEMS === "undefined") return;
  const NS = "http://www.w3.org/2000/svg", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  // src: the letter each price carries in data.js · the short name is used on phones
  const FROM = [
    {src: "p", name: "Government price portal", short: "Price portal", icon: '<path d="M3 20.5h18M12 3.5l8.5 4.7h-17zM5.5 11v6.5M9.8 11v6.5M14.2 11v6.5M18.5 11v6.5"/>'},
    {src: "w", name: "Obour wholesale market", short: "Obour market", icon: '<path d="M4 10.5h16l-1.6 9H5.6zM4 10.5l2.2-5h11.6l2.2 5M9.5 14v2.5M14.5 14v2.5"/>'},
    {src: "r", name: "News reports", short: "News", icon: '<path d="M4 5h12.5v14H6a2 2 0 0 1-2-2zM16.5 9.5H20V17a2 2 0 0 1-2 2h-1.5M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3"/>'},
    {src: "s", name: "Shop websites", short: "Shops", icon: '<path d="M4.5 9.5V20h15V9.5M3.5 9.5L5.5 4h13l2 5.5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0zM10 20v-5.5h4V20"/>'},
    {src: "o", name: "Ministry of Supply", short: "Ministry", icon: '<path d="M3.5 12.5c0-3.3 3.8-5.5 8.5-5.5s8.5 2.2 8.5 5.5-3.8 4.5-8.5 4.5-8.5-1.2-8.5-4.5zM8.5 10.5l1.7 2.5M12 10l1.7 2.5M15.5 10.5l1.2 1.8"/>'}
  ];
  const TO = [
    {name: "Your meal plan", sub: "Fits your budget", href: "planner.html", icon: '<path d="M5 5.5h14V20H5zM5 10h14M9 3.5v4M15 3.5v4M8.5 13.5h3M8.5 16.5h6"/>'},
    {name: "Your shopping list", sub: "Every item priced", href: "planner.html#list", icon: '<path d="M10 6.5h10M10 12h10M10 17.5h10M4 6.5l1.2 1.2L7.5 5.4M4 12l1.2 1.2 2.3-2.3M4 17.5l1.2 1.2 2.3-2.3"/>'}
  ];
  const count = src => ITEMS.filter(i => i.src === src).length;
  const say = n => LANG === "ar" ? (n === 1 ? "سعر واحد" : n === 2 ? "سعرين" : n <= 10 ? n + " أسعار" : n + " سعر") : t(n === 1 ? "1 price" : "{n} prices", {n});

  spots.forEach((spot, at) => {
    const grad = "bmG" + at;
    spot.classList.add("beam");
    spot.innerHTML = `<svg class="bm-lines" aria-hidden="true"><defs><linearGradient id="${grad}" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset=".5"/><stop offset="1"/></linearGradient></defs></svg>
      <ul class="bm-in">${FROM.map((s, i) => `<li class="bm-n" data-i="${i}"><span class="bm-i">${icon(s.icon)}</span><span class="bm-t"><b><span class="bm-long">${esc(t(s.name))}</span><span class="bm-short">${esc(t(s.short))}</span></b><small>${esc(say(count(s.src)))}</small></span></li>`).join("")}</ul>
      <div class="bm-mid"><span class="bm-hub"><img src="logo-320.png" width="96" height="96" alt="Mezanety"></span><b>${esc(t("Checked and dated"))}</b><span class="bm-tag" aria-hidden="true"></span></div>
      <ul class="bm-out">${TO.map((s, i) => `<li class="bm-n" data-o="${i}"><a href="${s.href}"><span class="bm-i">${icon(s.icon)}</span><span class="bm-t"><b>${esc(t(s.name))}</b><small>${esc(t(s.sub))}</small></span></a></li>`).join("")}</ul>`;
    const svg = spot.querySelector(".bm-lines"), hub = spot.querySelector(".bm-hub"), tag = spot.querySelector(".bm-tag"), G = spot.querySelector("#" + grad);
    const nodes = [...spot.querySelectorAll(".bm-in .bm-n"), ...spot.querySelectorAll(".bm-out .bm-n")];
    // each line is drawn once in grey, and twice more as the light: a short bright head and a longer faint tail behind it
    const lines = nodes.map((n, k) => {
      const out = n.dataset.o !== undefined, i = +(out ? n.dataset.o : n.dataset.i), g = document.createElementNS(NS, "g");
      g.setAttribute("class", out ? "out" : "in"); g.style.setProperty("--at", (out ? 1.7 + i * 1.25 : i) + "s");
      g.innerHTML = '<path class="bm-l"/>' + (calm ? `<path class="bm-s" stroke="url(#${grad})"/>` : `<path class="bm-p tail" pathLength="100" stroke="url(#${grad})"/><path class="bm-p" pathLength="100" stroke="url(#${grad})"/>`);
      svg.append(g); return {n, out, i, g};
    });

    function draw(){
      const box = spot.getBoundingClientRect(); if (!box.width) return;
      const h = hub.getBoundingClientRect(), down = getComputedStyle(spot).getPropertyValue("--down").trim() === "1", rtl = document.documentElement.dir === "rtl";
      const cx = h.left + h.width / 2 - box.left, cy = h.top + h.height / 2 - box.top;
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      for (const {n, out, g} of lines) {
        const r = (down ? n.querySelector(".bm-i") : n).getBoundingClientRect(); let d;
        if (down) {   // phones: from the top down
          const b = n.getBoundingClientRect(), x = r.left + r.width / 2 - box.left, y = (out ? b.top : b.bottom) - box.top + (out ? 0 : 4), my = (y + cy) / 2;
          d = out ? `M${cx} ${cy}C${cx} ${my} ${x} ${my} ${x} ${y}` : `M${x} ${y}C${x} ${my} ${cx} ${my} ${cx} ${cy}`;
        } else {      // computers: from one side to the other
          const start = out !== rtl ? r.left : r.right, x = start - box.left, y = r.top + r.height / 2 - box.top, mx = (x + cx) / 2;
          d = out ? `M${cx} ${cy}C${mx} ${cy} ${mx} ${y} ${x} ${y}` : `M${x} ${y}C${mx} ${y} ${mx} ${cy} ${cx} ${cy}`;
        }
        g.querySelectorAll("path").forEach(p => p.setAttribute("d", d));
      }
      const a = down ? [0, 0, 0, box.height] : rtl ? [box.width, 0, 0, 0] : [0, 0, box.width, 0];
      ["x1", "y1", "x2", "y2"].forEach((k, j) => G.setAttribute(k, a[j]));
    }
    new ResizeObserver(draw).observe(spot); draw();
    if (document.fonts) document.fonts.ready.then(draw);

    /* a real price rides on each light: when it reaches the logo, its name, price and date show under it */
    const turn = {};
    const show = i => {
      const pool = ITEMS.filter(x => x.src === FROM[i].src); if (!pool.length) return;
      const it = pool[(turn[i] = (turn[i] ?? -1) + 1) % pool.length];
      tag.innerHTML = `<b>${esc(it.name.replace(/ \(.*\)/, ""))}</b> <span class="num">${esc(egp(it.price))}</span> <small>${esc(it.d || "")}</small>`;
      tag.classList.remove("new"); void tag.offsetWidth; tag.classList.add("new");
      hub.classList.remove("hit"); void hub.offsetWidth; hub.classList.add("hit");
    };
    show(0);
    if (calm) return;
    const ride = e => { const l = lines.find(x => x.g.contains(e.target)); if (!l || l.out || e.target.classList.contains("tail")) return; setTimeout(() => show(l.i), 1650); };
    svg.addEventListener("animationstart", ride); svg.addEventListener("animationiteration", ride);
    // it only runs while you can see it
    new IntersectionObserver(([e]) => spot.classList.toggle("run", e.isIntersecting), {threshold: .2}).observe(spot);
  });
})();
