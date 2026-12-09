import type { DynamicLevel, TimbreType } from '../types/music';
import { getDynamicGain, midiToFrequency } from '../utils/musicLogic';

class WebAudioSoundEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private activeTimeouts: number[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public stopSequences(): void {
    for (const id of this.activeTimeouts) {
      window.clearTimeout(id);
    }
    this.activeTimeouts = [];
  }

  public schedule(fn: () => void, delayMs: number): void {
    const id = window.setTimeout(fn, delayMs);
    this.activeTimeouts.push(id);
  }

  public playTone(
    frequency: number,
    options?: {
      timbre?: TimbreType;
      dynamic?: DynamicLevel;
      durationSec?: number;
      delaySec?: number;
    }
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const timbre = options?.timbre ?? 'piano';
    const dynamic = options?.dynamic ?? 'mf';
    const duration = options?.durationSec ?? 0.65;
    const startTime = ctx.currentTime + (options?.delaySec ?? 0);
    const peakGain = getDynamicGain(dynamic) * 0.42;

    if (timbre === 'percussion') {
      this.triggerPercussionHit(ctx, this.masterGain, startTime, peakGain, frequency);
      return;
    }

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    noteGain.connect(filter);
    filter.connect(this.masterGain);

    if (timbre === 'piano') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(frequency, startTime);
      osc2.frequency.setValueAtTime(frequency * 2, startTime);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.22, startTime);
      osc1.connect(noteGain);
      osc2.connect(osc2Gain);
      osc2Gain.connect(noteGain);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(6000, frequency * 6), startTime);
      filter.frequency.exponentialRampToValueAtTime(Math.max(400, frequency * 2), startTime + duration);

      noteGain.gain.setValueAtTime(0.001, startTime);
      noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.03);
      osc2.stop(startTime + duration + 0.03);
    } else if (timbre === 'guitar') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(frequency, startTime);
      osc2.frequency.setValueAtTime(frequency, startTime);

      const osc1Gain = ctx.createGain();
      osc1Gain.gain.setValueAtTime(0.35, startTime);
      osc1.connect(osc1Gain);
      osc1Gain.connect(noteGain);
      osc2.connect(noteGain);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3400, startTime);
      filter.frequency.exponentialRampToValueAtTime(480, startTime + duration);

      noteGain.gain.setValueAtTime(0.001, startTime);
      noteGain.gain.linearRampToValueAtTime(peakGain * 0.95, startTime + 0.008);
      noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.15);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration * 1.18);
      osc2.stop(startTime + duration * 1.18);
    } else {
      // pianika / flute reed sound
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'square';
      osc1.frequency.setValueAtTime(frequency, startTime);
      osc2.frequency.setValueAtTime(frequency, startTime);

      const reedGain = ctx.createGain();
      reedGain.gain.setValueAtTime(0.16, startTime);
      osc1.connect(noteGain);
      osc2.connect(reedGain);
      reedGain.connect(noteGain);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, startTime);

      noteGain.gain.setValueAtTime(0.001, startTime);
      noteGain.gain.linearRampToValueAtTime(peakGain * 0.85, startTime + 0.055);
      noteGain.gain.setValueAtTime(peakGain * 0.72, startTime + Math.max(0.08, duration - 0.1));
      noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.03);
      osc2.stop(startTime + duration + 0.03);
    }
  }

  private triggerPercussionHit(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    peakGain: number,
    pitchHint: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const basePitch = Math.max(90, Math.min(480, pitchHint * 0.65));
    osc.frequency.setValueAtTime(basePitch * 1.8, startTime);
    osc.frequency.exponentialRampToValueAtTime(basePitch * 0.55, startTime + 0.14);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain * 1.15, startTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + 0.24);
  }

  public playChord(
    frequencies: number[],
    options?: {
      timbre?: TimbreType;
      dynamic?: DynamicLevel;
      durationSec?: number;
      arpeggiate?: boolean;
    }
  ): void {
    const timbre = options?.timbre ?? 'piano';
    const dynamic = options?.dynamic ?? 'mf';
    const durationSec = options?.durationSec ?? 1.1;
    const arpeggiate = options?.arpeggiate ?? false;

    frequencies.forEach((freq, idx) => {
      this.playTone(freq, {
        timbre,
        dynamic,
        durationSec,
        delaySec: arpeggiate ? idx * 0.08 : 0,
      });
    });
  }

  public playMetronomeBeat(accent: boolean, dynamic: DynamicLevel = 'mf'): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1200 : 820, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 600 : 420, now + 0.045);

    const vol = getDynamicGain(dynamic) * (accent ? 0.55 : 0.35);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public playFeedbackCue(isCorrect: boolean): void {
    if (isCorrect) {
      this.playTone(midiToFrequency(67), { timbre: 'piano', dynamic: 'mf', durationSec: 0.18, delaySec: 0 });
      this.playTone(midiToFrequency(72), { timbre: 'piano', dynamic: 'mf', durationSec: 0.32, delaySec: 0.1 });
    } else {
      this.playTone(midiToFrequency(55), { timbre: 'pianika', dynamic: 'mp', durationSec: 0.2, delaySec: 0 });
      this.playTone(midiToFrequency(52), { timbre: 'pianika', dynamic: 'mp', durationSec: 0.3, delaySec: 0.14 });
    }
  }

  public playSequence(
    notes: Array<{ midi: number; delaySec: number; durationSec?: number; dynamic?: DynamicLevel; timbre?: TimbreType }>
  ): void {
    this.stopSequences();
    for (const item of notes) {
      this.playTone(midiToFrequency(item.midi), {
        timbre: item.timbre ?? 'piano',
        dynamic: item.dynamic ?? 'mf',
        durationSec: item.durationSec ?? 0.42,
        delaySec: item.delaySec,
      });
    }
  }
}

export const soundEngine = new WebAudioSoundEngine();
