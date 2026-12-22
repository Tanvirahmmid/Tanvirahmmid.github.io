(() => {
  const EMAIL = "tanvirahmmid@gmail.com";
  const html = document.documentElement;

  /* Theme Toggle */
  const saved = localStorage.getItem("tanvir-theme");
  if (saved === "light" || saved === "dark") html.setAttribute("data-theme", saved);
  function toggleTheme() {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("tanvir-theme", next);
    showToast(`Switched to ${next} mode`);
  }
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  /* Live Interactive Mesh Canvas */
  const canvas = document.getElementById("meshCanvas");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx) {
    let w = 0, h = 0;
    const ptr = { x: -9999, y: -9999 };
    const COUNT = window.innerWidth < 768 ? 24 : 50;
    const nodes = [];
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
    for (let i = 0; i < COUNT; i++) {
      nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.5 + 1 });
    }
    function loop() {
      const dark = html.getAttribute("data-theme") !== "light";
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(236, 0, 140, 0.35)" : "rgba(214, 0, 125, 0.22)";
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 130) * (dark ? 0.14 : 0.08)})`;
            ctx.lineWidth = 1; ctx.stroke();
          }
        }
        const pd = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (pd < 165) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ptr.x, ptr.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - pd / 165) * 0.35})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* Typewriter */
  const lines = [
    "Building BRAC BEP, One Source, MEAL & CSAU",
    "Java · Spring Boot · Angular · AngularJS",
    "Android Dev · Flutter · Kotlin · HyperOS ROMs",
    "Creator of CMF-Health, Outflow & MikroTik Manager",
  ];
  const tw = document.getElementById("typewriter");
  let li = 0, ci = lines[0].length, del = true;
  function type() {
    if (!tw) return;
    const cur = lines[li];
    if (del) {
      ci--; tw.textContent = cur.slice(0, ci);
      if (ci === 0) { del = false; li = (li + 1) % lines.length; setTimeout(type, 260); return; }
      setTimeout(type, 24);
    } else {
      ci++; tw.textContent = cur.slice(0, ci);
      if (ci === cur.length) { del = true; setTimeout(type, 2000); return; }
      setTimeout(type, 46);
    }
  }
  setTimeout(type, 1600);

  /* 3D Tilt Hero Card */
  const tilt = document.getElementById("heroTiltCard");
  if (tilt && window.matchMedia("(pointer: fine)").matches) {
    tilt.addEventListener("mousemove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    tilt.addEventListener("mouseleave", () => {
      tilt.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  /* Card Spotlight Follow */
  document.querySelectorAll(".spot-card").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* Mobile Drawer */
  const mb = document.getElementById("mobileMenuBtn");
  const md = document.getElementById("mobileDrawer");
  mb?.addEventListener("click", () => md?.classList.toggle("open"));
  md?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => md.classList.remove("open")));

  /* Scroll Progress + Cursor Glow */
  const pb = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (pb) pb.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
  }, { passive: true });

  const glow = document.getElementById("cursorGlow");
  window.addEventListener("mousemove", (e) => {
    if (!glow) return;
    glow.style.opacity = "1"; glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`;
  }, { passive: true });
  document.addEventListener("mouseleave", () => { if (glow) glow.style.opacity = "0"; });

  /* Reveal & Count-up */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        e.target.querySelectorAll(".counter").forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const t0 = performance.now();
          function frame(now) {
            const p = Math.min((now - t0) / 800, 1);
            el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
            if (p < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  /* Detail Modal */
  const CASES = {
    bep: {
      tag: "BRAC IT · Flagship Education Programme (Est. 1985)",
      title: "BRAC Education Programme (BEP)",
      body: "BEP is the world's largest non-formal education system — expanding inclusive, quality learning to underprivileged children, girls, and rural communities across Bangladesh through community schools, ECD/Play Labs, and secondary support.",
      bullets: [
        "Nationwide interactive dashboards filtered by division, district & institute",
        "Modules for students, teachers, attendance, assessments, school health & audit logs",
        "Full-stack delivery across Java, Spring Boot, Angular, AngularJS, Bootstrap & CSS",
      ],
      tech: ["Java", "Spring Boot", "Angular", "AngularJS", "Bootstrap", "CSS3"],
    },
    onesource: {
      tag: "BRAC IT · Centralized Knowledge Hub",
      title: "BRAC Knowledge Repository (One Source)",
      body: "BRAC's single source of truth for preserving and sharing institutional memory — housing research reports, policy briefs, operational guidelines, and programme documents across teams.",
      bullets: [
        "Centralized document search, date/category filters, upload & download workflows",
        "Role-based access controls supporting BRAC divisions and internal teams",
        "Favorites, view tracking, and clean card/list document discovery experiences",
      ],
      tech: ["Java", "Spring Boot", "Angular", "REST API", "CSS3"],
    },
    meal: {
      tag: "BRAC IT · Impact & Quality Framework",
      title: "BRAC MEAL",
      body: "MEAL stands for Monitoring, Evaluation, Accountability, and Learning — BRAC's integrated framework for tracking field-level progress, evaluating real-world impact, upholding safeguarding, and driving adaptive learning.",
      bullets: [
        "Monitoring: continuous tracking of project activities, outputs & field indicators",
        "Evaluation: systematic measurement of programme relevance, efficiency & impact",
        "Accountability & Learning: transparent feedback mechanisms turning evidence into action",
      ],
      tech: ["Java", "Spring Boot", "Angular", "SQL", "Reporting"],
    },
    csau: {
      tag: "BRAC IT · Compliance & Service Assurance Unit",
      title: "BRAC CSAU",
      body: "CSAU (Compliance & Service Assurance Unit) oversees compliance monitoring, service quality standards, and operational assurance across BRAC workflows.",
      bullets: [
        "Full-stack feature delivery, workflow enhancements & production reliability support",
        "Maintenance across Spring Boot backends and legacy AngularJS + Bootstrap frontends",
        "Built to ensure consistent quality assurance and audit readiness",
      ],
      tech: ["Java", "Spring Boot", "AngularJS", "Bootstrap", "CSS"],
    },
    outflow: {
      tag: "Android App · Mobile",
      title: "Outflow",
      body: "Independent Android application designed with clean Material UI, smooth transitions, and fast everyday performance.",
      bullets: [
        "Crafted with Flutter & Kotlin for responsive mobile ergonomics",
        "Minimal, modern interface focused on speed and clarity",
        "Built and maintained independently",
      ],
      tech: ["Flutter", "Kotlin", "Android", "Material UI"],
    },
    mikrotik: {
      tag: "Android App · Networking Utility",
      title: "MikroTik Manager",
      body: "Dedicated Android tool for managing and monitoring MikroTik routers from mobile — streamlining practical RouterOS administration.",
      bullets: [
        "Quick router status monitoring and connection management",
        "Clean mobile UI built for fast diagnostics on the go",
        "Engineered for network admins and power users",
      ],
      tech: ["Android", "Kotlin", "Flutter", "MikroTik", "RouterOS"],
    },
  };

  const backdrop = document.getElementById("detailBackdrop");
  const dTag = document.getElementById("detailTag");
  const dTitle = document.getElementById("detailTitle");
  const dBody = document.getElementById("detailBody");
  const dBullets = document.getElementById("detailBullets");
  const dTech = document.getElementById("detailTech");
  function openDetail(key) {
    const d = CASES[key]; if (!d || !backdrop) return;
    dTag.textContent = d.tag; dTitle.textContent = d.title; dBody.textContent = d.body;
    dBullets.innerHTML = d.bullets.map((b) => `<div>${b}</div>`).join("");
    dTech.innerHTML = d.tech.map((t) => `<span>${t}</span>`).join("");
    backdrop.hidden = false;
  }
  function closeDetail() { if (backdrop) backdrop.hidden = true; }
  document.querySelectorAll("[data-open]").forEach((btn) => btn.addEventListener("click", () => openDetail(btn.dataset.open)));
  document.getElementById("detailClose")?.addEventListener("click", closeDetail);
  backdrop?.addEventListener("click", (e) => { if (e.target === backdrop) closeDetail(); });

  /* Image Lightbox */
  const lbBackdrop = document.getElementById("lightboxBackdrop");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  function closeLightbox() { if (lbBackdrop) lbBackdrop.hidden = true; }
  document.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lbBackdrop || !lbImg || !lbCap) return;
      lbImg.src = btn.dataset.zoom;
      lbImg.alt = btn.dataset.caption || "Preview";
      lbCap.textContent = btn.dataset.caption || "";
      lbBackdrop.hidden = false;
    });
  });
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  lbBackdrop?.addEventListener("click", (e) => { if (e.target === lbBackdrop) closeLightbox(); });

  /* Toast & Email */
  const toastEl = document.getElementById("toast");
  let tt = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(EMAIL); showToast(`Copied ${EMAIL}`); } catch { showToast(EMAIL); }
  }
  document.getElementById("heroCopyEmail")?.addEventListener("click", copyEmail);
  document.getElementById("ctaCopyEmail")?.addEventListener("click", copyEmail);

  /* Command Palette */
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const actions = [
    { label: "BRAC Enterprise Work", meta: "#brac", run: () => (location.hash = "#brac") },
    { label: "Android Apps & Custom ROMs", meta: "#android", run: () => (location.hash = "#android") },
    { label: "Tech Stack", meta: "#stack", run: () => (location.hash = "#stack") },
    { label: "BRAC BEP (Education Programme)", meta: "Modal", run: () => openDetail("bep") },
    { label: "BRAC Knowledge Repository (One Source)", meta: "Modal", run: () => openDetail("onesource") },
    { label: "BRAC MEAL", meta: "Modal", run: () => openDetail("meal") },
    { label: "BRAC CSAU", meta: "Modal", run: () => openDetail("csau") },
    { label: "Outflow", meta: "Modal", run: () => openDetail("outflow") },
    { label: "MikroTik Manager", meta: "Modal", run: () => openDetail("mikrotik") },
    { label: "CMF-Health Live Showcase", meta: "External", run: () => window.open("https://tanvirahmmid.github.io/CMF-Health/", "_blank") },
    { label: "Luncher-Mod-OS4 GitHub", meta: "External", run: () => window.open("https://github.com/Tanvirahmmid/Luncher-Mod-OS4", "_blank") },
    { label: "Download CV (PDF)", meta: "cv.pdf", run: () => { const a = document.createElement("a"); a.href = "cv.pdf"; a.download = "Md-Tanvir-Ahmmad-CV.pdf"; a.click(); } },
    { label: "Copy Email", meta: EMAIL, run: copyEmail },
    { label: "Toggle Dark / Light Theme", meta: "UI", run: toggleTheme },
  ];
  function openCmd() { if (!cmdBackdrop || !cmdInput) return; cmdBackdrop.hidden = false; cmdInput.value = ""; renderCmd(""); setTimeout(() => cmdInput.focus(), 10); }
  function closeCmd() { if (cmdBackdrop) cmdBackdrop.hidden = true; }
  function renderCmd(q) {
    if (!cmdList) return;
    const t = q.trim().toLowerCase();
    cmdList.innerHTML = "";
    actions.filter((a) => a.label.toLowerCase().includes(t) || a.meta.toLowerCase().includes(t)).forEach((a) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "cmd-item";
      b.innerHTML = `<span>${a.label}</span><span class="meta">${a.meta}</span>`;
      b.addEventListener("click", () => { closeCmd(); a.run(); });
      cmdList.appendChild(b);
    });
  }
  document.getElementById("cmdTrigger")?.addEventListener("click", openCmd);
  cmdInput?.addEventListener("input", (e) => renderCmd(e.target.value));
  cmdBackdrop?.addEventListener("click", (e) => { if (e.target === cmdBackdrop) closeCmd(); });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (cmdBackdrop?.hidden) openCmd(); else closeCmd(); }
    else if (e.key === "Escape") { closeCmd(); closeDetail(); closeLightbox(); }
  });
})();
