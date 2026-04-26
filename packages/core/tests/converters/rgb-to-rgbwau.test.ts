import { describe, it, expect } from 'vitest'
import { rgbToRgbwau } from '../../src/index.js'

describe('rgbToRgbwau', () => {
  it('fromType is rgb, toType is rgbwau', () => {
    expect(rgbToRgbwau.fromType).toBe('rgb')
    expect(rgbToRgbwau.toType).toBe('rgbwau')
  })

  it('result type is rgbwau', () => {
    const result = rgbToRgbwau.convert({ type: 'rgb', r: 100, g: 100, b: 100 })
    expect(result.type).toBe('rgbwau')
  })

  it('all channels in [0, 255]', () => {
    const result = rgbToRgbwau.convert({ type: 'rgb', r: 150, g: 100, b: 50 })
    for (const channel of [result.r, result.g, result.b, result.w, result.a, result.u]) {
      expect(channel).toBeGreaterThanOrEqual(0)
      expect(channel).toBeLessThanOrEqual(255)
    }
  })

  it('pure white extracts white channel', () => {
    const result = rgbToRgbwau.convert({ type: 'rgb', r: 255, g: 255, b: 255 })
    expect(result.w).toBeGreaterThan(0)
  })
})
