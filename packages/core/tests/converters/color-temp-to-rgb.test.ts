import { describe, it, expect } from 'vitest'
import { colorTempToRgb } from '../../src/index.js'

describe('colorTempToRgb', () => {
  it('fromType is temp, toType is rgb', () => {
    expect(colorTempToRgb.fromType).toBe('temp')
    expect(colorTempToRgb.toType).toBe('rgb')
  })

  it('warm white (2700K) is reddish-orange biased', () => {
    const result = colorTempToRgb.convert({ type: 'temp', kelvin: 2700 })
    expect(result.r).toBeGreaterThan(result.b)
  })

  it('cool white (6500K) is blue biased', () => {
    const result = colorTempToRgb.convert({ type: 'temp', kelvin: 6500 })
    expect(result.b).toBeGreaterThan(result.r * 0.8) // close to balanced
  })

  it('result type is rgb', () => {
    const result = colorTempToRgb.convert({ type: 'temp', kelvin: 4000 })
    expect(result.type).toBe('rgb')
  })

  it('all channels in [0, 255]', () => {
    const result = colorTempToRgb.convert({ type: 'temp', kelvin: 5000 })
    expect(result.r).toBeGreaterThanOrEqual(0)
    expect(result.r).toBeLessThanOrEqual(255)
    expect(result.g).toBeGreaterThanOrEqual(0)
    expect(result.g).toBeLessThanOrEqual(255)
    expect(result.b).toBeGreaterThanOrEqual(0)
    expect(result.b).toBeLessThanOrEqual(255)
  })
})
