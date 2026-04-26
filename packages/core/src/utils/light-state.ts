// ─── LightState Utilities ─────────────────────────────────────────────────────

import type { LightState } from '../types/light.js';

// Safe merge — strips undefined from override before applying
// Respects exactOptionalPropertyTypes: never writes undefined to a field that expects absence
export const mergeLightState = (base: LightState, override: Partial<LightState>): LightState => {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (value !== undefined) result[key] = value;
  }
  return result as LightState;
};
