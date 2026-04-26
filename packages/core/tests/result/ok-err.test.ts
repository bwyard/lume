import { describe, it, expect } from 'vitest'
import { ok, err, isOk, isErr } from '../../src/index.js'

describe('ok', () => {
  it('creates an Ok with ok: true', () => {
    const result = ok(42)
    expect(result.ok).toBe(true)
  })

  it('stores the value', () => {
    const result = ok('hello')
    expect(result.value).toBe('hello')
  })

  it('works with undefined', () => {
    const result = ok(undefined)
    expect(result.ok).toBe(true)
    expect(result.value).toBeUndefined()
  })
})

describe('err', () => {
  it('creates an Err with ok: false', () => {
    const result = err('oops')
    expect(result.ok).toBe(false)
  })

  it('stores the error', () => {
    const result = err({ type: 'some:error' })
    expect(result.error).toEqual({ type: 'some:error' })
  })
})

describe('isOk', () => {
  it('returns true for Ok', () => {
    expect(isOk(ok(1))).toBe(true)
  })

  it('returns false for Err', () => {
    expect(isOk(err('no'))).toBe(false)
  })

  it('narrows to Ok<T> — value is accessible', () => {
    const result = ok(99) as ReturnType<typeof ok<number>> | ReturnType<typeof err<string>>
    if (isOk(result)) {
      expect(result.value).toBe(99)
    }
  })
})

describe('isErr', () => {
  it('returns true for Err', () => {
    expect(isErr(err('bad'))).toBe(true)
  })

  it('returns false for Ok', () => {
    expect(isErr(ok(1))).toBe(false)
  })

  it('narrows to Err<E> — error is accessible', () => {
    const result = err('fail') as ReturnType<typeof ok<number>> | ReturnType<typeof err<string>>
    if (isErr(result)) {
      expect(result.error).toBe('fail')
    }
  })
})
