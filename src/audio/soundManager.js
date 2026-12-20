/**
 * Sound & Haptics Manager
 *
 * - OFF by default. Never autoplays.
 * - Plays the custom background music (/audio/theme.mp3) on loop with smooth fade-in/out
 *   once the user enables sound (and resumes on first user gesture if previously enabled).
 * - Uses Web Audio API for crisp UI clicks, navigation blips, and mode-transition sweeps.
 * - Persists user preference in localStorage ('vishal_sound_enabled').
 */

const STORAGE_KEY = 'vishal_sound_enabled';
const MUSIC_URL = '/audio/theme.mp3';
const TARGET_MUSIC_VOLUME = 0.28;

class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.bgm = null;
    this.fadeTimer = null;
    this.listeners = new Set();

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        this.enabled = true;
        this.attachFirstGestureUnlock();
      }
    } catch {
      // Ignore storage errors
    }
  }

  attachFirstGestureUnlock() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      if (this.enabled) {
        this.ensureContext();
        this.startAmbient();
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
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

    gain.gain.setValueAtTime(0.055, now);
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

    gain.gain.setValueAtTime(0.04, now);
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
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.65);

      sub.type = 'sine';
      sub.frequency.setValueAtTime(55, now);
      sub.frequency.exponentialRampToValueAtTime(160, now + 0.65);

      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(3200, now + 0.55);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.45);

      sub.type = 'triangle';
      sub.frequency.setValueAtTime(220, now);
      sub.frequency.exponentialRampToValueAtTime(65, now + 0.45);

      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.45);

      gain.gain.setValueAtTime(0.06, now);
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
    if (!this.enabled || typeof window === 'undefined') return;

    if (!this.bgm) {
      const audio = new Audio(MUSIC_URL);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0;
      this.bgm = audio;
    }

    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    this.bgm
      .play()
      .then(() => {
        this.fadeTimer = setInterval(() => {
          if (!this.bgm || !this.enabled) {
            clearInterval(this.fadeTimer);
            this.fadeTimer = null;
            return;
          }
          const nextVol = Math.min(TARGET_MUSIC_VOLUME, this.bgm.volume + 0.025);
          this.bgm.volume = nextVol;
          if (nextVol >= TARGET_MUSIC_VOLUME) {
            clearInterval(this.fadeTimer);
            this.fadeTimer = null;
          }
        }, 60);
      })
      .catch(() => {
        // Browser blocked autoplay until user gesture
      });
  }

  stopAmbient() {
    if (!this.bgm) return;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    const audio = this.bgm;
    this.fadeTimer = setInterval(() => {
      const nextVol = Math.max(0, audio.volume - 0.04);
      audio.volume = nextVol;
      if (nextVol <= 0.005) {
        audio.pause();
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 40);
  }
}

export const soundManager = new SoundManager();
