// ─── Light State Types ────────────────────────────────────────────────────────

import type { Color } from './color.js';
import type { SegmentId } from './ids.js';

export type BrightnessLevel = number; // 0–100

export type LightState = {
  readonly color?: Color;
  readonly segments?: readonly Color[]; // RGBIC strip — by index
  readonly panels?: Readonly<Record<SegmentId, Color>>; // named panel segments
  readonly matrix?: readonly Color[]; // flat buffer — curtain/matrix, length = rows × cols
  readonly brightness?: BrightnessLevel;
  readonly intensity?: number; // 0–255, DMX intensity
  readonly on?: boolean;

  // Moving head — only meaningful if device.capabilities.movement exists
  readonly pan?: number;
  readonly tilt?: number;
  readonly zoom?: number;
  readonly gobo?: number;
  readonly prism?: number;
  readonly iris?: number;
  readonly focus?: number;
  readonly frost?: number;

  // Effects — only meaningful if device.capabilities.effects exists
  readonly strobe?: number;
  readonly shutter?: boolean;
  readonly fog?: number;
  readonly macro?: number;

  readonly transition?: {
    readonly duration: number;
    readonly easing?: string;
  };
};
