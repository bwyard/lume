// ─── ColorTemp → RGB Converter ────────────────────────────────────────────────
// Approximation via Tanner Helland algorithm — lossless: false

import type { ColorTempColor, RgbColor } from '../types/color.js';
import type { ColorConverter } from './index.js';

export const colorTempToRgb: ColorConverter<ColorTempColor, RgbColor> = {
  fromType: 'temp',
  toType: 'rgb',
  lossless: false,
  convert: ({ kelvin }) => {
    const temp = kelvin / 100;

    const r =
      temp <= 66
        ? 255
        : Math.min(255, Math.max(0, Math.round(329.698727446 * (temp - 60) ** -0.1332047592)));

    const g =
      temp <= 66
        ? Math.min(255, Math.max(0, Math.round(99.4708025861 * Math.log(temp) - 161.1195681661)))
        : Math.min(255, Math.max(0, Math.round(288.1221695283 * (temp - 60) ** -0.0755148492)));

    const b =
      temp >= 66
        ? 255
        : temp <= 19
          ? 0
          : Math.min(
              255,
              Math.max(0, Math.round(138.5177312231 * Math.log(temp - 10) - 305.0447927307)),
            );

    return { type: 'rgb', r, g, b };
  },
};
