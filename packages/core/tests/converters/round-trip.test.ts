import { describe, it, expect } from 'vitest'
import { hslToRgb, rgbToHsl } from '../../src/index.js'

const EPSILON = 2 // allow rounding error of ±2 in 0-255 range

describe('round-trip: RGB → HSL → RGB', () => {
  it('red survives round-trip within tolerance', () => {
    const original = { type: 'rgb' as const, r: 255, g: 0, b: 0 }
    const hsl      = rgbToHsl.convert(original)
    const back     = hslToRgb.convert(hsl)
    expect(Math.abs(back.r - original.r)).toBeLessThanOrEqual(EPSILON)
    expect(Math.abs(back.g - original.g)).toBeLessThanOrEqual(EPSILON)
    expect(Math.abs(back.b - original.b)).toBeLessThanOrEqual(EPSILON)
  })

  it('arbitrary color survives round-trip within tolerance', () => {
    const original = { type: 'rgb' as const, r: 123, g: 45, b: 200 }
    const hsl      = rgbToHsl.convert(original)
    const back     = hslToRgb.convert(hsl)
    expect(Math.abs(back.r - original.r)).toBeLessThanOrEqual(EPSILON)
    expect(Math.abs(back.g - original.g)).toBeLessThanOrEqual(EPSILON)
    expect(Math.abs(back.b - original.b)).toBeLessThanOrEqual(EPSILON)
  })

  it('grey survives round-trip', () => {
    const original = { type: 'rgb' as const, r: 128, g: 128, b: 128 }
    const hsl      = rgbToHsl.convert(original)
    const back     = hslToRgb.convert(hsl)
    expect(Math.abs(back.r - original.r)).toBeLessThanOrEqual(EPSILON)
  })
})
