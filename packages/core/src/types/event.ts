// ─── Lume Event Types ─────────────────────────────────────────────────────────

import type { Device } from './device.js';
import type { CueId, DeviceId, ProgramId } from './ids.js';
import type { LightState } from './light.js';
import type { DeviceTransport } from './transport.js';

export type LumeEvent =
  | {
      readonly type: 'device:state-changed';
      readonly deviceId: DeviceId;
      readonly state: LightState;
    }
  | {
      readonly type: 'device:connected';
      readonly deviceId: DeviceId;
      readonly transport: DeviceTransport;
    }
  | { readonly type: 'device:disconnected'; readonly deviceId: DeviceId; readonly reason?: string }
  | { readonly type: 'program:loaded'; readonly deviceId: DeviceId; readonly program: ProgramId }
  | { readonly type: 'program:unloaded'; readonly deviceId: DeviceId }
  | { readonly type: 'cue:fired'; readonly cueId: CueId }
  | { readonly type: 'transport:connected'; readonly transport: DeviceTransport }
  | { readonly type: 'transport:disconnected'; readonly transport: DeviceTransport }
  | { readonly type: 'discovery:found'; readonly device: Device }
  | { readonly type: 'discovery:lost'; readonly deviceId: DeviceId };
