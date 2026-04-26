// ─── Capabilities Utilities ───────────────────────────────────────────────────

import type { DeviceCapabilities } from '../types/device.js';

// Baseline all-false — spread overrides on top
// Usage: { ...defaultCapabilities(), color: { rgb: true, ... } }
export const defaultCapabilities = (): DeviceCapabilities => ({
  control: {
    brightness: false,
    intensity: false,
    scenes: [],
    transports: [],
    supportedTransitions: false,
    layout: { type: 'single' },
  },
});
