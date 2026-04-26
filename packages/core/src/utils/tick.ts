// ─── Tick Utilities ───────────────────────────────────────────────────────────
// Simple constructors — no validation (Conductor handles that)
// Exist for testability — easy fixture creation across all packages

import type { ClockTick, MusicalTick } from '../types/tick.js';

export const musicalTick = (
  ms: number,
  tickIndex: number,
  beat: number,
  bar: number,
  bpm: number,
  timeSignature: { readonly numerator: number; readonly denominator: number },
  phrase = 0,
  section = 0,
  sampleRate = 44100,
): MusicalTick => ({
  type: 'musical',
  ms,
  tickIndex,
  beat,
  bar,
  phrase,
  section,
  bpm,
  timeSignature,
  sampleRate,
});

export const clockTick = (ms: number, tickIndex: number): ClockTick => ({
  type: 'clock',
  ms,
  tickIndex,
});
