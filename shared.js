// Shared state, curated AI Creator Paid Promo data, and responsive nav helpers
window.JOBINDEX = {
  SAVED_KEY: "ji_saved_jobs",
  SAVED_DATA_KEY: "ji_saved_jobs_data",
  FOLLOW_KEY: "ji_followed_ninja",
  THEME_KEY: "ji_theme",

  CURATED_ROLES: [
    {
      id: "promo-influencer-ai-brands",
      title: "111 AI App Brands Hiring Creators (Paid Promos & UGC)",
      company: "The Influencer Program",
      location: "Global / Remote",
      salary: "$25 – $3,250 / video",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "InfluencerProgram",
      date: "2026-12-08",
      tags: ["Paid Promo", "AI Apps", "UGC"],
      url: "https://theinfluencerprogram.com/work-with/ai-app-brands/",
      description: "Live directory of 111 AI app brands actively paying creators on TikTok, Instagram Reels, YouTube, and X for product demos and sponsored posts."
    },
    {
      id: "promo-retell-forge",
      title: "Retell AI Creator Program (Base Pay + View Bonuses)",
      company: "Retell AI Forge",
      location: "Global / Remote",
      salary: "Base + up to $5K–$8K/video",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "RetellForge",
      date: "2026-12-08",
      tags: ["Paid Sponsorship", "1K+ Followers", "AI Voice"],
      url: "https://www.retellaiforge.com/apply",
      description: "Make short videos about Retell AI, get a guaranteed base payout on every approved post plus view-tier bonuses. Minimum: 1,000+ followers."
    },
    {
      id: "promo-tech-sponsorships",
      title: "Tech & AI App Sponsorships (Per-1K Views & Retainers)",
      company: "Hera AI / PPCleaner / Atria AI / Beyonder",
      location: "Global / US / UK",
      salary: "$2–$5/1K views or $900+/mo",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "TechSponsors",
      date: "2026-12-07",
      tags: ["Creator Retainer", "YouTube", "Reels"],
      url: "https://theinfluencerprogram.com/youtube-sponsorships/tech/",
      description: "Active AI & SaaS brand campaigns paying creators per 1,000 views ($2–$5/1K) or flat video fees ($100/video to $900–$2,400/mo)."
    },
    {
      id: "promo-hackmamba",
      title: "Paid AI Tool Reviews & Tech Creator Collaborations",
      company: "Hackmamba",
      location: "Global / Remote",
      salary: "Paid per campaign",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "Hackmamba",
      date: "2026-12-06",
      tags: ["Tech Creators", "Sponsored Posts", "Early Access"],
      url: "https://hackmamba.io/",
      description: "Connects developer and AI content creators with tech brands for paid product reviews, tutorials, and sponsored posts."
    },
    {
      id: "promo-youart-ugc",
      title: "YouArt AI UGC & Partner Program (No Min Followers)",
      company: "YouArt AI",
      location: "Global / Remote",
      salary: "$10/post or $1/1K views + 30%",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "YouArt",
      date: "2026-12-08",
      tags: ["Paid UGC", "30% Recurring", "No Min Followers"],
      url: "https://youart.ai/partner-program",
      description: "Short-form AI video & UGC program: $10 per post or $1 per 1,000 views, plus 30% affiliate commission and up to $10K Originals funding."
    },
    {
      id: "promo-gofaceless",
      title: "GoFaceless Creator Hub (Pay-Per-View on X, YT, IG, TikTok)",
      company: "GoFaceless",
      location: "Global / Remote",
      salary: "Per 1K views + 20–25% cash",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "GoFaceless",
      date: "2026-12-08",
      tags: ["X / TikTok / YT", "PayPal / Wise", "AI Video"],
      url: "https://www.gofaceless.ai/en/creators",
      description: "Post GoFaceless AI videos on X, TikTok, Instagram, or YouTube and earn per 1,000 verified views plus 20–25% cash recurring commission."
    },
    {
      id: "promo-krater-ugc",
      title: "Krater AI Creator & UGC Program (500+ Models)",
      company: "Krater AI",
      location: "Global / Remote",
      salary: "25% recurring for 12 months",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "Krater",
      date: "2026-12-07",
      tags: ["25% Recurring", "90-Day Cookie", "AI SaaS"],
      url: "https://krater.ai/ugc",
      description: "Create practical AI demos around Krater's 500+ models and earn 25% recurring commission for 12 months via Dub Partners."
    },
    {
      id: "promo-jenni-ugc",
      title: "Jenni AI Tech UGC Creator ($1,000/mo Base + Bonus)",
      company: "Jenni AI",
      location: "Remote",
      salary: "$1,000/mo + $1,500 bonus",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "InfluencerProgram",
      date: "2026-12-08",
      tags: ["Monthly Retainer", "AI Writing", "UGC"],
      url: "https://theinfluencerprogram.com/work-with/ai-app-brands/",
      description: "Tech UGC creator role for Jenni AI paying $1,000/month base plus up to $1,500 in view bonuses."
    },
    {
      id: "promo-pluid-ugc",
      title: "Pluid AI Writing Tool UGC Creator",
      company: "Pluid",
      location: "Remote",
      salary: "$200/mo + $1.50/1K views",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "InfluencerProgram",
      date: "2026-12-08",
      tags: ["Base + Per-View", "AI Writing", "Short Video"],
      url: "https://theinfluencerprogram.com/work-with/ai-app-brands/",
      description: "Produce short-form videos showcasing Pluid AI writing workflows for $200/mo base plus $1.50 per 1,000 views."
    },
    {
      id: "promo-astra-ai",
      title: "Astra AI Creator Program (India / Remote)",
      company: "Astra AI",
      location: "India / Remote",
      salary: "$90 – $300 / month",
      category: "creator-promo",
      track: "ai",
      isPromo: true,
      remote: true,
      source: "InfluencerProgram",
      date: "2026-12-08",
      tags: ["India Creators", "Monthly Pay", "AI App"],
      url: "https://theinfluencerprogram.com/work-with/ai-app-brands/",
      description: "Monthly paid creator program ($90–$300/month) for 18+ creators based in India."
    },
    {
      id: "curated-openai-agent",
      title: "Engineering Leader, Agent Kernel",
      company: "OpenAI",
      location: "San Francisco / Remote",
      salary: "$401K – $510K",
      category: "ai-ml",
      track: "ai",
      isPromo: false,
      remote: true,
      source: "FrontierJobs",
      date: "2026-12-07",
      tags: ["AI Agents", "Systems", "Remote"],
      url: "https://frontierjobs.co/",
      description: "Lead core agent kernel architecture and execution runtimes at OpenAI."
    },
    {
      id: "curated-anthropic-arch",
      title: "Applied AI Architect, Public Sector",
      company: "Anthropic",
      location: "US / Remote-Friendly",
      salary: "Competitive + Equity",
      category: "ai-ml",
      track: "ai",
      isPromo: false,
      remote: true,
      source: "FrontierJobs",
      date: "2026-12-06",
      tags: ["Applied AI", "Claude", "Architecture"],
      url: "https://artificialintelligencejobs.co/remote-ai-jobs",
      description: "Design and deploy production Claude AI systems for large-scale organizations."
    },
    {
      id: "curated-langchain-fs",
      title: "Senior Fullstack Software Engineer, AI Observability & Evals",
      company: "LangChain",
      location: "New York / Hybrid",
      salary: "$175K – $240K + Equity",
      category: "software-it",
      track: "ai",
      isPromo: false,
      remote: false,
      source: "FrontierJobs",
      date: "2026-12-06",
      tags: ["TypeScript", "Evals", "AI Tooling"],
      url: "https://frontierjobs.co/",
      description: "Build evaluation and observability infrastructure for production LLM apps."
    }
  ],

  safeUrl(rawUrl) {
    try {
      const parsed = new URL(String(rawUrl || ""), window.location.origin);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "#";
    } catch {
      return "#";
    }
  },

  getSavedIds() {
    return new Set(JSON.parse(localStorage.getItem(this.SAVED_KEY) || "[]"));
  },

  getSavedMap() {
    return JSON.parse(localStorage.getItem(this.SAVED_DATA_KEY) || "{}");
  },

  toggleSave(job) {
    const ids = this.getSavedIds();
    const map = this.getSavedMap();
    if (ids.has(job.id)) {
      ids.delete(job.id);
      delete map[job.id];
    } else {
      ids.add(job.id);
      map[job.id] = job;
    }
    localStorage.setItem(this.SAVED_KEY, JSON.stringify([...ids]));
    localStorage.setItem(this.SAVED_DATA_KEY, JSON.stringify(map));
    this.syncSavedBadge();
    return ids.has(job.id);
  },

  syncSavedBadge() {
    const count = this.getSavedIds().size;
    document.querySelectorAll("[data-saved-count]").forEach((el) => {
      el.textContent = String(count);
    });
  },

  initTheme() {
    const saved = localStorage.getItem(this.THEME_KEY) || "light";
    document.documentElement.dataset.theme = saved;
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = saved === "dark" ? "WHITE MODE" : "DARK MODE";
      btn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        localStorage.setItem(this.THEME_KEY, next);
        btn.textContent = next === "dark" ? "WHITE MODE" : "DARK MODE";
      });
    }
  },

  initHeader() {
    this.initTheme();
    this.syncSavedBadge();
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }
};

document.addEventListener("DOMContentLoaded", () => window.JOBINDEX.initHeader());
