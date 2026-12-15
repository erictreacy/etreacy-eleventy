// Client-side filter for the /writing/ archive.
(() => {
  const input = document.getElementById("post-search");
  if (!input) return;
  const items = [...document.querySelectorAll("#posts li[data-search]")];
  const groups = [...document.querySelectorAll("#posts .year-group")];
  const empty = document.querySelector(".no-results");

  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function snippet(text, term) {
    const i = text.indexOf(term);
    if (i < 0) return "";
    const start = Math.max(0, i - 70);
    const end = Math.min(text.length, i + term.length + 70);
    const raw = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    return escapeHtml(raw).replace(new RegExp(escapeRe(escapeHtml(term)), "g"), "<mark>$&</mark>");
  }

  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    let shown = 0;
    for (const li of items) {
      const text = li.dataset.search;
      const hit = !term || text.includes(term);
      li.hidden = !hit;
      const p = li.querySelector(".snippet");
      const titleHit = li.querySelector("a").textContent.toLowerCase().includes(term);
      if (hit && term && !titleHit) { p.innerHTML = snippet(text, term); p.hidden = false; }
      else { p.hidden = true; }
      if (hit) shown++;
    }
    for (const g of groups) g.hidden = !g.querySelector("li:not([hidden])");
    empty.hidden = shown > 0;
  });
})();
