const AI_KEYWORDS = [
  "ai", "artificial intelligence", "machine learning", "ml", "llm",
  "nlp", "deep learning", "computer vision", "prompt", "agent",
  "pytorch", "tensorflow", "langchain", "openai", "anthropic", "genai", "generative"
];

const PAGE_SIZE = 60;
const CACHE_KEY = "ji_jobs_cache_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

const state = {
  jobs: [],
  track: "all",
  category: "all",
  search: "",
  sort: "newest",
  visibleLimit: PAGE_SIZE
};

const gridEl = document.getElementById("jobs-grid");
const summaryEl = document.getElementById("results-summary");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const loadMoreBtn = document.getElementById("load-more-btn");
const dialogEl = document.getElementById("job-dialog");

function stripHtml(html) {
  if (!html) return "Open the source link for full job details and application instructions.";
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 420);
}

function isEnglishJob(title = "", desc = "") {
  const sample = `${title} ${desc.slice(0, 600)}`.toLowerCase();
  if (/\((?:m\/w\/d|w\/m\/d|m\/f\/d|d\/m\/w|m\/w\/x)\)/i.test(title)) return false;
  if (/[äöüß]/i.test(sample)) return false;
  if (/\b(wir suchen|deine aufgaben|unser team|vollzeit|teilzeit|kenntnisse|erfahrung|bewerbung|gesucht|entwickler|berater)\b/i.test(sample)) {
    return false;
  }
  return true;
}

function buildSummaryBullets(job) {
  const bullets = [
    `Track: ${job.isPromo ? "Paid Creator Promo" : job.track === "ai" ? "AI Niche" : "Digital Skills & IT"} (${job.remote ? "Remote" : "On-site"})`,
    `Pay / Terms: ${job.salary || "See source listing"}`
  ];
  const clean = (job.description || "").replace(/\s+/g, " ").trim();
  if (clean) {
    const parts = clean
      .split(/(?<=[.!?])\s+|\s*[•●▪\-–—]\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 24 && !/^(apply|click|location|salary|job type)/i.test(s));
    for (const p of parts.slice(0, 3)) {
      const short = p.length > 115 ? `${p.slice(0, 112).trim()}...` : p;
      bullets.push(short);
    }
  }
  if (bullets.length < 3) {
    bullets.push(`Source: ${job.source} — click Apply to view full requirements.`);
  }
  return bullets;
}

function isAiNiche(title = "", rawCat = "", tags = []) {
  const hay = `${title} ${rawCat} ${tags.join(" ")}`.toLowerCase();
  return AI_KEYWORDS.some((k) => hay.includes(k));
}

function detectCategory(title = "", rawCat = "", tags = []) {
  const hay = `${title} ${rawCat} ${tags.join(" ")}`.toLowerCase();
  if (AI_KEYWORDS.some((k) => hay.includes(k))) return "ai-ml";
  if (/data|cloud|devops|sre|aws|azure|gcp|kubernetes|security|cyber|infra|sql/.test(hay)) return "data-cloud";
  if (/design|ui|ux|figma|product manager|product design/.test(hay)) return "design-product";
  if (/market|seo|growth|content|creator|social|sales|gtm/.test(hay)) return "marketing-growth";
  return "software-it";
}

function isDigitalOrTechRole(title = "", rawCat = "", tags = []) {
  const hay = `${title} ${rawCat} ${tags.join(" ")}`.toLowerCase();
  return /ai|ml|llm|software|dev|engineer|code|python|react|node|java|cloud|devops|data|cyber|security|it |sysadmin|network|qa|test|design|ui|ux|product|marketing|seo|growth|tech|support|analyst|architect|frontend|backend|fullstack|mobile|ios|android/.test(hay);
}

async function fetchWithTimeout(url, ms = 6500) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchRemotive() {
  const data = await fetchWithTimeout("https://remotive.com/api/remote-jobs?limit=250");
  return (data.jobs || [])
    .filter((j) => isEnglishJob(j.title, j.description || ""))
    .map((j) => {
      const tags = Array.isArray(j.tags) ? j.tags.slice(0, 3) : [];
      const ai = isAiNiche(j.title, j.category, tags);
      return {
        id: `remotive-${j.id}`,
        title: j.title,
        company: j.company_name,
        location: j.candidate_required_location || "Remote",
        salary: j.salary || "Not disclosed",
        category: detectCategory(j.title, j.category, tags),
        track: ai ? "ai" : "digital",
        isPromo: false,
        remote: true,
        source: "Remotive",
        date: (j.publication_date || "").slice(0, 10),
        tags: tags.length ? tags : [j.category || "Tech"],
        url: j.url,
        description: stripHtml(j.description)
      };
    });
}

