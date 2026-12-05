/* Mezanety motion: things come into focus as you scroll, the active menu pill glides between pages,
   charts draw themselves, and unlocking a plan gets a small gold burst.
   Everything is skipped when the device asks for reduced motion. */
const Motion = (() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- the red pill behind the current page in the menu (it glides to the next page) ---------- */
  const on = document.querySelector(".links a.on");
  if (on && !on.querySelector(".navpill")) { const p = document.createElement("span"); p.className = "navpill"; p.setAttribute("aria-hidden", "true"); on.prepend(p); }

  /* ---------- the phone menu: links arrive one after another ---------- */
  document.querySelectorAll(".links a").forEach((a, i) => a.style.setProperty("--i", i));

  /* ---------- come into focus while scrolling ---------- */
  // what to reveal on each page; things in the first screen are part of the page opening instead
  const SELECT = [
    "main h2", "main .eyebrow:not(.page-head *)", ".steps .step", ".pricecards .pc", ".board .more", ".cta",
    ".stats .stat", ".chartcard", ".seclead", ".twocol>div", ".honest", ".apibox", "#shopBox", ".scroll",
    ".rc", ".plans .plan", ".compare", ".faq details", ".join", ".cgrid>*", ".soon", ".sec-saved", ".planner>*:first-child",
    "footer .wrap>*",
  ].join(",");
  let io;
  function reveal(root) {
    if (calm || !("IntersectionObserver" in window)) return;
    io = io || new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        const el = e.target; io.unobserve(el);
        requestAnimationFrame(() => el.classList.add("in"));
        // once it has arrived, give the element its own hover motion back
        const done = () => { el.classList.remove("rv", "in"); el.style.removeProperty("--i"); };
        setTimeout(done, 900 + (parseFloat(getComputedStyle(el).getPropertyValue("--i")) || 0) * 65);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const list = [...(root || document).querySelectorAll(SELECT)].filter(el => !el.closest(".hero-band,.page-head,dialog,.aiPanel,nav") && !el.dataset.rv);
    const groups = new Map();
    for (const el of list) {
      el.dataset.rv = 1;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92 && r.bottom > 0 && performance.now() > 2500) continue;   // already on screen later on: leave it alone
      if (r.top < innerHeight * 0.92 && r.bottom > 0 && document.documentElement.classList.contains("seen")) continue;   // later pages of a visit: what's on screen is simply there
      const n = groups.get(el.parentElement) || 0; groups.set(el.parentElement, n + 1);
      el.style.setProperty("--i", Math.min(n, 7));
      el.classList.add("rv");
      io.observe(el);
    }
  }
  // the Family card's gold shine plays once, when it arrives
  function shineOnce() {
    const fam = document.querySelector(".plan.super"); if (!fam || calm) return;
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { fam.classList.add("shine"); o.disconnect(); setTimeout(() => fam.classList.remove("shine"), 2600); } }, { threshold: 0.4 }).observe(fam);
  }

  /* ---------- a small gold burst, for unlocking a plan ---------- */
  function burst(x, y) {
    if (calm) return;
    if (x == null) { x = innerWidth / 2; y = innerHeight / 2; }
    const b = document.createElement("div"); b.className = "burst"; b.style.left = x + "px"; b.style.top = y + "px";
    const colors = ["#e0a030", "#f6d27a", "#d93d22", "#1f6e45"];
    for (let k = 0; k < 18; k++) {
      const i = document.createElement("i"), a = (k / 18) * Math.PI * 2 + Math.random() * .3, d = 60 + Math.random() * 70;
      i.style.setProperty("--x", Math.cos(a) * d + "px"); i.style.setProperty("--y", Math.sin(a) * d - 20 + "px");
      i.style.setProperty("--r", (Math.random() * 360 - 180) + "deg"); i.style.setProperty("--c", colors[k % 4]);
      i.style.animationDelay = Math.random() * 60 + "ms";
      b.appendChild(i);
    }
    document.body.appendChild(b); setTimeout(() => b.remove(), 1000);
  }

  /* ---------- the home receipt prints when it has a plan to show ---------- */
  function print(el) {
    if (calm || !el) return;
    el.classList.remove("printing"); void el.offsetWidth; el.classList.add("printing");
  }

  /* ---------- the AI button says hello once, a moment after the page opens ---------- */
  function hello() {
    const f = document.querySelector(".aiFab"); let said = false; try { said = !!sessionStorage.getItem("mz-hello"); } catch (e) {} if (!f || calm || said) return;
    setTimeout(() => { f.classList.add("hello"); setTimeout(() => f.classList.remove("hello"), 2000); try { sessionStorage.setItem("mz-hello", 1); } catch (e) {} }, 1400);
  }

  if (typeof MZ !== "undefined") MZ.ready(() => setTimeout(() => { reveal(); shineOnce(); hello(); }, 0));
  else document.addEventListener("DOMContentLoaded", () => reveal());

  return { reveal, burst, print, calm };
})();
