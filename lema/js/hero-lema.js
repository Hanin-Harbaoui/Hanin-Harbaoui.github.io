/**
 * ============================================================================
 * LEMA® AVANT-GARDE HERO ENGINE — HANIN HARBAOUI EDITION
 * ============================================================================
 * 1. Minimalist 0% -> 100% Preloader with 6-column staggered vertical reveal.
 * 2. Bidirectional scroll-driven camera transition:
 *      0% scroll -> Zenithal top-down view on vivid crimson square (#E50914)
 *    100% scroll -> Front bust portrait on deep black (#080808)
 * 3. Organic liquid-edge Canvas Cursor Reveal Mask with inertia & retraction:
 *      Variant 1 -> Cyber-Samurai Black & Crimson Armor (hanin-alter-samurai.jpg)
 *      Variant 2 -> Futuristic Dark Coat & Luminous Crimson Visor (procedural Canvas)
 */

(function () {
  class LemaHeroEngine {
    constructor() {
      this.preloader = document.getElementById("lema-preloader");
      this.percentEl = document.getElementById("preloader-percent");
      this.heroTrack = document.getElementById("hero-scroll-track");
      this.zenithLayer = document.getElementById("hero-zenith-layer");
      this.portraitLayer = document.getElementById("hero-portrait-layer");
      this.portraitStage = document.getElementById("portrait-stage");
      this.canvas = document.getElementById("reveal-mask-canvas");
      this.hudCue = document.getElementById("hero-scroll-cue");
      this.hudControls = document.getElementById("alter-ego-controls");
      this.variantBtns = document.querySelectorAll("[data-alter-variant]");

      this.variant = "samurai"; // 'samurai' | 'visor'
      this.scrollProgress = 0;

      // Cursor mask state with smooth inertia
      this.pointer = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45, active: false };
      this.maskRadius = 0;
      this.targetRadius = 0;
      this.time = 0;

      this.baseImg = new Image();
      this.samuraiImg = new Image();
      this.imagesLoaded = { base: false, samurai: false };
      this.visorOffscreen = document.createElement("canvas");

      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this.initPreloader();
      this.initImages();
      this.bindEvents();
      this.updateScrollTransition();
      this.animate();
    }

    initPreloader() {
      if (!this.preloader || !this.percentEl) return;

      if (this.reducedMotion) {
        this.percentEl.textContent = "100%";
        this.preloader.classList.add("is-revealing");
        setTimeout(() => this.preloader.classList.add("is-done"), 300);
        return;
      }

      let current = 0;
      const start = performance.now();
      const duration = 1250; // ~1.25s crisp load count

      const step = (now) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        // Ease-out cubic progression
        const eased = 1 - Math.pow(1 - t, 3);
        current = Math.round(eased * 100);
        this.percentEl.textContent = `${current}%`;

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          this.percentEl.textContent = "100%";
          setTimeout(() => {
            this.preloader.classList.add("is-revealing");
            setTimeout(() => {
              this.preloader.classList.add("is-done");
            }, 950);
          }, 180);
        }
      };

      requestAnimationFrame(step);
    }

    initImages() {
      this.baseImg.src = "assets/hanin-portrait-dark.jpg";
      this.baseImg.onload = () => {
        this.imagesLoaded.base = true;
        this.buildVisorVariantCanvas();
      };

      this.samuraiImg.src = "assets/hanin-alter-samurai.jpg";
      this.samuraiImg.onload = () => {
        this.imagesLoaded.samurai = true;
      };
    }

    /**
     * Synthesizes Variant 2 ("Futuristic Dark Coat & Luminous Visor") aligned
     * pixel-for-pixel onto Hanin's dark studio bust portrait.
     */
    buildVisorVariantCanvas() {
      if (!this.imagesLoaded.base) return;
      const w = this.baseImg.naturalWidth || 900;
      const h = this.baseImg.naturalHeight || 1200;
      this.visorOffscreen.width = w;
      this.visorOffscreen.height = h;
      const vctx = this.visorOffscreen.getContext("2d");

      // High-contrast dark cyberpunk grade
      vctx.save();
      vctx.filter = "contrast(1.28) brightness(0.76) saturate(0.75)";
      vctx.drawImage(this.baseImg, 0, 0, w, h);
      vctx.restore();

      // Subtle crimson rim lighting overlay on shoulders/coat
      const rimGrad = vctx.createRadialGradient(w * 0.5, h * 0.85, w * 0.08, w * 0.5, h * 0.72, w * 0.65);
      rimGrad.addColorStop(0, "rgba(229, 9, 20, 0.28)");
      rimGrad.addColorStop(0.55, "rgba(229, 9, 20, 0.08)");
      rimGrad.addColorStop(1, "rgba(8, 8, 8, 0)");
      vctx.fillStyle = rimGrad;
      vctx.fillRect(0, 0, w, h);

      // Futuristic luminous crimson visor aligned over eye bridge (~34%-39% height)
      const eyeY = h * 0.365;
      const visorW = w * 0.42;
      const visorH = h * 0.072;
      const visorX = (w - visorW) / 2;

      vctx.save();
      // Visor outer frame
      vctx.beginPath();
      vctx.moveTo(visorX, eyeY - visorH * 0.48);
      vctx.lineTo(visorX + visorW, eyeY - visorH * 0.48);
      vctx.lineTo(visorX + visorW * 0.94, eyeY + visorH * 0.45);
      vctx.lineTo(visorX + visorW * 0.56, eyeY + visorH * 0.45);
      vctx.lineTo(visorX + visorW * 0.5, eyeY + visorH * 0.12);
      vctx.lineTo(visorX + visorW * 0.44, eyeY + visorH * 0.45);
      vctx.lineTo(visorX + visorW * 0.06, eyeY + visorH * 0.45);
      vctx.closePath();

      const lensGrad = vctx.createLinearGradient(visorX, eyeY - visorH * 0.5, visorX + visorW, eyeY + visorH * 0.5);
      lensGrad.addColorStop(0, "rgba(229, 9, 20, 0.86)");
      lensGrad.addColorStop(0.5, "rgba(255, 30, 30, 0.52)");
      lensGrad.addColorStop(1, "rgba(229, 9, 20, 0.88)");

      vctx.shadowColor = "#FF1E1E";
      vctx.shadowBlur = 32;
      vctx.fillStyle = lensGrad;
      vctx.fill();

      vctx.lineWidth = Math.max(2, w * 0.0045);
      vctx.strokeStyle = "#FF3B3B";
      vctx.stroke();

      // Horizontal laser scanline inside visor
      vctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      vctx.lineWidth = Math.max(1.5, w * 0.0022);
      vctx.beginPath();
      vctx.moveTo(visorX + visorW * 0.08, eyeY - visorH * 0.04);
      vctx.lineTo(visorX + visorW * 0.92, eyeY - visorH * 0.04);
      vctx.stroke();
      vctx.restore();

      // Subtle futuristic high-collar neon seam lines on blazer
      vctx.save();
      vctx.strokeStyle = "rgba(229, 9, 20, 0.75)";
      vctx.shadowColor = "#E50914";
      vctx.shadowBlur = 12;
      vctx.lineWidth = Math.max(1.5, w * 0.0028);
      vctx.beginPath();
      vctx.moveTo(w * 0.25, h * 0.62);
      vctx.lineTo(w * 0.36, h * 0.92);
      vctx.moveTo(w * 0.75, h * 0.62);
      vctx.lineTo(w * 0.64, h * 0.92);
      vctx.stroke();
      vctx.restore();
    }

    bindEvents() {
      window.addEventListener("scroll", () => this.updateScrollTransition(), { passive: true });
      window.addEventListener("resize", () => this.resizeCanvas());

      if (this.portraitStage) {
        this.portraitStage.addEventListener("mousemove", (e) => {
          if (this.scrollProgress < 0.35) return;
          const rect = this.portraitStage.getBoundingClientRect();
          this.pointer.targetX = (e.clientX - rect.left) / rect.width;
          this.pointer.targetY = (e.clientY - rect.top) / rect.height;
          this.pointer.active = true;
          this.targetRadius = Math.min(rect.width, rect.height) * 0.24;
        });

        this.portraitStage.addEventListener("mouseleave", () => {
          this.pointer.active = false;
          this.targetRadius = 0;
        });

        // Touch support for mobile/tablet reveal
        this.portraitStage.addEventListener(
          "touchmove",
          (e) => {
            if (this.scrollProgress < 0.35 || !e.touches[0]) return;
            const rect = this.portraitStage.getBoundingClientRect();
            this.pointer.targetX = (e.touches[0].clientX - rect.left) / rect.width;
            this.pointer.targetY = (e.touches[0].clientY - rect.top) / rect.height;
            this.pointer.active = true;
            this.targetRadius = Math.min(rect.width, rect.height) * 0.26;
          },
          { passive: true }
        );

        this.portraitStage.addEventListener("touchend", () => {
          this.pointer.active = false;
          this.targetRadius = 0;
        });
      }

      // Alter-ego variant switcher
      this.variantBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.variant = btn.getAttribute("data-alter-variant");
          this.variantBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
        });
      });

      // Clickable scroll cue jumps smoothly between Zenithal (0%) and Portrait (100%)
      if (this.hudCue && this.heroTrack) {
        this.hudCue.addEventListener("click", () => {
          const trackTop = this.heroTrack.offsetTop;
          const scrollable = this.heroTrack.offsetHeight - window.innerHeight;
          const targetY = this.scrollProgress < 0.5 ? trackTop + scrollable : trackTop;
          window.scrollTo({ top: targetY, behavior: "smooth" });
        });
      }

      this.resizeCanvas();
    }

    resizeCanvas() {
      if (!this.canvas || !this.portraitStage) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.portraitStage.getBoundingClientRect();
      const w = Math.max(280, rect.width);
      const h = Math.max(360, rect.height);
      this.canvasWidth = w;
      this.canvasHeight = h;
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.ctx = this.canvas.getContext("2d");
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    updateScrollTransition() {
      if (!this.heroTrack || !this.zenithLayer || !this.portraitLayer) return;

      const rect = this.heroTrack.getBoundingClientRect();
      const totalScrollable = Math.max(1, this.heroTrack.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      this.scrollProgress = raw;

      // Smooth cinematic S-curve easing
      const ease = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

      // Zenithal scene zooms inward & dissolves out cleanly
      const zenithScale = 1 + ease * 0.42;
      const zenithOpacity = Math.max(0, 1 - ease * 1.45);
      this.zenithLayer.style.opacity = zenithOpacity.toFixed(3);
      this.zenithLayer.style.transform = `scale(${zenithScale.toFixed(4)})`;
      this.zenithLayer.style.pointerEvents = zenithOpacity > 0.15 ? "auto" : "none";

      // Portrait scene glides up from slight scale-down into crisp focus
      const portraitOpacity = Math.max(0, Math.min(1, (ease - 0.18) / 0.68));
      const portraitScale = 0.9 + portraitOpacity * 0.1;
      const portraitShift = (1 - portraitOpacity) * 36;
      this.portraitLayer.style.opacity = portraitOpacity.toFixed(3);
      this.portraitLayer.style.transform = `translateY(${portraitShift.toFixed(1)}px) scale(${portraitScale.toFixed(4)})`;
      this.portraitLayer.style.pointerEvents = portraitOpacity > 0.45 ? "auto" : "none";

      if (this.hudControls) {
        this.hudControls.classList.toggle("is-visible", portraitOpacity > 0.55);
      }

      if (this.hudCue) {
        this.hudCue.setAttribute("data-phase", ease < 0.5 ? "zenith" : "portrait");
      }

      if (portraitOpacity < 0.35 && this.targetRadius > 0) {
        this.targetRadius = 0;
        this.pointer.active = false;
      }
    }

    drawCoverImage(ctx, img, w, h) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    /**
     * Generates an organic liquid-edge closed path around (cx, cy) using
     * superimposed polar harmonic waves.
     */
    traceLiquidMask(ctx, cx, cy, baseRadius, t) {
      const points = 64;
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const wobble =
          Math.sin(angle * 3 + t * 2.3) * 0.085 +
          Math.cos(angle * 5 - t * 1.7) * 0.055 +
          Math.sin(angle * 7 + t * 3.1) * 0.03;
        const r = baseRadius * (1 + wobble);
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    renderCanvas() {
      if (!this.ctx || !this.canvasWidth || !this.canvasHeight) return;
      const ctx = this.ctx;
      const w = this.canvasWidth;
      const h = this.canvasHeight;

      ctx.clearRect(0, 0, w, h);

      // 1. Base portrait layer (always drawn cleanly underneath)
      if (this.imagesLoaded.base) {
        this.drawCoverImage(ctx, this.baseImg, w, h);
      }

      // 2. Smooth inertia for cursor position and mask radius
      const lerpPos = 0.14;
      const lerpRad = this.pointer.active ? 0.16 : 0.12;
      this.pointer.x += (this.pointer.targetX - this.pointer.x) * lerpPos;
      this.pointer.y += (this.pointer.targetY - this.pointer.y) * lerpPos;
      this.maskRadius += (this.targetRadius - this.maskRadius) * lerpRad;

      if (this.maskRadius > 1.5) {
        const cx = this.pointer.x * w;
        const cy = this.pointer.y * h;

        // Draw alter-ego layer clipped inside the organic liquid mask
        ctx.save();
        this.traceLiquidMask(ctx, cx, cy, this.maskRadius, this.time);
        ctx.clip();

        if (this.variant === "samurai" && this.imagesLoaded.samurai) {
          this.drawCoverImage(ctx, this.samuraiImg, w, h);
        } else if (this.imagesLoaded.base) {
          this.drawCoverImage(ctx, this.visorOffscreen, w, h);
        }
        ctx.restore();

        // Crisp crimson glowing perimeter ring around the liquid mask
        ctx.save();
        this.traceLiquidMask(ctx, cx, cy, this.maskRadius, this.time);
        ctx.strokeStyle = "rgba(229, 9, 20, 0.85)";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#FF1E1E";
        ctx.shadowBlur = 18;
        ctx.stroke();
        ctx.restore();
      }
    }

    animate() {
      this.time += 0.025;
      this.renderCanvas();
      requestAnimationFrame(() => this.animate());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    new LemaHeroEngine();
  });
})();