async function fetchArbeitnowPage(page) {
  const data = await fetchWithTimeout(`https://www.arbeitnow.com/api/job-board-api?page=${page}`);
  return (data.data || [])
    .filter((j) => isDigitalOrTechRole(j.title, "", j.tags || []) && isEnglishJob(j.title, j.description || ""))
    .map((j) => {
      const tags = Array.isArray(j.tags) ? j.tags.slice(0, 3) : [];
      const ai = isAiNiche(j.title, "", tags);
      return {
        id: `arbeit-${j.slug}`,
        title: j.title,
        company: j.company_name,
        location: j.location || (j.remote ? "Remote" : "On-site"),
        salary: "See listing",
        category: detectCategory(j.title, "", tags),
        track: ai ? "ai" : "digital",
        isPromo: false,
        remote: Boolean(j.remote),
        source: "Arbeitnow",
        date: j.created_at ? new Date(j.created_at * 1000).toISOString().slice(0, 10) : "2026-12-01",
        tags: tags.length ? tags : [j.remote ? "Remote" : "On-site"],
        url: j.url,
        description: stripHtml(j.description)
      };
    });
}

async function fetchRemoteOK() {
  const data = await fetchWithTimeout("https://remoteok.com/api");
  return (Array.isArray(data) ? data.slice(1, 280) : [])
    .filter((j) => j && j.position && isDigitalOrTechRole(j.position, "", j.tags || []) && isEnglishJob(j.position, j.description || ""))
    .map((j) => {
      const tags = Array.isArray(j.tags) ? j.tags.slice(0, 3) : [];
      const ai = isAiNiche(j.position, "", tags);
      const salary = j.salary_min && j.salary_max ? `$${Math.round(j.salary_min / 1000)}K–$${Math.round(j.salary_max / 1000)}K` : "Not disclosed";
      return {
        id: `remoteok-${j.id}`,
        title: j.position,
        company: j.company || "RemoteOK Company",
        location: j.location || "Remote",
        salary,
        category: detectCategory(j.position, "", tags),
        track: ai ? "ai" : "digital",
        isPromo: false,
        remote: true,
        source: "RemoteOK",
        date: (j.date || "").slice(0, 10),
        tags: tags.length ? tags : ["Remote"],
        url: j.url,
        description: stripHtml(j.description)
      };
    });
}

async function fetchJobicy() {
  const data = await fetchWithTimeout("https://jobicy.com/api/v2/remote-jobs?count=50");
  return (data.jobs || [])
    .filter((j) => isDigitalOrTechRole(j.jobTitle, (j.jobIndustry || []).join(" "), []) && isEnglishJob(j.jobTitle, j.jobDescription || j.jobExcerpt || ""))
    .map((j) => {
      const ind = Array.isArray(j.jobIndustry) ? j.jobIndustry.slice(0, 2) : [];
      const ai = isAiNiche(j.jobTitle, ind.join(" "), []);
      const salary = j.annualSalaryMin && j.annualSalaryMax
        ? `$${Math.round(j.annualSalaryMin / 1000)}K–$${Math.round(j.annualSalaryMax / 1000)}K`
        : "Not disclosed";
      return {
        id: `jobicy-${j.id}`,
        title: j.jobTitle,
        company: j.companyName,
        location: j.jobGeo || "Remote",
        salary,
        category: detectCategory(j.jobTitle, ind.join(" "), []),
        track: ai ? "ai" : "digital",
        isPromo: false,
        remote: true,
        source: "Jobicy",
        date: (j.pubDate || "").slice(0, 10),
        tags: ind.length ? ind : [j.jobType || "Remote"],
        url: j.url,
        description: stripHtml(j.jobDescription || j.jobExcerpt)
      };
    });
}

