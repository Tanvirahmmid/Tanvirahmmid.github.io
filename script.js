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
    showToast(`Switched to ${next} mode`);
  }

  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  /* --------------------------------------------------
     Mobile Drawer
  -------------------------------------------------- */
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => {
    mobileDrawer?.classList.toggle("open");
  });
  mobileDrawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileDrawer.classList.remove("open"));
  });

  /* --------------------------------------------------
     Scroll Progress Bar
  -------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  /* --------------------------------------------------
     Ambient Cursor Spotlight
  -------------------------------------------------- */
  const spotlight = document.getElementById("cursorSpotlight");
  window.addEventListener(
    "mousemove",
    (e) => {
      if (!spotlight) return;
      spotlight.style.opacity = "1";
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    },
    { passive: true }
  );
  document.addEventListener("mouseleave", () => {
    if (spotlight) spotlight.style.opacity = "0";
  });

  /* --------------------------------------------------
     Hero Card Subtle 3D Tilt
  -------------------------------------------------- */
  const heroCard = document.getElementById("heroCard");
  if (heroCard && window.matchMedia("(pointer: fine)").matches) {
    heroCard.addEventListener("mousemove", (e) => {
      const r = heroCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    heroCard.addEventListener("mouseleave", () => {
      heroCard.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  /* --------------------------------------------------
     Project Card Spotlight Hover
  -------------------------------------------------- */
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* --------------------------------------------------
     Typewriter Effect
  -------------------------------------------------- */
  const roles = [
    "Full-Stack Software Engineer",
    "Java & Spring Boot Builder",
    "Angular & TypeScript Dev",
    "Android & HyperOS Modder",
  ];
  const twEl = document.getElementById("typewriter");
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tickTypewriter() {
    if (!twEl) return;
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTypewriter, 260);
        return;
      }
      setTimeout(tickTypewriter, 32);
    } else {
      charIdx++;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickTypewriter, 1900);
        return;
      }
      setTimeout(tickTypewriter, 56);
    }
  }
  setTimeout(tickTypewriter, 1600);

  /* --------------------------------------------------
     Reveal on Scroll & Animated Counters
  -------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  let counted = false;
  const statsStrip = document.querySelector(".stats-strip");
  if (statsStrip) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counted) {
          counted = true;
          document.querySelectorAll(".stat-num").forEach((el) => {
            const target = Number(el.dataset.target || 0);
            const suffix = el.dataset.suffix || "";
            const start = target > 1000 ? target - 22 : 0;
            const duration = 900;
            const t0 = performance.now();
            function frame(now) {
              const p = Math.min((now - t0) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = `${Math.round(start + (target - start) * eased)}${suffix}`;
              if (p < 1) requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
          });
          statObserver.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    statObserver.observe(statsStrip);
  }

  /* --------------------------------------------------
     Project Filter Tabs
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
    { label: "Go to Projects", meta: "#projects", run: () => (location.hash = "#projects") },
    { label: "Go to Tech Stack", meta: "#stack", run: () => (location.hash = "#stack") },
    { label: "Go to Journey", meta: "#journey", run: () => (location.hash = "#journey") },
    { label: "Go to Contact", meta: "#contact", run: () => (location.hash = "#contact") },
    { label: "Open CMF-Health Showcase", meta: "External", run: () => window.open("https://tanvirahmmid.github.io/CMF-Health/", "_blank") },
    { label: "Open GitHub Profile", meta: "@Tanvirahmmid", run: () => window.open("https://github.com/Tanvirahmmid", "_blank") },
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

  function closeCmd() {
    if (cmdBackdrop) cmdBackdrop.hidden = true;
  }

  function renderCmd(query) {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q)
    );
    cmdList.innerHTML = "";
    filtered.forEach((a, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item" + (i === 0 ? " selected" : "");
      btn.innerHTML = `<span>${a.label}</span><span class="meta">${a.meta}</span>`;
      btn.addEventListener("click", () => {
        closeCmd();
        a.run();
      });
      cmdList.appendChild(btn);
    });
  }

  document.getElementById("cmdTrigger")?.addEventListener("click", openCmd);
  cmdInput?.addEventListener("input", (e) => renderCmd(e.target.value));
  cmdBackdrop?.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop?.hidden) openCmd();
      else closeCmd();
    } else if (e.key === "Escape" && cmdBackdrop && !cmdBackdrop.hidden) {
      closeCmd();
    }
  });
})();
