/* light / dark: set before anything draws, so the page never flashes the wrong colours */
try { const th = localStorage.getItem("mezanety-theme"); if (th === "dark" || th === "light") document.documentElement.dataset.theme = th; } catch (e) {}
/* Mezanety loading screen.
   - First visit (once per browser session): the logo appears, a green ring loads around it,
     then we zoom through the hole in the red م and land on the page.
   - Changing language: the same logo and ring, then a soft fade (no zoom).
   Loaded in <head>, so the page never flashes before the logo. */
const Splash = (() => {
  const HOLE = { x: 0.744, y: 0.572, r: 0.044 };   // the hole in the م, as a share of the logo's size
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flag = null, seen = false;
  try { flag = sessionStorage.getItem("mz-splash"); seen = !!sessionStorage.getItem("mz-intro"); sessionStorage.removeItem("mz-splash"); } catch (e) {}
  const mode = flag === "lang" ? "lang" : (!seen ? "intro" : null);

  function build(fadeIn, lang) {
    const s = document.createElement("div");
    s.className = "splash" + (fadeIn ? " in" : "") + (lang ? " lang" : ""); s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<div class="splash-logo">
        <svg class="ring" viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="56"/><circle class="arc" cx="60" cy="60" r="56" pathLength="1"/></svg>
        <img src="logo-icon.png?v=2" alt="" width="132" height="132">
      </div>`;
    return s;
  }

  // shown before the page reloads in another language, so the logo is already there when it comes back
  function cover() {
    try { sessionStorage.setItem("mz-splash", "lang"); } catch (e) {}
    if (calm) return Promise.resolve();
    const s = build(true, true); document.body.appendChild(s);   // the page blurs behind the logo
    return new Promise(r => setTimeout(r, 200));
  }

  if (!mode) return { cover };
  document.documentElement.classList.add("splashing");
  try { sessionStorage.setItem("mz-intro", "1"); } catch (e) {}

  const started = performance.now();
  document.addEventListener("DOMContentLoaded", () => {
    const s = build(false, mode === "lang"); document.body.prepend(s);
    // language change: show the new page, blurred, behind the logo (the page's own animations wait)
    if (mode === "lang") document.documentElement.classList.remove("splashing");
    const img = s.querySelector("img"), box = s.querySelector(".splash-logo");
    const minTime = mode === "intro" ? 950 : 500;   // language change: the logo loads for half a second
    const ready = typeof MZ !== "undefined" ? new Promise(r => MZ.ready(r)) : Promise.resolve();
    const loaded = img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; });
    const cap = new Promise(r => setTimeout(r, 2600));   // never wait longer than this
    Promise.race([Promise.all([ready, loaded, new Promise(r => setTimeout(r, Math.max(0, minTime - (performance.now() - started))))]), cap]).then(finish);

    function done() { s.remove(); document.documentElement.classList.remove("splashing", "splash-hold"); }
    function finish() {
      s.classList.add("full");                          // the ring closes
      if (mode === "lang" || calm) {
        setTimeout(() => { document.documentElement.classList.remove("splashing", "splash-hold"); s.classList.add("fade"); setTimeout(done, 360); }, calm ? 0 : 150);
        return;
      }
      // zoom through the hole: the logo grows a little around the hole of the م (never past its sharp size),
      // and at the same time a round window opens through that hole until it shows the whole page.
      setTimeout(() => {
        const b = box.getBoundingClientRect(), r = img.getBoundingClientRect();
        const hx = r.left + r.width * HOLE.x, hy = r.top + r.height * HOLE.y, hole = r.width * HOLE.r;
        const far = Math.max(Math.hypot(hx, hy), Math.hypot(innerWidth - hx, hy), Math.hypot(hx, innerHeight - hy), Math.hypot(innerWidth - hx, innerHeight - hy)) * 1.04;
        const MAX = 3.8, DUR = 1000;
        box.style.transformOrigin = `${hx - b.left}px ${hy - b.top}px`;
        s.style.setProperty("--hx", hx + "px"); s.style.setProperty("--hy", hy + "px"); s.style.setProperty("--r", hole + "px");
        s.classList.add("zoom");
        const easeIn = p => p * p * p, easeInOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        const smooth = (a, b, p) => { const k = Math.min(1, Math.max(0, (p - a) / (b - a))); return k * k * (3 - 2 * k); };
        const t0 = performance.now(); let shown = false;
        const frame = now => {
          const p = Math.min(1, (now - t0) / DUR);
          const sc = 1 + (MAX - 1) * easeInOut(Math.min(1, p / .8));             // the logo: 1x to 3.8x
          const hr = hole * sc, win = hr + (far - hr) * easeIn(smooth(.18, 1, p) ** .85);   // the window through the hole
          box.style.transform = `scale(${sc})`;
          box.style.opacity = 1 - smooth(.5, .9, p);
          s.style.setProperty("--r", win + "px");
          if (!shown && p > .3) { shown = true; document.documentElement.classList.remove("splashing"); }   // the page's own opening starts behind the window
          if (p < 1) requestAnimationFrame(frame); else done();
        };
        requestAnimationFrame(frame);
      }, 240);
    }
  });
  return { cover, mode };
})();
