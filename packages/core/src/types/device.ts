// ─── Device Types ─────────────────────────────────────────────────────────────

import type { DmxAddress } from './dmx.js';
import type { DeviceId, FixtureProfileId, GroupId, RoomId, SceneId, SegmentId } from './ids.js';
import type { DeviceTransport } from './transport.js';

export type Position2D = {
  readonly x: number;
  readonly y: number;
};

export type DeviceSegment = {
  readonly id: SegmentId;
  readonly index: number;
  readonly position?: Position2D;
};

export type DevicePhysicalLayout =
  | { readonly type: 'single' }
  | { readonly type: 'bulb' }
  | { readonly type: 'strip'; readonly segmentCount: number }
  | { readonly type: 'panel'; readonly segments: readonly DeviceSegment[] }
  | { readonly type: 'curtain'; readonly rows: number; readonly cols: number }
  | { readonly type: 'matrix'; readonly rows: number; readonly cols: number }
  | { readonly type: 'par' }
  | { readonly type: 'moving-head' }
  | { readonly type: 'laser' }
  | { readonly type: 'hazer' }
  | { readonly type: 'strobe' }
  | { readonly type: 'flood' }
  | { readonly type: 'wash' };

export type ColorCapabilities = {
  readonly rgb: boolean;
  readonly rgbic: boolean;
  readonly segmentCount?: number;
  readonly colorTemp: boolean;
  readonly colorTempRange?: { readonly min: number; readonly max: number };
  readonly rgbw: boolean;
  readonly rgbwau: boolean;
  readonly colorWheel: boolean;
};

export type MovementCapabilities = {
  readonly pan: boolean;
  readonly panRange?: { readonly min: number; readonly max: number };
  readonly tilt: boolean;
  readonly tiltRange?: { readonly min: number; readonly max: number };
  readonly zoom: boolean;
  readonly gobo: boolean;
  readonly prism: boolean;
  readonly iris: boolean;
  readonly focus: boolean;
  readonly frost: boolean;
};

export type EffectsCapabilities = {
  readonly strobe: boolean;
  readonly fog: boolean;
  readonly hazeIntensity: boolean;
  readonly shutter: boolean;
  readonly macro: boolean;
  readonly musicSync: boolean;
};

export type ControlCapabilities = {
  readonly brightness: boolean;
  readonly brightnessRange?: { readonly min: number; readonly max: number };
  readonly intensity: boolean;
  readonly scenes: readonly SceneId[];
  readonly transports: readonly DeviceTransport[];
  readonly supportedTransitions: boolean;
  readonly layout: DevicePhysicalLayout;
  readonly dmxAddress?: DmxAddress;
  readonly fixtureProfileId?: FixtureProfileId;
};

// Presence of sub-object IS the capability check
// if (device.capabilities.movement) → it is a moving head
export type DeviceCapabilities = {
  readonly color?: ColorCapabilities;
  readonly movement?: MovementCapabilities;
  readonly effects?: EffectsCapabilities;
  readonly control: ControlCapabilities;
};

export type Device = {
  readonly id: DeviceId;
  readonly name: string;
  readonly model: string;
  readonly manufacturer?: string;
  readonly rooms: readonly RoomId[];
  readonly groups: readonly GroupId[];
  readonly capabilities: DeviceCapabilities;
  readonly preferredTransport: DeviceTransport;
};
