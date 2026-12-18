export type SfxType =
  | 'tick'
  | 'plop'
  | 'poke'
  | 'bounce'
  | 'chime'
  // soft, ambient cues for the pixel features (kept quiet on purpose)
  | 'pixel' // tiny glassy sparkle: a pixel element settles / gets picked
  | 'step' // muted two-note tick: progress moves to another step
  | 'whoosh' // airy filtered-noise sweep: a wave covers the screen
  | 'night' // low, slow bell: the sky turns to night
  | 'lidOpen' // soft rising hinge swoosh + click
  | 'lidClose' // soft falling swoosh + muted thud
  | 'scan' // barely-there data blip while a card is being built
  | 'built' // gentle two-note confirm when a card finishes building
  | 'reveal'; // faint airy shimmer when a section headline appears

// Minimum gap between two plays of the same sound, ms. Keeps scroll-driven
// and hover-driven cues from stacking into noise.
const MIN_GAP: Partial<Record<SfxType, number>> = {
  tick: 60,
  plop: 90,
  pixel: 220,
  step: 160,
  whoosh: 1200,
  night: 4000,
  lidOpen: 300,
  lidClose: 300,
  scan: 180,
  built: 1200,
  reveal: 900,
};
// Never more than one cue in this window, whatever the type.
const GLOBAL_GAP = 45;

class SfxEngine {
  private ctx: AudioContext | null = null;
  private last: Partial<Record<SfxType, number>> = {};
  private lastAny = 0;
  private noise: AudioBuffer | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // --- continuous scanner hiss: one looping noise source, gain follows the belt ---
  private hum: { src: AudioBufferSourceNode; gain: GainNode; bp: BiquadFilterNode } | null = null;
  private humOn = 0;
  public scanHum(level: number) {
    const target = this.enabled ? Math.max(0, Math.min(1, level)) : 0;
    if (target === this.humOn) return;
    this.humOn = target;
    const ctx = target > 0 ? this.ensureContext() : this.ctx;
    if (!ctx) return;
    if (!this.hum && target > 0) {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoise(ctx);
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3400;
      bp.Q.value = 6;
      // slow wobble so it sounds like a scan head moving, not static
      const lfo = ctx.createOscillator();
      const lfoAmt = ctx.createGain();
      lfo.frequency.value = 3.2;
      lfoAmt.gain.value = 900;
      lfo.connect(lfoAmt);
      lfoAmt.connect(bp.frequency);
      lfo.start();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(bp);
      bp.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      this.hum = { src, gain, bp };
    }
    if (this.hum) {
      const now = ctx.currentTime;
      this.hum.gain.gain.cancelScheduledValues(now);
      this.hum.gain.gain.setTargetAtTime(target * 0.012, now, target > 0 ? 0.08 : 0.12);
    }
  }

  public setEnabled(next: boolean) {
    if (!next) this.scanHum(0);
    this.enabled = next;
    if (next) {
      this.play('chime');
    }
  }

  private getNoise(ctx: AudioContext): AudioBuffer {
    if (!this.noise) {
      const len = Math.floor(ctx.sampleRate * 0.6);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
    }
    return this.noise;
  }

  public play(type: SfxType) {
    if (!this.enabled) return;
    const t = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (t - this.lastAny < GLOBAL_GAP) return;
    const gap = MIN_GAP[type] ?? 0;
    if (t - (this.last[type] ?? -1e9) < gap) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.last[type] = t;
    this.lastAny = t;

    const now = ctx.currentTime;

    if (type === 'lidOpen' || type === 'lidClose') {
      const opening = type === 'lidOpen';
      // airy hinge sweep
      const src = ctx.createBufferSource();
      src.buffer = this.getNoise(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(opening ? 500 : 1300, now);
      bp.frequency.exponentialRampToValueAtTime(opening ? 1400 : 420, now + 0.35);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.02, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.42);
      // settle: tiny click when opened, soft low thud when shut
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      const at = now + (opening ? 0.42 : 0.36);
      o.type = opening ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(opening ? 1100 : 170, at);
      o.frequency.exponentialRampToValueAtTime(opening ? 700 : 90, at + 0.06);
      og.gain.setValueAtTime(0.0001, now);
      og.gain.setValueAtTime(0.0001, at);
      og.gain.exponentialRampToValueAtTime(opening ? 0.025 : 0.06, at + 0.005);
      og.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
      o.connect(og);
      og.connect(ctx.destination);
      o.start(now);
      o.stop(at + 0.1);
      return;
    }

    if (type === 'whoosh') {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoise(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(380, now);
      bp.frequency.exponentialRampToValueAtTime(1600, now + 0.42);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.035, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.58);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'tick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.055);
    } else if (type === 'plop') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.095);
    } else if (type === 'poke') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.07);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.14);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'bounce') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.06);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.075);
    } else if (type === 'pixel') {
      // high, very short, slightly detuned each time so repeats don't sound robotic
      osc.type = 'sine';
      const f = 1500 + Math.random() * 380;
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.35, now + 0.05);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.022, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'step') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(780, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'night') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.exponentialRampToValueAtTime(294, now + 0.9);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      osc.start(now);
      osc.stop(now + 1.25);
    } else if (type === 'scan') {
      osc.type = 'square';
      const f = 2200 + Math.random() * 600;
      osc.frequency.setValueAtTime(f, now);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2600;
      osc.disconnect();
      osc.connect(lp);
      lp.connect(gain);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.008, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'built') {
      // Two soft mallet plucks (a fourth apart): fundamental + quiet 4th harmonic,
      // fast attack, natural exponential decay. Reads as "done", not as a game jingle.
      osc.disconnect();
      gain.disconnect();
      const pluck = (at: number, f: number, vol: number) => {
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const g = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3200, at);
        lp.frequency.exponentialRampToValueAtTime(900, at + 0.25);
        o1.type = 'sine';
        o2.type = 'sine';
        o1.frequency.value = f;
        o2.frequency.value = f * 4;
        const g2 = ctx.createGain();
        g2.gain.value = 0.18;
        o1.connect(g);
        o2.connect(g2);
        g2.connect(g);
        g.connect(lp);
        lp.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(vol, at + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.42);
        o1.start(at);
        o2.start(at);
        o1.stop(at + 0.45);
        o2.stop(at + 0.45);
      };
      pluck(now, 587.33, 0.05); // D5
      pluck(now + 0.11, 783.99, 0.045); // G5
      return;
    } else if (type === 'reveal') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(990, now + 0.25);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.014, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.42);
    } else if (type === 'chime') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.07);
      osc.frequency.setValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  }
}

export const sfx = new SfxEngine();
