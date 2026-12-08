class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delaySec = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playCorrect(streak = 1) {
    const boost = Math.min(streak, 6) * 35;
    this.playTone(523.25 + boost, 0.11, 'triangle', 0.09, 0);
    this.playTone(659.25 + boost, 0.15, 'triangle', 0.08, 0.06);
  }

  public playPrep() {
    this.playTone(440, 0.08, 'sine', 0.07, 0);
    this.playTone(587.33, 0.09, 'sine', 0.08, 0.05);
    this.playTone(880, 0.12, 'triangle', 0.07, 0.1);
  }

  public playWrong() {
    this.playTone(210, 0.16, 'sawtooth', 0.055, 0);
    this.playTone(165, 0.22, 'sawtooth', 0.055, 0.09);
  }

  public playComplete() {
    this.playTone(523.25, 0.14, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.08, 0.09);
    this.playTone(783.99, 0.14, 'triangle', 0.08, 0.18);
    this.playTone(1046.5, 0.28, 'triangle', 0.09, 0.27);
  }
}

export const soundFx = new SoundEngine();
