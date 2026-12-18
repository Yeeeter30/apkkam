/* Renders the mod grid with live search + tag filtering. */
(function () {
  const mods = window.APKKAM_MODS || [];
  const grid = document.getElementById("mod-grid");
  const empty = document.getElementById("mod-empty");
  const search = document.getElementById("mod-search");
  const chipBox = document.getElementById("mod-chips");
  const root = grid.dataset.root || "";                     // path back to site root
  const limit = Number(grid.dataset.limit) || Infinity;   // home page shows just a few
  let activeTag = "All";

  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => (k === "text" ? (n.textContent = v) : n.setAttribute(k, v)));
    kids.forEach((k) => n.append(k));
    return n;
  };

  function card(m) {
    return el("article", { class: "card" },
      el("img", { class: "card-thumb", src: root + m.image, alt: "", loading: "lazy" }),
      el("h3", { text: m.name }),
      el("p", { text: m.description }),
      el("div", { class: "tags" }, ...(m.tags || []).map((t) => el("span", { class: "tag", text: t }))),
      el("a", { class: "btn btn-primary btn-block", href: m.url, target: "_blank", rel: "noopener noreferrer", text: "Download" })
    );
  }

  function render() {
    const q = search ? search.value.trim().toLowerCase() : "";
    const shown = mods.filter((m) =>
      (activeTag === "All" || (m.tags || []).includes(activeTag)) &&
      (!q || (m.name + " " + m.description).toLowerCase().includes(q))
    );
    grid.replaceChildren(...shown.slice(0, limit).map(card));
    if (empty) empty.hidden = shown.length > 0;
  }

  function buildChips() {
    const tags = ["All", ...new Set(mods.flatMap((m) => m.tags || []))];
    chipBox.replaceChildren(...tags.map((t) => {
      const b = el("button", { class: "chip", type: "button", "aria-pressed": String(t === activeTag), text: t });
      b.addEventListener("click", () => {
        activeTag = t;
        chipBox.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === t)));
        render();
      });
      return b;
    }));
  }

  if (search) search.addEventListener("input", render);
  if (chipBox) buildChips();
  render();
})();
