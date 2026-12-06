/**
 * ============================================================================
 * INTERACTIVE PARTICLE ENGINES — HANIN HARBAOUI EDITORIAL PORTFOLIO
 * 1. Hero Portrait Particle Canvas (samples window.PORTRAIT_DATA_URI safely on file://)
 * 2. "BREAK IT IF YOU CAN" Interactive Dot-Matrix Playground
 * ============================================================================
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. HERO PORTRAIT PARTICLE SYSTEM
     -------------------------------------------------------------------------- */
  function initHeroPortrait() {
    const canvas = document.getElementById("hero-particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let scrollFactor = 0;
    let loadedImg = null;
    let rafId = null;

    function buildParticlesFromImage(img) {
      particles = [];
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const off = document.createElement("canvas");
      const octx = off.getContext("2d");

      // High-density portrait canvas in upper/center hero
      const targetH = Math.min(height * 0.66, 560);
      const targetW = targetH * (img.width / img.height);
      const step = isDark ? (width < 640 ? 3.2 : 2.5) : (width < 640 ? 2.6 : 2.15);

      const sampleW = Math.max(120, Math.floor(targetW / step));
      const sampleH = Math.max(145, Math.floor(targetH / step));
      off.width = sampleW;
      off.height = sampleH;

      octx.drawImage(img, 0, 0, sampleW, sampleH);
      const imgData = octx.getImageData(0, 0, sampleW, sampleH).data;

      function getLum(px, py) {
        const cx = Math.min(sampleW - 1, Math.max(0, px));
        const cy = Math.min(sampleH - 1, Math.max(0, py));
        const i = (cy * sampleW + cx) * 4;
        return 0.299 * imgData[i] + 0.587 * imgData[i + 1] + 0.114 * imgData[i + 2];
      }

      const originX = (width - sampleW * step) * 0.5;
      const originY = Math.max(80, height * 0.085);

      for (let y = 0; y < sampleH; y++) {
        for (let x = 0; x < sampleW; x++) {
          const idx = (y * sampleW + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Exclude pure white studio backdrop
          if (lum > 236) continue;

          // Detect outer silhouette edge (adjacent to white backdrop) for clean framing
          const nearBackdrop =
            getLum(x + 2, y) > 236 ||
            getLum(x - 2, y) > 236 ||
            getLum(x, y - 2) > 236;

          const norm = Math.max(0, Math.min(1, lum / 235));
          let alpha = 0;
          let radius = 0.85;
          let isRimAccent = false;
          let customTone = null; // Optional RGB override for Daylight tonal depth

          if (isDark) {
            // NIGHT MODE: Bright skin glows in Champagne Gold, dark hair/pupils stay deep
            if (nearBackdrop) {
              alpha = 0.55;
              radius = 0.95;
              isRimAccent = Math.random() < 0.22;
            } else if (lum < 58) {
              if ((x + y) % 3 !== 0 || Math.random() > 0.35) continue;
              alpha = 0.14 + norm * 0.25;
              radius = 0.65;
            } else if (lum < 105) {
              if (Math.random() > 0.65) continue;
              alpha = 0.2 + (lum - 58) / 140;
              radius = 0.8;
            } else {
              const t = (lum - 105) / 130;
              alpha = 0.28 + Math.pow(t, 0.9) * 0.68;
              radius = 0.72 + Math.pow(t, 1.15) * 0.82;
            }
          } else {
            // DAYLIGHT MODE: True ink-stipple halftone (dark hair/eyes/blazer = dense Mocha ink, skin highlights = light & airy)
            const isGoldJewelry = r - b > 26 && g - b > 18 && lum > 95 && y > sampleH * 0.52;

            if (isGoldJewelry) {
              alpha = 0.82;
              radius = 0.92;
              isRimAccent = true;
            } else if (nearBackdrop) {
              if (Math.random() > 0.68) continue;
              alpha = 0.36;
              radius = 0.78;
              isRimAccent = Math.random() < 0.25;
            } else if (lum < 48) {
              // Eyes, pupils, lashes, deepest hair folds, dark inner top
              if (Math.random() > 0.86) continue;
              alpha = 0.74 + (1 - lum / 48) * 0.18;
              radius = 0.84 + (1 - lum / 48) * 0.24;
              customTone = "46, 32, 20"; // Deep Espresso Mocha
            } else if (lum < 105) {
              // Hair waves, eyebrows, tailored blazer
              if (Math.random() > 0.74) continue;
              const darkWeight = 1 - (lum - 48) / 57;
              alpha = 0.44 + darkWeight * 0.28;
              radius = 0.74 + darkWeight * 0.22;
              customTone = "78, 58, 39"; // Rich Mocha Brown
            } else if (lum < 175) {
              // Facial contours, lips, jawline, neck shading
              if (Math.random() > 0.6) continue;
              const midWeight = 1 - (lum - 105) / 70;
              alpha = 0.22 + midWeight * 0.26;
              radius = 0.6 + midWeight * 0.22;
              customTone = "108, 82, 58"; // Warm Medium Mocha
            } else {
              // Sunlit forehead, cheeks, nose bridge highlights — let cream background shine!
              if (Math.random() > 0.3) continue;
              const hiWeight = 1 - (lum - 175) / 61;
              alpha = 0.05 + hiWeight * 0.14;
              radius = 0.46 + hiWeight * 0.16;
              customTone = "138, 108, 78"; // Soft Champagne-Mocha mist
            }
          }

          // Organic sub-pixel jitter removes mechanical grid/checkerboard artifacts
          const jx = (Math.random() - 0.5) * step * 0.58;
          const jy = (Math.random() - 0.5) * step * 0.58;
          const tx = originX + x * step + jx;
          const ty = originY + y * step + jy;

          const dx = tx - width * 0.5;
          const dy = ty - height * 0.36;
          const dist = Math.hypot(dx, dy) || 1;
          const burst = 140 + Math.random() * 260;

          particles.push({
            tx,
            ty,
            x: tx,
            y: ty,
            vx: 0,
            vy: 0,
            sx: (dx / dist) * burst + (Math.random() - 0.5) * 90,
            sy: (dy / dist) * burst + (Math.random() - 0.5) * 90,
            size: radius,
            alpha: Math.min(0.95, alpha),
            accent: isRimAccent,
            tone: customTone,
            hit: 0,
            phase: Math.random() * Math.PI * 2
          });
        }
      }

      // Subtle ambient particles around the hero stage
      const starCount = width < 640 ? 40 : 78;
      for (let i = 0; i < starCount; i++) {
        const tx = Math.random() * width;
        const ty = Math.random() * height;
        particles.push({
          tx,
          ty,
          x: tx,
          y: ty,
          vx: 0,
          vy: 0,
          sx: (Math.random() - 0.5) * 120,
          sy: (Math.random() - 0.5) * 120,
          size: 0.7 + Math.random() * 0.7,
          alpha: isDark ? 0.12 + Math.random() * 0.16 : 0.09 + Math.random() * 0.12,
          accent: Math.random() < 0.2,
          tone: null,
          hit: 0,
          phase: Math.random() * Math.PI * 2,
          ambient: true
        });
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (loadedImg) buildParticlesFromImage(loadedImg);
    }

    function render(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0012;
      const repelRadius = width < 640 ? 75 : 115;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const driftX = p.ambient ? Math.sin(t + p.phase) * 8 : Math.sin(t * 1.3 + p.phase) * 0.35;
        const driftY = p.ambient ? Math.cos(t + p.phase) * 8 : Math.cos(t * 1.1 + p.phase) * 0.35;

        const goalX = p.tx + p.sx * scrollFactor + driftX;
        const goalY = p.ty + p.sy * scrollFactor + driftY;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 6.5;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            p.hit = Math.min(1, p.hit + 0.35);
          }
        }

        p.hit *= 0.94;
        p.vx += (goalX - p.x) * 0.095;
        p.vy += (goalY - p.y) * 0.095;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const fade = Math.max(0.08, 1 - scrollFactor * 0.72);
        const alpha = p.alpha * fade;

        if (p.accent || p.hit > 0.15) {
          // Burnt Amber #C8792C
          ctx.fillStyle = `rgba(200, 121, 44, ${Math.min(1, alpha + 0.22)})`;
        } else if (isDark) {
          // Champagne Gold #F4D9A0
          ctx.fillStyle = `rgba(244, 217, 160, ${alpha})`;
        } else {
          // Calibrated Mocha Ink tones
          ctx.fillStyle = `rgba(${p.tone || "91, 70, 50"}, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    }

    window.addEventListener("mousemove", (e) => updatePointer(e.clientX, e.clientY), { passive: true });
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    window.addEventListener("mouseleave", () => {
      pointer.active = false;
    });
    window.addEventListener(
      "scroll",
      () => {
        const heroH = canvas.parentElement.offsetHeight || window.innerHeight;
        scrollFactor = Math.min(1, Math.max(0, window.scrollY / (heroH * 0.72)));
      },
      { passive: true }
    );
    window.addEventListener("resize", resize);

    // Rebuild portrait particle polarity when toggling Day / Night mode
    if ("MutationObserver" in window) {
      const themeObs = new MutationObserver(() => {
        if (loadedImg) buildParticlesFromImage(loadedImg);
      });
      themeObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }

    resize();

    const img = new Image();
    img.onload = function () {
      loadedImg = img;
      buildParticlesFromImage(img);
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    if (window.PORTRAIT_DATA_URI) {
      img.src = window.PORTRAIT_DATA_URI;
    } else {
      img.src = "assets/hanin-harbaoui.jpg";
    }
  }

  /* --------------------------------------------------------------------------
     2. "BREAK IT IF YOU CAN" INTERACTIVE DOT-MATRIX PLAYGROUND
     -------------------------------------------------------------------------- */
  function initDotMatrix() {
    const canvas = document.getElementById("dot-matrix-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots = [];
    let currentWord = "BUILT TO SHIP";
    let mode = "repel"; // "repel" | "vortex"
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;

    function buildWordDots(word) {
      currentWord = word || "BUILT TO SHIP";
      dots = [];
      if (!width || !height) return;

      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      off.width = Math.floor(width);
      off.height = Math.floor(height);

      // Fit text cleanly across stage width
      let fontSize = Math.min(width * 0.135, height * 0.46, 132);
      octx.font = `800 ${fontSize}px "Syne", "Space Grotesk", "Arial Black", sans-serif`;
      let metrics = octx.measureText(currentWord);
      while (metrics.width > width * 0.88 && fontSize > 28) {
        fontSize -= 4;
        octx.font = `800 ${fontSize}px "Syne", "Space Grotesk", "Arial Black", sans-serif`;
        metrics = octx.measureText(currentWord);
      }

      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(currentWord, width / 2, height / 2);

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const gap = width < 640 ? 5 : 6;

      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          const alpha = data[(y * off.width + x) * 4 + 3];
          if (alpha > 128) {
            dots.push({
              tx: x,
              ty: y,
              x,
              y,
              vx: 0,
              vy: 0,
              r: width < 640 ? 1.85 : 2.15
            });
          }
        }
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildWordDots(currentWord);
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      const radius = width < 640 ? 80 : 120;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / radius) * 9.5;
            if (mode === "vortex") {
              // Tangential swirl + slight outward push
              d.vx += (-dy / dist) * strength * 0.85 + (dx / dist) * strength * 0.35;
              d.vy += (dx / dist) * strength * 0.85 + (dy / dist) * strength * 0.35;
            } else {
              d.vx += (dx / dist) * strength;
              d.vy += (dy / dist) * strength;
            }
          }
        }

        d.vx += (d.tx - d.x) * 0.095;
        d.vy += (d.ty - d.y) * 0.095;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.tx, d.y - d.ty);
        if (disp > 3.5) {
          const mix = Math.min(1, disp / 38);
          // Smooth interpolation between Champagne Gold (244, 217, 160) & Burnt Amber (200, 121, 44)
          const r = Math.round(244 - mix * 44);
          const g = Math.round(217 - mix * 96);
          const b = Math.round(160 - mix * 116);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.96)`;
        } else if (isDark) {
          ctx.fillStyle = "rgba(244, 217, 160, 0.92)";
        } else {
          ctx.fillStyle = "rgba(91, 70, 50, 0.92)";
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });

    canvas.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    canvas.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches[0]) {
          const rect = canvas.getBoundingClientRect();
          pointer.x = e.touches[0].clientX - rect.left;
          pointer.y = e.touches[0].clientY - rect.top;
          pointer.active = true;
        }
      },
      { passive: true }
    );

    canvas.addEventListener("touchend", () => {
      pointer.active = false;
    });

    window.addEventListener("resize", resize);
    resize();
    rafId = requestAnimationFrame(render);

    // Expose controller for language switch & mode buttons
    window.DotMatrixController = {
      setWord: (w) => buildWordDots(w),
      setMode: (m) => {
        if (m === "reset") {
          for (let i = 0; i < dots.length; i++) {
            dots[i].vx = (Math.random() - 0.5) * 28;
            dots[i].vy = (Math.random() - 0.5) * 28;
          }
          return;
        }
        mode = m;
      }
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroPortrait();
    initDotMatrix();
  });
})();
