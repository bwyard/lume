// ─── RGB → RGBWAU Converter ───────────────────────────────────────────────────

import type { RgbColor, RgbwauColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbToRgbwau: ColorConverter<RgbColor, RgbwauColor> = {
  fromType: 'rgb',
  toType: 'rgbwau',
  lossless: false,
  convert: ({ r, g, b }) => {
    const w = Math.min(r, g, b);
    return { type: 'rgbwau', r: r - w, g: g - w, b: b - w, w, a: 0, u: 0 };
  },
};
