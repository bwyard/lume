import { describe, it, expect } from 'vitest'
import { rgbwauToRgb } from '../../src/index.js'

describe('rgbwauToRgb', () => {
  it('fromType is rgbwau, toType is rgb', () => {
    expect(rgbwauToRgb.fromType).toBe('rgbwau')
    expect(rgbwauToRgb.toType).toBe('rgb')
  })

  it('is lossy (W/A/U channels are dropped)', () => {
    expect(rgbwauToRgb.lossless).toBe(false)
  })

  it('result type is rgb', () => {
    const result = rgbwauToRgb.convert({ type: 'rgbwau', r: 100, g: 100, b: 100, w: 100, a: 50, u: 50 })
    expect(result.type).toBe('rgb')
  })

  it('RGB channels are projected correctly', () => {
    const result = rgbwauToRgb.convert({ type: 'rgbwau', r: 200, g: 100, b: 50, w: 0, a: 0, u: 0 })
    expect(result.r).toBe(200)
    expect(result.g).toBe(100)
    expect(result.b).toBe(50)
  })
})
