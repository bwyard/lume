// ─── RGB → RGBW Converter ─────────────────────────────────────────────────────

import type { RgbColor, RgbwColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbToRgbw: ColorConverter<RgbColor, RgbwColor> = {
  fromType: 'rgb',
  toType: 'rgbw',
  lossless: true,
  convert: ({ r, g, b }) => {
    const w = Math.min(r, g, b);
    return { type: 'rgbw', r: r - w, g: g - w, b: b - w, w };
  },
};
