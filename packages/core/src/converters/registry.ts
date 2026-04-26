// ─── Converter Registry ───────────────────────────────────────────────────────
// Static map — Color union is closed, no dynamic registration needed

import type { Color } from '../types/color.js';
import { colorTempToRgb } from './color-temp-to-rgb.js';
import { hslToRgb } from './hsl-to-rgb.js';
import type { ColorConverter } from './index.js';
import { rgbToColorTemp } from './rgb-to-color-temp.js';
import { rgbToHsl } from './rgb-to-hsl.js';
import { rgbToRgbw } from './rgb-to-rgbw.js';
import { rgbToRgbwau } from './rgb-to-rgbwau.js';
import { rgbwToRgb } from './rgbw-to-rgb.js';
import { rgbwauToRgb } from './rgbwau-to-rgb.js';

// Converters are cast here: the registry dispatches by type key before calling convert,
// so the input is always the correct narrowed type at runtime. The cast is safe.
export const converterRegistry: Record<string, ColorConverter<Color, Color>> = {
  'hsl:rgb': hslToRgb as unknown as ColorConverter<Color, Color>,
  'rgb:hsl': rgbToHsl as unknown as ColorConverter<Color, Color>,
  'temp:rgb': colorTempToRgb as unknown as ColorConverter<Color, Color>,
  'rgb:temp': rgbToColorTemp as unknown as ColorConverter<Color, Color>,
  'rgbw:rgb': rgbwToRgb as unknown as ColorConverter<Color, Color>,
  'rgb:rgbw': rgbToRgbw as unknown as ColorConverter<Color, Color>,
  'rgbwau:rgb': rgbwauToRgb as unknown as ColorConverter<Color, Color>,
  'rgb:rgbwau': rgbToRgbwau as unknown as ColorConverter<Color, Color>,
};
