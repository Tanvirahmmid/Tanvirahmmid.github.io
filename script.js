(() => {
  const EMAIL = "tanvirahmmid@gmail.com";
  const html = document.documentElement;
  const themeLabel = document.getElementById("themeLabel");

  /* Theme Toggle (default light editorial paper) */
  const saved = localStorage.getItem("tanvir-editorial-theme");
  if (saved === "dark" || saved === "light") {
    html.setAttribute("data-theme", saved);
  }
  function syncThemeLabel() {
    if (!themeLabel) return;
    themeLabel.textContent = html.getAttribute("data-theme") === "dark" ? "Light" : "Dark";
  }
  syncThemeLabel();

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("tanvir-editorial-theme", next);
    syncThemeLabel();
  });

  /* Mobile Nav */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  menuToggle?.addEventListener("click", () => mobileNav?.classList.toggle("open"));
  mobileNav?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileNav.classList.remove("open"))
  );

  /* Reading Progress */
  const progress = document.getElementById("readingProgress");
  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
    },
    { passive: true }
  );

  /* Reveal on Scroll */
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  /* Copy Email */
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

  /* Case Notes Modal */
  const CASES = {
    bep: {
      tag: "Chapter I · 01 — BRAC IT Services Ltd.",
      title: "BRAC Education Programme (BEP)",
      body: "Launched in 1985, BEP is the world's largest non-formal education system — expanding inclusive, quality schooling to marginalized children, girls, and rural communities across Bangladesh.",
      bullets: [
        "Nationwide interactive dashboards filtered by division, district, category, and institute",
        "Student & teacher tracking, attendance, assessments, school health, and audit logs",
        "Full-stack delivery across Java, Spring Boot, Angular, and legacy AngularJS + Bootstrap",
      ],
      tech: "Java · Spring Boot · Angular · AngularJS · Bootstrap · CSS3",
    },
    onesource: {
      tag: "Chapter I · 02 — BRAC IT Services Ltd.",
      title: "BRAC Knowledge Repository (One Source)",
      body: "BRAC's centralized institutional knowledge hub — preserving research reports, policy briefs, operational guidelines, and programme documents as a single source of truth.",
      bullets: [
        "Structured search, date and category filters, uploads, downloads, and favorites",
        "Role-based access controls across BRAC divisions and teams",
        "Clean, modern interface engineered for everyday document discovery",
      ],
      tech: "Java · Spring Boot · Angular · REST API · CSS3",
    },
    meal: {
      tag: "Chapter I · 03 — BRAC IT Services Ltd.",
      title: "BRAC MEAL",
      body: "Monitoring, Evaluation, Accountability, and Learning — an integrated framework turning field-level data and community feedback into measurable programme impact.",
      bullets: [
        "Monitoring: continuous tracking of project activities, outputs, and indicators",
        "Evaluation: systematic assessment of relevance, efficiency, and long-term impact",
        "Accountability & Learning: safeguarding mechanisms and evidence-based adaptation",
      ],
      tech: "Java · Spring Boot · Angular · SQL · Reporting",
    },
    csau: {
      tag: "Chapter I · 04 — BRAC IT Services Ltd.",
      title: "BRAC CSAU",
      body: "Compliance & Service Assurance Unit — BRAC's internal unit overseeing compliance monitoring, service quality standards, and operational assurance.",
      bullets: [
        "Full-stack feature delivery, workflow enhancements, and production support",
        "Maintenance across Spring Boot services and legacy AngularJS + Bootstrap interfaces",
        "Built for audit readiness and dependable daily operations",
      ],
      tech: "Java · Spring Boot · AngularJS · Bootstrap · CSS",
    },
    outflow: {
      tag: "Chapter II · Android App",
      title: "Outflow",
      body: "Independent Android application designed with clean Material design, smooth navigation, and responsive on-device performance for everyday utility.",
      bullets: [
        "Built with Flutter & Kotlin for fast, fluid mobile ergonomics",
        "Minimal, clutter-free visual language focused on usability",
        "Developed and maintained independently",
      ],
      tech: "Flutter · Kotlin · Android · Material UI",
    },
    mikrotik: {
      tag: "Chapter II · Networking Utility",
      title: "MikroTik Manager",
      body: "Dedicated Android utility for managing and monitoring MikroTik routers — bringing essential RouterOS administration straight to mobile.",
      bullets: [
        "Quick status checks, connection tracking, and router diagnostics on the go",
        "Practical mobile UI tailored for network admins and power users",
        "Built for speed and reliability on Android",
      ],
      tech: "Kotlin · Flutter · Android · MikroTik · RouterOS",
    },
  };

  const backdrop = document.getElementById("detailBackdrop");
  const dTag = document.getElementById("detailTag");
  const dTitle = document.getElementById("detailTitle");
  const dBody = document.getElementById("detailBody");
  const dBullets = document.getElementById("detailBullets");
  const dTech = document.getElementById("detailTech");

  function openDetail(key) {
    const c = CASES[key];
    if (!c || !backdrop) return;
    dTag.textContent = c.tag;
    dTitle.textContent = c.title;
    dBody.textContent = c.body;
    dBullets.innerHTML = c.bullets.map((b) => `<li>${b}</li>`).join("");
    dTech.textContent = c.tech;
    backdrop.hidden = false;
  }
  function closeDetail() {
    if (backdrop) backdrop.hidden = true;
  }

  document.querySelectorAll("[data-open]").forEach((btn) =>
    btn.addEventListener("click", () => openDetail(btn.dataset.open))
  );
  document.getElementById("detailClose")?.addEventListener("click", closeDetail);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetail();
  });
})();
