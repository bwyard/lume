// ─── Color Utilities ──────────────────────────────────────────────────────────

import { convertColor } from '../converters/index.js';
import type {
  Color,
  ColorTempColor,
  HslColor,
  RgbColor,
  RgbwColor,
  RgbwauColor,
} from '../types/color.js';

// ─── Constructors ─────────────────────────────────────────────────────────────

export const rgb = (r: number, g: number, b: number): RgbColor => ({ type: 'rgb', r, g, b });
export const hsl = (h: number, s: number, l: number): HslColor => ({ type: 'hsl', h, s, l });
export const temp = (kelvin: number): ColorTempColor => ({ type: 'temp', kelvin });
export const rgbw = (r: number, g: number, b: number, w: number): RgbwColor => ({
  type: 'rgbw',
  r,
  g,
  b,
  w,
});
export const rgbwau = (
  r: number,
  g: number,
  b: number,
  w: number,
  a: number,
  u: number,
): RgbwauColor => ({ type: 'rgbwau', r, g, b, w, a, u });

// ─── Math ─────────────────────────────────────────────────────────────────────

export const lerp = (a: number, b: number, t: number): number =>
  t === 0 ? a : t === 1 ? b : a + (b - a) * t;
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const normalizeHsl = (h: number, s: number, l: number): HslColor => ({
  type: 'hsl',
  h: ((h % 360) + 360) % 360,
  s: clamp(s, 0, 100),
  l: clamp(l, 0, 100),
});

// ─── Operations ──────────────────────────────────────────────────────────────

export const mix = (a: RgbColor, b: RgbColor, t: number): RgbColor =>
  rgb(Math.round(lerp(a.r, b.r, t)), Math.round(lerp(a.g, b.g, t)), Math.round(lerp(a.b, b.b, t)));

// lerpColor: same type only — caller must convert first if types differ
export const lerpColor = <T extends Color>(a: T, b: T, t: number): T => {
  if (a.type !== b.type) throw new Error('lerpColor: both colors must be the same type');
  switch (a.type) {
    case 'rgb': {
      const br = b as RgbColor;
      return rgb(
        Math.round(lerp(a.r, br.r, t)),
        Math.round(lerp(a.g, br.g, t)),
        Math.round(lerp(a.b, br.b, t)),
      ) as T;
    }
    case 'hsl': {
      const bh = b as HslColor;
      return hsl(lerp(a.h, bh.h, t), lerp(a.s, bh.s, t), lerp(a.l, bh.l, t)) as T;
    }
    case 'temp': {
      const bt = b as ColorTempColor;
      return temp(Math.round(lerp(a.kelvin, bt.kelvin, t))) as T;
    }
    case 'rgbw': {
      const bw = b as RgbwColor;
      return rgbw(
        Math.round(lerp(a.r, bw.r, t)),
        Math.round(lerp(a.g, bw.g, t)),
        Math.round(lerp(a.b, bw.b, t)),
        Math.round(lerp(a.w, bw.w, t)),
      ) as T;
    }
    case 'rgbwau': {
      const ba = b as RgbwauColor;
      return rgbwau(
        Math.round(lerp(a.r, ba.r, t)),
        Math.round(lerp(a.g, ba.g, t)),
        Math.round(lerp(a.b, ba.b, t)),
        Math.round(lerp(a.w, ba.w, t)),
        Math.round(lerp(a.a, ba.a, t)),
        Math.round(lerp(a.u, ba.u, t)),
      ) as T;
    }
  }
};

// colorEquals: structural equality — same type + same channel values (not color-value equivalence)
export const colorEquals = (a: Color, b: Color): boolean => {
  if (a.type !== b.type) return false;
  switch (a.type) {
    case 'rgb': {
      const bc = b as RgbColor;
      return a.r === bc.r && a.g === bc.g && a.b === bc.b;
    }
    case 'hsl': {
      const bc = b as HslColor;
      return a.h === bc.h && a.s === bc.s && a.l === bc.l;
    }
    case 'temp': {
      const bc = b as ColorTempColor;
      return a.kelvin === bc.kelvin;
    }
    case 'rgbw': {
      const bc = b as RgbwColor;
      return a.r === bc.r && a.g === bc.g && a.b === bc.b && a.w === bc.w;
    }
    case 'rgbwau': {
      const bc = b as RgbwauColor;
      return (
        a.r === bc.r && a.g === bc.g && a.b === bc.b && a.w === bc.w && a.a === bc.a && a.u === bc.u
      );
    }
  }
};

// toRgb: dispatches through converter registry — convenience wrapper
export const toRgb = (color: Color): RgbColor => {
  if (color.type === 'rgb') return color;
  const result = convertColor(color, 'rgb');
  if (!result.ok) throw new Error(`toRgb: conversion failed for type '${color.type}'`);
  return result.value;
};

// ─── Named Colors ─────────────────────────────────────────────────────────────

export const black = rgb(0, 0, 0);
export const white = rgb(255, 255, 255);
export const red = rgb(255, 0, 0);
export const green = rgb(0, 255, 0);
export const blue = rgb(0, 0, 255);
export const warm = temp(2700);
export const cool = temp(6500);
