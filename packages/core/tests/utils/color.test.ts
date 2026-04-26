import { describe, it, expect } from 'vitest'
import {
  rgb, hsl, temp, rgbw, rgbwau,
  lerp, clamp, normalizeHsl,
  mix, lerpColor, colorEquals, toRgb,
  black, white, red, green, blue, warm, cool,
} from '../../src/index.js'

describe('constructors', () => {
  it('rgb creates an RgbColor', () => {
    expect(rgb(255, 0, 0)).toEqual({ type: 'rgb', r: 255, g: 0, b: 0 })
  })

  it('hsl creates an HslColor', () => {
    expect(hsl(120, 100, 50)).toEqual({ type: 'hsl', h: 120, s: 100, l: 50 })
  })

  it('temp creates a ColorTempColor', () => {
    expect(temp(3000)).toEqual({ type: 'temp', kelvin: 3000 })
  })

  it('rgbw creates an RgbwColor', () => {
    expect(rgbw(100, 100, 100, 50)).toEqual({ type: 'rgbw', r: 100, g: 100, b: 100, w: 50 })
  })

  it('rgbwau creates an RgbwauColor', () => {
    expect(rgbwau(1, 2, 3, 4, 5, 6)).toEqual({ type: 'rgbwau', r: 1, g: 2, b: 3, w: 4, a: 5, u: 6 })
  })
})

describe('lerp', () => {
  it('lerp(a, b, 0) === a', () => expect(lerp(0, 100, 0)).toBe(0))
  it('lerp(a, b, 1) === b', () => expect(lerp(0, 100, 1)).toBe(100))
  it('lerp(a, b, 0.5) is midpoint', () => expect(lerp(0, 100, 0.5)).toBe(50))
})

describe('clamp', () => {
  it('clamps below min', () => expect(clamp(-5, 0, 100)).toBe(0))
  it('clamps above max', () => expect(clamp(200, 0, 100)).toBe(100))
  it('passes through in-range value', () => expect(clamp(50, 0, 100)).toBe(50))
})

describe('normalizeHsl', () => {
  it('wraps hue above 360', () => expect(normalizeHsl(370, 50, 50).h).toBeCloseTo(10))
  it('wraps negative hue', () => expect(normalizeHsl(-10, 50, 50).h).toBeCloseTo(350))
  it('clamps s above 100', () => expect(normalizeHsl(0, 150, 50).s).toBe(100))
  it('clamps l above 100', () => expect(normalizeHsl(0, 50, 150).l).toBe(100))
  it('result type is hsl', () => expect(normalizeHsl(0, 50, 50).type).toBe('hsl'))
})

describe('mix', () => {
  it('mix(black, white, 0.5) is mid-grey', () => {
    const result = mix(rgb(0, 0, 0), rgb(255, 255, 255), 0.5)
    expect(result.r).toBeCloseTo(128, -1)
  })

  it('mix at t=0 returns a', () => {
    const result = mix(rgb(255, 0, 0), rgb(0, 255, 0), 0)
    expect(result).toEqual(rgb(255, 0, 0))
  })

  it('mix at t=1 returns b', () => {
    const result = mix(rgb(255, 0, 0), rgb(0, 255, 0), 1)
    expect(result).toEqual(rgb(0, 255, 0))
  })
})

describe('lerpColor', () => {
  it('lerps between two rgb colors', () => {
    const result = lerpColor(rgb(0, 0, 0), rgb(100, 100, 100), 0.5)
    expect(result.type).toBe('rgb')
    expect((result as ReturnType<typeof rgb>).r).toBe(50)
  })

  it('lerps between two temp colors', () => {
    const result = lerpColor(temp(2700), temp(6500), 0.5)
    expect(result.type).toBe('temp')
    expect((result as ReturnType<typeof temp>).kelvin).toBeCloseTo(4600, -2)
  })

  it('throws if types differ', () => {
    expect(() => lerpColor(rgb(0, 0, 0) as any, hsl(0, 0, 0) as any, 0.5)).toThrow()
  })
})

describe('colorEquals', () => {
  it('equal rgb colors', () => expect(colorEquals(rgb(1, 2, 3), rgb(1, 2, 3))).toBe(true))
  it('different rgb colors', () => expect(colorEquals(rgb(1, 2, 3), rgb(1, 2, 4))).toBe(false))
  it('different types are not equal', () => expect(colorEquals(rgb(0, 0, 0), hsl(0, 0, 0))).toBe(false))
  it('equal hsl colors', () => expect(colorEquals(hsl(120, 100, 50), hsl(120, 100, 50))).toBe(true))
  it('equal temp colors', () => expect(colorEquals(temp(3000), temp(3000))).toBe(true))
})

describe('toRgb', () => {
  it('passes rgb through unchanged', () => {
    const color = rgb(100, 150, 200)
    expect(toRgb(color)).toEqual(color)
  })

  it('converts hsl to rgb', () => {
    const result = toRgb(hsl(0, 100, 50))
    expect(result.type).toBe('rgb')
    expect(result.r).toBe(255)
  })

  it('converts temp to rgb', () => {
    const result = toRgb(temp(3000))
    expect(result.type).toBe('rgb')
  })
})

describe('named colors', () => {
  it('black is rgb(0,0,0)', () => expect(black).toEqual(rgb(0, 0, 0)))
  it('white is rgb(255,255,255)', () => expect(white).toEqual(rgb(255, 255, 255)))
  it('red is rgb(255,0,0)', () => expect(red).toEqual(rgb(255, 0, 0)))
  it('green is rgb(0,255,0)', () => expect(green).toEqual(rgb(0, 255, 0)))
  it('blue is rgb(0,0,255)', () => expect(blue).toEqual(rgb(0, 0, 255)))
  it('warm is temp(2700)', () => expect(warm).toEqual(temp(2700)))
  it('cool is temp(6500)', () => expect(cool).toEqual(temp(6500)))
})
