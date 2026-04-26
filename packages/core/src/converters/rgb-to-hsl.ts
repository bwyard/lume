// ─── RGB → HSL Converter ──────────────────────────────────────────────────────

import type { HslColor, RgbColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const rgbToHsl: ColorConverter<RgbColor, HslColor> = {
  fromType: 'rgb',
  toType: 'hsl',
  lossless: true,
  convert: ({ r, g, b }) => {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;
    const l = (max + min) / 2;

    if (delta === 0) return { type: 'hsl', h: 0, s: 0, l: l * 100 };

    const s = delta / (1 - Math.abs(2 * l - 1));
    let h = 0;
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;

    return {
      type: 'hsl',
      h: (h * 60 + 360) % 360,
      s: s * 100,
      l: l * 100,
    };
  },
};
