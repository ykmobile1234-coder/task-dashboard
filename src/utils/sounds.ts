import type { FunnyTheme } from '../types';

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  gainPeak = 0.16,
  endFreq?: number
) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTap(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0, 0.06, 'sine', 0.08, 660);
}

export function playCelebrate(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx * 0.085, 0.28, 'triangle', 0.16);
  });
  playTone(1318.5, 0.36, 0.35, 'sine', 0.12);
}

export function playLevelUp(enabled: boolean) {
  if (!enabled) return;
  // Bright arcade power-up chime for practice milestones
  [440, 554.37, 659.25, 880].forEach((n, idx) => {
    playTone(n, idx * 0.065, 0.22, 'sine', 0.13);
  });
}

export function playRewardClaim(enabled: boolean) {
  if (!enabled) return;
  const sparkle = [659.25, 783.99, 987.77, 1174.66, 1567.98];
  sparkle.forEach((n, idx) => {
    playTone(n, idx * 0.065, 0.3, 'sine', 0.14);
  });
}

export function playFunnyAlert(enabled: boolean, theme: FunnyTheme) {
  if (!enabled) return;
  switch (theme) {
    case 'rocket':
    case 'levelup':
      playLevelUp(enabled);
      break;
    case 'bomb':
      playTone(380, 0, 0.18, 'sine', 0.11, 880);
      playTone(220, 0.2, 0.18, 'triangle', 0.15, 70);
      break;
    case 'water':
      playTone(320, 0, 0.09, 'sine', 0.12, 620);
      playTone(420, 0.11, 0.09, 'sine', 0.12, 760);
      playTone(520, 0.22, 0.12, 'sine', 0.12, 920);
      break;
    case 'volcano':
      playTone(180, 0, 0.16, 'sawtooth', 0.07, 420);
      playTone(560, 0.17, 0.2, 'triangle', 0.13, 190);
      break;
    case 'dino':
      playTone(260, 0, 0.14, 'sawtooth', 0.08, 340);
      playTone(340, 0.15, 0.22, 'triangle', 0.13, 170);
      break;
  }
}
