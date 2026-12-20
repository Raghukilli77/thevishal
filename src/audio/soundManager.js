/**
 * Sound & Haptics Manager (Web Audio API)
 *
 * - OFF by default. Never autoplays.
 * - AudioContext initializes only after an explicit user gesture when sound is enabled.
 * - Generates crisp UI clicks, navigation blips, mode-transition sweeps,
 *   and an optional low-volume ambient synth drone with fade-in/out.
 * - Persists user preference in localStorage ('vishal_sound_enabled').
 * - Triggers subtle navigator.vibrate() on mobile only when enabled and supported.
 */

const STORAGE_KEY = 'vishal_sound_enabled';

class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientNodes = null;
    this.listeners = new Set();

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        // Keep preference, but AudioContext still waits for a user gesture
        this.enabled = true;
      }
    } catch {
      // Ignore storage errors
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  isEnabled() {
    return this.enabled;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // Ignore
    }

    if (this.enabled) {
      this.ensureContext();
      this.playClick();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    this.notify();
    return this.enabled;
  }

  toggle() {
    return this.setEnabled(!this.enabled);
  }

  vibrate(pattern = 15) {
    if (!this.enabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // Fail silently
    }
  }

  playClick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playNav() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.07);

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  playTransition(targetMode) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.vibrate(targetMode === 'anime' ? [20, 30, 40] : [18]);

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'lowpass';

    if (targetMode === 'anime') {
      // Cyber power-up sweep
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.65);

      sub.type = 'sine';
      sub.frequency.setValueAtTime(55, now);
      sub.frequency.exponentialRampToValueAtTime(160, now + 0.65);

      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(3200, now + 0.55);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    } else {
      // Clean power-down into white
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.45);

      sub.type = 'triangle';
      sub.frequency.setValueAtTime(220, now);
      sub.frequency.exponentialRampToValueAtTime(65, now + 0.45);

      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.45);

      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 0.95);
    sub.stop(now + 0.95);
  }

  startAmbient() {
    if (!this.enabled || this.ambientNodes) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65.41, now); // C2
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(98.0, now); // G2

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.022, now + 1.8);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);

    this.ambientNodes = { osc1, osc2, gain };
  }

  stopAmbient() {
    if (!this.ambientNodes || !this.ctx) {
      this.ambientNodes = null;
      return;
    }
    const { osc1, osc2, gain } = this.ambientNodes;
    const now = this.ctx.currentTime;
    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value || 0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch {
      // Ignore already stopped
    }
    this.ambientNodes = null;
  }
}

export const soundManager = new SoundManager();
