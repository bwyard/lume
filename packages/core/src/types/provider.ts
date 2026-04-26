// ─── Provider Interfaces ──────────────────────────────────────────────────────

import type { Color } from './color.js';
import type { ConnectionStatus } from './device-state.js';
import type { Device } from './device.js';
import type { LumeError } from './error.js';
import type { DeviceId, SceneId } from './ids.js';
import type { BrightnessLevel, LightState } from './light.js';
import type { Result } from './result.js';
import type { DeviceTransport } from './transport.js';

// HARDWARE BOUNDARY — all implementations cross into physical hardware
// Errors are values — Result<T, LumeError>, never throws
export type LightingProvider = {
  readonly discover: () => Promise<Result<readonly Device[], LumeError>>;
  readonly getState: (id: DeviceId) => Promise<Result<LightState, LumeError>>;
  readonly setColor: (id: DeviceId, color: Color) => Promise<Result<void, LumeError>>;
  readonly setBrightness: (
    id: DeviceId,
    level: BrightnessLevel,
  ) => Promise<Result<void, LumeError>>;
  readonly setScene: (id: DeviceId, scene: SceneId) => Promise<Result<void, LumeError>>;
  readonly setOn: (id: DeviceId, on: boolean) => Promise<Result<void, LumeError>>;
  readonly setState: (id: DeviceId, state: LightState) => Promise<Result<void, LumeError>>;
};

// Each transport implements its own connection lifecycle
// HARDWARE BOUNDARY
export type TransportConnection = {
  readonly transport: DeviceTransport;
  readonly connect: (id: DeviceId) => Promise<Result<ConnectionStatus, LumeError>>;
  readonly disconnect: (id: DeviceId) => Promise<Result<void, LumeError>>;
  readonly isReachable: (id: DeviceId) => Promise<Result<boolean, LumeError>>;
  readonly status: (id: DeviceId) => ConnectionStatus;
};
