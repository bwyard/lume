// ─── HSL → RGB Converter ──────────────────────────────────────────────────────

import type { HslColor, RgbColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

const hueToRgb = (p: number, q: number, t: number): number => {
  const nt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
  if (nt < 1 / 6) return p + (q - p) * 6 * nt;
  if (nt < 1 / 2) return q;
  if (nt < 2 / 3) return p + (q - p) * (2 / 3 - nt) * 6;
  return p;
};

export const hslToRgb: ColorConverter<HslColor, RgbColor> = {
  fromType: 'hsl',
  toType: 'rgb',
  lossless: true,
  convert: ({ h, s, l }) => {
    const sn = s / 100;
    const ln = l / 100;
    if (sn === 0) {
      const v = Math.round(ln * 255);
      return { type: 'rgb', r: v, g: v, b: v };
    }
    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;
    const hn = h / 360;
    return {
      type: 'rgb',
      r: Math.round(hueToRgb(p, q, hn + 1 / 3) * 255),
      g: Math.round(hueToRgb(p, q, hn) * 255),
      b: Math.round(hueToRgb(p, q, hn - 1 / 3) * 255),
    };
  },
};