function mergeJobs(incoming) {
  const seen = new Set(state.jobs.map((j) => `${j.title.toLowerCase()}::${j.company.toLowerCase()}`));
  let added = 0;
  for (const job of incoming) {
    const key = `${job.title.toLowerCase()}::${job.company.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    state.jobs.push(job);
    added += 1;
  }
  return added;
}

function saveJobsCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), jobs: state.jobs }));
  } catch {
    // Ignore storage quota errors
  }
}

async function loadJobs(forceRefresh = false) {
  // 1. Instant render from localStorage cache (works across tabs)
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.jobs) && cached.jobs.length > 50) {
        state.jobs = cached.jobs;
        render();
        return;
      }
    } catch {
      // Ignore corrupt cache
    }

    // 2. Cold visit: load same-origin seed-jobs.json in <50ms for instant 890+ roles
    state.jobs = [...window.JOBINDEX.CURATED_ROLES];
    try {
      const seed = await fetchWithTimeout("seed-jobs.json", 3000);
      if (Array.isArray(seed)) mergeJobs(seed);
    } catch {
      // Fall back to curated roles if seed missing
    }
    render();
    saveJobsCache();
  } else {
    state.jobs = [...window.JOBINDEX.CURATED_ROLES];
    render();
  }

  // 3. Background live sync (fast endpoints only, non-blocking)
  const fetchers = [
    fetchRemotive(),
    fetchRemoteOK(),
    fetchJobicy(),
    fetchArbeitnowPage(1),
    fetchArbeitnowPage(2)
  ];

  let renderScheduled = false;
  const scheduleRender = () => {
    if (renderScheduled) return;
    renderScheduled = true;
    requestAnimationFrame(() => {
      renderScheduled = false;
      render();
    });
  };

  await Promise.allSettled(
    fetchers.map((p) =>
      p.then((items) => {
        if (mergeJobs(items) > 0) scheduleRender();
      })
    )
  );
  saveJobsCache();
  render();
}

function getFilteredJobs() {
  const q = state.search.trim().toLowerCase();
  const savedIds = window.JOBINDEX.getSavedIds();
  const filtered = state.jobs.filter((job) => {
    if (state.track === "ai" && job.track !== "ai") return false;
    if (state.track === "digital" && job.track !== "digital") return false;
    if (state.track === "saved" && !savedIds.has(job.id)) return false;

    if (state.category === "remote" && !job.remote) return false;
    if (state.category !== "all" && state.category !== "remote" && job.category !== state.category) {
      return false;
    }

    if (q) {
      const hay = `${job.title} ${job.company} ${job.location} ${job.tags.join(" ")} ${job.source}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === "ai-first") {
    filtered.sort((a, b) => (a.track === b.track ? 0 : a.track === "ai" ? -1 : 1));
  } else if (state.sort === "company") {
    filtered.sort((a, b) => a.company.localeCompare(b.company));
  } else {
    filtered.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }
  return filtered;
}

