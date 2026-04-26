// ─── RGBW → RGB Converter ─────────────────────────────────────────────────────

import type { RgbColor, RgbwColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbwToRgb: ColorConverter<RgbwColor, RgbColor> = {
  fromType: 'rgbw',
  toType: 'rgb',
  lossless: true,
  convert: ({ r, g, b, w }) => ({
    type: 'rgb',
    r: Math.min(255, r + w),
    g: Math.min(255, g + w),
    b: Math.min(255, b + w),
  }),
};
