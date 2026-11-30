document.documentElement.classList.add("js");
/* Shared by every page: mobile menu + table labels for phones */
{
  const btn = document.getElementById("menuBtn"), links = document.querySelector(".links");
  if (btn && links) btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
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
  if (nav) { const shade = () => nav.classList.toggle("scrolled", scrollY > 8); addEventListener("scroll", shade, {passive:true}); shade(); }
}
