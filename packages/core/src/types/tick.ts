// ─── Temporal Tick Types ──────────────────────────────────────────────────────
// Type enforcement = TypeScript. Behavioral validation (BPM > 0 etc.) = Conductor.

export type BaseTick = {
  readonly ms: number;
  readonly tickIndex: number; // discrete integer — avoids float comparison bugs
};

export type MusicalTick = BaseTick & {
  readonly type: 'musical';
  readonly beat: number; // float, e.g. 1.5 = halfway through beat 2
  readonly bar: number;
  readonly phrase: number; // bars grouped into phrases
  readonly section: number; // which section of the track
  readonly bpm: number;
  readonly timeSignature: { readonly numerator: number; readonly denominator: number };
  readonly sampleRate: number;
};

export type ClockTick = BaseTick & {
  readonly type: 'clock';
};

export type TemporalTick = MusicalTick | ClockTick;

export const isMusicalTick = (tick: TemporalTick): tick is MusicalTick => tick.type === 'musical';

export const isClockTick = (tick: TemporalTick): tick is ClockTick => tick.type === 'clock';
