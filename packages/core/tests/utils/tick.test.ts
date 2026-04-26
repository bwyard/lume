import { describe, it, expect } from 'vitest'
import { musicalTick, clockTick, isMusicalTick, isClockTick } from '../../src/index.js'

describe('musicalTick', () => {
  it('type is musical', () => {
    expect(musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }).type).toBe('musical')
  })

  it('stores all required fields', () => {
    const tick = musicalTick(1000, 10, 2.5, 2, 120, { numerator: 4, denominator: 4 })
    expect(tick.ms).toBe(1000)
    expect(tick.tickIndex).toBe(10)
    expect(tick.beat).toBe(2.5)
    expect(tick.bar).toBe(2)
    expect(tick.bpm).toBe(120)
  })

  it('phrase defaults to 0', () => {
    expect(musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }).phrase).toBe(0)
  })

  it('section defaults to 0', () => {
    expect(musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }).section).toBe(0)
  })

  it('sampleRate defaults to 44100', () => {
    expect(musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }).sampleRate).toBe(44100)
  })

  it('isMusicalTick returns true', () => {
    const tick = musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 })
    expect(isMusicalTick(tick)).toBe(true)
  })
})

describe('clockTick', () => {
  it('type is clock', () => {
    expect(clockTick(0, 0).type).toBe('clock')
  })

  it('stores ms and tickIndex', () => {
    const tick = clockTick(5000, 42)
    expect(tick.ms).toBe(5000)
    expect(tick.tickIndex).toBe(42)
  })

  it('isClockTick returns true', () => {
    expect(isClockTick(clockTick(0, 0))).toBe(true)
  })

  it('isMusicalTick returns false for ClockTick', () => {
    expect(isMusicalTick(clockTick(0, 0))).toBe(false)
  })
})
