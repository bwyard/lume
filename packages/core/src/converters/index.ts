// ─── Converter Public API ─────────────────────────────────────────────────────

import type {
  Color,
  ColorTempColor,
  ColorType,
  HslColor,
  RgbColor,
  RgbwColor,
  RgbwauColor,
} from '../types/color.js';
import type { LumeError } from '../types/error.js';
import { err, ok } from '../types/result.js';
import type { Result } from '../types/result.js';
import { converterRegistry } from './registry.js';

// ─── Interface ───────────────────────────────────────────────────────────────
export type ColorConverter<TFrom extends Color, TTo extends Color> = {
  readonly fromType: TFrom['type'];
  readonly toType: TTo['type'];
  readonly lossless: boolean;
  readonly convert: (color: TFrom) => TTo;
};

// ─── Type-safe return type ────────────────────────────────────────────────────
export type ColorOfType<T extends ColorType> = T extends 'rgb'
  ? RgbColor
  : T extends 'hsl'
    ? HslColor
    : T extends 'temp'
      ? ColorTempColor
      : T extends 'rgbw'
        ? RgbwColor
        : T extends 'rgbwau'
          ? RgbwauColor
          : never;

// ─── Main conversion function ─────────────────────────────────────────────────
// Routes through RGB as hub if no direct path exists
export const convertColor = <T extends ColorType>(
  color: Color,
  toType: T,
): Result<ColorOfType<T>, LumeError> => {
  if (color.type === toType) return ok(color as ColorOfType<T>);

  const directKey = `${color.type}:${toType}`;
  const direct = converterRegistry[directKey];
  if (direct) return ok(direct.convert(color as never) as ColorOfType<T>);

  // Route through RGB as hub
  const toRgbKey = `${color.type}:rgb`;
  const toRgbConverter = converterRegistry[toRgbKey];
  const fromRgbKey = `rgb:${toType}`;
  const fromRgbConverter = converterRegistry[fromRgbKey];

  if (toRgbConverter && fromRgbConverter) {
    const rgb = toRgbConverter.convert(color as never) as RgbColor;
    return ok(fromRgbConverter.convert(rgb as never) as ColorOfType<T>);
  }

  return err({
    type: 'conversion:impossible',
    from: color.type,
    to: toType,
  } satisfies LumeError);
};

// ─── Re-exports ───────────────────────────────────────────────────────────────
export { hslToRgb } from './hsl-to-rgb.js';
export { rgbToHsl } from './rgb-to-hsl.js';
export { colorTempToRgb } from './color-temp-to-rgb.js';
export { rgbToColorTemp } from './rgb-to-color-temp.js';
export { rgbwToRgb } from './rgbw-to-rgb.js';
export { rgbToRgbw } from './rgb-to-rgbw.js';
export { rgbwauToRgb } from './rgbwau-to-rgb.js';
export { rgbToRgbwau } from './rgb-to-rgbwau.js';
