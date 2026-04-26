import { describe, it, expectTypeOf } from 'vitest'
import {
  ok, err, isOk, isErr, mapResult, convertColor,
  musicalTick, clockTick, isMusicalTick, isClockTick,
  rgb,
} from '../../src/index.js'
import type {
  Ok, Err, Result, LumeError, HslColor, MusicalTick, ClockTick, TemporalTick,
  ColorConverter, RgbColor,
} from '../../src/index.js'

describe('Result type tests', () => {
  it('ok() returns Ok<T>', () => {
    expectTypeOf(ok(42)).toMatchTypeOf<Ok<number>>()
  })

  it('err() returns Err<E>', () => {
    expectTypeOf(err('oops')).toMatchTypeOf<Err<string>>()
  })

  it('isOk narrows to Ok<T>', () => {
    const result = ok(1) as Result<number, string>
    if (isOk(result)) {
      expectTypeOf(result.value).toBeNumber()
    }
  })

  it('isErr narrows to Err<E>', () => {
    const result = err('bad') as Result<number, string>
    if (isErr(result)) {
      expectTypeOf(result.error).toBeString()
    }
  })
})

describe('convertColor type tests', () => {
  it('convertColor to hsl returns Result<HslColor, LumeError>', () => {
    const result = convertColor(rgb(255, 0, 0), 'hsl')
    expectTypeOf(result).toMatchTypeOf<Result<HslColor, LumeError>>()
  })
})

describe('tick type tests', () => {
  it('isMusicalTick narrows TemporalTick to MusicalTick', () => {
    const tick = musicalTick(0, 0, 1, 1, 120, { numerator: 4, denominator: 4 }) as TemporalTick
    if (isMusicalTick(tick)) {
      expectTypeOf(tick.bpm).toBeNumber()
    }
  })

  it('isClockTick narrows TemporalTick to ClockTick', () => {
    const tick = clockTick(0, 0) as TemporalTick
    if (isClockTick(tick)) {
      expectTypeOf(tick.ms).toBeNumber()
    }
  })
})

describe('ColorConverter type tests', () => {
  it('ColorConverter shape is satisfied', () => {
    type TestConverter = ColorConverter<RgbColor, HslColor>
    expectTypeOf<TestConverter['fromType']>().toEqualTypeOf<'rgb'>()
    expectTypeOf<TestConverter['toType']>().toEqualTypeOf<'hsl'>()
  })
})
