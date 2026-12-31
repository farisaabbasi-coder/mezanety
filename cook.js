/* Making a plan: the real ingredients of your plan fly into the pot, the lid goes on, and your real dishes come out.
   About 2.5 seconds. A tap (or Escape) skips it, and people who asked their device for less motion never see it.
   Everything moves with transform and opacity only, so it stays smooth on a phone. */
const Cook = (() => {
  const BACK = `<svg class="ck-b" viewBox="0 0 200 150"><rect x="-10" y="40" width="34" height="15" rx="7.5" fill="#0c1610"/><rect x="176" y="40" width="34" height="15" rx="7.5" fill="#0c1610"/><ellipse cx="100" cy="22" rx="86" ry="17" fill="#0a130e"/><ellipse cx="100" cy="26" rx="76" ry="12" fill="#b3452a"/><ellipse cx="82" cy="24" rx="30" ry="4.5" fill="#d9704a" opacity=".7"/></svg>`;
  const FRONT = `<svg class="ck-f" viewBox="0 0 200 150"><defs><linearGradient id="ckG" x1="0" x2="1"><stop offset="0" stop-color="#1a2f23"/><stop offset=".3" stop-color="#2f523d"/><stop offset="1" stop-color="#101d16"/></linearGradient></defs>
    <path d="M14 22A86 17 0 0 0 186 22L173 120Q171 138 152 138H48Q29 138 27 120Z" fill="url(#ckG)"/><path d="M14 22A86 17 0 0 0 186 22" fill="none" stroke="#e8b44e" stroke-width="5" stroke-linecap="round"/><path d="M21 74A82 15 0 0 0 179 74" fill="none" stroke="#e8b44e" stroke-width="2" opacity=".5"/><path d="M46 52l5 62" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".13"/></svg>`;
  const LID = `<svg class="ck-l" viewBox="0 0 200 70"><path d="M12 56C18 12 182 12 188 56Z" fill="#24402f"/><path d="M44 42C58 26 84 22 104 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".16"/><ellipse cx="100" cy="56" rx="90" ry="9" fill="#e8b44e"/><ellipse cx="100" cy="54" rx="86" ry="7" fill="#1a2f23"/><circle cx="100" cy="15" r="10" fill="#e8b44e"/></svg>`;
  const FIRE = `<svg class="ck-fire" viewBox="0 0 150 34">${[18, 46, 75, 104, 132].map((x, i) => `<path d="M${x} ${i % 2 ? 2 : -4}c9 12 11 19 6 26a8 8 0 0 1-12 0c-5-7-1-13 6-26z" fill="${i % 2 ? "#ffcf6b" : "#ffb03a"}"/>`).join("")}</svg>`;
  const FILL = ["tomatoes", "onions", "potatoes", "carrots", "peppers", "eggs", "lemons"], sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ing: items of the plan, dishes: its main dishes (the first one lands in the middle). Returns {over, done}: over resolves when it has played */
  function play(ing, dishes){
    if (Motion.calm || !Element.prototype.animate) return {over: Promise.resolve(), done(){}};
    const items = [...new Set([...ing, ...FILL])].slice(0, 7), el = document.createElement("div");
    el.className = "ck"; el.setAttribute("role", "status");
    el.innerHTML = `<div class="ck-st" aria-hidden="true"><div class="ck-arch"></div><div class="ck-pot"><i class="ck-g"></i>${BACK}${
      items.map(i => `<img class="ck-i" src="i-${i}.webp" onerror="picGone(this)" alt="" width="62" height="62">`).join("")}${dishes.map(d => `<img class="ck-d" src="photos/small/${d}.webp" onerror="this.remove()" alt="" width="93" height="93">`).join("")}${FRONT}${LID}</div>${FIRE}</div>
      <p class="ck-t"></p>`;
    document.body.appendChild(el);
    const $ = s => el.querySelector(s), all = s => [...el.querySelectorAll(s)], pot = $(".ck-pot"), say = $(".ck-t");
    const line = x => { say.textContent = t(x); say.animate([{opacity: 0, transform: "translateY(8px)"}, {opacity: 1, transform: "none"}], {duration: 260, easing: "ease-out"}); };
    requestAnimationFrame(() => el.classList.add("on")); line("Picking dishes your family will like…");
    pot.animate([{transform: "translateY(70px) scale(.86)", opacity: 0}, {transform: "translateY(-6px) scale(1.02)", opacity: 1, offset: .7}, {transform: "none"}], {duration: 420, easing: "ease-out"});
    let end; const over = new Promise(r => end = r);
    const t0 = performance.now();   // the second half of a double tap doesn't skip it
    el.addEventListener("pointerdown", () => { if (performance.now() - t0 > 450) end(); }); const key = e => { if (e.key === "Escape") end(); }; addEventListener("keydown", key);

    (async () => {
      const pics = all(".ck-i,.ck-d"); await Promise.race([Promise.allSettled(pics.map(p => p.decode())), sleep(600)]);   // a slow connection doesn't hold the plan back
      const go = (e, kf, delay, duration, easing = "linear") => e.animate(kf, {delay, duration, easing, fill: "both"});
      // 1. the ingredients fly in from both sides, and the pot gives a little under each one
      all(".ck-i").forEach((e, i) => {
        const s = i % 2 ? 1 : -1, x0 = s * (150 + i * 37 % 50), y0 = -50 + i * 53 % 100, xc = s * (74 + i * 29 % 40), yc = -250 - i * 31 % 50, x1 = s * (i * 17 % 28), turn = -s * (150 + i * 61 % 130), at = 60 + i * 95;
        go(e, Array.from({length: 11}, (_, k) => { const a = k / 10, b = 1 - a; return {opacity: k ? 1 : 0, transform: `translate(${(b * b * x0 + 2 * b * a * xc + a * a * x1).toFixed(1)}px,${(b * b * y0 + 2 * b * a * yc + a * a * 66).toFixed(1)}px) rotate(${(turn * a).toFixed(0)}deg) scale(${(1.25 - .45 * a).toFixed(2)})`}; }), at, 500, "cubic-bezier(.4,.1,.7,.9)");
        pot.animate([{transform: "none"}, {transform: "scale(1.045,.945)"}, {transform: "scale(.985,1.02)"}, {transform: "none"}], {delay: at + 430, duration: 230, easing: "ease-out"});
      });
      // 2. lid on, a good boil, lid off
      go($(".ck-l"), [{opacity: 0, transform: "translate(80px,-170px) rotate(28deg)", easing: "cubic-bezier(.5,0,.9,.6)"}, {opacity: 1, transform: "none", offset: .28}, {transform: "translateY(-7px) rotate(-2deg)", offset: .36}, {transform: "none", offset: .43}, {transform: "translateY(-5px) rotate(2.5deg)", offset: .5}, {transform: "none", offset: .57}, {opacity: 1, transform: "translateY(-6px) rotate(-3deg)", offset: .64, easing: "cubic-bezier(.2,.7,.4,1)"}, {opacity: 0, transform: "translate(-130px,-210px) rotate(-64deg)"}], 1090, 860);
      setTimeout(() => el.isConnected && line("Checking this month's prices…"), 800);
      // 3. the dishes of the plan come out of the pot
      const spot = [[], [[0, -128]], [[-66, -112], [66, -112]], [[0, -160], [-100, -92], [100, -92]]][dishes.length] || [];
      go($(".ck-g"), [{opacity: 0, transform: "scale(.2)"}, {opacity: .95, transform: "scale(1)", offset: .35}, {opacity: 0, transform: "scale(1.5)"}], 1600, 700, "ease-out");
      all(".ck-d").forEach((e, j) => { const [x, y] = spot[j] || [0, -128]; go(e, [{opacity: 0, transform: "translate(0,50px) scale(.2)"}, {opacity: 1, transform: `translate(${x * .55}px,${y * .75}px) scale(.8)`, offset: .3}, {opacity: 1, transform: `translate(${x * 1.05}px,${y * 1.07}px) scale(1.08)`, offset: .65}, {opacity: 1, transform: `translate(${x}px,${y}px) scale(1)`}], 1620 + j * 80, 560, "ease-out"); });
      setTimeout(() => { if (!el.isConnected) return; el.classList.add("ready"); line("Your plan is ready!"); }, 1700);
      setTimeout(() => end(), 2650);
    })();
    return {over, done(){ removeEventListener("keydown", key); el.classList.add("off"); setTimeout(() => el.remove(), 340); }};
  }
  return {play};
})();
