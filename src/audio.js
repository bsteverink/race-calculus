export class GameAudio {
  constructor() {
    this.ctx = null;
    this.engine = null;
    this.engineGain = null;
    this.master = null;
  }

  ensure() {
    if (this.ctx) return;
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.18;
    this.master.connect(ctx.destination);

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = 70;
    filter.type = "lowpass";
    filter.frequency.value = 420;
    gain.gain.value = 0;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start();
    this.engine = osc;
    this.engineGain = gain;
    this.filter = filter;
  }

  resume() {
    this.ensure();
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  setEngine(speed, maxSpeed, running, gear = 1) {
    if (!this.engine) return;
    const t = this.ctx.currentTime;
    const ratio = Math.max(0, speed / maxSpeed);
    const gearTone = 48 + gear * 10;
    this.engine.frequency.setTargetAtTime(gearTone + ratio * 150, t, 0.08);
    this.filter.frequency.setTargetAtTime(280 + ratio * 900, t, 0.1);
    this.engineGain.gain.setTargetAtTime(running ? 0.08 + ratio * 0.12 : 0, t, 0.08);
  }

  beep(freq, duration, type = "square", volume = 0.12) {
    this.ensure();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = volume;
    osc.connect(gain);
    gain.connect(this.master);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.stop(this.ctx.currentTime + duration);
  }

  crash() {
    this.beep(90, 0.55, "sawtooth", 0.22);
    this.beep(50, 0.8, "square", 0.16);
    setTimeout(() => this.beep(70, 0.4, "sawtooth", 0.14), 280);
    setTimeout(() => this.beep(40, 0.5, "square", 0.12), 620);
  }

  explode() {
    this.beep(40, 0.7, "sawtooth", 0.28);
    this.beep(70, 0.45, "square", 0.18);
  }

  correct() {
    this.beep(523, 0.12, "triangle", 0.12);
    setTimeout(() => this.beep(784, 0.16, "triangle", 0.12), 90);
  }

  wrong() {
    this.beep(180, 0.22, "square", 0.12);
  }

  siren() {
    this.beep(740, 0.12, "square", 0.06);
    setTimeout(() => this.beep(520, 0.12, "square", 0.06), 130);
  }
}
