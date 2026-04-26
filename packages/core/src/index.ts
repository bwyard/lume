// ─── @lume/core — Public API ──────────────────────────────────────────────────

// IDs
export type {
  DeviceId,
  RoomId,
  GroupId,
  SegmentId,
  CueId,
  CueListId,
  ShowId,
  SceneId,
  ProgramId,
  FixtureProfileId,
} from './types/ids.js';

// Color
export type {
  Color,
  ColorType,
  RgbColor,
  HslColor,
  ColorTempColor,
  RgbwColor,
  RgbwauColor,
} from './types/color.js';

// Device
export type {
  Device,
  DeviceCapabilities,
  ColorCapabilities,
  MovementCapabilities,
  EffectsCapabilities,
  ControlCapabilities,
  DevicePhysicalLayout,
  DeviceSegment,
  Position2D,
} from './types/device.js';

// State
export type { LightState, BrightnessLevel } from './types/light.js';
export type { DeviceState, ConnectionStatus } from './types/device-state.js';

// Temporal
export type { TemporalTick, MusicalTick, ClockTick, BaseTick } from './types/tick.js';
export { isMusicalTick, isClockTick } from './types/tick.js';

// Interfaces
export type { LightingProvider, TransportConnection } from './types/provider.js';
export type { DeviceTransport } from './types/transport.js';

// Domain
export type { Room, Group } from './types/room.js';
export type { LumeEvent } from './types/event.js';
export type { ScheduleTrigger } from './types/schedule.js';
export type { LumeError } from './types/error.js';

// DMX + Show
export type { DmxAddress, FixtureChannel, FixtureMode, FixtureProfile } from './types/dmx.js';
export type { Cue, CueList, Show } from './types/show.js';

// Result
export type { Result, Ok, Err } from './types/result.js';
export {
  ok,
  err,
  isOk,
  isErr,
  mapResult,
  mapErr,
  flatMap,
  unwrapOr,
  matchResult,
  allResults,
  tryCatch,
} from './types/result.js';

// Converters
export type { ColorConverter, ColorOfType } from './converters/index.js';
export {
  convertColor,
  hslToRgb,
  rgbToHsl,
  colorTempToRgb,
  rgbToColorTemp,
  rgbwToRgb,
  rgbToRgbw,
  rgbwauToRgb,
  rgbToRgbwau,
} from './converters/index.js';

// Utils
export {
  rgb,
  hsl,
  temp,
  rgbw,
  rgbwau,
  lerp,
  clamp,
  normalizeHsl,
  mix,
  lerpColor,
  colorEquals,
  toRgb,
  black,
  white,
  red,
  green,
  blue,
  warm,
  cool,
} from './utils/color.js';
export { musicalTick, clockTick } from './utils/tick.js';
export { deviceInRoom, deviceInGroup } from './utils/device.js';
export { mergeLightState } from './utils/light-state.js';
export { defaultCapabilities } from './utils/capabilities.js';
