(() => {
  const EMAIL = "tanvirahmed.electro@gmail.com";
  const html = document.documentElement;

  /* --------------------------------------------------
     Theme Toggle (persisted)
  -------------------------------------------------- */
  const savedTheme = localStorage.getItem("tanvir-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }
  function toggleTheme() {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("tanvir-theme", next);
    showToast(`Theme switched to ${next} mode`);
  }
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  /* --------------------------------------------------
     Interactive Mesh Network Canvas (GPU lightweight)
  -------------------------------------------------- */
  const canvas = document.getElementById("meshCanvas");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx) {
    let w = 0, h = 0;
    const pointer = { x: -9999, y: -9999 };
    const nodes = [];
    const COUNT = window.innerWidth < 768 ? 28 : 54;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });

    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.6 + 1,
      });
    }

    function drawMesh() {
      const isDark = html.getAttribute("data-theme") !== "light";
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "rgba(56, 189, 248, 0.38)" : "rgba(2, 132, 199, 0.25)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const alpha = (1 - dist / 135) * (isDark ? 0.14 : 0.08);
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pDist < 170) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(255, 92, 26, ${(1 - pDist / 170) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawMesh);
    }
    requestAnimationFrame(drawMesh);
  }

  /* --------------------------------------------------
     Mobile Drawer
  -------------------------------------------------- */
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => mobileDrawer?.classList.toggle("open"));
  mobileDrawer?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileDrawer.classList.remove("open"))
  );

  /* --------------------------------------------------
     Scroll Progress & Cursor Spotlight
  -------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  }, { passive: true });

  const spotlight = document.getElementById("cursorSpotlight");
  window.addEventListener("mousemove", (e) => {
    if (!spotlight) return;
    spotlight.style.opacity = "1";
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
  }, { passive: true });
  document.addEventListener("mouseleave", () => {
    if (spotlight) spotlight.style.opacity = "0";
  });

  /* --------------------------------------------------
     Hero Card 3D Tilt + Multi-Tab Terminal
  -------------------------------------------------- */
  const heroCard = document.getElementById("heroCard");
  if (heroCard && window.matchMedia("(pointer: fine)").matches) {
    heroCard.addEventListener("mousemove", (e) => {
      const r = heroCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroCard.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    heroCard.addEventListener("mouseleave", () => {
      heroCard.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    });
  }

  document.querySelectorAll(".term-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.tab;
      document.querySelectorAll(".term-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      document.querySelectorAll(".term-panel").forEach((p) => {
        p.classList.toggle("active", p.dataset.panel === key);
      });
    });
  });

  /* --------------------------------------------------
     Card Hover Spotlight
  -------------------------------------------------- */
  document.querySelectorAll(".ent-card, .lab-card, .project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* --------------------------------------------------
     Typewriter
  -------------------------------------------------- */
  const roles = [
    "Software Engineer @ BRAC IT",
    "HyperOS Custom ROM Developer",
    "Android & Launcher Modder",
    "Creator of CMF-Health & Outflow",
    "MikroTik Manager App Builder",
  ];
  const twEl = document.getElementById("typewriter");
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tick() {
    if (!twEl) return;
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 240);
        return;
      }
      setTimeout(tick, 28);
    } else {
      charIdx++;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1850);
        return;
      }
      setTimeout(tick, 52);
    }
  }
  setTimeout(tick, 1500);

  /* --------------------------------------------------
     Scroll Reveal & Counters
  -------------------------------------------------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  let counted = false;
  const statsStrip = document.querySelector(".stats-strip");
  if (statsStrip) {
    const statObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        document.querySelectorAll(".stat-num").forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const t0 = performance.now();
          function frame(now) {
            const p = Math.min((now - t0) / 850, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
        statObs.disconnect();
      }
    }, { threshold: 0.25 });
    statObs.observe(statsStrip);
  }

  /* --------------------------------------------------
     Archive Filter Tabs
  -------------------------------------------------- */
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".project-card");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const filter = tab.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* --------------------------------------------------
     Case Study / Project Detail Modal
  -------------------------------------------------- */
  const CASES = {
    mis: {
      tag: "BRAC IT · Enterprise Platform",
      title: "BRAC MIS",
      body: "Contributing as a Software Engineer at BRAC IT on the Management Information System supporting core reporting, operational visibility, and enterprise data workflows.",
      bullets: [
        "Production-grade enterprise software maintenance & feature delivery",
        "Structured data processing, validation, and reliable reporting workflows",
        "Cross-functional collaboration with product, QA, and engineering teams",
      ],
      tech: ["Java / Spring", "Enterprise MIS", "SQL", "Web Architecture"],
    },
    gos: {
      tag: "BRAC IT · Unified Portal",
      title: "BRAC Global One Source",
      body: "Engineering work on BRAC Global One Source — consolidating workflows into a dependable, unified enterprise portal built for clarity and scale.",
      bullets: [
        "Centralized data & service orchestration across organizational units",
        "Clean API design and consistent enterprise user experience",
        "Focus on stability, maintainability, and long-term scalability",
      ],
      tech: ["Unified Portal", "REST APIs", "Full-Stack", "Enterprise Scale"],
    },
    bep: {
      tag: "BRAC IT · Education Programme",
      title: "BRAC BEP",
      body: "Software engineering contributions supporting BRAC Education Programme digital systems that enable structured program management and delivery.",
      bullets: [
        "Feature engineering aligned with real-world education operations",
        "Reliable backend integrations and responsive web modules",
        "Built with maintainability and end-user simplicity in mind",
      ],
      tech: ["Education Tech", "Full-Stack", "Program Systems"],
    },
    csau: {
      tag: "BRAC IT · Enterprise System",
      title: "BRAC CSAU",
      body: "Developing and supporting BRAC CSAU with emphasis on dependable workflows, clean code quality, and smooth production operations.",
      bullets: [
        "End-to-end engineering, bug resolution, and system enhancements",
        "Strong relational modeling and dependable backend logic",
        "Enterprise-grade reliability and operational support",
      ],
      tech: ["Enterprise App", "Backend", "SQL", "Reliability"],
    },
    outflow: {
      tag: "ELECTRO Lab · Android App",
      title: "Outflow",
      body: "An indie Android application crafted by ELECTRO — focused on clean, distraction-free mobile ergonomics, fluid transitions, and everyday utility.",
      bullets: [
        "Native Android user experience designed for speed and clarity",
        "Modern visual language with thoughtful motion & responsive layout",
        "Engineered independently in the ELECTRO Android lab",
      ],
      tech: ["Android", "Mobile UI", "Performance", "ELECTRO"],
    },
    mikrotik: {
      tag: "ELECTRO Lab · Networking Utility",
      title: "MikroTik Manager",
      body: "Dedicated Android utility built to manage and monitor MikroTik routers efficiently — bringing essential RouterOS administration straight to mobile.",
      bullets: [
        "Streamlined monitoring and management workflows for MikroTik routers",
        "Built with network engineers and power users in mind",
        "Fast, practical Android UI designed for quick diagnostics on the go",
      ],
      tech: ["Android", "MikroTik", "RouterOS", "Networking"],
    },
  };

  const detailBackdrop = document.getElementById("detailBackdrop");
  const detailTag = document.getElementById("detailTag");
  const detailTitle = document.getElementById("detailTitle");
  const detailBody = document.getElementById("detailBody");
  const detailBullets = document.getElementById("detailBullets");
  const detailTech = document.getElementById("detailTech");

  function openDetail(key) {
    const data = CASES[key];
    if (!data || !detailBackdrop) return;
    detailTag.textContent = data.tag;
    detailTitle.textContent = data.title;
    detailBody.textContent = data.body;
    detailBullets.innerHTML = data.bullets.map((b) => `<div>${b}</div>`).join("");
    detailTech.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join("");
    detailBackdrop.hidden = false;
  }
  function closeDetail() {
    if (detailBackdrop) detailBackdrop.hidden = true;
  }

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openDetail(btn.dataset.open));
  });
  document.getElementById("detailClose")?.addEventListener("click", closeDetail);
  detailBackdrop?.addEventListener("click", (e) => {
    if (e.target === detailBackdrop) closeDetail();
  });

  /* --------------------------------------------------
     Toast + Copy Email
  -------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`Copied ${EMAIL}`);
    } catch {
      showToast(EMAIL);
    }
  }
  document.getElementById("heroCopyEmail")?.addEventListener("click", copyEmail);
  document.getElementById("ctaCopyEmail")?.addEventListener("click", copyEmail);

  /* --------------------------------------------------
     Command Palette (Ctrl/Cmd + K)
  -------------------------------------------------- */
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");

  const actions = [
    { label: "BRAC IT Enterprise Systems", meta: "#enterprise", run: () => (location.hash = "#enterprise") },
    { label: "HyperOS ROM & Android Lab", meta: "#lab", run: () => (location.hash = "#lab") },
    { label: "GitHub Open-Source Archive", meta: "#projects", run: () => (location.hash = "#projects") },
    { label: "Inspect BRAC MIS", meta: "Modal", run: () => openDetail("mis") },
    { label: "Inspect BRAC Global One Source", meta: "Modal", run: () => openDetail("gos") },
    { label: "Inspect Outflow", meta: "Modal", run: () => openDetail("outflow") },
    { label: "Inspect MikroTik Manager", meta: "Modal", run: () => openDetail("mikrotik") },
    { label: "Open CMF-Health Live Showcase", meta: "External", run: () => window.open("https://tanvirahmmid.github.io/CMF-Health/", "_blank") },
    { label: "Open Luncher-Mod-OS4 Repo", meta: "GitHub", run: () => window.open("https://github.com/Tanvirahmmid/Luncher-Mod-OS4", "_blank") },
    { label: "Copy Email Address", meta: EMAIL, run: copyEmail },
    { label: "Toggle Dark / Light Theme", meta: "UI", run: toggleTheme },
  ];

  function openCmd() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.hidden = false;
    cmdInput.value = "";
    renderCmd("");
    setTimeout(() => cmdInput.focus(), 10);
  }
  function closeCmd() { if (cmdBackdrop) cmdBackdrop.hidden = true; }
  function renderCmd(q) {
    if (!cmdList) return;
    const term = q.trim().toLowerCase();
    const list = actions.filter((a) => a.label.toLowerCase().includes(term) || a.meta.toLowerCase().includes(term));
    cmdList.innerHTML = "";
    list.forEach((a, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item" + (i === 0 ? " selected" : "");
      btn.innerHTML = `<span>${a.label}</span><span class="meta">${a.meta}</span>`;
      btn.addEventListener("click", () => { closeCmd(); a.run(); });
      cmdList.appendChild(btn);
    });
  }

  document.getElementById("cmdTrigger")?.addEventListener("click", openCmd);
  cmdInput?.addEventListener("input", (e) => renderCmd(e.target.value));
  cmdBackdrop?.addEventListener("click", (e) => { if (e.target === cmdBackdrop) closeCmd(); });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop?.hidden) openCmd(); else closeCmd();
    } else if (e.key === "Escape") {
      closeCmd();
      closeDetail();
    }
  });
})();
