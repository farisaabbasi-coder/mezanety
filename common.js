document.documentElement.classList.add("js");
/* Shared by every page: mobile menu + table labels for phones */
{
  const btn = document.getElementById("menuBtn"), links = document.querySelector(".links");
  if (btn && links) {
    // a menu icon that turns into an X; the menu drops down under the bar
    btn.setAttribute("aria-label", typeof t === "function" ? t("Menu") : "Menu");
    btn.innerHTML = '<span class="burger" aria-hidden="true"><i></i><i></i><i></i></span>';
    const scrim = document.createElement("div"); scrim.className = "navScrim"; scrim.hidden = true; document.body.appendChild(scrim);
    let closer;
    const set = open => {
      clearTimeout(closer);
      btn.setAttribute("aria-expanded", open); btn.classList.toggle("x", open);
      if (open) {
        links.classList.remove("closing"); links.classList.add("open"); scrim.hidden = false;
        requestAnimationFrame(() => scrim.classList.add("show"));
        document.dispatchEvent(new CustomEvent("mz-menu", {detail: "nav"}));
      } else if (links.classList.contains("open")) {
        links.classList.add("closing"); scrim.classList.remove("show");
        closer = setTimeout(() => { links.classList.remove("open", "closing"); scrim.hidden = true; }, 180);
      }
    };
    btn.addEventListener("click", () => set(!links.classList.contains("open") || links.classList.contains("closing")));
    scrim.addEventListener("click", () => set(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) { set(false); btn.focus(); } });
    document.addEventListener("mz-menu", e => { if (e.detail !== "nav") set(false); });
    addEventListener("resize", () => { if (innerWidth > 980) set(false); });
  }
  const label = () => {
    for (const c of document.querySelectorAll(".stack td:not([data-l])")) {
      let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
      const head = c.closest("table").querySelector("thead tr");
      c.dataset.l = head && head.cells[i] ? head.cells[i].textContent : "";
    }
  };
  const mo = new MutationObserver(label); mo.observe(document.body, {childList:true, subtree:true}); label();
}

/* ---------- navigation shadow once the page scrolls ---------- */
{
  const nav = document.querySelector("nav.top");
  if (nav) {
    // only touch the menu bar when it actually crosses the line, not on every scroll event
    // a tiny marker at the top of the page tells us when we've scrolled, without reading the scroll position on every frame
    const mark = document.createElement("div");
    mark.setAttribute("aria-hidden", "true"); mark.style.cssText = "position:absolute;top:0;left:0;width:1px;height:9px;pointer-events:none";
    document.body.prepend(mark);
    new IntersectionObserver(([e]) => nav.classList.toggle("scrolled", !e.isIntersecting)).observe(mark);
  }
}
