// ─── RGBWAU → RGB Converter ───────────────────────────────────────────────────
// Lossy — projects R/G/B channels, drops W/A/U

import type { RgbColor, RgbwauColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbwauToRgb: ColorConverter<RgbwauColor, RgbColor> = {
  fromType: 'rgbwau',
  toType: 'rgb',
  lossless: false,
  convert: ({ r, g, b, w }) => ({
    type: 'rgb',
    r: Math.min(255, r + w),
    g: Math.min(255, g + w),
    b: Math.min(255, b + w),
  }),
};
