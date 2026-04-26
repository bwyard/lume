// ─── Color Types ─────────────────────────────────────────────────────────────
// Tagged union — preserves original representation, no implicit conversion

export type RgbColor = {
  readonly type: 'rgb';
  readonly r: number;
  readonly g: number;
  readonly b: number;
};

export type HslColor = {
  readonly type: 'hsl';
  readonly h: number;
  readonly s: number;
  readonly l: number;
};

export type ColorTempColor = {
  readonly type: 'temp';
  readonly kelvin: number;
};

export type RgbwColor = {
  readonly type: 'rgbw';
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly w: number;
};

export type RgbwauColor = {
  readonly type: 'rgbwau';
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly w: number;
  readonly a: number;
  readonly u: number;
};

export type Color = RgbColor | HslColor | ColorTempColor | RgbwColor | RgbwauColor;
export type ColorType = Color['type'];
