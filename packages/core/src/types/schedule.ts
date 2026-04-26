// ─── Schedule Trigger Types ───────────────────────────────────────────────────

import type { LumeEvent } from './event.js';
import type { CueId } from './ids.js';

export type ScheduleTrigger =
  | { readonly type: 'time'; readonly cron: string }
  | { readonly type: 'beat'; readonly every: number } // every N beats (musical time)
  | { readonly type: 'event'; readonly event: LumeEvent['type'] }
  | { readonly type: 'cue'; readonly cueId: CueId }
  | { readonly type: 'sunrise' }
  | { readonly type: 'sunset' }
  | { readonly type: 'manual' };
