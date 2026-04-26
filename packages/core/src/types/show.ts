// ─── Show / Cue Types ─────────────────────────────────────────────────────────

import type { DmxAddress, FixtureProfile } from './dmx.js';
import type { CueId, CueListId, DeviceId, ShowId } from './ids.js';
import type { LightState } from './light.js';

export type Cue = {
  readonly id: CueId;
  readonly name: string;
  readonly states: Readonly<Record<DeviceId, LightState>>;
  readonly fadeIn: number;
  readonly fadeOut: number;
  readonly followTime?: number; // auto-advance after N ms
};

export type CueList = {
  readonly id: CueListId;
  readonly name: string;
  readonly cues: readonly Cue[];
};

export type Show = {
  readonly id: ShowId;
  readonly name: string;
  readonly cueLists: readonly CueList[];
  readonly patch: Readonly<Record<DeviceId, DmxAddress>>;
  readonly fixtures: Readonly<Record<DeviceId, FixtureProfile>>;
};
