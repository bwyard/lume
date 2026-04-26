import { describe, it, expect } from 'vitest'
import { rgbToRgbw } from '../../src/index.js'

describe('rgbToRgbw', () => {
  it('fromType is rgb, toType is rgbw', () => {
    expect(rgbToRgbw.fromType).toBe('rgb')
    expect(rgbToRgbw.toType).toBe('rgbw')
  })

  it('pure white extracts maximum white channel', () => {
    const result = rgbToRgbw.convert({ type: 'rgb', r: 255, g: 255, b: 255 })
    expect(result.w).toBe(255)
  })

  it('pure red has no white channel', () => {
    const result = rgbToRgbw.convert({ type: 'rgb', r: 255, g: 0, b: 0 })
    expect(result.w).toBe(0)
    expect(result.r).toBeGreaterThan(0)
  })

  it('result type is rgbw', () => {
    const result = rgbToRgbw.convert({ type: 'rgb', r: 100, g: 100, b: 100 })
    expect(result.type).toBe('rgbw')
  })

  it('all channels in [0, 255]', () => {
    const result = rgbToRgbw.convert({ type: 'rgb', r: 150, g: 100, b: 50 })
    for (const channel of [result.r, result.g, result.b, result.w]) {
      expect(channel).toBeGreaterThanOrEqual(0)
      expect(channel).toBeLessThanOrEqual(255)
    }
  })
})
