import { describe, it, expect, vi } from 'vitest'
import { ok, err, isOk, isErr, mapResult, mapErr, flatMap, unwrapOr, matchResult, allResults } from '../../src/index.js'

describe('mapResult', () => {
  it('transforms Ok value', () => {
    const result = mapResult(ok(2), x => x * 3)
    expect(result).toEqual(ok(6))
  })

  it('passes Err through unchanged', () => {
    const result = mapResult(err('bad'), (x: number) => x * 3)
    expect(result).toEqual(err('bad'))
  })
})

describe('mapErr', () => {
  it('transforms Err value', () => {
    const result = mapErr(err('oops'), e => e.toUpperCase())
    expect(result).toEqual(err('OOPS'))
  })

  it('passes Ok through unchanged', () => {
    const result = mapErr(ok(42), (e: string) => e.toUpperCase())
    expect(result).toEqual(ok(42))
  })
})

describe('flatMap', () => {
  it('chains Ok through the function', () => {
    const result = flatMap(ok(5), x => ok(x + 1))
    expect(result).toEqual(ok(6))
  })

  it('passes Err through without calling the function', () => {
    const fn = vi.fn()
    const result = flatMap(err('no'), fn)
    expect(result).toEqual(err('no'))
    expect(fn).not.toHaveBeenCalled()
  })

  it('propagates Err returned from the function', () => {
    const result = flatMap(ok(5), () => err('downstream fail'))
    expect(result).toEqual(err('downstream fail'))
  })
})

describe('unwrapOr', () => {
  it('returns value for Ok', () => {
    expect(unwrapOr(ok(7), 0)).toBe(7)
  })

  it('returns fallback for Err', () => {
    expect(unwrapOr(err('bad'), 99)).toBe(99)
  })
})

describe('matchResult', () => {
  it('calls onOk for Ok', () => {
    const result = matchResult(ok(3), x => x * 2, () => -1)
    expect(result).toBe(6)
  })

  it('calls onErr for Err', () => {
    const result = matchResult(err('bad'), () => -1, e => e.length)
    expect(result).toBe(3)
  })
})

describe('allResults', () => {
  it('returns Ok with all values when all are Ok', () => {
    const result = allResults([ok(1), ok(2), ok(3)])
    expect(result).toEqual(ok([1, 2, 3]))
  })

  it('returns the first Err when any result is Err', () => {
    const result = allResults([ok(1), err('bad'), ok(3)])
    expect(isErr(result)).toBe(true)
    if (isErr(result)) expect(result.error).toBe('bad')
  })

  it('returns Ok([]) for empty array', () => {
    const result = allResults([])
    expect(result).toEqual(ok([]))
  })
})
