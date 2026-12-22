(() => {
  const EMAIL = "tanvirahmed.electro@gmail.com";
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
      tag: "BRAC IT · Flagship Education Platform",
      title: "BRAC Education Programme (BEP)",
      body: "Full-stack engineering across nationwide dashboards and the BEP Knowledge Repository — supporting program visibility, document sharing, and day-to-day operations across Bangladesh.",
      bullets: [
        "Nationwide interactive filtering by region, district, category, and institute",
        "BEP Knowledge Repository with search, upload, download, view & favorites",
        "Student/teacher metrics, assessments, attendance, school health & audit logs",
      ],
      tech: ["Java", "Spring Boot", "Angular", "AngularJS", "Bootstrap", "CSS3"],
    },
    mis: {
      tag: "BRAC IT · Enterprise MIS",
      title: "BRAC MIS",
      body: "Software engineering contributions on the BRAC Management Information System for structured operational tracking, reporting pipelines, and enterprise reliability.",
      bullets: [
        "Scalable Java & Spring Boot backend services and REST APIs",
        "Modern Angular modules alongside legacy AngularJS maintenance",
        "Clean SQL data handling and dependable production support",
      ],
      tech: ["Java", "Spring Boot", "Angular", "AngularJS", "SQL"],
    },
    gos: {
      tag: "BRAC IT · Unified Portal",
      title: "BRAC Global One Source",
      body: "Contributing to BRAC Global One Source to unify cross-team enterprise workflows under a single, dependable platform.",
      bullets: [
        "Backend API integration and consistent data delivery",
        "Responsive enterprise interfaces styled with CSS & Bootstrap",
        "Collaborative delivery across QA, product, and engineering teams",
      ],
      tech: ["Java", "Spring Boot", "Angular", "REST API", "Bootstrap"],
    },
    csau: {
      tag: "BRAC IT · Enterprise Application",
      title: "BRAC CSAU",
      body: "Ongoing development, enhancements, and maintenance of BRAC CSAU supporting dependable daily workflows.",
      bullets: [
        "Full-stack feature delivery and bug resolution",
        "Legacy AngularJS interface updates and CSS/Bootstrap styling",
        "Stability-focused Spring Boot backend support",
      ],
      tech: ["Java", "Spring Boot", "AngularJS", "Bootstrap", "CSS"],
    },
    outflow: {
      tag: "Android Lab · ELECTRO",
      title: "Outflow",
      body: "Independent Android application designed with clean Material UI, smooth transitions, and fast everyday performance.",
      bullets: [
        "Crafted with Flutter & Kotlin for responsive mobile ergonomics",
        "Minimal, modern interface focused on speed and clarity",
        "Built and maintained independently by ELECTRO",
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
    { label: "BRAC BEP Overview", meta: "Modal", run: () => openDetail("bep") },
    { label: "BRAC MIS Overview", meta: "Modal", run: () => openDetail("mis") },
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
