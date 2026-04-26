import { describe, it, expect } from 'vitest'
import { hslToRgb } from '../../src/index.js'

describe('hslToRgb', () => {
  it('fromType is hsl, toType is rgb', () => {
    expect(hslToRgb.fromType).toBe('hsl')
    expect(hslToRgb.toType).toBe('rgb')
  })

  it('is lossless', () => {
    expect(hslToRgb.lossless).toBe(true)
  })

  it('converts red (hue=0)', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 0, s: 100, l: 50 })
    expect(result.r).toBe(255)
    expect(result.g).toBe(0)
    expect(result.b).toBe(0)
  })

  it('converts green (hue=120)', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 120, s: 100, l: 50 })
    expect(result.r).toBe(0)
    expect(result.g).toBe(255)
    expect(result.b).toBe(0)
  })

  it('converts blue (hue=240)', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 240, s: 100, l: 50 })
    expect(result.r).toBe(0)
    expect(result.g).toBe(0)
    expect(result.b).toBe(255)
  })

  it('achromatic (s=0) produces grey', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 0, s: 0, l: 50 })
    expect(result.r).toBe(result.g)
    expect(result.g).toBe(result.b)
  })

  it('black (l=0)', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 0, s: 100, l: 0 })
    expect(result).toEqual({ type: 'rgb', r: 0, g: 0, b: 0 })
  })

  it('white (l=100)', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 0, s: 100, l: 100 })
    expect(result).toEqual({ type: 'rgb', r: 255, g: 255, b: 255 })
  })

  it('hue=360 treated as hue=0', () => {
    const a = hslToRgb.convert({ type: 'hsl', h: 0,   s: 100, l: 50 })
    const b = hslToRgb.convert({ type: 'hsl', h: 360, s: 100, l: 50 })
    expect(a).toEqual(b)
  })

  it('result type is rgb', () => {
    const result = hslToRgb.convert({ type: 'hsl', h: 180, s: 50, l: 50 })
    expect(result.type).toBe('rgb')
  })
})
