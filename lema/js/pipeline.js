/**
 * ============================================================================
 * INTERACTIVE AUTOMATION & TELEMETRY PIPELINE LAB
 * ============================================================================
 * Simulates a closed-loop PID motor/process variable feeding into an MQTT
 * payload and Firebase Realtime Database state snapshot, plus interactive
 * node selection across the 4-stage engineering pipeline.
 */

(function () {
  class TelemetryLab {
    constructor() {
      this.setpoint = 1450;
      this.actualValue = 1448;
      this.noiseLevel = 8;
      this.disturbance = 0;
      this.selectedStageIndex = 0;
      this.history = new Array(48).fill(1450);

      this.setpointSlider = document.getElementById("lab-setpoint");
      this.setpointValEl = document.getElementById("lab-setpoint-val");
      this.noiseSlider = document.getElementById("lab-noise");
      this.noiseValEl = document.getElementById("lab-noise-val");
      this.faultBtn = document.getElementById("lab-inject-fault");
      this.resetBtn = document.getElementById("lab-reset-loop");
      this.jsonEl = document.getElementById("lab-json-preview");
      this.sparkCanvas = document.getElementById("lab-sparkline");
      this.stageDetailTitle = document.getElementById("stage-detail-title");
      this.stageDetailTech = document.getElementById("stage-detail-tech");
      this.stageDetailDesc = document.getElementById("stage-detail-desc");

      if (!this.setpointSlider || !this.sparkCanvas) return;

      this.sparkCtx = this.sparkCanvas.getContext("2d");
      this.bindEvents();
      this.startSimulation();
    }

    bindEvents() {
      this.setpointSlider.addEventListener("input", (e) => {
        this.setpoint = Number(e.target.value);
        if (this.setpointValEl) this.setpointValEl.textContent = `${this.setpoint} RPM`;
      });

      this.noiseSlider.addEventListener("input", (e) => {
        this.noiseLevel = Number(e.target.value);
        if (this.noiseValEl) this.noiseValEl.textContent = `±${this.noiseLevel} RPM`;
      });

      if (this.faultBtn) {
        this.faultBtn.addEventListener("click", () => {
          // Sudden mechanical/electrical load drop
          this.disturbance = -280;
        });
      }

      if (this.resetBtn) {
        this.resetBtn.addEventListener("click", () => {
          this.disturbance = 0;
          this.actualValue = this.setpoint;
        });
      }
    }

    selectStage(index, lang) {
      this.selectedStageIndex = index;
      const stages = window.PORTFOLIO_DATA.ui[lang].sandbox.stages;
      const stage = stages[index] || stages[0];

      document.querySelectorAll(".pipeline-node").forEach((node, idx) => {
        node.classList.toggle("is-active", idx === index);
      });

      if (this.stageDetailTitle) this.stageDetailTitle.textContent = stage.title;
      if (this.stageDetailTech) this.stageDetailTech.textContent = stage.tech;
      if (this.stageDetailDesc) this.stageDetailDesc.textContent = stage.description;
    }

    stepPhysics() {
      // First-order + proportional-integral style tracking toward setpoint
      const error = this.setpoint - this.actualValue;
      this.disturbance *= 0.86; // disturbance decays as controller compensates
      const jitter = (Math.random() - 0.5) * 2 * this.noiseLevel;
      this.actualValue += error * 0.24 + this.disturbance * 0.3 + jitter * 0.25;

      this.history.push(this.actualValue);
      if (this.history.length > 48) this.history.shift();
    }

    renderJsonPreview() {
      if (!this.jsonEl) return;
      const err = (this.setpoint - this.actualValue).toFixed(1);
      const currentAmps = (4.2 + (this.actualValue / 2400) * 6.5 + Math.abs(this.disturbance) * 0.015).toFixed(2);
      const status = Math.abs(Number(err)) > 45 ? "COMPENSATING_LOAD" : "NOMINAL_LOCKED";
      const timestamp = new Date().toISOString().split("T")[1].slice(0, 8);

      const payload = {
        topic: "plant/line01/drive_telemetry",
        qos: 1,
        firebasePath: "/devices/drive_01/live",
        timestamp,
        pid: {
          setpoint_rpm: this.setpoint,
          measured_rpm: Number(this.actualValue.toFixed(1)),
          error_rpm: Number(err)
        },
        electrical: {
          phase_current_a: Number(currentAmps),
          power_factor: 0.94
        },
        status
      };

      this.jsonEl.textContent = JSON.stringify(payload, null, 2);
    }

    renderSparkline() {
      const canvas = this.sparkCanvas;
      const ctx = this.sparkCtx;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(220, rect.width);
      const height = Math.max(96, rect.height);

      if (canvas.width !== Math.floor(width * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, width, height);

      const minVal = 600;
      const maxVal = 2600;
      const toY = (val) => {
        const clamped = Math.max(minVal, Math.min(maxVal, val));
        return height - 10 - ((clamped - minVal) / (maxVal - minVal)) * (height - 20);
      };

      // Setpoint reference line
      const spY = toY(this.setpoint);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, spY);
      ctx.lineTo(width, spY);
      ctx.stroke();
      ctx.restore();

      // Measured RPM curve
      ctx.save();
      ctx.strokeStyle = "#E50914";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      this.history.forEach((val, idx) => {
        const x = (idx / (this.history.length - 1)) * width;
        const y = toY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    }

    startSimulation() {
      this.renderJsonPreview();
      this.renderSparkline();
      setInterval(() => {
        this.stepPhysics();
        this.renderJsonPreview();
        this.renderSparkline();
      }, 280);
    }
  }

  window.TelemetryLab = TelemetryLab;
})();
