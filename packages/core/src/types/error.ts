// ─── Lume Error Types ─────────────────────────────────────────────────────────

import type { Color, ColorType } from './color.js';
import type { DeviceId } from './ids.js';
import type { DeviceTransport } from './transport.js';

export type LumeError =
  | { readonly type: 'device:unreachable'; readonly deviceId: DeviceId; readonly cause?: unknown }
  | { readonly type: 'auth:failed'; readonly transport: DeviceTransport; readonly cause?: unknown }
  | {
      readonly type: 'rate:limited';
      readonly transport: DeviceTransport;
      readonly retryAfter?: number;
    }
  | {
      readonly type: 'command:failed';
      readonly deviceId: DeviceId;
      readonly command: string;
      readonly cause?: unknown;
    }
  | {
      readonly type: 'discovery:failed';
      readonly transport: DeviceTransport;
      readonly cause?: unknown;
    }
  | { readonly type: 'color:unsupported'; readonly deviceId: DeviceId; readonly color: Color }
  | {
      readonly type: 'capability:missing';
      readonly deviceId: DeviceId;
      readonly capability: string;
    }
  | {
      readonly type: 'transport:failed';
      readonly transport: DeviceTransport;
      readonly reason: string;
      readonly cause?: unknown;
    }
  | { readonly type: 'conversion:impossible'; readonly from: ColorType; readonly to: ColorType }
  | { readonly type: 'validation:failed'; readonly field: string; readonly reason: string };
