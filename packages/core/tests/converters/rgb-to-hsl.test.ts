import { describe, it, expect } from 'vitest'
import { rgbToHsl } from '../../src/index.js'

describe('rgbToHsl', () => {
  it('fromType is rgb, toType is hsl', () => {
    expect(rgbToHsl.fromType).toBe('rgb')
    expect(rgbToHsl.toType).toBe('hsl')
  })

  it('converts red', () => {
    const result = rgbToHsl.convert({ type: 'rgb', r: 255, g: 0, b: 0 })
    expect(result.h).toBeCloseTo(0, 0)
    expect(result.s).toBeCloseTo(100, 0)
    expect(result.l).toBeCloseTo(50, 0)
  })

  it('converts black', () => {
    const result = rgbToHsl.convert({ type: 'rgb', r: 0, g: 0, b: 0 })
    expect(result.l).toBe(0)
  })

  it('converts white', () => {
    const result = rgbToHsl.convert({ type: 'rgb', r: 255, g: 255, b: 255 })
    expect(result.l).toBe(100)
  })

  it('converts grey (s=0)', () => {
    const result = rgbToHsl.convert({ type: 'rgb', r: 128, g: 128, b: 128 })
    expect(result.s).toBe(0)
  })

  it('result type is hsl', () => {
    const result = rgbToHsl.convert({ type: 'rgb', r: 100, g: 150, b: 200 })
    expect(result.type).toBe('hsl')
  })
})
