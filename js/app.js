/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER — HANIN HARBAOUI EDITORIAL PORTFOLIO
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.EDITORIAL_DATA;
  let currentLang = "en";
  let currentCredTab = "experience";
  let currentFilter = "all";
  let drawerOpen = false;
  let komaxIdx = 0;

  const KOMAX_STEPS = [
    "X14 · CRIMP A",
    "X16 · CLAMP A",
    "X26 · TWIST POS",
    "X27 · TWISTING",
    "X32 · RETURN",
    "X0 · READY"
  ];

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-shown"), 2600);
  }

  function renderTextBindings(d) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = d;
      for (const k of path) val = val ? val[k] : undefined;
      if (typeof val === "string") {
        el.innerHTML = val.replace(/\n/g, "<br>");
      }
    });
  }

  function renderMetrics(d) {
    const wrap = document.getElementById("intro-metrics");
    if (!wrap) return;
    wrap.innerHTML = d.intro.metrics
      .map(
        (m) => `
      <div class="metric-box">
        <div class="metric-val">${m.val}<span>${m.accent}</span></div>
        <div class="metric-lbl">${m.lbl}</div>
      </div>`
      )
      .join("");
  }

  function renderCredentials(d) {
    const tabsEl = document.getElementById("cred-tabs");
    const listEl = document.getElementById("cred-list");
    if (!tabsEl || !listEl) return;

    tabsEl.innerHTML = d.intro.tabs
      .map(
        (t) => `
      <button type="button" class="cred-tab ${t.id === currentCredTab ? "is-active" : ""}" data-cred-tab="${t.id}">
        ${t.label}
      </button>`
      )
      .join("");

    const items = d.credentials[currentCredTab] || [];
    listEl.innerHTML = items
      .map(
        (it) => `
      <article class="cred-item">
        <div class="cred-head">
          <h4 class="cred-title">${it.title}</h4>
          <span class="cred-date">${it.date}</span>
        </div>
        <p class="cred-sub">${it.sub}</p>
      </article>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-cred-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCredTab = btn.getAttribute("data-cred-tab");
        renderCredentials(DATA[currentLang]);
      });
    });
  }

  function renderServices(d) {
    const kwEl = document.getElementById("keyword-cloud");
    const listEl = document.getElementById("capabilities-list");
    if (kwEl) {
      kwEl.innerHTML = DATA.keywords.map((kw) => `<span class="kw-pill">${kw}</span>`).join("");
    }
    if (listEl) {
      listEl.innerHTML = d.services.items
        .map(
          (item) => `
        <article class="cap-row reveal is-visible">
          <span class="cap-num">${item.num}</span>
          <h3 class="cap-title">${item.title}</h3>
          <p class="cap-desc">${item.desc}</p>
        </article>`
        )
        .join("");
    }
  }

  function handleVisualAction(action) {
    const isFr = currentLang === "fr";
    if (action === "toggleDrawer") {
      drawerOpen = !drawerOpen;
      const el = document.getElementById("drawer-state");
      if (el) {
        el.textContent = drawerOpen
          ? isFr ? "OUVERTE (500ms)" : "UNLOCKED (500ms)"
          : isFr ? "FERMÉE" : "CLOSED";
        el.classList.toggle("accent", drawerOpen);
      }
      showToast(
        drawerOpen
          ? isFr ? "Impulsion relais 500 ms envoyée (GPIO 5) — Serrure 12 V déverrouillée" : "500 ms relay pulse triggered (GPIO 5) — 12 V lock released"
          : isFr ? "Aimant détecté par capteur Hall US5881 — Porte fermée" : "Magnet detected by US5881 Hall sensor — Door closed"
      );
      return;
    }

    if (action === "stepKomax") {
      komaxIdx = (komaxIdx + 1) % KOMAX_STEPS.length;
      const el = document.getElementById("komax-step");
      if (el) el.textContent = KOMAX_STEPS[komaxIdx];
      showToast(`Komax Alpha 488 → ${KOMAX_STEPS[komaxIdx]}`);
      return;
    }

    const msgs = {
      toastAltium: isFr
        ? "Altium Designer : schéma 11 feuilles + bibliothèque intégrée + DRC 0,4 mm validé"
        : "Altium Designer: 11-sheet schematic + custom IntLib + 0.4 mm DRC verified",
      toastLeoni: isFr
        ? "LEONI Wiring Systems : boucle de sécurité 24 V avec optocoupleurs vérifiée"
        : "LEONI Wiring Systems: 24 V optocoupler-isolated safety loop verified",
      toastMqtt: isFr
        ? "ESP32 I/O : trame MQTT QoS 1 transmise via Wi-Fi / passerelle RS485"
        : "ESP32 I/O: MQTT QoS 1 telemetry frame published over Wi-Fi / RS485 bridge",
      toastAndroid: isFr
        ? "Android Studio : session Pomodoro 25:00 lancée, distractions bloquées"
        : "Android Studio: 25:00 Pomodoro session started, distractions guarded"
    };
    if (msgs[action]) showToast(msgs[action]);
  }

  function renderProjects(d) {
    const filtersEl = document.getElementById("filter-row");
    const stackEl = document.getElementById("featured-stack");
    const moreEl = document.getElementById("mini-projects-grid");

    if (filtersEl) {
      filtersEl.innerHTML = d.projects.filters
        .map(
          (f) => `
        <button type="button" class="filter-btn ${f.id === currentFilter ? "is-active" : ""}" data-filter="${f.id}">
          ${f.label}
        </button>`
        )
        .join("");

      filtersEl.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentFilter = btn.getAttribute("data-filter");
          renderProjects(DATA[currentLang]);
        });
      });
    }

    if (stackEl) {
      const list =
        currentFilter === "all"
          ? d.projects.featured
          : d.projects.featured.filter((p) => p.category === currentFilter);

      stackEl.innerHTML = list
        .map((p, idx) => {
          const reversed = idx % 2 === 1 ? "is-reversed" : "";
          const cellsHtml = p.visual.cells
            .map(
              (c) => `
            <div class="pv-cell">
              <div class="pv-cell-label">${c.lbl}</div>
              <div class="pv-cell-val ${c.accent ? "accent" : ""}" ${c.id ? `id="${c.id}"` : ""}>${c.val}</div>
            </div>`
            )
            .join("");

          return `
          <article class="project-showcase ${reversed}">
            <div class="project-visual">
              <div class="pv-topbar">
                <span class="pv-dots"><span></span><span></span><span></span></span>
                <span>${p.visual.header}</span>
                <span>${p.visual.status}</span>
              </div>
              <div class="pv-grid">${cellsHtml}</div>
              <div class="pv-footer">
                <span>${p.visual.footerText}</span>
                <button type="button" class="pv-action-btn" data-visual-action="${p.visual.action}">
                  ${p.visual.btnLabel}
                </button>
              </div>
            </div>

            <div class="project-info">
              <div class="project-code">${p.code}</div>
              <h3 class="project-name">${p.title}</h3>
              <p class="project-summary">${p.summary}</p>
              <ul class="project-bullets">
                ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
              <div class="tag-list">
                ${p.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
              </div>
            </div>
          </article>`;
        })
        .join("");

      stackEl.querySelectorAll("[data-visual-action]").forEach((btn) => {
        btn.addEventListener("click", () => handleVisualAction(btn.getAttribute("data-visual-action")));
      });
    }

    if (moreEl) {
      moreEl.innerHTML = d.projects.more
        .map(
          (m) => `
        <article class="mini-card">
          <div class="project-code">${m.code}</div>
          <h4>${m.title}</h4>
          <p>${m.desc}</p>
          <div class="tag-list">
            ${m.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
          </div>
        </article>`
        )
        .join("");
    }
  }

  function renderPlayControls(d) {
    const wrap = document.getElementById("play-controls");
    if (!wrap) return;
    wrap.innerHTML = d.play.modes
      .map(
        (m, i) => `
      <button type="button" class="play-mode-btn ${i === 0 ? "is-active" : ""}" data-play-mode="${m.id}">
        ${m.label}
      </button>`
      )
      .join("");

    wrap.querySelectorAll("[data-play-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-play-mode");
        if (mode !== "reset") {
          wrap.querySelectorAll("[data-play-mode]").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
        }
        if (window.DotMatrixController) {
          window.DotMatrixController.setMode(mode);
        }
      });
    });

    if (window.DotMatrixController) {
      window.DotMatrixController.setWord(d.play.dotWord);
    }
  }

  function syncThemeToggleUI() {
    const toggleBtn = document.getElementById("theme-toggle");
    const labelEl = document.getElementById("theme-toggle-label");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
    if (labelEl) {
      if (currentLang === "fr") {
        labelEl.textContent = isDark ? "JOUR" : "NUIT";
      } else {
        labelEl.textContent = isDark ? "DAY" : "NIGHT";
      }
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const d = DATA[lang];

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderTextBindings(d);
    renderMetrics(d);
    renderCredentials(d);
    renderServices(d);
    renderProjects(d);
    renderPlayControls(d);
    syncThemeToggleUI();
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.94) {
          el.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.04 }
    );

    els.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  }

  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    syncThemeToggleUI();
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("hanin_portfolio_theme", next);
      } catch (e) {}
      syncThemeToggleUI();
      showToast(
        currentLang === "fr"
          ? next === "dark" ? "Mode nuit activé" : "Mode clair activé"
          : next === "dark" ? "Night mode enabled" : "Light editorial mode enabled"
      );
    });
  }

  function initNavigation() {
    const toggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");

    if (toggle && navLinks) {
      toggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });

      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section highlight
    const sections = Array.from(document.querySelectorAll("section[id], footer[id]"));
    window.addEventListener(
      "scroll",
      () => {
        const pos = window.scrollY + 140;
        let currentId = "home";
        for (const s of sections) {
          if (s.offsetTop <= pos) currentId = s.id;
        }
        document.querySelectorAll(".nav-links a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const email = "haninharbaoui34@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(currentLang === "fr" ? `Copié : ${email}` : `Copied: ${email}`);
        });
      } else {
        showToast(email);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-btn")));
    });

    applyLanguage("en");
    initThemeToggle();
    initScrollProgress();
    initScrollReveal();
    initNavigation();
    initCopyEmail();
  });
})();
