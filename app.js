/* Fengjue Huang — Interactive Academic Observatory Homepage */
(function () {
  "use strict";

  // 100% Verified Peer-Reviewed Publications (ORCID 0009-0008-1227-0899 / Crossref / OpenAlex)
  const PUBLICATIONS = [
    {
      id: "huang2026gods",
      year: 2026,
      title: "Gods in the gaps",
      journal: "Nature Cities",
      topVenue: true,
      role: "Solo Author",
      authors: ["Fengjue Huang"],
      doi: "10.1038/s44284-026-00472-6",
      tags: ["lead", "nature", "geoai"],
      code: null
    },
    {
      id: "tang2026natsust",
      year: 2026,
      title: "Human mobility dynamics for cost-effective flood emergency resource allocation",
      journal: "Nature Sustainability",
      topVenue: true,
      role: null,
      authors: ["Junqing Tang", "Wei Lyu", "Pengjun Zhao", "Fengjue Huang", "Jiaying Li", "Chao Fan", "Qiuchen Lu", "Jing Wang", "Lingzhi Ye", "Zengjun Guo"],
      doi: "10.1038/s41893-026-01886-9",
      tags: ["nature", "hazards"],
      code: null
    },
    {
      id: "huang2026cities",
      year: 2026,
      title: "Believable urban planning via large language model-enabled behavior modeling: A conceptual framework",
      journal: "Cities",
      topVenue: false,
      role: "First Author",
      authors: ["Fengjue Huang", "Zijing Zhang", "Junqing Tang"],
      doi: "10.1016/j.cities.2026.107243",
      tags: ["lead", "geoai"],
      code: "https://github.com/Fe6ruAr9-pku/BUP"
    },
    {
      id: "zhang2026trd",
      year: 2026,
      title: "Reconstructing flood-induced human mobility using LLM agent with disaster context adaptation",
      journal: "Transportation Research Part D: Transport and Environment",
      topVenue: false,
      role: null,
      authors: ["Zijing Zhang", "Fengjue Huang", "Junqing Tang", "Pengjun Zhao"],
      doi: "10.1016/j.trd.2026.105685",
      tags: ["hazards", "geoai"],
      code: null
    },
    {
      id: "cai2026land",
      year: 2026,
      title: "Optimizing evaluation systems for industrial land inefficiency: A pattern-sensitive framework integrating expert knowledge and machine learning",
      journal: "Land",
      topVenue: false,
      role: null,
      authors: ["Wei Cai", "Xin Zhang", "Fengjue Huang", "Mingyu Zhang"],
      doi: "10.3390/land15050805",
      tags: ["geoai"],
      code: null
    },
    {
      id: "huang2025npjnh",
      year: 2025,
      title: "Human mobility under disasters: a systematic review and framework for equitable and resilient mobility governance",
      journal: "npj Natural Hazards",
      topVenue: true,
      role: "First Author",
      authors: ["Fengjue Huang", "Junqing Tang", "Pengjun Zhao", "Zhihe Chen", "Jiaying Li", "Wei Lyu"],
      doi: "10.1038/s44304-025-00153-9",
      tags: ["lead", "nature", "hazards"],
      code: null
    },
    {
      id: "li2025ef",
      year: 2025,
      title: "Understanding international cooperation potential in coastal multiple hazards governance through risk similarity",
      journal: "Earth's Future",
      topVenue: false,
      role: null,
      authors: ["Jiaying Li", "Junqing Tang", "Pengjun Zhao", "Fengjue Huang", "Wei Lyu", "Jing Wang", "Duo Li", "Dan Richards", "Qiuchen Lu", "Jingyuan Zhang", "Jun Chen"],
      doi: "10.1029/2025EF006592",
      tags: ["hazards"],
      code: null
    },
    {
      id: "ling2024npjsmt",
      year: 2024,
      title: "Unraveling the relation between carbon emission and carbon footprint: A literature review and framework for sustainable transportation",
      journal: "npj Sustainable Mobility and Transport",
      topVenue: true,
      role: null,
      authors: ["Changlong Ling", "Junqing Tang", "Pengjun Zhao", "Lei Xu", "Qiuchen Lu", "Linchuan Yang", "Fengjue Huang", "Wei Lyu", "Jiawen Yang"],
      doi: "10.1038/s44333-024-00013-5",
      tags: ["nature", "hazards"],
      code: null
    },
    {
      id: "tang2023nsr",
      year: 2023,
      title: "Resilience patterns of human mobility in response to extreme urban floods",
      journal: "National Science Review",
      topVenue: true,
      role: null,
      authors: ["Junqing Tang", "Pengjun Zhao", "Zhaoya Gong", "Hongbo Zhao", "Fengjue Huang", "Jiaying Li", "Zhihe Chen", "Ling Yu", "Jun Chen"],
      doi: "10.1093/nsr/nwad097",
      tags: ["nature", "hazards"],
      code: null
    },
    {
      id: "tang2023ijus",
      year: 2023,
      title: "An integrated framework for addressing urban challenges in smart cities: transitioning from the V-model to a knowledge-action approach",
      journal: "International Journal of Urban Sciences",
      topVenue: false,
      role: null,
      authors: ["Junqing Tang", "Jennifer Schooling", "Chenyu Yang", "Fengjue Huang", "Wei Lyu", "Timea Nochta", "Juan Sebastián Cañavera-Herrera", "Viviana Bastidas", "Kwadwo Oti-Sarpong"],
      doi: "10.1080/12265934.2023.2262424",
      tags: ["geoai"],
      code: null
    },
    {
      id: "cao2023ijerph",
      year: 2023,
      title: "Modeling production-living-ecological space for Chengdu, China: An analytical framework based on machine learning with automatic parameterization of environmental elements",
      journal: "International Journal of Environmental Research and Public Health",
      topVenue: false,
      role: null,
      authors: ["Qi Cao", "Junqing Tang", "Yudie Huang", "Manjiang Shi", "Anton Van Rompaey", "Fengjue Huang"],
      doi: "10.3390/ijerph20053911",
      tags: ["geoai"],
      code: null
    }
  ];

  // ---------- Theme Toggle (Dark Observatory / Light Editorial Paper) ----------
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("fh-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      themeBtn.blur();
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("fh-theme", next);
      showToast(next === "dark" ? "Dark Observatory mode active" : "Editorial Light mode active");
    });
  }

  // ---------- Toast Utility ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
  }

  // ---------- Email Copy Handlers ----------
  function bindCopyEmail(btnId) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch (_e) {
        window.location.href = `mailto:${email}`;
      }
    });
  }
  bindCopyEmail("copyEmailHero");
  bindCopyEmail("copyEmailFooter");

  // ---------- Publications Filtering, Search & BibTeX ----------
  const pubListEl = document.getElementById("pubList");
  const pubSearchEl = document.getElementById("pubSearch");
  let activeFilter = "all";

  function updateCounts() {
    document.getElementById("cntAll").textContent = String(PUBLICATIONS.length);
    document.getElementById("cntLead").textContent = String(PUBLICATIONS.filter((p) => p.tags.includes("lead")).length);
    document.getElementById("cntNature").textContent = String(PUBLICATIONS.filter((p) => p.tags.includes("nature")).length);
    document.getElementById("cntHazards").textContent = String(PUBLICATIONS.filter((p) => p.tags.includes("hazards")).length);
    document.getElementById("cntGeoai").textContent = String(PUBLICATIONS.filter((p) => p.tags.includes("geoai")).length);
  }

  function formatAuthorsHtml(authors) {
    return authors
      .map((a) => (a === "Fengjue Huang" ? `<strong>${a}</strong>` : a))
      .join(", ");
  }

  function buildBibTeX(p) {
    const bibAuthors = p.authors
      .map((a) => {
        const parts = a.trim().split(" ");
        const last = parts.pop();
        return `${last}, ${parts.join(" ")}`;
      })
      .join(" and ");
    return `@article{${p.id},
  author  = {${bibAuthors}},
  title   = {${p.title}},
  journal = {${p.journal}},
  year    = {${p.year}},
  doi     = {${p.doi}}
}`;
  }

  function renderPublications() {
    const q = (pubSearchEl.value || "").trim().toLowerCase();
    const filtered = PUBLICATIONS.filter((p) => {
      if (activeFilter !== "all" && !p.tags.includes(activeFilter)) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.journal} ${p.year} ${p.authors.join(" ")} ${p.doi}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      pubListEl.innerHTML = `<div class="glass-card empty-state">No publications match "<strong>${q}</strong>". Try clearing the search filter.</div>`;
      return;
    }

    pubListEl.innerHTML = filtered
      .map((p) => `
        <article class="glass-card pub-item">
          <div class="pub-year">${p.year}</div>
          <div class="pub-body">
            <div class="pub-meta-top">
              <span class="journal-tag ${p.topVenue ? "top" : ""}">${p.journal}</span>
              ${p.role ? `<span class="role-tag">${p.role}</span>` : ""}
            </div>
            <h3 class="pub-title">
              <a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${p.title}</a>
            </h3>
            <div class="pub-authors">${formatAuthorsHtml(p.authors)}</div>
          </div>
          <div class="pub-actions">
            <a class="pub-btn" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ↗</a>
            <button class="pub-btn" type="button" data-bib-id="${p.id}">BibTeX</button>
            ${p.code ? `<a class="pub-btn" href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : ""}
          </div>
        </article>
      `)
      .join("");
  }

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderPublications();
    });
  });

  pubSearchEl.addEventListener("input", renderPublications);

  // BibTeX Modal Wiring
  const bibModal = document.getElementById("bibModal");
  const bibCodeEl = document.getElementById("bibCode");
  const btnCopyBib = document.getElementById("btnCopyBib");
  let currentBibText = "";

  pubListEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bib-id]");
    if (!btn) return;
    const pub = PUBLICATIONS.find((p) => p.id === btn.dataset.bibId);
    if (!pub) return;
    currentBibText = buildBibTeX(pub);
    bibCodeEl.textContent = currentBibText;
    bibModal.classList.remove("hidden");
  });

  bibModal.addEventListener("click", (e) => {
    if (e.target.dataset.closeModal === "true") {
      bibModal.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !bibModal.classList.contains("hidden")) {
      bibModal.classList.add("hidden");
    }
  });

  btnCopyBib.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentBibText);
      showToast("BibTeX copied to clipboard");
    } catch (_e) {
      showToast("Select text to copy BibTeX");
    }
  });

  updateCounts();
  renderPublications();

  // ---------- Smooth Scroll-Spy ----------
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener("scroll", () => {
    const y = window.scrollY + 130;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
  }, { passive: true });

  // ---------- Ambient Atmospheric & Mobility Flow-Field Canvas ----------
  const canvas = document.getElementById("flowCanvas");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cw = window.innerWidth;
  let ch = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeFlow() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
  }
  resizeFlow();
  window.addEventListener("resize", resizeFlow);

  // Spatial urban hubs + gentle wind/mobility particles
  const hubs = [
    { rx: 0.14, ry: 0.24 },
    { rx: 0.34, ry: 0.18 },
    { rx: 0.56, ry: 0.30 },
    { rx: 0.78, ry: 0.22 },
    { rx: 0.88, ry: 0.52 },
    { rx: 0.64, ry: 0.66 },
    { rx: 0.28, ry: 0.72 },
    { rx: 0.12, ry: 0.56 }
  ];

  const particles = Array.from({ length: 68 }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    vx: 0.22 + Math.random() * 0.45,
    vy: -0.18 + Math.random() * 0.36,
    r: 1.1 + Math.random() * 1.5,
    hue: Math.random() < 0.22 ? "coral" : (Math.random() < 0.48 ? "mint" : "cyan")
  }));

  let t = 0;
  function drawFlow() {
    t += 0.004;
    const isLight = root.getAttribute("data-theme") === "light";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    // Subtle spatial hub network arcs
    ctx.lineWidth = 0.8;
    for (let i = 0; i < hubs.length; i++) {
      const a = hubs[i];
      const b = hubs[(i + 1) % hubs.length];
      const ax = a.rx * cw, ay = a.ry * ch;
      const bx = b.rx * cw, by = b.ry * ch;
      const cx = (ax + bx) * 0.5, cy = (ay + by) * 0.5 - 36;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(cx, cy, bx, by);
      ctx.strokeStyle = isLight ? "rgba(31, 92, 148, 0.11)" : "rgba(124, 196, 250, 0.08)";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ax, ay, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "rgba(31, 92, 148, 0.26)" : "rgba(124, 196, 250, 0.3)";
      ctx.fill();
    }

    // Advective flow particles
    for (const p of particles) {
      const angle = Math.sin(p.x * 0.0025 + t) * 0.45 + Math.cos(p.y * 0.0025 - t * 0.8) * 0.35;
      p.x += Math.cos(angle) * p.vx + 0.18;
      p.y += Math.sin(angle) * 0.35 + p.vy * 0.4;
      if (p.x > cw + 20) p.x = -20;
      if (p.x < -20) p.x = cw + 20;
      if (p.y > ch + 20) p.y = -20;
      if (p.y < -20) p.y = ch + 20;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      if (p.hue === "coral") {
        ctx.fillStyle = isLight ? "rgba(185, 61, 80, 0.45)" : "rgba(244, 114, 128, 0.58)";
      } else if (p.hue === "mint") {
        ctx.fillStyle = isLight ? "rgba(22, 122, 92, 0.4)" : "rgba(110, 231, 183, 0.52)";
      } else {
        ctx.fillStyle = isLight ? "rgba(31, 92, 148, 0.4)" : "rgba(124, 196, 250, 0.55)";
      }
      ctx.fill();
    }

    if (!prefersReduced) {
      requestAnimationFrame(drawFlow);
    }
  }

  drawFlow();
})();
