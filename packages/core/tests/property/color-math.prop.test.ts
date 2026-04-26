import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { clamp, lerp, mix, normalizeHsl, rgb, hsl, rgbToHsl, hslToRgb } from '../../src/index.js'

describe('property: clamp', () => {
  it('result is always in [min, max]', () => {
    fc.assert(fc.property(
      fc.float({ noNaN: true }),
      fc.float({ noNaN: true }),
      fc.float({ noNaN: true }),
      (value, a, b) => {
        const min = Math.min(a, b)
        const max = Math.max(a, b)
        if (min === max) return true
        const result = clamp(value, min, max)
        return result >= min && result <= max
      }
    ))
  })
})

describe('property: lerp', () => {
  it('lerp(a, b, 0) === a', () => {
    fc.assert(fc.property(
      fc.float({ noNaN: true, noDefaultInfinity: true }),
      fc.float({ noNaN: true, noDefaultInfinity: true }),
      (a, b) => lerp(a, b, 0) === a
    ))
  })

  it('lerp(a, b, 1) === b', () => {
    // Use double-precision to avoid 32-bit float subnormal edge cases.
    // fc.float() generates 32-bit floats — subnormal arithmetic can make (b - a) * 1 ≠ b.
    // fc.double() in a normal range is the right tool here.
    fc.assert(fc.property(
      fc.double({ noNaN: true, noDefaultInfinity: true, min: -1e15, max: 1e15 }),
      fc.double({ noNaN: true, noDefaultInfinity: true, min: -1e15, max: 1e15 }),
      (a, b) => lerp(a, b, 1) === b
    ))
  })
})

describe('property: mix', () => {
  it('all channels in [0, 255]', () => {
    fc.assert(fc.property(
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.double({ min: 0, max: 1, noNaN: true }),
      (r1, g1, b1, r2, g2, b2, t) => {
        const result = mix(rgb(r1, g1, b1), rgb(r2, g2, b2), t)
        return result.r >= 0 && result.r <= 255
            && result.g >= 0 && result.g <= 255
            && result.b >= 0 && result.b <= 255
      }
    ))
  })
})

describe('property: normalizeHsl', () => {
  it('hue is always in [0, 360)', () => {
    fc.assert(fc.property(
      fc.float({ noNaN: true, noDefaultInfinity: true }),
      fc.float({ min: 0, max: 100, noNaN: true }),
      fc.float({ min: 0, max: 100, noNaN: true }),
      (h, s, l) => {
        const result = normalizeHsl(h, s, l)
        return result.h >= 0 && result.h < 360
      }
    ))
  })

  it('s is always in [0, 100]', () => {
    fc.assert(fc.property(
      fc.float({ noNaN: true }),
      fc.float({ noNaN: true }),
      fc.float({ noNaN: true }),
      (h, s, l) => {
        const result = normalizeHsl(h, s, l)
        return result.s >= 0 && result.s <= 100
      }
    ))
  })
})

describe('property: RGB → HSL → RGB round-trip', () => {
  it('round-trip within float tolerance (±2)', () => {
    fc.assert(fc.property(
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      fc.integer({ min: 0, max: 255 }),
      (r, g, b) => {
        const original = { type: 'rgb' as const, r, g, b }
        const hslResult = rgbToHsl.convert(original)
        const back = hslToRgb.convert(hslResult)
        return Math.abs(back.r - r) <= 2
            && Math.abs(back.g - g) <= 2
            && Math.abs(back.b - b) <= 2
      }
    ))
  })
})
