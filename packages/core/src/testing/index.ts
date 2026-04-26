// ─── Test Fixture Builders ────────────────────────────────────────────────────
// Used across all @lume/* package test suites
// Imported via: import { createTestDevice } from '@lume/core/testing'

import type { Device } from '../types/device.js';
import type { FixtureProfile } from '../types/dmx.js';
import type {
  CueId,
  CueListId,
  DeviceId,
  FixtureProfileId,
  GroupId,
  RoomId,
  ShowId,
} from '../types/ids.js';
import type { LightState } from '../types/light.js';
import type { Group, Room } from '../types/room.js';
import type { Cue, CueList, Show } from '../types/show.js';
import type { ClockTick, MusicalTick } from '../types/tick.js';
import { defaultCapabilities } from '../utils/capabilities.js';
import { rgb } from '../utils/color.js';
import { clockTick, musicalTick } from '../utils/tick.js';

const brand = <T extends string>(value: string): T => value as T;

export const createTestDevice = (overrides?: Partial<Device>): Device => ({
  id: brand<DeviceId>('test-device-1'),
  name: 'Test Device',
  model: 'test-model',
  manufacturer: 'Test Manufacturer',
  rooms: [],
  groups: [],
  capabilities: defaultCapabilities(),
  preferredTransport: 'rest',
  ...overrides,
});

export const createTestLightState = (overrides?: Partial<LightState>): LightState => ({
  color: rgb(255, 255, 255),
  brightness: 100,
  on: true,
  ...overrides,
});

export const createMusicalTick = (overrides?: Partial<MusicalTick>): MusicalTick => ({
  ...musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }),
  ...overrides,
});

export const createClockTick = (overrides?: Partial<ClockTick>): ClockTick => ({
  ...clockTick(0, 0),
  ...overrides,
});

export const createTestRoom = (overrides?: Partial<Room>): Room => ({
  id: brand<RoomId>('test-room-1'),
  name: 'Test Room',
  ...overrides,
});

export const createTestGroup = (overrides?: Partial<Group>): Group => ({
  id: brand<GroupId>('test-group-1'),
  name: 'Test Group',
  ...overrides,
});

export const createTestCue = (overrides?: Partial<Cue>): Cue => ({
  id: brand<CueId>('test-cue-1'),
  name: 'Test Cue',
  states: {},
  fadeIn: 0,
  fadeOut: 0,
  ...overrides,
});

export const createTestCueList = (overrides?: Partial<CueList>): CueList => ({
  id: brand<CueListId>('test-cue-list-1'),
  name: 'Test Cue List',
  cues: [],
  ...overrides,
});

export const createTestShow = (overrides?: Partial<Show>): Show => ({
  id: brand<ShowId>('test-show-1'),
  name: 'Test Show',
  cueLists: [],
  patch: {},
  fixtures: {},
  ...overrides,
});

export const createTestFixtureProfile = (overrides?: Partial<FixtureProfile>): FixtureProfile => ({
  id: brand<FixtureProfileId>('test-fixture-1'),
  name: 'Test Fixture',
  manufacturer: 'Test Manufacturer',
  modes: [],
  ...overrides,
});