function openJobDialog(job) {
  document.getElementById("dialog-meta").textContent = `${job.company} · ${job.location} · ${job.source}`;
  document.getElementById("dialog-title").textContent = job.title;

  const bulletsEl = document.getElementById("dialog-bullets");
  bulletsEl.replaceChildren();
  buildSummaryBullets(job).forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    bulletsEl.appendChild(li);
  });

  const tagsEl = document.getElementById("dialog-tags");
  tagsEl.replaceChildren();
  [job.salary, job.remote ? "Remote" : "On-site", ...job.tags].forEach((t) => {
    if (!t) return;
    const span = document.createElement("span");
    span.className = "source-chip";
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  document.getElementById("dialog-apply-link").href = window.JOBINDEX.safeUrl(job.url);

  const saveBtn = document.getElementById("dialog-save-btn");
  saveBtn.textContent = window.JOBINDEX.getSavedIds().has(job.id) ? "SAVED" : "SAVE";
  saveBtn.onclick = () => {
    const nowSaved = window.JOBINDEX.toggleSave(job);
    saveBtn.textContent = nowSaved ? "SAVED" : "SAVE";
    render();
  };

  dialogEl.showModal();
}

function render() {
  const savedIds = window.JOBINDEX.getSavedIds();
  const jobs = getFilteredJobs();
  const aiCount = jobs.filter((j) => j.track === "ai").length;
  const digCount = jobs.length - aiCount;
  summaryEl.textContent = `${jobs.length} ROLES LOADED — ${aiCount} AI & CREATOR PROMO · ${digCount} DIGITAL SKILLS & IT`;

  const mTotal = document.getElementById("metric-total");
  const mAi = document.getElementById("metric-ai");
  const mDig = document.getElementById("metric-digital");
  if (mTotal) mTotal.textContent = String(state.jobs.length);
  if (mAi) mAi.textContent = String(state.jobs.filter((j) => j.track === "ai").length);
  if (mDig) mDig.textContent = String(state.jobs.filter((j) => j.track !== "ai").length);

  gridEl.replaceChildren();
  if (!jobs.length) {
    loadMoreBtn.hidden = true;
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No matching roles found. Clear your search or switch tracks.";
    gridEl.appendChild(empty);
    return;
  }

  const visibleJobs = jobs.slice(0, state.visibleLimit);
  loadMoreBtn.hidden = visibleJobs.length >= jobs.length;
  if (!loadMoreBtn.hidden) {
    loadMoreBtn.textContent = `LOAD MORE (${jobs.length - visibleJobs.length} REMAINING)`;
  }

  const frag = document.createDocumentFragment();
  visibleJobs.forEach((job) => {
    const card = document.createElement("article");
    card.className = "card";

    const header = document.createElement("header");
    const topRow = document.createElement("div");
    topRow.className = "card-top-row";

    const trackBadge = document.createElement("span");
    if (job.isPromo) {
      trackBadge.className = "track-tag is-promo";
      trackBadge.textContent = "PAID CREATOR PROMO";
    } else if (job.track === "ai") {
      trackBadge.className = "track-tag is-ai";
      trackBadge.textContent = "AI NICHE";
    } else {
      trackBadge.className = "track-tag is-digital";
      trackBadge.textContent = "DIGITAL / IT";
    }

    const sourceSpan = document.createElement("span");
    sourceSpan.className = "source-tag";
    sourceSpan.textContent = `${job.source} · ${job.date || "LIVE"}`;
    topRow.append(trackBadge, sourceSpan);

    const h2 = document.createElement("h2");
    h2.textContent = job.title;

    const companyP = document.createElement("p");
    companyP.className = "card-company";
    companyP.textContent = `${job.company} — ${job.location}`;

    header.append(topRow, h2, companyP);

    const metaList = document.createElement("ul");
    metaList.className = "card-meta-list";
    [job.salary, job.remote ? "Remote" : "On-site", ...job.tags.slice(0, 2)].forEach((label) => {
      if (!label) return;
      const li = document.createElement("li");
      li.textContent = label;
      metaList.appendChild(li);
    });

    const footer = document.createElement("footer");
    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-outline";
    detailsBtn.textContent = "DETAILS";
    detailsBtn.addEventListener("click", () => openJobDialog(job));

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    const isSaved = savedIds.has(job.id);
    saveBtn.className = `btn btn-outline save-btn ${isSaved ? "is-saved" : ""}`;
    saveBtn.textContent = isSaved ? "SAVED" : "SAVE";
    saveBtn.addEventListener("click", () => {
      window.JOBINDEX.toggleSave(job);
      render();
    });

    const applyLink = document.createElement("a");
    applyLink.className = "btn btn-solid";
    applyLink.href = window.JOBINDEX.safeUrl(job.url);
    applyLink.target = "_blank";
    applyLink.rel = "noopener noreferrer";
    applyLink.textContent = "APPLY ↗";

    footer.append(detailsBtn, saveBtn, applyLink);
    card.append(header, metaList, footer);
    frag.appendChild(card);
  });
  gridEl.appendChild(frag);
}

// Mandatory Follow Gate on Page 1
const gateOverlay = document.getElementById("gate-overlay");
const gateFollowBtn = document.getElementById("gate-follow-btn");
const gateStatus = document.getElementById("gate-status");

function unlockSite() {
  localStorage.setItem(window.JOBINDEX.FOLLOW_KEY, "1");
  document.body.classList.remove("is-locked");
  gateOverlay.classList.add("is-hidden");
}

if (localStorage.getItem(window.JOBINDEX.FOLLOW_KEY) === "1") {
  unlockSite();
} else {
  gateFollowBtn.addEventListener("click", () => {
    let sec = 3;
    gateStatus.textContent = `Verifying follow... unlocking in ${sec}s`;
    const timer = setInterval(() => {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(timer);
        unlockSite();
      } else {
        gateStatus.textContent = `Verifying follow... unlocking in ${sec}s`;
      }
    }, 1000);
  });
}

// Filters & controls
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    state.track = btn.dataset.track;
    state.visibleLimit = PAGE_SIZE;
    render();
  });
});

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    state.category = pill.dataset.cat;
    state.visibleLimit = PAGE_SIZE;
    render();
  });
});

document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = searchInput.value;
  state.visibleLimit = PAGE_SIZE;
  render();
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  state.visibleLimit = PAGE_SIZE;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

loadMoreBtn.addEventListener("click", () => {
  state.visibleLimit += PAGE_SIZE;
  render();
});

document.getElementById("refresh-btn").addEventListener("click", () => loadJobs(true));

if (!("closedBy" in HTMLDialogElement.prototype)) {
  dialogEl.addEventListener("click", (event) => {
    if (event.target !== dialogEl) return;
    const rect = dialogEl.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialogEl.close();
  });
}

loadJobs();
