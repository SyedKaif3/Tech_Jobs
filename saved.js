document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("saved-grid");
  const summary = document.getElementById("saved-summary");

  const renderSaved = () => {
    const ids = [...window.JOBINDEX.getSavedIds()];
    const map = window.JOBINDEX.getSavedMap();
    const items = ids.map((id) => map[id]).filter(Boolean);
    summary.textContent = `${items.length} SAVED ROLES`;

    grid.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No saved roles yet. Click SAVE on any job in Live Jobs or Creator Promos.";
      grid.appendChild(empty);
      return;
    }

    items.forEach((job, idx) => {
      const card = document.createElement("article");
      card.className = "card";
      card.style.animationDelay = `${idx * 25}ms`;

      const header = document.createElement("header");
      const top = document.createElement("div");
      top.className = "card-top-row";
      const tag = document.createElement("span");
      tag.className = `track-tag ${job.isPromo ? "is-promo" : job.track === "ai" ? "is-ai" : "is-digital"}`;
      tag.textContent = job.isPromo ? "PAID CREATOR PROMO" : job.track === "ai" ? "AI NICHE" : "DIGITAL / IT";
      const src = document.createElement("span");
      src.className = "source-tag";
      src.textContent = `${job.source} · ${job.date || "LIVE"}`;
      top.append(tag, src);

      const h2 = document.createElement("h2");
      h2.textContent = job.title;
      const comp = document.createElement("p");
      comp.className = "card-company";
      comp.textContent = `${job.company} — ${job.location}`;
      header.append(top, h2, comp);

      const footer = document.createElement("footer");
      const rem = document.createElement("button");
      rem.type = "button";
      rem.className = "btn btn-outline";
      rem.textContent = "REMOVE";
      rem.addEventListener("click", () => {
        window.JOBINDEX.toggleSave(job);
        renderSaved();
      });

      const apply = document.createElement("a");
      apply.className = "btn btn-solid";
      apply.href = window.JOBINDEX.safeUrl(job.url);
      apply.target = "_blank";
      apply.rel = "noopener noreferrer";
      apply.textContent = "APPLY ↗";

      footer.append(rem, apply);
      card.append(header, footer);
      grid.appendChild(card);
    });
  };

  document.getElementById("clear-saved-btn").addEventListener("click", () => {
    localStorage.removeItem(window.JOBINDEX.SAVED_KEY);
    localStorage.removeItem(window.JOBINDEX.SAVED_DATA_KEY);
    window.JOBINDEX.syncSavedBadge();
    renderSaved();
  });

  renderSaved();
});
