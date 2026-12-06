/**
 * ============================================================================
 * HERO OSCILLOSCOPE & SIGNAL SIMULATOR
 * ============================================================================
 * Renders a real-time multi-channel engineering oscilloscope canvas with
 * three switchable signal modes: PID Step Response, 3-Phase AC Grid, and
 * MQTT Digital Telemetry Pulse Bus.
 */

(function () {
  class OscilloscopeController {
    constructor(canvasId, readoutId) {
      this.canvas = document.getElementById(canvasId);
      this.readoutEl = document.getElementById(readoutId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext("2d");
      this.mode = "pid"; // 'pid' | 'ac3' | 'mqtt'
      this.phase = 0;
      this.pointerY = 0.5;
      this.pointerActive = false;
      this.rafId = null;
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this.bindEvents();
      this.resize();
      this.start();
    }

    bindEvents() {
      window.addEventListener("resize", () => this.resize());

      this.canvas.addEventListener("mousemove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        this.pointerY = Math.max(0.1, Math.min(0.9, (e.clientY - rect.top) / rect.height));
        this.pointerActive = true;
      });

      this.canvas.addEventListener("mouseleave", () => {
        this.pointerActive = false;
      });
    }

    setMode(nextMode) {
      if (["pid", "ac3", "mqtt"].includes(nextMode)) {
        this.mode = nextMode;
        if (this.reducedMotion) {
          this.drawFrame();
        }
      }
    }

    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.width = Math.max(300, rect.width);
      this.height = Math.max(240, rect.height);
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.reducedMotion) {
        this.drawFrame();
      }
    }

    start() {
      if (this.reducedMotion) {
        this.drawFrame();
        return;
      }
      const tick = () => {
        this.phase += 0.035;
        this.drawFrame();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    drawGrid() {
      const { ctx, width, height } = this;
      ctx.clearRect(0, 0, width, height);

      // Subtle oscilloscope graticule
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1;
      const cols = 10;
      const rows = 6;
      for (let i = 1; i < cols; i++) {
        const x = (width / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        const y = (height / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Center axis
      ctx.strokeStyle = "rgba(0, 229, 255, 0.16)";
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
    }

    drawPidMode() {
      const { ctx, width, height, phase } = this;
      const baseline = height * 0.78;
      const targetOffset = this.pointerActive ? (0.5 - this.pointerY) * height * 0.28 : 0;
      const setpointY = height * 0.28 + targetOffset;
      const stepX = width * 0.14;

      // Dashed Setpoint line
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(255, 159, 28, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, baseline);
      ctx.lineTo(stepX, baseline);
      ctx.lineTo(stepX, setpointY);
      ctx.lineTo(width, setpointY);
      ctx.stroke();
      ctx.restore();

      // PID Closed-loop response curve (underdamped settling + live micro-ripple)
      ctx.save();
      ctx.strokeStyle = "#00e5ff";
      ctx.lineWidth = 2.6;
      ctx.shadowColor = "rgba(0, 229, 255, 0.55)";
      ctx.shadowBlur = 12;
      ctx.beginPath();

      const amplitude = baseline - setpointY;
      for (let x = 0; x <= width; x += 2) {
        let y = baseline;
        if (x > stepX) {
          const t = ((x - stepX) / (width - stepX)) * 6.5;
          const damping = Math.exp(-0.95 * t);
          const osc = Math.cos(3.6 * t) + 0.26 * Math.sin(3.6 * t);
          const response = 1 - damping * osc;
          const microNoise = Math.sin(x * 0.08 - phase * 2.1) * 1.6 * Math.exp(-0.2 * t);
          y = baseline - amplitude * response + microNoise;
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Moving sample tracer dot
      const tracerX = stepX + ((phase * 38) % (width - stepX));
      const tNorm = ((tracerX - stepX) / (width - stepX)) * 6.5;
      const tracerResp = 1 - Math.exp(-0.95 * tNorm) * (Math.cos(3.6 * tNorm) + 0.26 * Math.sin(3.6 * tNorm));
      const tracerY = baseline - amplitude * tracerResp;

      ctx.fillStyle = "#00e5ff";
      ctx.beginPath();
      ctx.arc(tracerX, tracerY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      if (this.readoutEl) {
        this.readoutEl.textContent = "CH1: PID y(t) | Kp=2.40 Ki=1.15 Kd=0.38 | Overshoot: 3.4%";
      }
    }

    drawAc3Mode() {
      const { ctx, width, height, phase } = this;
      const midY = height / 2;
      const mod = this.pointerActive ? 0.75 + (1 - this.pointerY) * 0.45 : 1;
      const amp = height * 0.3 * mod;

      const phases = [
        { shift: 0, color: "#00e5ff", label: "L1" },
        { shift: (Math.PI * 2) / 3, color: "#ff9f1c", label: "L2" },
        { shift: (Math.PI * 4) / 3, color: "#10b981", label: "L3" }
      ];

      phases.forEach((p) => {
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          const angle = (x / width) * Math.PI * 4 - phase * 1.2 + p.shift;
          const y = midY + Math.sin(angle) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      if (this.readoutEl) {
        const vRms = (230 * mod).toFixed(1);
        this.readoutEl.textContent = `3φ AC BUS | f=50.00 Hz | Vrms=${vRms}V | Δφ=120° | THD<1.8%`;
      }
    }

    drawMqttMode() {
      const { ctx, width, height, phase } = this;
      const highY = height * 0.28;
      const lowY = height * 0.72;
      const bitWidth = 26;
      const scroll = (phase * 36) % (bitWidth * 16);

      // Digital square telemetry bus
      ctx.save();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2.4;
      ctx.shadowColor = "rgba(16, 185, 129, 0.5)";
      ctx.shadowBlur = 10;
      ctx.beginPath();

      const pattern = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0];
      let prevY = lowY;
      for (let x = -bitWidth; x <= width + bitWidth; x += bitWidth) {
        const idx = Math.abs(Math.floor((x + scroll) / bitWidth)) % pattern.length;
        const y = pattern[idx] ? highY : lowY;
        const drawX = x - (scroll % bitWidth);
        if (x === -bitWidth) {
          ctx.moveTo(drawX, y);
        } else {
          ctx.lineTo(drawX, prevY);
          ctx.lineTo(drawX, y);
        }
        prevY = y;
      }
      ctx.stroke();
      ctx.restore();

      // Firebase sync heartbeat markers
      for (let i = 0; i < 4; i++) {
        const pulseX = ((i * (width / 4) + phase * 48) % width);
        ctx.fillStyle = "rgba(0, 229, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(pulseX, height * 0.16, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (this.readoutEl) {
        this.readoutEl.textContent = "MQTT QoS 1: plant/motor1/rpm → Firebase RTDB | 24ms RTT";
      }
    }

    drawFrame() {
      this.drawGrid();
      if (this.mode === "pid") this.drawPidMode();
      else if (this.mode === "ac3") this.drawAc3Mode();
      else this.drawMqttMode();
    }
  }

  window.OscilloscopeController = OscilloscopeController;
})();
