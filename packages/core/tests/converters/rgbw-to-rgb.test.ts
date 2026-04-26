import { describe, it, expect } from 'vitest'
import { rgbwToRgb } from '../../src/index.js'

describe('rgbwToRgb', () => {
  it('fromType is rgbw, toType is rgb', () => {
    expect(rgbwToRgb.fromType).toBe('rgbw')
    expect(rgbwToRgb.toType).toBe('rgb')
  })

  it('result type is rgb', () => {
    const result = rgbwToRgb.convert({ type: 'rgbw', r: 100, g: 100, b: 100, w: 100 })
    expect(result.type).toBe('rgb')
  })

  it('all channels in [0, 255]', () => {
    const result = rgbwToRgb.convert({ type: 'rgbw', r: 100, g: 50, b: 200, w: 100 })
    for (const channel of [result.r, result.g, result.b]) {
      expect(channel).toBeGreaterThanOrEqual(0)
      expect(channel).toBeLessThanOrEqual(255)
    }
  })

  it('white-only input produces near-white output', () => {
    const result = rgbwToRgb.convert({ type: 'rgbw', r: 0, g: 0, b: 0, w: 255 })
    expect(result.r).toBeGreaterThan(200)
    expect(result.g).toBeGreaterThan(200)
    expect(result.b).toBeGreaterThan(200)
  })
})
