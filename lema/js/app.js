/**
 * ============================================================================
 * PORTFOLIO APPLICATION CONTROLLER
 * ============================================================================
 * Coordinates bilingual rendering (EN/FR), project filtering, engineering
 * case-study modal, scroll reveals, clipboard actions, and simulation widgets.
 */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "ea_portfolio_lang";
  let currentLang =
    localStorage.getItem(STORAGE_KEY) ||
    (navigator.language && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en");

  let activeFilter = "all";
  let activeStageIdx = 0;
  let scopeCtrl = null;
  let telemetryLab = null;

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateStaticTranslations() {
    const ui = DATA.ui[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(ui, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getNested(ui, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    // Profile strings
    const nameEls = document.querySelectorAll("[data-profile-name]");
    nameEls.forEach((el) => (el.textContent = DATA.profile.fullName));

    const initialEls = document.querySelectorAll("[data-profile-initials]");
    initialEls.forEach((el) => (el.textContent = DATA.profile.initials));

    const availEl = document.getElementById("profile-availability");
    if (availEl) availEl.textContent = DATA.profile.availability[currentLang];

    const photoEl = document.getElementById("profile-photo");
    if (photoEl && DATA.profile.photoUrl) {
      photoEl.src = DATA.profile.photoUrl;
      photoEl.alt = DATA.profile.fullName;
    }

    const locEl = document.getElementById("contact-location-text");
    if (locEl) locEl.textContent = DATA.profile.location[currentLang];

    const emailEl = document.getElementById("contact-email-display");
    if (emailEl) emailEl.textContent = DATA.profile.email;

    const phoneEl = document.getElementById("contact-phone-display");
    if (phoneEl && DATA.profile.phone) {
      phoneEl.textContent = DATA.profile.phone;
      phoneEl.href = `tel:${DATA.profile.phone.replace(/\s+/g, "")}`;
    }

    const linkedinEl = document.getElementById("social-linkedin");
    if (linkedinEl) linkedinEl.href = DATA.profile.social.linkedin;

    // Language toggle visual state
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function renderHeroMetrics() {
    const container = document.getElementById("hero-metrics");
    if (!container) return;
    const metrics = DATA.ui[currentLang].hero.metrics;

    container.innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-card">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-detail">${escapeHtml(m.detail)}</div>
      </div>`
      )
      .join("");
  }

  function renderPipelineStages() {
    const container = document.getElementById("pipeline-nodes");
    if (!container) return;
    const stages = DATA.ui[currentLang].sandbox.stages;

    container.innerHTML = stages
      .map(
        (s, idx) => `
      <button type="button" class="pipeline-node ${idx === activeStageIdx ? "is-active" : ""}" data-stage-idx="${idx}">
        <span class="node-badge">${escapeHtml(s.badge)}</span>
        <strong class="node-title">${escapeHtml(s.title)}</strong>
        <span class="node-tech">${escapeHtml(s.tech)}</span>
      </button>`
      )
      .join("");

    container.querySelectorAll(".pipeline-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageIdx = Number(btn.getAttribute("data-stage-idx"));
        if (telemetryLab) telemetryLab.selectStage(activeStageIdx, currentLang);
      });
    });

    if (telemetryLab) telemetryLab.selectStage(activeStageIdx, currentLang);
  }

  function renderExperience() {
    const container = document.getElementById("experience-list");
    if (!container) return;

    container.innerHTML = DATA.experiences
      .map(
        (exp) => `
      <article class="timeline-item reveal">
        <div class="timeline-marker" aria-hidden="true"></div>
        <div class="timeline-card">
          <div class="timeline-header">
            <div>
              <h3 class="timeline-role">${escapeHtml(exp.role[currentLang])}</h3>
              <p class="timeline-company">${escapeHtml(exp.company[currentLang])} · <span>${escapeHtml(exp.location[currentLang])}</span></p>
            </div>
            <span class="timeline-period">${escapeHtml(exp.period[currentLang])}</span>
          </div>
          <ul class="timeline-highlights">
            ${exp.highlights[currentLang].map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${exp.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const uiProj = DATA.ui[currentLang].projects;
    const filtered =
      activeFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeFilter);

    container.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card accent-${escapeHtml(p.accent)} reveal" tabindex="0" role="button" data-project-id="${escapeHtml(p.id)}">
        <div class="project-top">
          <span class="project-code">${escapeHtml(p.code)}</span>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title[currentLang])}</h3>
        <p class="project-summary">${escapeHtml(p.summary[currentLang])}</p>
        <div class="tag-row">
          ${p.stack.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-footer">
          <span class="project-cta">${escapeHtml(uiProj.viewCase)} →</span>
        </div>
      </article>`
      )
      .join("");

    container.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    // Update active filter buttons
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      const match = btn.getAttribute("data-filter") === activeFilter;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", String(match));
    });

    observeReveals();
  }

  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = DATA.skills
      .map(
        (group) => `
      <div class="skill-card reveal">
        <h3 class="skill-category">${escapeHtml(group.category[currentLang])}</h3>
        <div class="skill-bars">
          ${group.items
            .map(
              (skill) => `
            <div class="skill-row">
              <div class="skill-meta">
                <span>${escapeHtml(skill.name)}</span>
                <span class="skill-pct">${skill.level}%</span>
              </div>
              <div class="skill-track">
                <div class="skill-fill" style="width: ${skill.level}%"></div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");

    const langContainer = document.getElementById("languages-list");
    if (langContainer && Array.isArray(DATA.languages)) {
      langContainer.innerHTML = DATA.languages
        .map(
          (lang) => `
        <div class="skill-row">
          <div class="skill-meta">
            <span>${escapeHtml(lang.name[currentLang])}</span>
            <span class="skill-pct">${escapeHtml(lang.level[currentLang])}</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" style="width: ${lang.pct}%"></div>
          </div>
        </div>`
        )
        .join("");
    }

    const softContainer = document.getElementById("soft-skills-list");
    if (softContainer && DATA.softSkills) {
      softContainer.innerHTML = DATA.softSkills[currentLang]
        .map((s) => `<span class="soft-pill">${escapeHtml(s)}</span>`)
        .join("");
    }
  }

  function renderEducation() {
    const container = document.getElementById("education-grid");
    if (!container) return;

    container.innerHTML = DATA.education
      .map((edu) => {
        const periodText = typeof edu.period === "string" ? edu.period : edu.period[currentLang];
        return `
      <article class="edu-card reveal">
        <span class="edu-period">${escapeHtml(periodText)}</span>
        <h3 class="edu-degree">${escapeHtml(edu.degree[currentLang])}</h3>
        <p class="edu-inst">${escapeHtml(edu.institution[currentLang])}</p>
        <p class="edu-detail">${escapeHtml(edu.detail[currentLang])}</p>
      </article>`;
      })
      .join("");

    const certContainer = document.getElementById("certifications-grid");
    if (certContainer && Array.isArray(DATA.certifications)) {
      certContainer.innerHTML = DATA.certifications
        .map(
          (cert) => `
        <div class="cert-item">
          <strong class="cert-name">${escapeHtml(cert.name)}</strong>
          <span class="cert-meta">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.date)}</span>
        </div>`
        )
        .join("");
    }
  }

  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    if (!project || !modal) return;

    const labels = DATA.ui[currentLang].projects;

    document.getElementById("modal-code").textContent = project.code;
    document.getElementById("modal-title").textContent = project.title[currentLang];
    document.getElementById("modal-summary").textContent = project.summary[currentLang];
    document.getElementById("modal-problem-label").textContent = labels.modalProblem;
    document.getElementById("modal-problem").textContent = project.problem[currentLang];
    document.getElementById("modal-solution-label").textContent = labels.modalSolution;
    document.getElementById("modal-solution").textContent = project.solution[currentLang];
    document.getElementById("modal-impact-label").textContent = labels.modalImpact;
    document.getElementById("modal-stack-label").textContent = labels.modalStack;

    document.getElementById("modal-impact").innerHTML = project.impact[currentLang]
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("modal-stack").innerHTML = project.stack
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close-btn").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function observeReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  function renderAll() {
    updateStaticTranslations();
    renderHeroMetrics();
    renderPipelineStages();
    renderExperience();
    renderProjects();
    renderSkills();
    renderEducation();
    observeReveals();
  }

  function bindGlobalEvents() {
    // Language switcher
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang !== currentLang) {
          currentLang = nextLang;
          localStorage.setItem(STORAGE_KEY, currentLang);
          renderAll();
        }
      });
    });

    // Oscilloscope mode buttons
    document.querySelectorAll("[data-scope-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-scope-mode");
        document.querySelectorAll("[data-scope-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        if (scopeCtrl) scopeCtrl.setMode(mode);
      });
    });

    // Project filter tabs
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        renderProjects();
      });
    });

    // Modal controls
    const closeBtn = document.getElementById("modal-close-btn");
    const modal = document.getElementById("project-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    // Copy email
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = DATA.profile.email;
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          const tmp = document.createElement("textarea");
          tmp.value = email;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        showToast(DATA.ui[currentLang].contact.copied);
      });
    }

    // Print CV summary
    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Contact form mailto submission
    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("form-name").value.trim();
        const senderEmail = document.getElementById("form-email").value.trim();
        const subject = document.getElementById("form-subject").value.trim();
        const message = document.getElementById("form-message").value.trim();

        const fullSubject = encodeURIComponent(`[Portfolio] ${subject || "Engineering Inquiry"} — ${name}`);
        const fullBody = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`);
        showToast(DATA.ui[currentLang].contact.formSuccess);
        window.location.href = `mailto:${DATA.profile.email}?subject=${fullSubject}&body=${fullBody}`;
      });
    }

    // Mobile drawer toggle
    const navToggle = document.getElementById("mobile-nav-toggle");
    const navLinks = document.getElementById("nav-links");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.OscilloscopeController) {
      scopeCtrl = new window.OscilloscopeController("hero-oscilloscope", "scope-readout");
    }
    telemetryLab = new window.TelemetryLab();
    renderAll();
    bindGlobalEvents();
  });
})();
