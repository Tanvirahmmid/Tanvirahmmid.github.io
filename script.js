(() => {
  const EMAIL = "tanvirahmmid@gmail.com";
  const html = document.documentElement;

  /* Theme Toggle */
  const savedTheme = localStorage.getItem("tanvir-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }
  function toggleTheme() {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("tanvir-theme", next);
    showToast(`Switched to ${next} mode`);
  }
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  /* Mobile Drawer */
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => mobileDrawer?.classList.toggle("open"));
  mobileDrawer?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileDrawer.classList.remove("open"))
  );

  /* Scroll Progress */
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
  }, { passive: true });

  /* Subtle Cursor Glow */
  const glow = document.getElementById("cursorGlow");
  window.addEventListener("mousemove", (e) => {
    if (!glow) return;
    glow.style.opacity = "1";
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
  document.addEventListener("mouseleave", () => {
    if (glow) glow.style.opacity = "0";
  });

  /* Reveal on Scroll */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  /* Detail Modal */
  const CASES = {
    bep: {
      tag: "BRAC IT · Flagship Education Programme (Est. 1985)",
      title: "BRAC Education Programme (BEP)",
      body: "BEP is the world's largest non-formal education system — expanding inclusive, quality learning to underprivileged children, girls, and rural communities across Bangladesh through community schools, ECD/Play Labs, and secondary support.",
      bullets: [
        "Built and enhanced nationwide interactive dashboards filtered by division, district & institute",
        "Supported modules for students, teachers, attendance, assessments, school health & audit logs",
        "Maintained enterprise UI across modern Angular and legacy AngularJS with Bootstrap & CSS",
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
        "Evaluation: systematic measurement of programme relevance, efficiency & long-term impact",
        "Accountability & Learning: transparent feedback mechanisms that turn evidence into action",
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
      tag: "Android Lab · Networking Utility",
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

  const detailBackdrop = document.getElementById("detailBackdrop");
  const detailTag = document.getElementById("detailTag");
  const detailTitle = document.getElementById("detailTitle");
  const detailBody = document.getElementById("detailBody");
  const detailBullets = document.getElementById("detailBullets");
  const detailTech = document.getElementById("detailTech");

  function openDetail(key) {
    const d = CASES[key];
    if (!d || !detailBackdrop) return;
    detailTag.textContent = d.tag;
    detailTitle.textContent = d.title;
    detailBody.textContent = d.body;
    detailBullets.innerHTML = d.bullets.map((b) => `<div>${b}</div>`).join("");
    detailTech.innerHTML = d.tech.map((t) => `<span>${t}</span>`).join("");
    detailBackdrop.hidden = false;
  }
  function closeDetail() {
    if (detailBackdrop) detailBackdrop.hidden = true;
  }
  document.querySelectorAll("[data-open]").forEach((btn) =>
    btn.addEventListener("click", () => openDetail(btn.dataset.open))
  );
  document.getElementById("detailClose")?.addEventListener("click", closeDetail);
  detailBackdrop?.addEventListener("click", (e) => {
    if (e.target === detailBackdrop) closeDetail();
  });

  /* Toast + Copy Email */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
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

  /* Command Palette */
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const actions = [
    { label: "BRAC Enterprise Work", meta: "#brac", run: () => (location.hash = "#brac") },
    { label: "Android Apps & Custom ROMs", meta: "#android", run: () => (location.hash = "#android") },
    { label: "Tech Stack (Java, Spring Boot, Angular, Flutter, Kotlin)", meta: "#stack", run: () => (location.hash = "#stack") },
    { label: "BRAC BEP (Education Programme)", meta: "Modal", run: () => openDetail("bep") },
    { label: "BRAC Knowledge Repository (One Source)", meta: "Modal", run: () => openDetail("onesource") },
    { label: "BRAC MEAL (Monitoring & Evaluation)", meta: "Modal", run: () => openDetail("meal") },
    { label: "BRAC CSAU (Compliance & Assurance)", meta: "Modal", run: () => openDetail("csau") },
    { label: "Outflow Details", meta: "Modal", run: () => openDetail("outflow") },
    { label: "MikroTik Manager Details", meta: "Modal", run: () => openDetail("mikrotik") },
    { label: "CMF-Health Live Showcase", meta: "External", run: () => window.open("https://tanvirahmmid.github.io/CMF-Health/", "_blank") },
    { label: "Luncher-Mod-OS4 GitHub", meta: "External", run: () => window.open("https://github.com/Tanvirahmmid/Luncher-Mod-OS4", "_blank") },
    { label: "Copy Email", meta: EMAIL, run: copyEmail },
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
    const t = q.trim().toLowerCase();
    cmdList.innerHTML = "";
    actions
      .filter((a) => a.label.toLowerCase().includes(t) || a.meta.toLowerCase().includes(t))
      .forEach((a) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cmd-item";
        b.innerHTML = `<span>${a.label}</span><span class="meta">${a.meta}</span>`;
        b.addEventListener("click", () => { closeCmd(); a.run(); });
        cmdList.appendChild(b);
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
