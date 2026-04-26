import { describe, it, expect } from 'vitest'
import { rgbToColorTemp } from '../../src/index.js'

describe('rgbToColorTemp', () => {
  it('fromType is rgb, toType is temp', () => {
    expect(rgbToColorTemp.fromType).toBe('rgb')
    expect(rgbToColorTemp.toType).toBe('temp')
  })

  it('result type is temp', () => {
    const result = rgbToColorTemp.convert({ type: 'rgb', r: 255, g: 200, b: 100 })
    expect(result.type).toBe('temp')
  })

  it('returns a kelvin value in a plausible range', () => {
    const result = rgbToColorTemp.convert({ type: 'rgb', r: 255, g: 200, b: 100 })
    expect(result.kelvin).toBeGreaterThan(1000)
    expect(result.kelvin).toBeLessThan(10000)
  })
})
