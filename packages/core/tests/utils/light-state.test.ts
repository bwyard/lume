import { describe, it, expect } from 'vitest'
import { mergeLightState, rgb } from '../../src/index.js'

describe('mergeLightState', () => {
  it('returns base unchanged when override is empty', () => {
    const base = { color: rgb(255, 0, 0), brightness: 100, on: true }
    const result = mergeLightState(base, {})
    expect(result).toEqual(base)
  })

  it('overrides a field from base', () => {
    const base   = { brightness: 100, on: true }
    const result = mergeLightState(base, { brightness: 50 })
    expect(result.brightness).toBe(50)
  })

  it('adds a field not in base', () => {
    const base   = { on: true }
    const result = mergeLightState(base, { brightness: 75 })
    expect(result.brightness).toBe(75)
    expect(result.on).toBe(true)
  })

  it('skips undefined values — base field is preserved', () => {
    const base   = { brightness: 100, on: true }
    const result = mergeLightState(base, { brightness: undefined })
    expect(result.brightness).toBe(100)
  })

  it('skips undefined — does not unset optional field', () => {
    const base   = { color: rgb(0, 0, 0), on: true }
    const result = mergeLightState(base, { color: undefined })
    expect(result.color).toEqual(rgb(0, 0, 0))
  })

  it('preserves all base fields not mentioned in override', () => {
    const base   = { brightness: 80, on: true, color: rgb(0, 0, 255) }
    const result = mergeLightState(base, { on: false })
    expect(result.brightness).toBe(80)
    expect(result.color).toEqual(rgb(0, 0, 255))
    expect(result.on).toBe(false)
  })
})
