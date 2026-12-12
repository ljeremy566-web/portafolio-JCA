(function () {
  const projects = window.JCA_PROJECTS || [];

  const state = {
    filter: "destacados", // "destacados" | "todos"
    activeProjectIdx: 0
  };

  // DOM Elements
  const body = document.body;
  const floatingSwitcher = document.getElementById("floatingSwitcher");
  const sections = document.querySelectorAll(".main-canvas > section");
  const reportViewer = document.getElementById("reportViewer");
  const reportButtons = reportViewer.querySelectorAll(".report-selector button");
  const reportExpand = document.getElementById("reportExpand");
  const reportViewport = document.getElementById("reportViewport");
  const reportPan = document.getElementById("reportPan");
  const reportFit = document.getElementById("reportFit");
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

  function positionReport() {
    const distance = reportViewport.scrollWidth - reportViewport.clientWidth;
    reportViewport.scrollLeft = distance * reportPan.valueAsNumber / 100;
  }

  function showReport(button) {
    const selected = document.getElementById(button.getAttribute("aria-controls"));
    reportButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    reportViewer.querySelectorAll("iframe").forEach((frame) => {
      frame.hidden = frame !== selected;
    });

    // Cargar cada informe una sola vez para conservar los filtros al alternar.
    if (!selected.hasAttribute("src")) selected.src = selected.dataset.src;

    // Encuadrar la tabla de Ventas o el gráfico central de Supermercado en la primera visita.
    reportPan.value = selected.dataset.position ?? selected.dataset.start;
    positionReport();
  }

  function switchSection(sectionName) {
    sections.forEach((section) => section.classList.toggle("is-visible", section.id === sectionName));

    document.querySelectorAll(".header-tab").forEach((btn) => {
      const isTarget = btn.dataset.section === sectionName;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });

    const hideProjectTools = sectionName !== "proyectos";
    filterGroup.classList.toggle("is-hidden", hideProjectTools);
    headerDivider.classList.toggle("is-hidden", hideProjectTools);
    floatingSwitcher.classList.toggle("is-hidden-section", hideProjectTools);
    floatingSwitcher.inert = hideProjectTools;

    if (sectionName === "power-bi") {
      showReport(reportViewer.querySelector('[aria-pressed="true"]'));
    } else if (sectionName === "nosotros") {
      animateAboutStats();
      triggerAboutLight();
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

    caseModal.inert = false;
    caseModal.classList.add("is-open");
    caseModal.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    caseModal.inert = true;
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
    indexOverlay.inert = false;
    indexOverlay.classList.add("is-open");
    indexOverlay.setAttribute("aria-hidden", "false");
    menuToggleBtn.setAttribute("aria-expanded", "true");
    menuCloseBtn.focus({ preventScroll: true });
    body.style.overflow = "hidden";
  }

  function closeMenuOverlay() {
    menuToggleBtn.focus({ preventScroll: true });
    indexOverlay.inert = true;
    indexOverlay.classList.remove("is-open");
    indexOverlay.setAttribute("aria-hidden", "true");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    body.style.overflow = "";
  }

  // Event Listeners
  reportButtons.forEach((button) => {
    button.addEventListener("click", () => showReport(button));
  });

  // El control externo permite mover el tablero incluso si Power BI captura los gestos.
  reportPan.addEventListener("input", positionReport);
  reportViewport.addEventListener("scroll", () => {
    const distance = reportViewport.scrollWidth - reportViewport.clientWidth;
    if (distance <= 0) return;
    reportPan.value = String(100 * reportViewport.scrollLeft / distance);
    reportViewport.querySelector("iframe:not([hidden])").dataset.position = reportPan.value;
  });
  new ResizeObserver(positionReport).observe(reportViewport);

  reportFit.addEventListener("click", () => {
    const fitted = reportViewer.classList.toggle("is-fitted");
    reportFit.textContent = fitted ? "Acercar" : "Ver todo";
    reportPan.disabled = fitted;
    positionReport();
  });

  document.getElementById("reportReload").addEventListener("click", () => {
    const frame = reportViewport.querySelector("iframe:not([hidden])");
    reportPan.value = frame.dataset.start;
    positionReport();
    frame.src = frame.dataset.src;
  });

  // En navegadores sin pantalla completa para elementos HTML, ampliar dentro de la ventana.
  reportExpand.hidden = !document.fullscreenEnabled && !reportViewer.showPopover;
  reportExpand.addEventListener("click", async () => {
    if (document.fullscreenElement === reportViewer) {
      await document.exitFullscreen();
    } else if (reportViewer.hasAttribute("popover")) {
      reportViewer.hidePopover();
      reportViewer.removeAttribute("popover");
      reportExpand.textContent = "Ampliar";
    } else {
      if (document.fullscreenEnabled) {
        try {
          await reportViewer.requestFullscreen();
          return;
        } catch {
          // Algunos navegadores móviles solo permiten vídeos en pantalla completa.
        }
      }
      if (reportViewer.showPopover) {
        reportViewer.popover = "manual";
        reportViewer.showPopover();
        reportExpand.textContent = "Reducir";
      }
    }
  });
  document.addEventListener("fullscreenchange", () => {
    reportExpand.textContent = document.fullscreenElement === reportViewer ? "Reducir" : "Ampliar";
  });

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
      if (reportViewer.hasAttribute("popover")) reportExpand.click();
      if (caseModal.classList.contains("is-open")) closeCaseModal();
      if (indexOverlay.classList.contains("is-open")) closeMenuOverlay();
    }
  });

  // =========================================================
  // MAGNETIC CURSOR & CURSOR AURA (Sin puntos en el fondo)
  // =========================================================
  function initAntigravityField() {
    const aura = document.getElementById("cursorAura");

    const mouse = { x: -999, y: -999, smoothX: -999, smoothY: -999 };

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

    if (!aura) return;

    function animate() {
      if (mouse.x > -500) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.16;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.16;
        aura.style.transform = `translate3d(${mouse.smoothX - 170}px, ${mouse.smoothY - 170}px, 0)`;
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
          navigator.clipboard.writeText("jcasoftwaresolution@gmail.com").catch(() => {});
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
