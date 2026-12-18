/**
 * Tiny procedural sound effects on the Web Audio API, so the slice needs no audio assets.
 * Replace with Phaser's sound manager and real files once we have original music and SFX.
 */
export class Sfx {
  private ctx: AudioContext | null = null;
  private rumbleGain: GainNode | null = null;
  muted = false;

  /** Browsers only allow audio after a user gesture: call this from an input handler. */
  unlock(): void {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.startRumble();
    }
    void this.ctx.resume();
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.muted) this.setRumble(0);
    return this.muted;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume = 0.15,
    slideTo?: number,
  ): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  jump(): void {
    this.tone(330, 0.18, 'square', 0.08, 660);
  }
  land(rotations: number): void {
    if (rotations > 0) {
      [523, 659, 784, 1047].slice(0, rotations + 1).forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.12, 'triangle', 0.12), i * 70);
      });
    } else {
      this.tone(180, 0.08, 'sine', 0.1);
    }
  }
  crash(): void {
    this.tone(160, 0.35, 'sawtooth', 0.12, 50);
  }
  airClear(): void {
    this.tone(880, 0.09, 'triangle', 0.08);
  }
  boost(): void {
    this.tone(220, 0.25, 'sawtooth', 0.05, 440);
  }
  warning(): void {
    [0, 300, 600].forEach((d) => setTimeout(() => this.tone(110, 0.25, 'square', 0.1), d));
  }
  chip(): void {
    this.tone(90, 0.2, 'square', 0.15, 40);
  }
  /** A short, friendly two-note chat ping for when Hunter messages Robert. Original sound. */
  notify(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [
      [988, 0],
      [1319, 0.085],
    ].forEach(([freq, delay]) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq!, now + delay!);
      gain.gain.setValueAtTime(0.0001, now + delay!);
      gain.gain.exponentialRampToValueAtTime(0.14, now + delay! + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay! + 0.16);
      osc.connect(gain).connect(this.ctx!.destination);
      osc.start(now + delay!);
      osc.stop(now + delay! + 0.18);
    });
  }
  caught(): void {
    this.tone(400, 0.8, 'sawtooth', 0.12, 60);
  }

  /** 0..1: how loud the chaser's rumble is, based on proximity. */
  setRumble(level: number): void {
    if (!this.ctx || !this.rumbleGain) return;
    const target = this.muted ? 0 : Math.max(0, Math.min(1, level)) * 0.25;
    this.rumbleGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
  }

  private startRumble(): void {
    if (!this.ctx) return;
    const length = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; // brown noise
      data[i] = last * 3.5;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 140;
    this.rumbleGain = this.ctx.createGain();
    this.rumbleGain.gain.value = 0;
    src.connect(filter).connect(this.rumbleGain).connect(this.ctx.destination);
    src.start();
  }
}
