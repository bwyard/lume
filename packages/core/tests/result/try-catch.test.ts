import { describe, it, expect } from 'vitest'
import { tryCatch, isOk, isErr } from '../../src/index.js'

describe('tryCatch', () => {
  it('wraps a successful return in Ok', () => {
    const result = tryCatch(() => 42)
    expect(isOk(result)).toBe(true)
    if (isOk(result)) expect(result.value).toBe(42)
  })

  it('catches a thrown error and returns Err', () => {
    const result = tryCatch(() => { throw new Error('boom') })
    expect(isErr(result)).toBe(true)
    if (isErr(result)) expect(result.error).toBeInstanceOf(Error)
  })

  it('catches a thrown string', () => {
    const result = tryCatch(() => { throw 'string error' })
    expect(isErr(result)).toBe(true)
    if (isErr(result)) expect(result.error).toBe('string error')
  })

  it('returns Ok(undefined) for void functions', () => {
    const result = tryCatch(() => { /* nothing */ })
    expect(isOk(result)).toBe(true)
  })
})
