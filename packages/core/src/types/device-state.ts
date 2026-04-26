// ─── Device State Types ───────────────────────────────────────────────────────

import type { Device } from './device.js';
import type { ProgramId } from './ids.js';
import type { LightState } from './light.js';
import type { DeviceTransport } from './transport.js';

export type ConnectionStatus =
  | { readonly type: 'connected'; readonly transport: DeviceTransport; readonly latencyMs?: number }
  | { readonly type: 'disconnected'; readonly reason?: string }
  | { readonly type: 'connecting' }
  | { readonly type: 'error'; readonly message: string };

export type DeviceState = {
  readonly device: Device;
  readonly connection: ConnectionStatus;
  readonly currentProgram: ProgramId | null;
  readonly lastState: LightState | null;
  readonly lastSeen: number | null;
};
