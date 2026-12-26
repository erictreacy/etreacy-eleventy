// Footer theme switch: system (default), light, or dark.
(() => {
  const root = document.documentElement;
  const group = document.querySelector(".theme");
  const buttons = [...group.querySelectorAll("button")];
  const mark = () => {
    const now = root.dataset.theme || "system";
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.set === now));
  };
  group.addEventListener("click", (e) => {
    const choice = e.target.closest("button")?.dataset.set;
    if (!choice) return;
    if (choice === "system") delete root.dataset.theme;
    else root.dataset.theme = choice;
    try {
      if (choice === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", choice);
    } catch {}
    mark();
  });
  mark();
  group.hidden = false;
})();
