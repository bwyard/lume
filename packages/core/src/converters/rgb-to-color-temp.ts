// ─── RGB → ColorTemp Converter ────────────────────────────────────────────────
// Approximation — inverse of Tanner Helland. lossless: false

import type { ColorTempColor, RgbColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbToColorTemp: ColorConverter<RgbColor, ColorTempColor> = {
  fromType: 'rgb',
  toType: 'temp',
  lossless: false,
  convert: ({ r, b }) => {
    // Simple approximation based on red/blue ratio
    // Range: ~1000K–12000K
    if (b === 0) return { type: 'temp', kelvin: 1000 };
    const ratio = r / b;
    const kelvin = Math.min(12000, Math.max(1000, Math.round(ratio * 3500)));
    return { type: 'temp', kelvin };
  },
};
