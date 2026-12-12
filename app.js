(function () {
  const projects = window.JCA_PROJECTS || [];

  const state = {
    section: "proyectos", // "proyectos" | "nosotros"
    filter: "destacados", // "destacados" | "todos"
    activeProjectIdx: 0
  };

  // DOM Elements
  const body = document.body;
  const floatingSwitcher = document.getElementById("floatingSwitcher");
  const sectionProyectos = document.getElementById("proyectos");
  const sectionNosotros = document.getElementById("nosotros");
  const galleryTrack = document.getElementById("galleryTrack");
  const filterGroup = document.getElementById("filterGroup");
  const headerDivider = document.querySelector(".header-divider");

  const switcherIndex = document.getElementById("switcherIndex");
  const switcherTitle = document.getElementById("switcherTitle");
  const switcherPrev = document.getElementById("switcherPrev");
  const switcherNext = document.getElementById("switcherNext");
  const switcherOpen = document.getElementById("switcherOpen");

  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const indexOverlay = document.getElementById("indexOverlay");
  const overlayProjectList = document.getElementById("overlayProjectList");

  const caseModal = document.getElementById("caseModal");
  const caseCloseBtn = document.getElementById("caseCloseBtn");
  const caseModalIndex = document.getElementById("caseModalIndex");
  const caseModalBarTitle = document.getElementById("caseModalBarTitle");
  const caseModalBody = document.getElementById("caseModalBody");

  function getFilteredProjects() {
    if (state.filter === "destacados") {
      return projects.filter((p) => p.featured);
    }
    return projects;
  }

  function updateCounts() {
    const featuredCount = projects.filter((p) => p.featured).length;
    document.getElementById("countDestacados").textContent = String(featuredCount).padStart(2, "0");
    document.getElementById("countTodos").textContent = String(projects.length).padStart(2, "0");
  }

  function renderProjects() {
    const list = getFilteredProjects();
    if (state.activeProjectIdx >= list.length) {
      state.activeProjectIdx = 0;
    }

    galleryTrack.innerHTML = "";
    list.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.setAttribute("role", "listitem");
      card.setAttribute("tabindex", "0");
      card.dataset.id = project.id;

      card.innerHTML = `
        <div class="card-meta-top">
          <span class="card-num">${project.number}</span>
          <span class="card-cat-year">${project.category} — ${project.year}</span>
        </div>
        <div class="card-image-frame">
          <img src="${project.image}" alt="${project.title} — ${project.client}" loading="lazy">
          <span class="card-pill-tag">${project.client} · ${project.category}</span>
        </div>
        <h2 class="card-title">${project.title}</h2>
        <p class="card-summary">${project.summary}</p>
      `;

      card.addEventListener("mouseenter", () => {
        state.activeProjectIdx = idx;
        updateSwitcher();
      });

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const tiltX = (0.5 - y) * 6;
        const tiltY = (x - 0.5) * 6;
        const parallaxX = (0.5 - x) * 10;
        const parallaxY = (0.5 - y) * 10;

        card.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
        const frame = card.querySelector(".card-image-frame");
        if (frame) {
          frame.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
          frame.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
          frame.style.setProperty("--px", `${parallaxX.toFixed(1)}px`);
          frame.style.setProperty("--py", `${parallaxY.toFixed(1)}px`);
        }
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        const frame = card.querySelector(".card-image-frame");
        if (frame) {
          frame.style.setProperty("--px", "0px");
          frame.style.setProperty("--py", "0px");
        }
      });

      card.addEventListener("click", () => {
        state.activeProjectIdx = idx;
        updateSwitcher();
        openCaseModal(project);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCaseModal(project);
        }
      });

      galleryTrack.appendChild(card);
    });

    updateSwitcher();
  }

  function updateSwitcher() {
    const list = getFilteredProjects();
    const current = list[state.activeProjectIdx];
    if (!current) return;

    const curNum = String(state.activeProjectIdx + 1).padStart(2, "0");
    const totNum = String(list.length).padStart(2, "0");
    switcherIndex.textContent = `${curNum} / ${totNum}`;
    switcherTitle.textContent = current.title;
  }

  function stepActiveProject(delta) {
    const list = getFilteredProjects();
    state.activeProjectIdx = (state.activeProjectIdx + delta + list.length) % list.length;
    updateSwitcher();

    const cards = galleryTrack.querySelectorAll(".project-card");
    const targetCard = cards[state.activeProjectIdx];
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function switchSection(sectionName) {
    state.section = sectionName;

    document.querySelectorAll(".header-tab").forEach((btn) => {
      const isTarget = btn.dataset.section === sectionName;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });

    if (sectionName === "nosotros") {
      body.classList.add("theme-dark");
      sectionProyectos.classList.remove("is-visible");
      sectionNosotros.classList.add("is-visible");
      filterGroup.classList.add("is-hidden");
      if (headerDivider) headerDivider.classList.add("is-hidden");
      floatingSwitcher.classList.add("is-hidden-section");
      animateAboutStats();
      triggerAboutLight();
    } else {
      body.classList.add("theme-dark");
      sectionNosotros.classList.remove("is-visible");
      sectionProyectos.classList.add("is-visible");
      filterGroup.classList.remove("is-hidden");
      if (headerDivider) headerDivider.classList.remove("is-hidden");
      floatingSwitcher.classList.remove("is-hidden-section");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCaseModal(project) {
    const currentIdx = projects.findIndex((p) => p.id === project.id);
    const nextProject = projects[(currentIdx + 1) % projects.length];

    caseModalIndex.textContent = project.number;
    caseModalBarTitle.textContent = `${project.title} — ${project.client}`;

    const specsHtml = project.specs
      .map(
        (s) => `
        <div class="case-spec-row">
          <span>${s.label}</span>
          <span>${s.value}</span>
        </div>
      `
      )
      .join("");

    const notesHtml = project.bentoNotes
      .map((note) => `<li>${note}</li>`)
      .join("");

    const secondaryImages = (project.gallery && project.gallery.length > 0) ? project.gallery : [project.image];
    const primaryDetailImg = secondaryImages[0];
    const extraTilesHtml = secondaryImages.slice(1).map((imgSrc, i) => `
      <div class="bento-tile bento-extra">
        <img src="${imgSrc}" alt="Vista ${i + 2} de ${project.title}">
      </div>
    `).join("");

    caseModalBody.innerHTML = `
      <div class="case-hero-grid">
        <div>
          <span class="mono-label">${project.category} / ${project.year}</span>
          <h2 class="case-title">${project.title}</h2>
          <p class="mono-label">${project.role}</p>
        </div>
        <div>
          <p class="case-description">${project.description}</p>
          <div class="case-specs">${specsHtml}</div>
        </div>
      </div>

      <div class="case-bento">
        <div class="bento-tile bento-hero">
          <img src="${project.image}" alt="${project.title}">
        </div>
        <div class="bento-tile bento-detail">
          <img src="${primaryDetailImg}" alt="Detalle de ${project.title}">
        </div>
        <div class="bento-tile bento-note-card">
          <span class="mono-label">NOTAS DE PROYECTO</span>
          <ul class="bento-note-list">${notesHtml}</ul>
          <span class="mono-label">CLIENTE: ${project.client}</span>
        </div>
        ${extraTilesHtml}
      </div>

      <div class="case-next-bar">
        <span class="mono-label">SIGUIENTE PROYECTO</span>
        <button type="button" class="case-next-btn" id="nextCaseTrigger">
          ${nextProject.number} ${nextProject.title}
        </button>
      </div>
    `;

    document.getElementById("nextCaseTrigger").addEventListener("click", () => {
      openCaseModal(nextProject);
      caseModal.scrollTo({ top: 0, behavior: "smooth" });
    });

    caseModal.classList.add("is-open");
    caseModal.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    caseModal.classList.remove("is-open");
    caseModal.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  }

  function renderOverlayIndex() {
    overlayProjectList.innerHTML = "";
    projects.forEach((p) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <button type="button" class="index-project-btn">
          <span class="mono-label">${p.number}</span>
          <span>${p.title}</span>
        </button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        closeMenuOverlay();
        switchSection("proyectos");
        openCaseModal(p);
      });
      overlayProjectList.appendChild(li);
    });
  }

  function openMenuOverlay() {
    indexOverlay.classList.add("is-open");
    indexOverlay.setAttribute("aria-hidden", "false");
    menuToggleBtn.setAttribute("aria-expanded", "true");
    body.style.overflow = "hidden";
  }

  function closeMenuOverlay() {
    indexOverlay.classList.remove("is-open");
    indexOverlay.setAttribute("aria-hidden", "true");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    body.style.overflow = "";
  }

  // Event Listeners
  document.querySelectorAll(".header-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  document.querySelectorAll(".header-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll(".header-filter").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderProjects();
    });
  });

  document.querySelector("[data-nav='proyectos']").addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("proyectos");
  });

  switcherPrev.addEventListener("click", () => stepActiveProject(-1));
  switcherNext.addEventListener("click", () => stepActiveProject(1));
  switcherOpen.addEventListener("click", () => {
    const list = getFilteredProjects();
    if (list[state.activeProjectIdx]) {
      openCaseModal(list[state.activeProjectIdx]);
    }
  });

  menuToggleBtn.addEventListener("click", openMenuOverlay);
  menuCloseBtn.addEventListener("click", closeMenuOverlay);

  document.querySelectorAll("[data-jump-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMenuOverlay();
      switchSection(btn.dataset.jumpSection);
    });
  });

  caseCloseBtn.addEventListener("click", closeCaseModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (caseModal.classList.contains("is-open")) closeCaseModal();
      if (indexOverlay.classList.contains("is-open")) closeMenuOverlay();
    }
  });

  // =========================================================
  // ANTIGRAVITY INTERACTIVE PARTICLE FIELD & MAGNETIC CURSOR
  // =========================================================
  function initAntigravityField() {
    const canvas = document.getElementById("antigravityField");
    const aura = document.getElementById("cursorAura");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const spacing = 42;
    const radius = 150;
    const dots = [];

    const mouse = { x: -999, y: -999, smoothX: -999, smoothY: -999 };

    function buildDots() {
      dots.length = 0;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * spacing;
          const oy = r * spacing;
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
    }

    buildDots();

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildDots();
    });

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    // Subtle magnetic pull on header items & JCA logo
    document.querySelectorAll(".header-tab, .header-filter, .jca-logo, .switcher-btn").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      if (mouse.x > -500) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.16;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.16;
        if (aura) {
          aura.style.transform = `translate3d(${mouse.smoothX - 170}px, ${mouse.smoothY - 170}px, 0)`;
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.smoothX;
        const dy = d.y - mouse.smoothY;
        const dist = Math.hypot(dx, dy);

        if (dist < radius && dist > 0.01) {
          const force = (1 - dist / radius) * 2.4;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }

        // Spring back to origin
        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;

        d.x += d.vx;
        d.y += d.vy;

        const proximity = dist < radius ? 1 - dist / radius : 0;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.1 + proximity * 0.55).toFixed(2)})`;

        ctx.beginPath();
        ctx.arc(d.x, d.y, 1 + proximity * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // =========================================================
  // NOSOTROS: TYPING SLOGANS, STATS COUNT-UP, METHODOLOGY & CLOCK
  // =========================================================
  function initAboutTyping() {
    const target = document.getElementById("aboutTypingText");
    if (!target) return;

    const slogans = [
      "Código limpio. Sistemas reales.",
      "Arquitectura, datos e interfaz sin fricción.",
      "Software diseñado para escalar con claridad.",
      "Convertimos procesos complejos en productos precisos."
    ];

    let sloganIdx = 0;
    let charIdx = slogans[0].length;
    let isDeleting = true;

    function tick() {
      const current = slogans[sloganIdx];
      if (isDeleting) {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          sloganIdx = (sloganIdx + 1) % slogans.length;
          setTimeout(tick, 380);
          return;
        }
        setTimeout(tick, 28);
      } else {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          isDeleting = true;
          setTimeout(tick, 2600);
          return;
        }
        setTimeout(tick, 48);
      }
    }

    setTimeout(tick, 2400);
  }

  let aboutLightTimer = null;
  function triggerAboutLight() {
    const aboutMedia = document.querySelector(".about-media");
    if (!aboutMedia) return;
    aboutMedia.classList.remove("is-lit");
    clearTimeout(aboutLightTimer);

    const ignite = () => {
      aboutLightTimer = setTimeout(() => {
        aboutMedia.classList.add("is-lit");
      }, 280);
    };

    if (document.readyState === "complete") {
      ignite();
    } else {
      window.addEventListener("load", ignite, { once: true });
    }
  }

  let statsAnimated = false;
  function animateAboutStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    document.querySelectorAll("[data-count-target]").forEach((el) => {
      const targetVal = Number(el.dataset.countTarget);
      const pad = Number(el.dataset.pad || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(targetVal * eased);
        const formatted = pad > 0 ? String(current).padStart(pad, "0") : String(current);
        el.textContent = `${formatted}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  function initAboutInteractions() {
    // Interactive methodology accordion
    document.querySelectorAll("#methodologyList .method-item").forEach((item) => {
      item.addEventListener("click", () => {
        document.querySelectorAll("#methodologyList .method-item").forEach((el) => el.classList.remove("is-open"));
        item.classList.add("is-open");
      });
    });

    // Scroll reveal for team & details
    const revealTargets = document.querySelectorAll(".team-profile-row, .about-col");
    revealTargets.forEach((el) => el.classList.add("reveal-on-scroll"));

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
            }
          });
        },
        { threshold: 0.12 }
      );
      revealTargets.forEach((el) => observer.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("is-in-view"));
    }

    // Live studio clock
    const clockEl = document.getElementById("studioLiveClock");
    if (clockEl) {
      const updateClock = () => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        clockEl.textContent = `JCA — ${hh}:${mm}:${ss}`;
      };
      updateClock();
      setInterval(updateClock, 1000);
    }

    // Trigger blink effect on "¿Estas listo para empezar?" only when scrolled to the very bottom
    const readyText = document.querySelector(".texto-div-vacio");
    if (readyText) {
      const checkBottomScroll = () => {
        if (!sectionNosotros.classList.contains("is-visible")) {
          readyText.classList.remove("is-at-bottom");
          return;
        }
        const scrollBottom = window.scrollY + window.innerHeight;
        const pageHeight = document.documentElement.scrollHeight;
        const isAtBottom = window.scrollY > 0 && scrollBottom >= pageHeight - 4;
        readyText.classList.toggle("is-at-bottom", isAtBottom);
      };

      window.addEventListener("scroll", checkBottomScroll, { passive: true });
      window.addEventListener("resize", checkBottomScroll, { passive: true });
      checkBottomScroll();
    }

    // Copy email button
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText("hola@jca.studio").catch(() => {});
        }
        copyBtn.textContent = "Copiado";
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
        }, 1800);
      });
    }
  }

  // Init
  updateCounts();
  renderProjects();
  renderOverlayIndex();
  initAntigravityField();
  initAboutTyping();
  initAboutInteractions();
})();
