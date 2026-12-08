document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("promos-grid");
  const promos = window.JOBINDEX.CURATED_ROLES.filter((r) => r.isPromo);
  document.getElementById("promo-summary").textContent = `${promos.length} VERIFIED PAID CREATOR PROGRAMS`;

  const renderPromos = () => {
    const savedIds = window.JOBINDEX.getSavedIds();
    grid.replaceChildren();
    promos.forEach((job, idx) => {
      const card = document.createElement("article");
      card.className = "card";
      card.style.animationDelay = `${idx * 25}ms`;

      const header = document.createElement("header");
      const top = document.createElement("div");
      top.className = "card-top-row";
      const tag = document.createElement("span");
      tag.className = "track-tag is-promo";
      tag.textContent = "PAID CREATOR PROMO";
      const src = document.createElement("span");
      src.className = "source-tag";
      src.textContent = job.source;
      top.append(tag, src);

      const h2 = document.createElement("h2");
      h2.textContent = job.title;
      const comp = document.createElement("p");
      comp.className = "card-company";
      comp.textContent = `${job.company} — ${job.location}`;
      header.append(top, h2, comp);

      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = job.description;

      const meta = document.createElement("ul");
      meta.className = "card-meta-list";
      [job.salary, ...job.tags].forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        meta.appendChild(li);
      });

      const footer = document.createElement("footer");
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      const isSaved = savedIds.has(job.id);
      saveBtn.className = `btn btn-outline save-btn ${isSaved ? "is-saved" : ""}`;
      saveBtn.textContent = isSaved ? "SAVED" : "SAVE";
      saveBtn.addEventListener("click", () => {
        window.JOBINDEX.toggleSave(job);
        renderPromos();
      });

      const apply = document.createElement("a");
      apply.className = "btn btn-solid";
      apply.href = window.JOBINDEX.safeUrl(job.url);
      apply.target = "_blank";
      apply.rel = "noopener noreferrer";
      apply.textContent = "APPLY ↗";

      footer.append(saveBtn, apply);
      card.append(header, desc, meta, footer);
      grid.appendChild(card);
    });
  };

  renderPromos();
});
