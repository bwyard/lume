// ─── DMX + Fixture Types ──────────────────────────────────────────────────────

import type { FixtureProfileId } from './ids.js';

export type DmxAddress = {
  readonly universe: number;
  readonly channel: number; // 1–512
};

export type FixtureChannel = {
  readonly offset: number;
  readonly name: string;
  readonly capability: string;
  readonly range?: { readonly min: number; readonly max: number };
};

export type FixtureMode = {
  readonly name: string;
  readonly channelCount: number;
  readonly channels: readonly FixtureChannel[];
};

export type FixtureProfile = {
  readonly id: FixtureProfileId;
  readonly name: string;
  readonly manufacturer: string;
  readonly modes: readonly FixtureMode[];
};
