import { describe, it, expect } from 'vitest'
import { convertColor, isOk, isErr } from '../../src/index.js'

describe('convertColor', () => {
  it('direct path: hsl → rgb', () => {
    const result = convertColor({ type: 'hsl', h: 0, s: 100, l: 50 }, 'rgb')
    expect(isOk(result)).toBe(true)
    if (isOk(result)) expect(result.value.type).toBe('rgb')
  })

  it('direct path: rgb → hsl', () => {
    const result = convertColor({ type: 'rgb', r: 255, g: 0, b: 0 }, 'hsl')
    expect(isOk(result)).toBe(true)
    if (isOk(result)) expect(result.value.type).toBe('hsl')
  })

  it('multi-hop: hsl → rgbw (via rgb hub)', () => {
    const result = convertColor({ type: 'hsl', h: 180, s: 50, l: 50 }, 'rgbw')
    expect(isOk(result)).toBe(true)
    if (isOk(result)) expect(result.value.type).toBe('rgbw')
  })

  it('identity: rgb → rgb returns same value', () => {
    const color = { type: 'rgb' as const, r: 100, g: 150, b: 200 }
    const result = convertColor(color, 'rgb')
    expect(isOk(result)).toBe(true)
    if (isOk(result)) expect(result.value).toEqual(color)
  })

  it('returns Ok<HslColor> when toType is hsl', () => {
    const result = convertColor({ type: 'rgb', r: 255, g: 0, b: 0 }, 'hsl')
    expect(isOk(result)).toBe(true)
    if (isOk(result)) {
      expect(result.value.type).toBe('hsl')
      expect(typeof result.value.h).toBe('number')
    }
  })
})
